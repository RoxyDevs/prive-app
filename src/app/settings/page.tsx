import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-headline font-bold">Settings</h1>
      <p className="text-muted-foreground">
        Customize your profile, privacy, and experience.
      </p>
      <div className="mt-8 flex items-center justify-center">
        <Card className="w-full max-w-md text-center border-dashed">
            <CardHeader>
                <Settings className="w-16 h-16 mx-auto text-primary/50" />
            </CardHeader>
            <CardContent>
                <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
                <p className="text-muted-foreground mt-2">Fine-tune your Privé experience with upcoming settings and controls.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
