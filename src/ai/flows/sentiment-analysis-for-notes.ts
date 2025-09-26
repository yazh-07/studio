'use server';
/**
 * @fileOverview This file contains the Genkit flow for analyzing the sentiment of notes.
 *
 * - analyzeNoteSentiment - Analyzes the sentiment of a given note.
 * - SentimentAnalysisInput - The input type for the analyzeNoteSentiment function.
 * - SentimentAnalysisOutput - The return type for the analyzeNoteSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SentimentAnalysisInputSchema = z.object({
  noteContent: z
    .string()
    .describe('The content of the note to analyze for sentiment.'),
});
export type SentimentAnalysisInput = z.infer<typeof SentimentAnalysisInputSchema>;

const SentimentAnalysisOutputSchema = z.object({
  sentiment: z
    .string()
    .describe(
      'The overall sentiment of the note (e.g., positive, negative, neutral)'
    ),
  score: z
    .number()
    .describe(
      'A numerical score representing the sentiment strength, between -1 and 1'
    ),
  analysis: z
    .string()
    .describe('A more detailed analysis of the sentiment expressed in the note.'),
});
export type SentimentAnalysisOutput = z.infer<typeof SentimentAnalysisOutputSchema>;

export async function analyzeNoteSentiment(
  input: SentimentAnalysisInput
): Promise<SentimentAnalysisOutput> {
  return analyzeNoteSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sentimentAnalysisPrompt',
  input: {schema: SentimentAnalysisInputSchema},
  output: {schema: SentimentAnalysisOutputSchema},
  prompt: `You are a sentiment analysis expert. Analyze the sentiment of the following note content and provide a sentiment label, a numerical score, and a detailed analysis.\n\nNote Content: {{{noteContent}}}\n\nRespond in JSON format.`,
});

const analyzeNoteSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeNoteSentimentFlow',
    inputSchema: SentimentAnalysisInputSchema,
    outputSchema: SentimentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
