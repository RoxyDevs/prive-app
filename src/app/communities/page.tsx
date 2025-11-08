import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function CommunitiesPage() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-headline font-bold">Communities</h1>
      <p className="text-muted-foreground">
        Find your niche and connect with others.
      </p>
      <div className="mt-8 flex items-center justify-center">
        <Card className="w-full max-w-md text-center border-dashed">
            <CardHeader>
                <Users className="w-16 h-16 mx-auto text-primary/50" />
            </CardHeader>
            <CardContent>
                <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
                <p className="text-muted-foreground mt-2">We're building dedicated spaces for creators and fans to connect. Stay tuned!</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
