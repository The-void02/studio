'use server';

/**
 * @fileOverview An AI agent that generates trading ideas based on current market conditions and trends.
 *
 * - generateTradingIdeas - A function that handles the generation of trading ideas.
 * - GenerateTradingIdeasInput - The input type for the generateTradingIdeas function.
 * - GenerateTradingIdeasOutput - The return type for the generateTradingIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTradingIdeasInputSchema = z.object({
  marketConditions: z
    .string()
    .describe('Description of the current market conditions.'),
  tradingPreferences: z
    .string()
    .optional()
    .describe('Optional: Specific trading preferences of the user.'),
});
export type GenerateTradingIdeasInput = z.infer<typeof GenerateTradingIdeasInputSchema>;

const GenerateTradingIdeasOutputSchema = z.object({
  tradingIdeas: z.array(z.string()).describe('An array of trading ideas.'),
  explanation: z
    .string()
    .describe('Explanation of why these trading ideas were generated.'),
});
export type GenerateTradingIdeasOutput = z.infer<typeof GenerateTradingIdeasOutputSchema>;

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
