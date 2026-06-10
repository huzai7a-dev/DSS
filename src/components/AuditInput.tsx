import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AuditInput as AuditInputModel, DssData, ProcessId } from "@/lib/dssData";

interface AuditInputProps {
  dssData: DssData;
  data: AuditInputModel;
  onChange: (data: AuditInputModel) => void;
  onCalculate: () => void;
  activeProcessId: ProcessId;
  onLoadBenchmark: () => void;
}

export default function AuditInput({
  dssData,
  data,
  onChange,
  onCalculate,
  activeProcessId,
  onLoadBenchmark,
}: AuditInputProps) {
  const updateMaterial = (idx: number, patch: Partial<AuditInputModel["materials"][number]>) => {
    const next = data.materials.map((m, i) => (i === idx ? { ...m, ...patch } : m));
    onChange({ ...data, materials: next });
  };

  const addMaterial = () => {
    const defaultTypeId = dssData.materials[0]?.id ?? "";
    onChange({
      ...data,
      materials: [...data.materials, { typeId: defaultTypeId, quantityKg: 0 }],
    });
  };

  const removeMaterial = (idx: number) => {
    onChange({ ...data, materials: data.materials.filter((_, i) => i !== idx) });
  };

  const updateEnergy = (idx: number, patch: Partial<AuditInputModel["energy"][number]>) => {
    const next = data.energy.map((e, i) => (i === idx ? { ...e, ...patch } : e));
    onChange({ ...data, energy: next });
  };

  const addEnergy = () => {
    const defaultSourceId = dssData.energy_sources[0]?.id ?? "";
    onChange({
      ...data,
      energy: [...data.energy, { sourceId: defaultSourceId, amount: 0 }],
    });
  };

  const removeEnergy = (idx: number) => {
    onChange({ ...data, energy: data.energy.filter((_, i) => i !== idx) });
  };

  const updateWater = (idx: number, patch: Partial<AuditInputModel["water"][number]>) => {
    const next = data.water.map((w, i) => (i === idx ? { ...w, ...patch } : w));
    onChange({ ...data, water: next });
  };

  const addWater = () => {
    const defaultId = dssData.water_scenarios[0]?.id ?? "";
    onChange({
      ...data,
      water: [...data.water, { scenarioId: defaultId, liters: 0 }],
    });
  };

  const removeWater = (idx: number) => {
    onChange({ ...data, water: data.water.filter((_, i) => i !== idx) });
  };

  const updateChemical = (idx: number, patch: Partial<AuditInputModel["chemicals"][number]>) => {
    const next = data.chemicals.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    onChange({ ...data, chemicals: next });
  };

  const addChemical = () => {
    const defaultTypeId = dssData.chemicals[0]?.id ?? "";
    onChange({
      ...data,
      chemicals: [...data.chemicals, { typeId: defaultTypeId, quantityKg: 0 }],
    });
  };

  const removeChemical = (idx: number) => {
    onChange({ ...data, chemicals: data.chemicals.filter((_, i) => i !== idx) });
  };

  const activeProcessName = dssData.processes.find((p) => p.id === activeProcessId)?.name ?? "Selected Process";

  const clearForm = () => {
    onChange({
      materials: [],
      energy: [],
      water: [],
      chemicals: [],
    });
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
          Enter your <strong>current</strong> inputs per the DSS model: material types
          and quantities, energy (electricity in kWh and/or thermal in MJ), water volume
          and scenario, and chemical types and quantities. Each category supports multiple
          rows (Σ formulas).
        </p>

        <div className="space-y-3 mb-8">
          <Button 
            variant="outline" 
            className="w-full justify-start text-xs font-bold font-heading uppercase tracking-wider h-11 border-primary/30 hover:border-primary text-primary hover:bg-primary/5 transition-all"
            onClick={onLoadBenchmark}
          >
            ⚡ Load {activeProcessName} Benchmark
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-xs font-bold font-heading uppercase tracking-wider h-11 text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all"
            onClick={clearForm}
          >
            🗑️ Clear Form
          </Button>
        </div>
        {/* <div className="p-6 bg-muted border-l-4 border-primary">
          <p className="text-xs font-bold font-heading uppercase text-primary mb-2">
            Formulas
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            MF = Σ(M×EF<sub>m</sub>), EF = Σ(E×EF<sub>e</sub>), WF = Σ(W×EF<sub>w</sub>),
            CF = Σ(C×EF<sub>c</sub>), Total = MF+EF+WF+CF.
          </p>
        </div> */}
      </div>

      <div className="lg:col-span-8 bg-white p-12 shadow-[0px_20px_40px_rgba(25,28,30,0.04)]">
        <div className="space-y-12">
          {/* Materials */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-heading font-bold uppercase tracking-widest text-xs text-muted-foreground">
                Materials
              </h3>
              <Button variant="outline" onClick={addMaterial}>
                Add material
              </Button>
            </div>

            <div className="space-y-4">
              {data.materials.map((m, idx) => (
                <div key={`${m.typeId}-${idx}`} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-7 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Material type
                    </label>
                    <select
                      value={m.typeId}
                      onChange={(e) => updateMaterial(idx, { typeId: e.target.value })}
                      className="w-full h-12 border border-border bg-transparent px-3 text-sm"
                    >
                      {dssData.materials.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Quantity (kg)
                    </label>
                    <Input
                      type="number"
                      value={m.quantityKg}
                      onChange={(e) => updateMaterial(idx, { quantityKg: parseFloat(e.target.value) || 0 })}
                      className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
                    />
                  </div>
                  <div className="md:col-span-1 flex md:justify-end">
                    <Button variant="outline" onClick={() => removeMaterial(idx)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
              {data.materials.length === 0 && (
                <p className="text-xs text-muted-foreground">Add at least one material line item.</p>
              )}
            </div>
          </div>

          {/* Energy: electricity (kWh) and thermal (MJ) — Σ(E_i × EF_i) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-heading font-bold uppercase tracking-widest text-xs text-muted-foreground">
                Electricity &amp; thermal energy
              </h3>
              <Button variant="outline" onClick={addEnergy}>
                Add energy line
              </Button>
            </div>

            <div className="space-y-4">
              {data.energy.map((e, idx) => {
                const src = dssData.energy_sources.find((s) => s.id === e.sourceId);
                const unit = src?.unit ?? "kWh";
                return (
                <div key={`${e.sourceId}-${idx}`} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-7 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Energy source
                    </label>
                    <select
                      value={e.sourceId}
                      onChange={(ev) => updateEnergy(idx, { sourceId: ev.target.value })}
                      className="w-full h-12 border border-border bg-transparent px-3 text-sm"
                    >
                      {dssData.energy_sources.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name} ({opt.unit})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Amount ({unit})
                    </label>
                    <Input
                      type="number"
                      value={e.amount}
                      onChange={(ev) => updateEnergy(idx, { amount: parseFloat(ev.target.value) || 0 })}
                      className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
                    />
                  </div>
                  <div className="md:col-span-1 flex md:justify-end">
                    <Button variant="outline" onClick={() => removeEnergy(idx)}>
                      Remove
                    </Button>
                  </div>
                </div>
                );
              })}
              {data.energy.length === 0 && (
                <p className="text-xs text-muted-foreground">Add at least one energy line item.</p>
              )}
            </div>
          </div>

          {/* Water — Σ(liters × EF_water) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-heading font-bold uppercase tracking-widest text-xs text-muted-foreground">
                Water
              </h3>
              <Button variant="outline" onClick={addWater}>
                Add water line
              </Button>
            </div>
            <div className="space-y-4">
              {data.water.map((w, idx) => (
                <div key={`${w.scenarioId}-${idx}`} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-7 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Water scenario (supply / treatment / heat)
                    </label>
                    <select
                      value={w.scenarioId}
                      onChange={(ev) => updateWater(idx, { scenarioId: ev.target.value })}
                      className="w-full h-12 border border-border bg-transparent px-3 text-sm"
                    >
                      {dssData.water_scenarios.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Volume (L)
                    </label>
                    <Input
                      type="number"
                      value={w.liters}
                      onChange={(ev) => updateWater(idx, { liters: parseFloat(ev.target.value) || 0 })}
                      className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
                    />
                  </div>
                  <div className="md:col-span-1 flex md:justify-end">
                    <Button variant="outline" onClick={() => removeWater(idx)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
              {data.water.length === 0 && (
                <p className="text-xs text-muted-foreground">
                  Add water if this process uses significant freshwater (e.g. dyeing, finishing).
                </p>
              )}
            </div>
          </div>

          {/* Chemicals */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-heading font-bold uppercase tracking-widest text-xs text-muted-foreground">
                Chemicals &amp; process chemistry
              </h3>
              <Button variant="outline" onClick={addChemical}>
                Add chemical
              </Button>
            </div>

            <div className="space-y-4">
              {data.chemicals.map((c, idx) => (
                <div key={`${c.typeId}-${idx}`} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-7 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Chemical type
                    </label>
                    <select
                      value={c.typeId}
                      onChange={(e) => updateChemical(idx, { typeId: e.target.value })}
                      className="w-full h-12 border border-border bg-transparent px-3 text-sm"
                    >
                      {dssData.chemicals.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Quantity (kg)
                    </label>
                    <Input
                      type="number"
                      value={c.quantityKg}
                      onChange={(e) => updateChemical(idx, { quantityKg: parseFloat(e.target.value) || 0 })}
                      className="bg-transparent border-0 border-b-2 border-border focus-visible:border-primary focus-visible:ring-0 text-xl font-heading p-0 pb-2 h-auto"
                    />
                  </div>
                  <div className="md:col-span-1 flex md:justify-end">
                    <Button variant="outline" onClick={() => removeChemical(idx)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
              {data.chemicals.length === 0 && (
                <p className="text-xs text-muted-foreground">Add at least one chemical line item.</p>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-2">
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
