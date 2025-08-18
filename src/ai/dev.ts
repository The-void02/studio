import { config } from 'dotenv';
config();

import '@/ai/flows/generate-trading-ideas.ts';
import '@/ai/flows/summarize-market-news.ts';
import '@/ai/flows/predict-next-trade.ts';
import '@/ai/flows/analyze-trade-screenshot.ts';
