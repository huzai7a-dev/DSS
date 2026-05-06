import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FootprintResults } from "@/lib/calculations";

export default function AuditInsights({ results }: { results: FootprintResults }) {
  if (!results) return null;

  const { primaryDriver, topRecommendations } = results;
  
  const highlightMap = {
    energy: "High Energy Intensity",
    water: "High Water-Related Footprint",
    chemical: "High Chemical Usage",
    material: "Material Optimization Required",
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
          {topRecommendations.length > 0 ? (
            <div className="space-y-2">
              {topRecommendations.map((rec) => (
                <p key={rec.title} className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  <span className="text-secondarySlate font-bold">{rec.title}</span>{" "}
                  saves{" "}
                  <span className="text-secondarySlate font-bold">
                    {rec.deltaKgCo2e.toFixed(1)} kg CO2e
                  </span>{" "}
                  (~{rec.improvementPercent.toFixed(1)}%) → projected total{" "}
                  <span className="text-secondarySlate font-bold">
                    {rec.projectedTotalKgCo2e.toFixed(1)}
                  </span>
                  .
                </p>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Add line items with defined alternatives in your DSS data to get ranked recommendations.
            </p>
          )}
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
