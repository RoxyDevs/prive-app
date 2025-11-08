'use server';

/**
 * @fileOverview An AI-powered content insights flow for creators.
 *
 * - getContentInsights - A function that analyzes content engagement, predicts income, and suggests improvements.
 * - ContentInsightsInput - The input type for the getContentInsights function.
 * - ContentInsightsOutput - The return type for the getContentInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentInsightsInputSchema = z.object({
  contentDescription: z
    .string()
    .describe('Description of the creator\'s content, including topic, style, and target audience.'),
  engagementMetrics: z
    .string()
    .describe('Metrics about content engagement, such as likes, comments, shares, and views.'),
  creatorGoals: z
    .string()
    .describe('The creator\'s goals, such as increasing subscribers, boosting income, or expanding reach.'),
});
export type ContentInsightsInput = z.infer<typeof ContentInsightsInputSchema>;

const ContentInsightsOutputSchema = z.object({
  engagementAnalysis: z.string().describe('Analysis of content engagement and performance.'),
  incomePrediction: z.string().describe('Prediction of potential income based on current trends.'),
  contentSuggestions: z.string().describe('Suggestions for content improvement, including topics, formats, and style.'),
  collaborationRecommendations: z
    .string()
    .describe('Recommendations for potential collaborations with other creators.'),
  optimalPostingSchedule: z
    .string()
    .describe('Recommended posting schedule based on audience activity patterns.'),
});
export type ContentInsightsOutput = z.infer<typeof ContentInsightsOutputSchema>;

export async function getContentInsights(input: ContentInsightsInput): Promise<ContentInsightsOutput> {
  return contentInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentInsightsPrompt',
  input: {schema: ContentInsightsInputSchema},
  output: {schema: ContentInsightsOutputSchema},
  prompt: `You are an AI-powered social media strategist specializing in content optimization for adult content creators.

You will analyze the creator's content description, engagement metrics, and goals to provide actionable insights and recommendations.

Content Description: {{{contentDescription}}}
Engagement Metrics: {{{engagementMetrics}}}
Creator Goals: {{{creatorGoals}}}

Based on this information, provide the following:

*   Engagement Analysis: Analyze the content's engagement and performance, highlighting strengths and weaknesses.
*   Income Prediction: Predict the potential income based on current trends and engagement.
*   Content Suggestions: Suggest specific improvements to content, including topics, formats, and style.
*   Collaboration Recommendations: Recommend potential collaborations with other creators in relevant niches.
*   Optimal Posting Schedule: Determine the best posting schedule to maximize audience reach and engagement.`,
});

const contentInsightsFlow = ai.defineFlow(
  {
    name: 'contentInsightsFlow',
    inputSchema: ContentInsightsInputSchema,
    outputSchema: ContentInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
