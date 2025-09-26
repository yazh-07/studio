'use server';
/**
 * @fileOverview A flow for a study assistant AI.
 *
 * - studyAssistant - A function that answers questions or summarizes notes.
 * - StudyAssistantInput - The input type for the studyAssistant function.
 * - StudyAssistantOutput - The return type for the studyAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudyAssistantInputSchema = z.object({
  context: z
    .string()
    .describe('The content of the study notes to be used as context.'),
  query: z
    .string()
    .describe('The user\'s question or a command, e.g., "Summarize these notes".'),
});
export type StudyAssistantInput = z.infer<typeof StudyAssistantInputSchema>;

const StudyAssistantOutputSchema = z.object({
  response: z.string().describe('The AI-generated answer or summary.'),
});
export type StudyAssistantOutput = z.infer<typeof StudyAssistantOutputSchema>;

export async function studyAssistant(
  input: StudyAssistantInput
): Promise<StudyAssistantOutput> {
  return studyAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studyAssistantPrompt',
  input: { schema: StudyAssistantInputSchema },
  output: { schema: StudyAssistantOutputSchema },
  prompt: `You are PinkAI, a friendly and helpful study assistant. Your goal is to help users understand their notes better.

You will be given a set of study notes as context and a user's query.

Based on the query, you should either:
1. Answer the user's question using the provided notes as the primary source of information.
2. If the user asks for a summary, provide a concise summary of the notes.

Do not use outside knowledge unless it is necessary to clarify a concept from the notes. Be encouraging and supportive in your tone.

Study Notes Context:
---
{{{context}}}
---

User's Query:
"{{{query}}}"

Respond in JSON format.`,
});

const studyAssistantFlow = ai.defineFlow(
  {
    name: 'studyAssistantFlow',
    inputSchema: StudyAssistantInputSchema,
    outputSchema: StudyAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
