import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function MonetizationPage() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-headline font-bold">Monetization</h1>
      <p className="text-muted-foreground">
        Track your earnings, subscriptions, and tips.
      </p>
      <div className="mt-8 flex items-center justify-center">
        <Card className="w-full max-w-md text-center border-dashed">
            <CardHeader>
                <Wallet className="w-16 h-16 mx-auto text-primary/50" />
            </CardHeader>
            <CardContent>
                <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
                <p className="text-muted-foreground mt-2">Powerful tools to manage your income are being developed.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
