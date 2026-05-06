import { PROCESSES, Process } from "@/constants";
import { cn } from "@/lib/utils";
import type { ProcessId } from "@/lib/dssData";

interface ProcessSelectionProps {
  activeProcessId: ProcessId;
  onSelect: (id: ProcessId) => void;
}

export default function ProcessSelection({
  activeProcessId,
  onSelect,
}: ProcessSelectionProps) {
  return (
    <section id="process-selection" className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="max-w-xl">
          <h2 className="text-4xl font-heading font-bold text-foreground uppercase tracking-tight mb-4">
            Stage 01 // Process Selection
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Select the manufacturing phase for environmental auditing. Data
            models are calibrated to specific industrial textile outputs.
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-heading font-bold tracking-[0.2em] text-muted-foreground uppercase">
            Status: Configuration
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-muted border border-border/10">
        {PROCESSES.map((process: Process) => {
          const Icon = process.icon;
          const isActive = activeProcessId === process.id;

          return (
            <button
              key={process.id}
              onClick={() => onSelect(process.id)}
              className={cn(
                "relative group p-10 transition-all text-left border border-border/10",
                isActive
                  ? "bg-white border-2 border-primary z-10"
                  : "bg-white hover:bg-muted/50"
              )}
            >
              {isActive && (
                <div className="absolute top-4 right-4 flex items-center gap-1">
                  <span className="w-2 h-2 bg-primary animate-pulse" />
                  <span className="text-[10px] font-heading font-bold text-primary uppercase">
                    Active
                  </span>
                </div>
              )}
              <Icon
                className={cn(
                  "w-8 h-8 mb-6 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )}
              />
              <h3 className="font-heading font-bold text-lg uppercase tracking-tight">
                {process.name}
              </h3>
              <p className="text-muted-foreground text-xs mt-2 uppercase tracking-widest">
                {process.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
