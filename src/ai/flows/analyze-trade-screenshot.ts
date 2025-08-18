'use server';

/**
 * @fileOverview An AI agent that analyzes a user-submitted trade screenshot and provides insights.
 *
 * - analyzeTradeScreenshot - A function that handles the analysis of a trade screenshot.
 */

import {ai} from '@/ai/genkit';
import {
  AnalyzeTradeScreenshotInputSchema,
  AnalyzeTradeScreenshotOutputSchema,
  type AnalyzeTradeScreenshotInput,
  type AnalyzeTradeScreenshotOutput,
} from '@/ai/schemas';

export async function analyzeTradeScreenshot(
  input: AnalyzeTradeScreenshotInput
): Promise<AnalyzeTradeScreenshotOutput> {
  return analyzeTradeScreenshotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTradeScreenshotPrompt',
  input: {schema: AnalyzeTradeScreenshotInputSchema},
  output: {schema: AnalyzeTradeScreenshotOutputSchema},
  prompt: `You are an expert trading analyst who excels at interpreting trading charts and explaining them to beginners.
A user has uploaded a screenshot of their trade and has a question.

Your task is to analyze the screenshot and the user's description, then provide a clear, easy-to-understand analysis.

User's question/description: {{{description}}}
Trade Screenshot: {{media url=screenshotDataUri}}

Based on the image and description, provide the following:
1.  **Analysis Summary:** Give a brief, high-level summary of what you see in the screenshot. Identify the asset if possible.
2.  **Key Takeaways:** Create a list of the most important points. This could include identifying patterns, indicators, potential entry/exit points, or risks. Explain each point in simple terms.
3.  **Next Steps:** Based on your analysis, suggest what the user could look for next. This should be educational guidance, not direct financial advice. For example, "You could watch if the price breaks above the resistance line you've identified."

Your tone should be helpful, educational, and encouraging. Avoid complex jargon.
`,
});

const analyzeTradeScreenshotFlow = ai.defineFlow(
  {
    name: 'analyzeTradeScreenshotFlow',
    inputSchema: AnalyzeTradeScreenshotInputSchema,
    outputSchema: AnalyzeTradeScreenshotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
