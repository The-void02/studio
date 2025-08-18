'use server';

/**
 * @fileOverview Summarizes market news to identify potential factors impacting assets.
 *
 * - summarizeMarketNews - A function that summarizes market news and identifies potential factors impacting assets.
 */

import {ai} from '@/ai/genkit';
import {
  SummarizeMarketNewsInputSchema,
  SummarizeMarketNewsOutputSchema,
  type SummarizeMarketNewsInput,
  type SummarizeMarketNewsOutput,
} from '@/ai/schemas';

export async function summarizeMarketNews(input: SummarizeMarketNewsInput): Promise<SummarizeMarketNewsOutput> {
  return summarizeMarketNewsFlow(input);
}

const summarizeMarketNewsPrompt = ai.definePrompt({
  name: 'summarizeMarketNewsPrompt',
  input: {schema: SummarizeMarketNewsInputSchema},
  output: {schema: SummarizeMarketNewsOutputSchema},
  prompt: `You are an AI assistant that analyzes market news and identifies potential factors impacting a given asset.

  Asset Name: {{{assetName}}}
  News Summary: {{{newsSummary}}}

  Based on the provided news summary, identify and summarize the potential factors that could impact the asset. Be concise and focus on the most relevant points.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const summarizeMarketNewsFlow = ai.defineFlow(
  {
    name: 'summarizeMarketNewsFlow',
    inputSchema: SummarizeMarketNewsInputSchema,
    outputSchema: SummarizeMarketNewsOutputSchema,
  },
  async input => {
    const {output} = await summarizeMarketNewsPrompt(input);
    return output!;
  }
);
