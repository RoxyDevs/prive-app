import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center group-data-[collapsible=icon]:-ml-1", className)}>
      <div className="absolute h-10 w-10 rounded-full bg-primary/20 blur-lg transition-all group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8"></div>
      <h1 className="font-headline text-3xl font-bold text-primary z-10 transition-all group-data-[collapsible=icon]:text-2xl">
        Priv<span className="text-primary/80">é</span>
      </h1>
    </div>
  );
}
