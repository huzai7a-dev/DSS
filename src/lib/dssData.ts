export type ProcessId =
  | "fiber_production"
  | "spinning"
  | "knitting"
  | "dyeing"
  | "finishing"
  | "garment_manufacturing"
  | "packaging_distribution";

/** Energy line: kWh for electricity, MJ for thermal steam per requirements Σ(Ei × EF_i). */
export type EnergyUnit = "kWh" | "MJ";

export type MaterialType = {
  id: string;
  name: string;
  ef_kgco2_per_kg: number;
  alternatives: string[];
};

export type EnergySource = {
  id: string;
  name: string;
  unit: EnergyUnit;
  ef_kgco2_per_unit: number;
  alternatives: string[];
};

/** Water footprint: WF = Σ(liters × EF_water) — EF in kg CO2e per liter (supply + treatment + optional heat proxy). */
export type WaterScenario = {
  id: string;
  name: string;
  unit: "L";
  ef_kgco2_per_unit: number;
  alternatives: string[];
};

export type ChemicalType = {
  id: string;
  name: string;
  ef_kgco2_per_kg: number;
  alternatives: string[];
};

export type MaterialLineItem = {
  typeId: string;
  quantityKg: number;
};

export type EnergyLineItem = {
  sourceId: string;
  amount: number;
};

export type WaterLineItem = {
  scenarioId: string;
  liters: number;
};

export type ChemicalLineItem = {
  typeId: string;
  quantityKg: number;
};

/** Stage 2 audit input aligned with requirements: materials, energy, water, chemicals (each may have multiple rows). */
export type AuditInput = {
  materials: MaterialLineItem[];
  energy: EnergyLineItem[];
  water: WaterLineItem[];
  chemicals: ChemicalLineItem[];
};

export type DssData = {
  version: number;
  processes: { id: ProcessId; name: string }[];
  materials: MaterialType[];
  energy_sources: EnergySource[];
  water_scenarios: WaterScenario[];
  chemicals: ChemicalType[];
  weights: { material: number; energy: number; water: number; chemical: number };
  industry_ranges: {
    material_kgco2: { min: number; max: number };
    energy_kgco2: { min: number; max: number };
    water_kgco2: { min: number; max: number };
    chemical_kgco2: { min: number; max: number };
    total_kgco2: { min: number; max: number };
  };
  benchmarks_by_process: Record<ProcessId, AuditInput>;
};

const DEFAULT_DATA_URL = "/dss-data.json";

function isFiniteNumber(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

function clampNonNegative(n: number) {
  return n < 0 ? 0 : n;
}

export function sanitizeAuditInput(input: AuditInput): AuditInput {
  return {
    materials: (input.materials ?? []).map((m) => ({
      typeId: String(m.typeId ?? ""),
      quantityKg: clampNonNegative(Number(m.quantityKg ?? 0)),
    })),
    energy: (input.energy ?? []).map((e) => ({
      sourceId: String(e.sourceId ?? ""),
      amount: clampNonNegative(Number(e.amount ?? 0)),
    })),
    water: (input.water ?? []).map((w) => ({
      scenarioId: String(w.scenarioId ?? ""),
      liters: clampNonNegative(Number(w.liters ?? 0)),
    })),
    chemicals: (input.chemicals ?? []).map((c) => ({
      typeId: String(c.typeId ?? ""),
      quantityKg: clampNonNegative(Number(c.quantityKg ?? 0)),
    })),
  };
}

function isValidDssDataShape(data: any): data is DssData {
  return (
    data &&
    isFiniteNumber(data.version) &&
    Array.isArray(data.processes) &&
    Array.isArray(data.materials) &&
    Array.isArray(data.energy_sources) &&
    Array.isArray(data.water_scenarios) &&
    Array.isArray(data.chemicals) &&
    data.weights &&
    data.industry_ranges &&
    data.benchmarks_by_process
  );
}

export async function loadDssData(url: string = DEFAULT_DATA_URL): Promise<DssData> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load DSS data: ${res.status}`);
  }

  const raw = await res.json();
  if (!isValidDssDataShape(raw)) {
    throw new Error("Invalid DSS data shape");
  }

  const benchmarks = {} as DssData["benchmarks_by_process"];
  for (const p of raw.processes as { id: ProcessId }[]) {
    const b = raw.benchmarks_by_process?.[p.id];
    benchmarks[p.id] = sanitizeAuditInput(
      b ?? { materials: [], energy: [], water: [], chemicals: [] }
    );
  }

  return {
    ...raw,
    benchmarks_by_process: benchmarks,
  };
}
