import { useState, useCallback } from 'react';
import { AuditData, INITIAL_AUDIT_DATA } from '@/constants';
import { calculateFootprint } from '@/lib/calculations';
import { TEXTILE_PROCESS_DATA } from '@/data';

export function useAuditLogic() {
  const [auditData, setAuditData] = useState<AuditData>(INITIAL_AUDIT_DATA);
  const [results, setResults] = useState<ReturnType<typeof calculateFootprint> | null>(null);

  const applyBenchmark = useCallback((processId: string) => {
    const benchmark = (TEXTILE_PROCESS_DATA as any)[processId];
    if (benchmark) {
      setAuditData(prev => ({
        ...prev,
        electricity_kwh: benchmark.electricity_kwh,
        steam_mj: benchmark.steam_mj,
        chemicalAmount: benchmark.chemicals_kg,
        waterUsage: benchmark.water_l,
      }));
    }
  }, []);

  const runCalculation = useCallback(() => {
    const calc = calculateFootprint(auditData);
    setResults(calc);
  }, [auditData]);

  return {
    auditData,
    setAuditData,
    applyBenchmark,
    runCalculation,
    results
  };
}
