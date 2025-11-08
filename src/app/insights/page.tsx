import { InsightsGenerator } from "@/components/insights-generator";

export default function InsightsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary">AI Content Insights</h1>
        <p className="text-muted-foreground mt-1">
          Your personal AI strategist. Get data-driven advice to grow your audience and income.
        </p>
      </div>
      <InsightsGenerator />
    </div>
  );
}
