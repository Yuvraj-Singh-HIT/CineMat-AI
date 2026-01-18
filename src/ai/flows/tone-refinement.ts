'use server';

/**
 * @fileOverview AI agent for refining script tone, style, and length.
 *
 * - refineScriptTone - A function to refine the script based on specified tone, style, and length.
 * - RefineScriptToneInput - The input type for the refineScriptTone function.
 * - RefineScriptToneOutput - The return type for the refineScriptTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineScriptToneInputSchema = z.object({
  script: z.string().describe('The script to be refined.'),
  tone: z.string().optional().describe('The desired tone of the script (e.g., formal, informal, humorous).'),
  style: z.string().optional().describe('The desired style of the script (e.g., narrative, descriptive, persuasive).'),
  length: z.string().optional().describe('The desired length of the script (e.g., short, medium, long).'),
});
export type RefineScriptToneInput = z.infer<typeof RefineScriptToneInputSchema>;

const RefineScriptToneOutputSchema = z.object({
  refinedScript: z.string().describe('The refined script with the specified tone, style, and length.'),
});
export type RefineScriptToneOutput = z.infer<typeof RefineScriptToneOutputSchema>;

export async function refineScriptTone(input: RefineScriptToneInput): Promise<RefineScriptToneOutput> {
  return refineScriptToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineScriptTonePrompt',
  input: {schema: RefineScriptToneInputSchema},
  output: {schema: RefineScriptToneOutputSchema},
  prompt: `You are an expert script editor. Please refine the following script based on the specified tone, style, and length.

Original Script: {{{script}}}

Tone: {{{tone}}}
Style: {{{style}}}
Length: {{{length}}}

Refined Script:`,
});

const refineScriptToneFlow = ai.defineFlow(
  {
    name: 'refineScriptToneFlow',
    inputSchema: RefineScriptToneInputSchema,
    outputSchema: RefineScriptToneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
