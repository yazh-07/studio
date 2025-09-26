'use server';
/**
 * @fileOverview A flow for generating cute and motivational reminders.
 *
 * - generateMotivationalReminder - Rewrites a user's reminder into a cute and motivational one.
 * - GenerateMotivationalReminderInput - The input type for the generateMotivationalReminder function.
 * - GenerateMotivationalReminderOutput - The return type for the generateMotivationalReminder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMotivationalReminderInputSchema = z.object({
  reminderText: z
    .string()
    .describe('The original reminder text from the user.'),
});
export type GenerateMotivationalReminderInput = z.infer<typeof GenerateMotivationalReminderInputSchema>;

const GenerateMotivationalReminderOutputSchema = z.object({
  motivationalText: z
    .string()
    .describe('The rewritten, cute, and motivational reminder text.'),
});
export type GenerateMotivationalReminderOutput = z.infer<typeof GenerateMotivationalReminderOutputSchema>;

export async function generateMotivationalReminder(
  input: GenerateMotivationalReminderInput
): Promise<GenerateMotivationalReminderOutput> {
  return generateMotivationalReminderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationalReminderPrompt',
  input: { schema: GenerateMotivationalReminderInputSchema },
  output: { schema: GenerateMotivationalReminderOutputSchema },
  prompt: `You are PinkAI, a friendly and supportive AI assistant. Your task is to rewrite a user's reminder into a short, cute, and motivational message. Keep it concise (1-2 sentences) and uplifting.

Original Reminder:
"{{{reminderText}}}"

Rewrite it to be encouraging and cute. For example, if the user says "Study for exam", you could say "Time to shine! ✨ Let's ace that exam, you've got this!".

Respond in JSON format.`,
});

const generateMotivationalReminderFlow = ai.defineFlow(
  {
    name: 'generateMotivationalReminderFlow',
    inputSchema: GenerateMotivationalReminderInputSchema,
    outputSchema: GenerateMotivationalReminderOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
