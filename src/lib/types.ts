import type { SentimentAnalysisOutput } from "@/ai/flows/sentiment-analysis-for-notes";

export type Note = {
  id: string;
  createdAt: Date;
  content: string;
  tags: string[];
  sentiment?: SentimentAnalysisOutput;
};

export type Task = {
  id: string;
  createdAt: Date;
  content: string;
  completed: boolean;
};

export type StudySession = {
  id: string;
  goal: string;
  noteIds: string[];
  duration: number; // in minutes
  startTime: Date;
  completed: boolean;
};

export type StudyGoal = {
  id: string;
  title: string;
  completed: boolean;
};

export type Reminder = {
    id: string;
    originalText: string;
    motivationalText: string;
    reminderAt: Date;
    triggered: boolean;
};
