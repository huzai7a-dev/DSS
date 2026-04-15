import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuditInsights({ results }: { results: any }) {
  if (!results || !results.suggestions) return null;

  const { primaryDriver, suggestions } = results;
  
  const highlightMap = {
    energy: "High Energy Intensity",
    chemical: "High Chemical Usage",
    material: "Material Optimization Required"
  };

  return (
    <div className="bg-white/80 backdrop-blur-2xl p-10 border border-primary/20 flex flex-col md:flex-row gap-8 items-center">
      <div className="bg-primary/10 p-6">
        <Lightbulb className="w-10 h-10 text-primary" />
      </div>
      <div className="flex-grow">
        <h4 className="font-heading font-bold uppercase text-lg tracking-tight mb-2 text-secondarySlate">
          Industrial Optimization AI Recommendation
        </h4>
        <div className="space-y-1">
          <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-primary mb-1">
            Driver: {highlightMap[primaryDriver as keyof typeof highlightMap]}
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
             We suggest implementing: <span className="text-secondarySlate font-bold">{suggestions.join(" or ")}</span>.
          </p>
        </div>
      </div>
      <Button
        variant="outline"
        className="shrink-0 border-2 border-primary text-primary px-8 py-6 font-heading font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all h-auto"
      >
        Implement Advice
      </Button>
    </div>
  );
}
