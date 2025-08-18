/**
 * @fileOverview Schemas and types for AI flows.
 */

import {z} from 'zod';

// Schema for generate-trading-ideas flow
export const GenerateTradingIdeasInputSchema = z.object({
  marketConditions: z
    .string()
    .describe('Description of the current market conditions.'),
  tradingPreferences: z
    .string()
    .optional()
    .describe('Optional: Specific trading preferences of the user.'),
});
export type GenerateTradingIdeasInput = z.infer<
  typeof GenerateTradingIdeasInputSchema
>;

export const GenerateTradingIdeasOutputSchema = z.object({
  tradingIdeas: z.array(z.string()).describe('An array of trading ideas.'),
  explanation: z
    .string()
    .describe('Explanation of why these trading ideas were generated.'),
});
export type GenerateTradingIdeasOutput = z.infer<
  typeof GenerateTradingIdeasOutputSchema
>;

// Schema for predict-next-trade flow
export const PredictNextTradeInputSchema = z.object({
  assetName: z
    .string()
    .describe('The name of the asset (e.g., BTC, ETH, AAPL).'),
  timeframe: z
    .enum(['minute', 'hour', 'week'])
    .describe('The timeframe for the prediction.'),
});
export type PredictNextTradeInput = z.infer<typeof PredictNextTradeInputSchema>;

export const PredictNextTradeOutputSchema = z.object({
  prediction: z
    .string()
    .describe(
      "A detailed prediction of the asset's movement in the given timeframe."
    ),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence level of the prediction, from 0 to 1.'),
  suggestedAction: z
    .enum(['buy', 'sell', 'hold'])
    .describe('The suggested trading action based on the prediction.'),
  chartData: z
    .array(
      z.object({
        time: z.string().describe('The time label for the data point.'),
        price: z.number().describe('The predicted price at that time.'),
      })
    )
    .describe(
      'An array of data points for visualizing the prediction in a chart.'
    ),
});
export type PredictNextTradeOutput = z.infer<
  typeof PredictNextTradeOutputSchema
>;

// Schema for summarize-market-news flow
export const SummarizeMarketNewsInputSchema = z.object({
  assetName: z
    .string()
    .describe('The name of the asset (e.g., BTC, ETH, AAPL).'),
  newsSummary: z
    .string()
    .describe('A summary of recent market news related to the asset.'),
});
export type SummarizeMarketNewsInput = z.infer<
  typeof SummarizeMarketNewsInputSchema
>;

export const SummarizeMarketNewsOutputSchema = z.object({
  factors: z
    .string()
    .describe(
      'A summary of the potential factors impacting the asset, based on the news.'
    ),
});
export type SummarizeMarketNewsOutput = z.infer<
  typeof SummarizeMarketNewsOutputSchema
>;

// Schema for analyze-trade-screenshot flow
export const AnalyzeTradeScreenshotInputSchema = z.object({
  screenshotDataUri: z
    .string()
    .describe(
      "A screenshot of a trade, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z
    .string()
    .describe(
      'A user-provided description or question about the screenshot.'
    ),
});
export type AnalyzeTradeScreenshotInput = z.infer<
  typeof AnalyzeTradeScreenshotInputSchema
>;

export const AnalyzeTradeScreenshotOutputSchema = z.object({
  analysisSummary: z
    .string()
    .describe('A high-level summary of the trade analysis.'),
  keyTakeaways: z
    .array(z.string())
    .describe('A list of the most important takeaways and actionable advice.'),
  nextSteps: z
    .string()
    .describe(
      'Suggested next steps or things to watch out for, explained simply.'
    ),
});
export type AnalyzeTradeScreenshotOutput = z.infer<
  typeof AnalyzeTradeScreenshotOutputSchema
>;
