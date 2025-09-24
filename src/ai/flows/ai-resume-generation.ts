'use server';

/**
 * @fileOverview A flow for generating resumes and portfolios from profile data.
 *
 * - generateResumeAndPortfolio - A function that generates a resume and portfolio.
 * - AIResumeGenerationInput - The input type for the generateResumeAndPortfolio function.
 * - AIResumeGenerationOutput - The return type for the generateResumeAndPortfolio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIResumeGenerationInputSchema = z.object({
  profileData: z
    .string()
    .describe('The profile data of the student, including skills, projects, and experience.'),
});
export type AIResumeGenerationInput = z.infer<typeof AIResumeGenerationInputSchema>;

const AIResumeGenerationOutputSchema = z.object({
  resume: z.string().describe('The generated resume in PDF format (base64 encoded).'),
  portfolio: z.string().describe('The generated portfolio as a website (base64 encoded).'),
});
export type AIResumeGenerationOutput = z.infer<typeof AIResumeGenerationOutputSchema>;

export async function generateResumeAndPortfolio(
  input: AIResumeGenerationInput
): Promise<AIResumeGenerationOutput> {
  return aiResumeGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiResumeGenerationPrompt',
  input: {schema: AIResumeGenerationInputSchema},
  output: {schema: AIResumeGenerationOutputSchema},
  prompt: `You are an expert resume and portfolio builder. Given the following profile data, create a resume in PDF format and a portfolio as a website.

Profile Data: {{{profileData}}}

Ensure that the resume highlights the key skills and experiences of the student, and the portfolio showcases their projects and accomplishments in an engaging way. Return both the resume and portfolio as base64 encoded strings.

Consider these resume tips:
- Use keywords from the job description
- Quantify accomplishments with numbers
- Use action verbs to describe experience

For portfolios, consider these tips:
- Use high-quality images
- Keep the design clean and simple
- Make it easy to contact you

`,
});

const aiResumeGenerationFlow = ai.defineFlow(
  {
    name: 'aiResumeGenerationFlow',
    inputSchema: AIResumeGenerationInputSchema,
    outputSchema: AIResumeGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
