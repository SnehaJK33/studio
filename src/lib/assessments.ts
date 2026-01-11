import { Assessment } from './types';

export const assessments: Assessment[] = [
  {
    slug: 'depression',
    title: 'Depression Self-Assessment',
    description: 'This is an educational tool based on the PHQ-9 screener to help you reflect on your feelings over the last two weeks. It is not a diagnostic test.',
    questions: [
      {
        text: 'Little interest or pleasure in doing things',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Feeling down, depressed, or hopeless',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Trouble falling or staying asleep, or sleeping too much',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Feeling tired or having little energy',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Poor appetite or overeating',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Trouble concentrating on things, such as reading the newspaper or watching television',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Moving or speaking so slowly that other people could have noticed. Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
      {
        text: 'Thoughts that you would be better off dead, or of hurting yourself',
        options: [
          { text: 'Not at all', score: 0 },
          { text: 'Several days', score: 1 },
          { text: 'More than half the days', score: 2 },
          { text: 'Nearly every day', score: 3 },
        ],
      },
    ],
    results: {
      low: {
        threshold: 4,
        feedback: 'Your responses suggest a low level of depressive symptoms. It\'s great that you\'re taking time to check in with yourself. Continuing to practice self-care can be very beneficial.'
      },
      moderate: {
        threshold: 14,
        feedback: 'Your responses suggest a moderate level of depressive symptoms. It may be helpful to talk about these feelings with a trusted friend, family member, or a mental health professional. Remember to be kind to yourself.'
      },
      high: {
        threshold: 27,
        feedback: 'Your responses suggest a high level of depressive symptoms. It\'s brave of you to acknowledge these feelings. We strongly encourage you to speak with a mental health professional or a doctor. Your well-being is important.'
      },
    },
  },
  {
    slug: 'anxiety',
    title: 'Anxiety Self-Assessment',
    description: 'This is an educational tool based on the GAD-7 screener to help you reflect on feelings of anxiety over the last two weeks. It is not a diagnostic test.',
    questions: [
      { text: 'Feeling nervous, anxious, or on edge', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Not being able to stop or control worrying', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Worrying too much about different things', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Trouble relaxing', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Being so restless that it is hard to sit still', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Becoming easily annoyed or irritable', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
      { text: 'Feeling afraid, as if something awful might happen', options: [{ text: 'Not at all', score: 0 }, { text: 'Several days', score: 1 }, { text: 'More than half the days', score: 2 }, { text: 'Nearly every day', score: 3 }] },
    ],
    results: {
      low: { threshold: 4, feedback: 'Your responses suggest a low level of anxiety. Keeping up with healthy coping strategies and self-care is a great way to maintain your well-being.' },
      moderate: { threshold: 14, feedback: 'Your responses suggest a moderate level of anxiety. It might be helpful to explore relaxation techniques or discuss your feelings with someone you trust. Seeking support is a sign of strength.' },
      high: { threshold: 21, feedback: 'Your responses suggest a high level of anxiety. These feelings can be very challenging. We strongly recommend talking to a mental health professional who can provide support and guidance. You don\'t have to go through this alone.' },
    },
  },
  {
    slug: 'stress',
    title: 'Stress Level Assessment',
    description: 'This is an educational tool based on the PSS-10 screener to help you reflect on your feelings of stress over the last month. It is not a diagnostic test.',
    questions: [
      { text: 'How often have you been upset because of something that happened unexpectedly?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
      { text: 'How often have you felt that you were unable to control the important things in your life?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
      { text: 'How often have you felt nervous and stressed?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
      { text: 'How often have you felt confident about your ability to handle your personal problems?', options: [{ text: 'Never', score: 4 }, { text: 'Almost Never', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 1 }, { text: 'Very Often', score: 0 }] }, // Reversed
      { text: 'How often have you felt that things were going your way?', options: [{ text: 'Never', score: 4 }, { text: 'Almost Never', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 1 }, { text: 'Very Often', score: 0 }] }, // Reversed
      { text: 'How often have you found that you could not cope with all the things that you had to do?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
      { text: 'How often have you been able to control irritations in your life?', options: [{ text: 'Never', score: 4 }, { text: 'Almost Never', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 1 }, { text: 'Very Often', score: 0 }] }, // Reversed
      { text: 'How often have you felt that you were on top of things?', options: [{ text: 'Never', score: 4 }, { text: 'Almost Never', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 1 }, { text: 'Very Often', score: 0 }] }, // Reversed
      { text: 'How often have you been angered because of things that were outside of your control?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
      { text: 'How often have you felt difficulties were piling up so high that you could not overcome them?', options: [{ text: 'Never', score: 0 }, { text: 'Almost Never', score: 1 }, { text: 'Sometimes', score: 2 }, { text: 'Fairly Often', score: 3 }, { text: 'Very Often', score: 4 }] },
    ],
    results: {
      low: { threshold: 13, feedback: 'Your responses suggest a low level of perceived stress. It seems like you have a good handle on things right now, which is wonderful.' },
      moderate: { threshold: 26, feedback: 'Your responses suggest a moderate level of perceived stress. Everyone feels this way sometimes. It might be helpful to identify your stressors and explore stress-management techniques like mindfulness or exercise.' },
      high: { threshold: 40, feedback: 'Your responses suggest a high level of perceived stress. It sounds like things might be feeling overwhelming right now. Please consider talking with a professional who can help you develop coping strategies. Your health is a priority.' },
    },
  },
];
