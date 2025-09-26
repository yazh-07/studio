'use server';
/**
 * @fileOverview A PinkAI flow for generating cheerful and supportive messages.
 *
 * - getPinkAICheer - Analyzes user context and provides a text and audio cheer-up message.
 * - PinkAICheerInput - The input type for the getPinkAICheer function.
 * - PinkAICheerOutput - The return type for the getPinkAICheer function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import wav from 'wav';

const PinkAICheerInputSchema = z.object({
  userContext: z
    .string()
    .describe(
      'A summary of the user\'s recent notes, emotional state, or topics of reflection.'
    ),
});
export type PinkAICheerInput = z.infer<typeof PinkAICheerInputSchema>;

const PinkAICheerOutputSchema = z.object({
  text: z.string().describe('The supportive and cheerful text message.'),
  audioDataUri: z
    .string()
    .optional()
    .describe(
      "The supportive message as an audio data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type PinkAICheerOutput = z.infer<typeof PinkAICheerOutputSchema>;

export async function getPinkAICheer(input: PinkAICheerInput): Promise<PinkAICheerOutput> {
  return pinkAICheerFlow(input);
}

const CheerPromptResponseSchema = z.object({
    text: z.string().describe('The supportive and cheerful text message, spoken in a friendly, uplifting tone. It should be 1-2 sentences long.'),
});

const prompt = ai.definePrompt({
  name: 'pinkAICheerPrompt',
  input: { schema: PinkAICheerInputSchema },
  output: { schema: CheerPromptResponseSchema },
  prompt: `You are PinkAI, a friendly and supportive AI assistant for the PinkNotes app. Your goal is to provide brief, uplifting, and cheerful verbal messages based on the user's recent notes.

Analyze the following user context and generate a short, positive, and encouraging message. Be empathetic and kind. If the user seems down, offer gentle encouragement. If they're happy, celebrate with them!

User Context:
{{{userContext}}}

Respond in JSON format.`,
});

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}


const pinkAICheerFlow = ai.defineFlow(
  {
    name: 'pinkAICheerFlow',
    inputSchema: PinkAICheerInputSchema,
    outputSchema: PinkAICheerOutputSchema,
  },
  async (input) => {
    // 1. Generate the cheerful text
    const { output } = await prompt(input);
    const cheerText = output?.text;

    if (!cheerText) {
      throw new Error('Failed to generate cheer text.');
    }

    // 2. Convert the text to speech
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: cheerText,
    });

    if (!media) {
      // If audio generation fails, we can still return the text
      return { text: cheerText };
    }

    // 3. Convert PCM to WAV and create data URI
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);
    const audioDataUri = 'data:audio/wav;base64,' + wavBase64;

    return {
      text: cheerText,
      audioDataUri: audioDataUri,
    };
  }
);
