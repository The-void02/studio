'use server';

import { generateTradingIdeas, GenerateTradingIdeasOutput } from '@/ai/flows/generate-trading-ideas';

export async function getPrediction(asset: string): Promise<GenerateTradingIdeasOutput> {
  const marketConditions = `Generate trading ideas for ${asset}. The current market shows signs of moderate volatility with a slight bullish trend over the last week. Key technical indicators suggest a potential breakout. Recent news indicates new product announcements and positive earnings reports for tech stocks, while crypto markets are seeing increased institutional interest.`;
  
  const result = await generateTradingIdeas({
    marketConditions,
    tradingPreferences: `Focus on short-to-medium term opportunities for a retail trader with a moderate risk tolerance.`
  });
  
  return result;
}
