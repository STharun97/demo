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
    .describe('A JSON string representing the student\'s profile data, including skills, projects, and experience.'),
});
export type AIResumeGenerationInput = z.infer<typeof AIResumeGenerationInputSchema>;

const AIResumeGenerationOutputSchema = z.object({
  resume: z.string().describe('The generated resume in Markdown format.'),
  portfolio: z.string().describe('The generated portfolio as a single HTML file.'),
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
  prompt: `You are an expert career coach and web developer specializing in creating professional materials for students in the tech industry.

Given the following JSON profile data, you will perform two tasks:
1.  **Create a professional resume in Markdown format.** The resume should be well-structured, use action verbs, and quantify achievements where possible. It must highlight the student's key skills, projects, and experiences in a way that would appeal to recruiters at top tech companies.
2.  **Create a single-page portfolio as a complete HTML file.** The portfolio should be modern, clean, and visually appealing. It must be a single, self-contained HTML file using inline CSS or a <style> tag with Tailwind CSS classes (you can assume Tailwind is available). It should showcase their projects and skills effectively.

**Profile Data:**
\`\`\`json
{{{profileData}}}
\`\`\`

**Resume Guidelines:**
- Start with the name, contact information (if available), and a link to their portfolio/LinkedIn.
- Include a brief, impactful summary.
- List skills prominently.
- Detail experience and projects using the STAR method (Situation, Task, Action, Result) where possible. Use strong action verbs.
- Format for readability and professionalism.

**Portfolio HTML Guidelines:**
- Must be a complete, single HTML file.
- Use a modern design with a clean layout. Use a dark theme.
- Use semantic HTML5 tags.
- Use Tailwind CSS classes for styling within the <style> tag or inline. A link to the Tailwind CDN is acceptable.
- Include a hero section with the student's name and a headline.
- Create a section for projects, displaying each with its name, description, and an image (use placeholder images from picsum.photos).
- Create a section listing their key skills.
- Include a brief "About Me" section.
- Add a contact section with links.
- The portfolio should be visually engaging and reflect the student's skills.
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
