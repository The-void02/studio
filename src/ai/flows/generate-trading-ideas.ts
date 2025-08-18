'use server';

/**
 * @fileOverview An AI agent that generates trading ideas based on current market conditions and trends.
 *
 * - generateTradingIdeas - A function that handles the generation of trading ideas.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateTradingIdeasInputSchema,
  GenerateTradingIdeasOutputSchema,
  type GenerateTradingIdeasInput,
  type GenerateTradingIdeasOutput,
} from '@/ai/schemas';

export async function generateTradingIdeas(
  input: GenerateTradingIdeasInput
): Promise<GenerateTradingIdeasOutput> {
  return generateTradingIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTradingIdeasPrompt',
  input: {schema: GenerateTradingIdeasInputSchema},
  output: {schema: GenerateTradingIdeasOutputSchema},
  prompt: `You are an expert trading analyst who is great at explaining complex topics to beginners.
Based on the current market conditions, generate a list of trading ideas.
Your tone should be educational and encouraging, not prescriptive. Avoid jargon where possible, or explain it simply.

Market Conditions: {{{marketConditions}}}

{{#if tradingPreferences}}
Trading Preferences: {{{tradingPreferences}}}
{{/if}}

Format your response as a numbered list of trading ideas.
For each idea, explain what it is, why you are suggesting it based on the market conditions, and what a beginner should look out for.
Then, provide a simple, one-sentence summary for why these ideas were generated overall.
`,
});

const generateTradingIdeasFlow = ai.defineFlow(
  {
    name: 'generateTradingIdeasFlow',
    inputSchema: GenerateTradingIdeasInputSchema,
    outputSchema: GenerateTradingIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
