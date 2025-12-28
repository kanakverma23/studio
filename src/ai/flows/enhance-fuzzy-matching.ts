'use server';

/**
 * @fileOverview Implements an AI-enhanced fuzzy matching engine to improve matching accuracy by learning from past matches.
 *
 * - enhanceFuzzyMatching - A function that orchestrates the fuzzy matching enhancement process.
 * - EnhanceFuzzyMatchingInput - The input type for the enhanceFuzzyMatching function.
 * - EnhanceFuzzyMatchingOutput - The return type for the enhanceFuzzyMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceFuzzyMatchingInputSchema = z.object({
  invoiceDataA: z.string().describe('Data from invoice file A in JSON format.'),
  invoiceDataB: z.string().describe('Data from invoice file B in JSON format.'),
  pastMatches: z.string().describe('Past successful invoice matches in JSON format.'),
});
export type EnhanceFuzzyMatchingInput = z.infer<
  typeof EnhanceFuzzyMatchingInputSchema
>;

const EnhanceFuzzyMatchingOutputSchema = z.object({
  enhancedMatchLogic: z
    .string()
    .describe(
      'A JSON string containing the enhanced fuzzy matching logic based on learned patterns.'
    ),
  explanation: z
    .string()
    .describe(
      'Explanation of the learned patterns and how the matching logic was enhanced.'
    ),
});
export type EnhanceFuzzyMatchingOutput = z.infer<
  typeof EnhanceFuzzyMatchingOutputSchema
>;

export async function enhanceFuzzyMatching(
  input: EnhanceFuzzyMatchingInput
): Promise<EnhanceFuzzyMatchingOutput> {
  return enhanceFuzzyMatchingFlow(input);
}

const enhanceFuzzyMatchingPrompt = ai.definePrompt({
  name: 'enhanceFuzzyMatchingPrompt',
  input: {schema: EnhanceFuzzyMatchingInputSchema},
  output: {schema: EnhanceFuzzyMatchingOutputSchema},
  prompt: `You are an expert in data reconciliation and fuzzy matching. Analyze the provided invoice data and past matches to identify patterns and enhance the fuzzy matching logic.

Invoice Data A: {{{invoiceDataA}}}
Invoice Data B: {{{invoiceDataB}}}
Past Matches: {{{pastMatches}}}

Based on this information, generate enhanced fuzzy matching logic in JSON format and explain the learned patterns and enhancements.

Output the enhanced fuzzy matching logic and explanation as a JSON object conforming to the following schema:
${JSON.stringify(EnhanceFuzzyMatchingOutputSchema.describe())}`,
});

const enhanceFuzzyMatchingFlow = ai.defineFlow(
  {
    name: 'enhanceFuzzyMatchingFlow',
    inputSchema: EnhanceFuzzyMatchingInputSchema,
    outputSchema: EnhanceFuzzyMatchingOutputSchema,
  },
  async input => {
    const {output} = await enhanceFuzzyMatchingPrompt(input);
    return output!;
  }
);
