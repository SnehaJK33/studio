'use server';

/**
 * @fileOverview Summarizes recent journal entries for a user.
 *
 * - summarizeJournalEntries - A function that summarizes the journal entries.
 * - SummarizeJournalEntriesInput - The input type for the summarizeJournalEntries function.
 * - SummarizeJournalEntriesOutput - The return type for the summarizeJournalEntries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeJournalEntriesInputSchema = z.object({
  journalEntries: z
    .string()
    .describe('The journal entries to summarize, concatenated into a single string.'),
});
export type SummarizeJournalEntriesInput = z.infer<typeof SummarizeJournalEntriesInputSchema>;

const SummarizeJournalEntriesOutputSchema = z.object({
  summary: z.string().describe('A summary of the journal entries.'),
});
export type SummarizeJournalEntriesOutput = z.infer<typeof SummarizeJournalEntriesOutputSchema>;

export async function summarizeJournalEntries(input: SummarizeJournalEntriesInput): Promise<SummarizeJournalEntriesOutput> {
  return summarizeJournalEntriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeJournalEntriesPrompt',
  input: {schema: SummarizeJournalEntriesInputSchema},
  output: {schema: SummarizeJournalEntriesOutputSchema},
  prompt: `You are an AI assistant that specializes in summarizing journal entries. You will be given a series of journal entries and you will summarize them into a single paragraph, extracting the main themes and emotions expressed in the entries.

Journal Entries:
{{{journalEntries}}}`,
});

const summarizeJournalEntriesFlow = ai.defineFlow(
  {
    name: 'summarizeJournalEntriesFlow',
    inputSchema: SummarizeJournalEntriesInputSchema,
    outputSchema: SummarizeJournalEntriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
