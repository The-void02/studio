'use server';

import {
  generateTradingIdeas,
} from '@/ai/flows/generate-trading-ideas';
import {
  predictNextTrade,
} from '@/ai/flows/predict-next-trade';
import { analyzeTradeScreenshot } from '@/ai/flows/analyze-trade-screenshot';

import type { GenerateTradingIdeasOutput } from '@/ai/schemas';
import type { PredictNextTradeInput, PredictNextTradeOutput, AnalyzeTradeScreenshotInput, AnalyzeTradeScreenshotOutput } from '@/ai/schemas';


export async function getTradingIdeas(
  asset: string
): Promise<GenerateTradingIdeasOutput> {
  const marketConditions = `Generate trading ideas for ${asset}. The current market shows signs of moderate volatility with a slight bullish trend over the last week. Key technical indicators suggest a potential breakout. Recent news indicates new product announcements and positive earnings reports for tech stocks, while crypto markets are seeing increased institutional interest.`;

  const result = await generateTradingIdeas({
    marketConditions,
    tradingPreferences: `Focus on short-to-medium term opportunities for a retail trader with a moderate risk tolerance.`,
  });

  return result;
}

export async function getNextTradePrediction(
  input: PredictNextTradeInput
): Promise<PredictNextTradeOutput> {
  const result = await predictNextTrade(input);
  return result;
}

export async function getScreenshotAnalysis(input: AnalyzeTradeScreenshotInput): Promise<AnalyzeTradeScreenshotOutput> {
    const result = await analyzeTradeScreenshot(input);
    return result;
}
