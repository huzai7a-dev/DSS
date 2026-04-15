import { AuditData } from "@/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AuditInputProps {
  data: AuditData;
  onChange: (data: AuditData) => void;
  onCalculate: () => void;
}

export default function AuditInput({
  data,
  onChange,
  onCalculate,
}: AuditInputProps) {
  const handleChange = (field: keyof AuditData, value: string) => {
    onChange({ ...data, [field]: parseFloat(value) || 0 });
  };

  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      id="audit-input"
    >
      <div className="lg:col-span-4">
        <h2 className="text-4xl font-heading font-bold text-foreground uppercase tracking-tight mb-4">
          Stage 02 // Audit Input
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Input localized production metrics to calculate the real-time
          environmental footprint of the dyeing phase.
        </p>
        <div className="p-6 bg-muted border-l-4 border-primary">
          <p className="text-xs font-bold font-heading uppercase text-primary mb-2">
            Contextual Context
          </p>
          <p className="text-xs text-muted-foreground leading-tight">
            Industry benchmarks for dyeing suggest 1.07 kWh/kg energy intensity
            for synthetic blends.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 bg-white p-12 shadow-[0px_20px_40px_rgba(25,28,30,0.04)]">
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Material Amount (kg)
              </label>
              <Input
                type="number"
                value={data.materialAmount}
                onChange={(e) => handleChange("materialAmount", e.target.value)}
                className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Electricity (kWh)
              </label>
              <Input
                type="number"
                value={data.electricity_kwh}
                onChange={(e) => handleChange("electricity_kwh", e.target.value)}
                className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Steam (MJ)
              </label>
              <Input
                type="number"
                value={data.steam_mj}
                onChange={(e) => handleChange("steam_mj", e.target.value)}
                className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Chemical Amount (kg)
              </label>
              <Input
                type="number"
                value={data.chemicalAmount}
                onChange={(e) => handleChange("chemicalAmount", e.target.value)}
                className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Water Usage (L)
              </label>
              <Input
                type="number"
                value={data.waterUsage}
                onChange={(e) => handleChange("waterUsage", e.target.value)}
                className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
              />
            </div>
          </div>
          <div className="flex justify-end pt-6">
            <Button
              onClick={onCalculate}
              className="bg-primary text-primary-foreground px-12 py-6 font-heading font-bold uppercase tracking-[0.15em] hover:brightness-110 active:scale-95 transition-all h-auto"
            >
              Calculate Impact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
