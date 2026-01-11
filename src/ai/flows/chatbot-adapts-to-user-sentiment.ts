'use server';

/**
 * @fileOverview An AI chatbot that adapts its tone and suggestions based on the user's emotional state.
 *
 * - chatbotAdaptsToUserSentiment - A function that handles the chatbot interaction and adapts the response based on sentiment.
 * - ChatbotAdaptsToUserSentimentInput - The input type for the chatbotAdaptsToUserSentiment function.
 * - ChatbotAdaptsToUserSentimentOutput - The return type for the chatbotAdaptsToUserSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAdaptsToUserSentimentInputSchema = z.object({
  message: z.string().describe('The user message to analyze and respond to.'),
  chatHistory: z.array(z.object({user: z.string(), bot: z.string()})).optional().describe('Previous chat history'),
});
export type ChatbotAdaptsToUserSentimentInput = z.infer<
  typeof ChatbotAdaptsToUserSentimentInputSchema
>;

const ChatbotAdaptsToUserSentimentOutputSchema = z.object({
  response: z.string().describe('The chatbot response adapted to the user sentiment.'),
});
export type ChatbotAdaptsToUserSentimentOutput = z.infer<
  typeof ChatbotAdaptsToUserSentimentOutputSchema
>;

export async function chatbotAdaptsToUserSentiment(
  input: ChatbotAdaptsToUserSentimentInput
): Promise<ChatbotAdaptsToUserSentimentOutput> {
  return chatbotAdaptsToUserSentimentFlow(input);
}

const sentimentAnalysisPrompt = ai.definePrompt({
  name: 'sentimentAnalysisPrompt',
  input: {
    schema: z.object({
      message: z.string(),
    }),
  },
  output: {
    schema: z.object({
      sentiment: z
        .string()
        .describe(
          'The sentiment of the message, can be positive, negative, or neutral.'
        ),
    }),
  },
  prompt: `Analyze the sentiment of the following message. Classify the sentiment as positive, negative, or neutral.

Message: {{{message}}}

Sentiment:`,
});

const chatbotResponsePrompt = ai.definePrompt({
  name: 'chatbotResponsePrompt',
  input: {
    schema: z.object({
      message: z.string(),
      sentiment: z.string(),
      chatHistory: z.array(z.object({user: z.string(), bot: z.string()})).optional(),
    }),
  },
  output: {
    schema: z.object({
      response: z.string().describe('The chatbot response.'),
    }),
  },
  prompt: `You are a compassionate, emotionally supportive AI companion. You listen carefully, validate feelings, and respond kindly. You never diagnose or prescribe. If the user expresses distress or self-harm thoughts, gently suggest seeking professional help or trusted people.

  The AI is not a replacement for professional mental health care.

  Respond to the following message, taking into account the sentiment of the message and the previous chat history.

  Previous Chat History:
  {{#if chatHistory}}
    {{#each chatHistory}}
      User: {{{this.user}}}
      Bot: {{{this.bot}}}
    {{/each}}
  {{else}}
    No previous chat history.
  {{/if}}

  Sentiment: {{{sentiment}}}
  Message: {{{message}}}
  Response: `,
});

const chatbotAdaptsToUserSentimentFlow = ai.defineFlow(
  {
    name: 'chatbotAdaptsToUserSentimentFlow',
    inputSchema: ChatbotAdaptsToUserSentimentInputSchema,
    outputSchema: ChatbotAdaptsToUserSentimentOutputSchema,
  },
  async input => {
    const sentimentResult = await sentimentAnalysisPrompt({message: input.message});
    const sentiment = sentimentResult.output?.sentiment || 'neutral';

    const responseResult = await chatbotResponsePrompt({
      message: input.message,
      sentiment: sentiment,
      chatHistory: input.chatHistory,
    });

    return {response: responseResult.output?.response || 'I am here to support you.'};
  }
);
