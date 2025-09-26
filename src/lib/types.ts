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
