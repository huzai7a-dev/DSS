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
        // Sensible default: pre-fill dyeing benchmark so Stage 2 isn’t empty on first load.
        setAuditInput((prev) => {
          const empty =
            prev.materials.length === 0 &&
            prev.energy.length === 0 &&
            prev.water.length === 0 &&
            prev.chemicals.length === 0;
          if (!empty) return prev;
          return data.benchmarks_by_process.dyeing;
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
    (processId: ProcessId) => {
      if (!dssData) return;
      const benchmark = dssData.benchmarks_by_process[processId];
      if (benchmark) setAuditInput(benchmark);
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
