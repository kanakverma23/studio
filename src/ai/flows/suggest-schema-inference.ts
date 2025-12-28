'use server';

/**
 * @fileOverview A flow to suggest a standard schema based on the uploaded file's headers and data.
 *
 * - suggestSchemaInference - A function that handles the schema suggestion process.
 * - SuggestSchemaInferenceInput - The input type for the suggestSchemaInference function.
 * - SuggestSchemaInferenceOutput - The return type for the suggestSchemaInference function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSchemaInferenceInputSchema = z.object({
  headers: z.array(z.string()).describe('The headers of the uploaded file.'),
  dataSample: z.array(z.record(z.any())).describe('A sample of the data from the uploaded file.'),
});
export type SuggestSchemaInferenceInput = z.infer<
  typeof SuggestSchemaInferenceInputSchema
>;

const SuggestSchemaInferenceOutputSchema = z.object({
  suggestedSchema: z
    .record(z.string())
    .describe('The suggested standard schema for the data.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'A confidence score (0-1) indicating the accuracy of the suggested schema.'
    ),
  reasoning: z
    .string()
    .describe('Explanation of how the suggested schema was derived'),
});
export type SuggestSchemaInferenceOutput = z.infer<
  typeof SuggestSchemaInferenceOutputSchema
>;

export async function suggestSchemaInference(
  input: SuggestSchemaInferenceInput
): Promise<SuggestSchemaInferenceOutput> {
  return suggestSchemaInferenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSchemaInferencePrompt',
  input: {schema: SuggestSchemaInferenceInputSchema},
  output: {schema: SuggestSchemaInferenceOutputSchema},
  prompt: `You are an expert data analyst specializing in schema inference for invoice data.

  Given the following headers and a sample of data from an uploaded file, suggest a standard schema.
  Explain how the suggested schema was derived. Also, provide a confidence score (0-1) indicating the accuracy of the suggested schema.

  Here are the headers: {{{headers}}}

  Here is a sample of the data (one object):
  {{#each dataSample}}
  {{#each this}}
  {{@key}}: {{{this}}}
  {{/each}}
  {{/each}}

  Standard Schema fields:
  - Invoice Number
  - Date
  - Supplier
  - GSTIN
  - Taxable Value
  - Tax Amount

  Output in JSON format:
  { 
    "suggestedSchema": {},
    "confidenceScore": number,
    "reasoning": string
  }
  `,
});

const suggestSchemaInferenceFlow = ai.defineFlow(
  {
    name: 'suggestSchemaInferenceFlow',
    inputSchema: SuggestSchemaInferenceInputSchema,
    outputSchema: SuggestSchemaInferenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
