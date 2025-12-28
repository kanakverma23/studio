'use server';
/**
 * @fileOverview Summarizes reconciliation risks and discrepancies using AI.
 *
 * - summarizeReconciliationRisks - A function that summarizes the reconciliation risks.
 * - SummarizeReconciliationRisksInput - The input type for the summarizeReconciliationRisks function.
 * - SummarizeReconciliationRisksOutput - The return type for the summarizeReconciliationRisks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeReconciliationRisksInputSchema = z.object({
  reconciliationSummary: z
    .string()
    .describe(
      'A detailed summary of the reconciliation process, including matched, partially matched, and missing invoices, along with any identified GST classification errors or ITC eligibility issues.'
    ),
});
export type SummarizeReconciliationRisksInput = z.infer<
  typeof SummarizeReconciliationRisksInputSchema
>;

const SummarizeReconciliationRisksOutputSchema = z.object({
  riskSummary: z
    .string()
    .describe(
      'A concise summary of the key risks and discrepancies identified during the reconciliation process, highlighting the potential impact on GST compliance and focusing attention on the most critical issues.'
    ),
});
export type SummarizeReconciliationRisksOutput = z.infer<
  typeof SummarizeReconciliationRisksOutputSchema
>;

export async function summarizeReconciliationRisks(
  input: SummarizeReconciliationRisksInput
): Promise<SummarizeReconciliationRisksOutput> {
  return summarizeReconciliationRisksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeReconciliationRisksPrompt',
  input: {schema: SummarizeReconciliationRisksInputSchema},
  output: {schema: SummarizeReconciliationRisksOutputSchema},
  prompt: `You are an AI assistant specializing in summarizing financial reconciliation reports, particularly focusing on Goods and Services Tax (GST) compliance.

  Given the following reconciliation summary, identify and summarize the key risks and discrepancies that could impact GST compliance. Focus on providing a concise overview of the potential issues and their significance.

  Reconciliation Summary:
  {{reconciliationSummary}}

  Summary of Key Risks and Discrepancies:
  `,
});

const summarizeReconciliationRisksFlow = ai.defineFlow(
  {
    name: 'summarizeReconciliationRisksFlow',
    inputSchema: SummarizeReconciliationRisksInputSchema,
    outputSchema: SummarizeReconciliationRisksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
