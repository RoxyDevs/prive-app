"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Wand2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  getContentInsights,
  type ContentInsightsOutput,
} from "@/app/insights/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "./ui/separator";

const FormSchema = z.object({
  contentDescription: z
    .string()
    .min(10, {
      message: "Content description must be at least 10 characters.",
    })
    .max(500, {
      message: "Content description must not be longer than 500 characters.",
    }),
  engagementMetrics: z
    .string()
    .min(10, {
      message: "Engagement metrics must be at least 10 characters.",
    })
    .max(500, {
      message: "Engagement metrics must not be longer than 500 characters.",
    }),
  creatorGoals: z
    .string()
    .min(10, {
      message: "Creator goals must be at least 10 characters.",
    })
    .max(500, {
      message: "Creator goals must not be longer than 500 characters.",
    }),
});

export function InsightsGenerator() {
  const { toast } = useToast();
  const [result, setResult] = useState<ContentInsightsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      contentDescription: "",
      engagementMetrics: "",
      creatorGoals: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await getContentInsights(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: "Insights Generated",
        description: "Your personalized content analysis is ready.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error || "Failed to generate insights.",
      });
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="border-primary/20 border">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Analyze Your Content
          </CardTitle>
          <p className="text-muted-foreground">
            Fill in the details below to get AI-powered recommendations.
          </p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="contentDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I create artistic boudoir photos with a vintage aesthetic, targeting an audience that appreciates fine art and photography.'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe your content, style, and target audience.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="engagementMetrics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Engagement Metrics</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'My posts get around 1k likes, 50 comments. My stories have a 10% reply rate. View count is around 10k per video.'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide any stats you have: likes, comments, shares, views, etc.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="creatorGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I want to double my subscriber count in 3 months and increase my monthly income to $5,000.'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What are you trying to achieve? More subscribers, income,
                      or reach?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary/90 hover:bg-primary text-primary-foreground"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Wand2 />
                )}
                Get Insights
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {isLoading && (
          <Card className="flex items-center justify-center min-h-[400px]">
            <div className="text-center text-muted-foreground space-y-2">
                <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary"/>
                <p className="font-semibold">Analyzing your data...</p>
                <p className="text-sm">The AI is crafting your strategy.</p>
            </div>
          </Card>
        )}
        {!isLoading && !result && (
            <Card className="flex items-center justify-center min-h-[400px] border-dashed">
                <div className="text-center text-muted-foreground">
                    <Wand2 className="w-12 h-12 mx-auto text-primary/50"/>
                    <p className="mt-4 font-semibold">Your insights will appear here</p>
                    <p className="text-sm">Fill out the form to get started</p>
                </div>
            </Card>
        )}
        {result && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Your AI-Generated Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-primary">Engagement Analysis</h3>
                <p className="text-sm text-muted-foreground">{result.engagementAnalysis}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-primary">Income Prediction</h3>
                <p className="text-sm text-muted-foreground">{result.incomePrediction}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-primary">Content Suggestions</h3>
                <p className="text-sm text-muted-foreground">{result.contentSuggestions}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-primary">Collaboration Recommendations</h3>
                <p className="text-sm text-muted-foreground">{result.collaborationRecommendations}</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-primary">Optimal Posting Schedule</h3>
                <p className="text-sm text-muted-foreground">{result.optimalPostingSchedule}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
