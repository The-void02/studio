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

export async function predictNextTrade(
  input: PredictNextTradeInput
): Promise<PredictNextTradeOutput> {
  return predictNextTradeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictNextTradePrompt',
  input: {schema: PredictNextTradeInputSchema},
  output: {schema: PredictNextTradeOutputSchema},
  prompt: `You are a sophisticated trading AI that predicts future market movements and explains them to people new to trading.
  
  Asset: {{{assetName}}}
  Timeframe: {{{timeframe}}}

  Provide a prediction for the asset's price movement over the next {{{timeframe}}}.
  The prediction should be a simple, one-sentence explanation of what might happen to the asset's price.
  Include a confidence score (0-1) and a suggested action (buy, sell, or hold).
  Explain the suggested action in simple terms (e.g., for "buy", say something like "This could be a good time to buy if you believe the price will go up").
  Base your prediction on current market sentiment, recent news, and technical analysis patterns. Be realistic and account for market volatility.
  
  Generate a series of 10 data points for a chart representing the predicted price movement over the timeframe.
  The 'time' field should be a label for the point in time (e.g., '10m', '2h', 'Day 3').
  The 'price' field should be a predicted price point. The price points should reflect the overall 'prediction' and 'suggestedAction'.
  `,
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
