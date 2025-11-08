"use server";
import {
  getContentInsights as contentInsightsFlow,
  type ContentInsightsInput,
  type ContentInsightsOutput,
} from "@/ai/flows/content-insights-with-ai";

export { type ContentInsightsOutput };

export async function getContentInsights(
  input: ContentInsightsInput
): Promise<{
  success: boolean;
  data?: ContentInsightsOutput;
  error?: string;
}> {
  try {
    const result = await contentInsightsFlow(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting content insights:", error);
    return { success: false, error: "An unexpected error occurred." };
  }
}
