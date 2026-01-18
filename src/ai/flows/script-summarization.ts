'use server';

/**
 * @fileOverview An AI agent that summarizes a script.
 *
 * - summarizeScript - A function that summarizes the script.
 * - SummarizeScriptInput - The input type for the summarizeScript function.
 * - SummarizeScriptOutput - The return type for the summarizeScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeScriptInputSchema = z.object({
  script: z.string().describe('The script to summarize.'),
});
export type SummarizeScriptInput = z.infer<typeof SummarizeScriptInputSchema>;

const SummarizeScriptOutputSchema = z.object({
  summary: z.string().describe('The summary of the script.'),
});
export type SummarizeScriptOutput = z.infer<typeof SummarizeScriptOutputSchema>;

export async function summarizeScript(input: SummarizeScriptInput): Promise<SummarizeScriptOutput> {
  return summarizeScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeScriptPrompt',
  input: {schema: SummarizeScriptInputSchema},
  output: {schema: SummarizeScriptOutputSchema},
  prompt: `You are an expert script summarizer.  Summarize the following script, focusing on the main plot points and character arcs:\n\n{{{script}}}`,
});

const summarizeScriptFlow = ai.defineFlow(
  {
    name: 'summarizeScriptFlow',
    inputSchema: SummarizeScriptInputSchema,
    outputSchema: SummarizeScriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
