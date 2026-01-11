
import { Timestamp } from "firebase/firestore";

export type JournalEntry = {
  id: string;
  userId: string;
  content: string;
  createdAt: Timestamp;
  mood?: string;
};

export type AssessmentQuestion = {
  text: string;
  options: { text: string; score: number }[];
};

export type Assessment = {
  slug: string;
  title: string;
  description: string;
  questions: AssessmentQuestion[];
  results: {
    low: { threshold: number; feedback: string };
    moderate: { threshold: number; feedback: string };
    high: { threshold: number; feedback: string };
  };
};

export type AssessmentResult = {
  id: string;
  userId: string;
  assessmentSlug: string;
  score: number;
  level: "Low" | "Moderate" | "High";
  createdAt: Timestamp;
};

export type ChatMessage = {
  role: 'user' | 'bot';
  content: string;
};

export type Mood = 'Happy' | 'Calm' | 'Okay' | 'Anxious' | 'Sad';

export type MoodEntry = {
    id: string;
    userId: string;
    mood: Mood;
    createdAt: Timestamp;
};
