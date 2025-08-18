'use server';

/**
 * @fileOverview Predicts the next trade for a given asset and timeframe.
 *
 * - predictNextTrade - A function that predicts the next trade.
 */

import {ai} from '@/ai/genkit';
import {
  PredictNextTradeInputSchema,
  PredictNextTradeOutputSchema,
  type PredictNextTradeInput,
  type PredictNextTradeOutput,
} from '@/ai/schemas';


export async function predictNextTrade(input: PredictNextTradeInput): Promise<PredictNextTradeOutput> {
  return predictNextTradeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictNextTradePrompt',
  input: {schema: PredictNextTradeInputSchema},
  output: {schema: PredictNextTradeOutputSchema},
  prompt: `You are a sophisticated trading AI that predicts future market movements.
  
  Asset: {{{assetName}}}
  Timeframe: {{{timeframe}}}

  Provide a prediction for the asset's price movement over the next {{{timeframe}}}.
  Include a confidence score (0-1) and a suggested action (buy, sell, or hold).
  Base your prediction on current market sentiment, recent news, and technical analysis patterns. Be realistic and account for market volatility.`,
});

const predictNextTradeFlow = ai.defineFlow(
  {
    name: 'predictNextTradeFlow',
    inputSchema: PredictNextTradeInputSchema,
    outputSchema: PredictNextTradeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
