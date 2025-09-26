'use server';
/**
 * @fileOverview AI-powered reflection prompts flow.
 *
 * - generateReflectionPrompt - A function that generates personalized reflection prompts.
 * - GenerateReflectionPromptInput - The input type for the generateReflectionPrompt function.
 * - GenerateReflectionPromptOutput - The return type for the generateReflectionPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateReflectionPromptInputSchema = z.object({
  userContext: z
    .string()
    .describe(
      'Information about the user, their current emotional state, recent notes, and any specific topics they are interested in exploring.'
    ),
});
export type GenerateReflectionPromptInput = z.infer<typeof GenerateReflectionPromptInputSchema>;

const GenerateReflectionPromptOutputSchema = z.object({
  prompt: z
    .string()
    .describe('An AI-generated prompt designed to spark reflection and deeper self-understanding.'),
});
export type GenerateReflectionPromptOutput = z.infer<typeof GenerateReflectionPromptOutputSchema>;

export async function generateReflectionPrompt(
  input: GenerateReflectionPromptInput
): Promise<GenerateReflectionPromptOutput> {
  return generateReflectionPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reflectionPrompt',
  input: {schema: GenerateReflectionPromptInputSchema},
  output: {schema: GenerateReflectionPromptOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized reflection prompts to users.

  Based on the user's context, generate a thought-provoking prompt that encourages them to explore their thoughts, feelings, and experiences.

  User Context: {{{userContext}}}

  Prompt:`, // Ensuring the prompt is returned as a string
});

const generateReflectionPromptFlow = ai.defineFlow(
  {
    name: 'generateReflectionPromptFlow',
    inputSchema: GenerateReflectionPromptInputSchema,
    outputSchema: GenerateReflectionPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
