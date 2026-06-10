import { useCallback, useEffect, useMemo, useState } from "react";
import type { AuditInput, DssData, ProcessId } from "@/lib/dssData";
import { loadDssData } from "@/lib/dssData";
import { calculateFootprint, type FootprintResults } from "@/lib/calculations";

export function useAuditLogic() {
  const [dssData, setDssData] = useState<DssData | null>(null);
  const [dssError, setDssError] = useState<string | null>(null);

  const [auditInput, setAuditInput] = useState<AuditInput>({
    materials: [],
    energy: [],
    water: [],
    chemicals: [],
  });

  const [results, setResults] = useState<FootprintResults | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadDssData()
      .then((data) => {
        if (cancelled) return;
        setDssData(data);
        setDssError(null);
        // Pre-fill the dyeing benchmark with zeroed values so Stage 2 starts at 0 on first load.
        setAuditInput((prev) => {
          const empty =
            prev.materials.length === 0 &&
            prev.energy.length === 0 &&
            prev.water.length === 0 &&
            prev.chemicals.length === 0;
          if (!empty) return prev;
          const dyeing = data.benchmarks_by_process.dyeing;
          return {
            materials: dyeing.materials.map((m) => ({ ...m, quantityKg: 0 })),
            energy: dyeing.energy.map((e) => ({ ...e, amount: 0 })),
            water: dyeing.water.map((w) => ({ ...w, liters: 0 })),
            chemicals: dyeing.chemicals.map((c) => ({ ...c, quantityKg: 0 })),
          };
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setDssError(err instanceof Error ? err.message : "Failed to load DSS data");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const processes = useMemo(() => dssData?.processes ?? [], [dssData]);

  const applyBenchmark = useCallback(
    (processId: ProcessId, options?: { zeroed?: boolean }) => {
      if (!dssData) return;
      const benchmark = dssData.benchmarks_by_process[processId];
      if (benchmark) {
        if (options?.zeroed) {
          setAuditInput({
            materials: benchmark.materials.map((m) => ({ ...m, quantityKg: 0 })),
            energy: benchmark.energy.map((e) => ({ ...e, amount: 0 })),
            water: benchmark.water.map((w) => ({ ...w, liters: 0 })),
            chemicals: benchmark.chemicals.map((c) => ({ ...c, quantityKg: 0 })),
          });
        } else {
          setAuditInput(benchmark);
        }
      }
    },
    [dssData]
  );

  const runCalculation = useCallback(() => {
    if (!dssData) return;
    const calc = calculateFootprint(auditInput, dssData);
    setResults(calc);
  }, [auditInput, dssData]);

  return {
    dssData,
    dssError,
    processes,
    auditInput,
    setAuditInput,
    applyBenchmark,
    runCalculation,
    results,
  };
}
