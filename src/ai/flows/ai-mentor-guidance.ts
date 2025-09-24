// src/ai/flows/ai-mentor-guidance.ts
'use server';

/**
 * @fileOverview Provides AI mentorship for students on career paths and project ideas.
 *
 * - getAIMentorGuidance - A function that provides career and project guidance to students.
 * - AIMentorGuidanceInput - The input type for the getAIMentorGuidance function.
 * - AIMentorGuidanceOutput - The return type for the getAIMentorGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIMentorGuidanceInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The question or request from the student seeking career path or project guidance.'
    ),
});
export type AIMentorGuidanceInput = z.infer<typeof AIMentorGuidanceInputSchema>;

const AIMentorGuidanceOutputSchema = z.object({
  guidance: z.string().describe('The AI mentor bot response to the student.'),
});
export type AIMentorGuidanceOutput = z.infer<typeof AIMentorGuidanceOutputSchema>;

export async function getAIMentorGuidance(input: AIMentorGuidanceInput): Promise<AIMentorGuidanceOutput> {
  return aiMentorGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMentorGuidancePrompt',
  input: {schema: AIMentorGuidanceInputSchema},
  output: {schema: AIMentorGuidanceOutputSchema},
  prompt: `You are an AI mentor bot providing career path and project guidance to students.

  A student is asking for your guidance:
  {{{query}}}

  Provide helpful and personalized recommendations and support to the student.
  Be concise, but helpful.
  Speak encouragingly to the student.`,
});

const aiMentorGuidanceFlow = ai.defineFlow(
  {
    name: 'aiMentorGuidanceFlow',
    inputSchema: AIMentorGuidanceInputSchema,
    outputSchema: AIMentorGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
