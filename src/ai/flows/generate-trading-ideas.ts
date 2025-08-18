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
  prompt: `You are an expert trading analyst. Based on the current market conditions, generate a list of trading ideas.

Market Conditions: {{{marketConditions}}}

{{#if tradingPreferences}}
Trading Preferences: {{{tradingPreferences}}}
{{/if}}

Format your response as a numbered list of trading ideas, followed by a brief explanation of why these ideas were generated.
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
