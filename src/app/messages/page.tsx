import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-headline font-bold">Messages</h1>
      <p className="text-muted-foreground">
        Your private conversations live here.
      </p>
      <div className="mt-8 flex items-center justify-center">
        <Card className="w-full max-w-md text-center border-dashed">
            <CardHeader>
                <MessageCircle className="w-16 h-16 mx-auto text-primary/50" />
            </CardHeader>
            <CardContent>
                <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
                <p className="text-muted-foreground mt-2">A fully-featured, secure messaging experience is on its way.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
