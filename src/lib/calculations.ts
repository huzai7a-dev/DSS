import type {
  AuditInput,
  DssData,
  MaterialType,
  ChemicalType,
  EnergySource,
  WaterScenario,
} from "@/lib/dssData";

/** MF, EF, WF, CF and Total = MF + EF + WF + CF (requirements + water term from system diagram). */
export type FootprintBreakdown = {
  mf: number;
  ef: number;
  wf: number;
  cf: number;
  total: number;
};

export type Normalized = {
  material: number;
  energy: number;
  water: number;
  chemical: number;
  total: number;
};

export type Recommendation = {
  category: "material" | "energy" | "water" | "chemical";
  title: string;
  change: {
    fromId: string;
    toId: string;
    quantity: number;
    unit: string;
  };
  deltaKgCo2e: number;
  improvementPercent: number;
  projectedTotalKgCo2e: number;
};

export type FootprintResults = {
  current: FootprintBreakdown;
  alt: FootprintBreakdown;
  improvementPercent: number;
  score: number;
  normalized: Normalized;
  primaryDriver: "material" | "energy" | "water" | "chemical";
  topRecommendations: Recommendation[];
};

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function safeDiv(n: number, d: number) {
  return d === 0 ? 0 : n / d;
}

function normalize(value: number, min: number, max: number) {
  if (max <= min) return 0;
  return clamp01((value - min) / (max - min));
}

function indexById<T extends { id: string }>(items: T[]) {
  const map = new Map<string, T>();
  for (const it of items) map.set(it.id, it);
  return map;
}

function altIdCandidates(item: { alternatives: string[] } | undefined) {
  return item?.alternatives ?? [];
}

function computeCurrentBreakdown(input: AuditInput, dss: DssData): FootprintBreakdown {
  const materialsById = indexById<MaterialType>(dss.materials);
  const energyById = indexById<EnergySource>(dss.energy_sources);
  const waterById = indexById<WaterScenario>(dss.water_scenarios);
  const chemicalsById = indexById<ChemicalType>(dss.chemicals);

  let mf = 0;
  for (const line of input.materials) {
    const type = materialsById.get(line.typeId);
    if (!type) continue;
    mf += (line.quantityKg || 0) * type.ef_kgco2_per_kg;
  }

  let ef = 0;
  for (const line of input.energy) {
    const src = energyById.get(line.sourceId);
    if (!src) continue;
    ef += (line.amount || 0) * src.ef_kgco2_per_unit;
  }

  let wf = 0;
  for (const line of input.water) {
    const sc = waterById.get(line.scenarioId);
    if (!sc) continue;
    wf += (line.liters || 0) * sc.ef_kgco2_per_unit;
  }

  let cf = 0;
  for (const line of input.chemicals) {
    const type = chemicalsById.get(line.typeId);
    if (!type) continue;
    cf += (line.quantityKg || 0) * type.ef_kgco2_per_kg;
  }

  const total = mf + ef + wf + cf;
  return { mf, ef, wf, cf, total };
}

function computeAltBreakdown(input: AuditInput, dss: DssData): FootprintBreakdown {
  const materialsById = indexById<MaterialType>(dss.materials);
  const energyById = indexById<EnergySource>(dss.energy_sources);
  const waterById = indexById<WaterScenario>(dss.water_scenarios);
  const chemicalsById = indexById<ChemicalType>(dss.chemicals);

  const minEfMaterial = (typeId: string) => {
    const current = materialsById.get(typeId);
    if (!current) return undefined;
    let bestEf = current.ef_kgco2_per_kg;
    for (const altId of altIdCandidates(current)) {
      const alt = materialsById.get(altId);
      if (!alt) continue;
      bestEf = Math.min(bestEf, alt.ef_kgco2_per_kg);
    }
    return bestEf;
  };

  const minEfEnergy = (sourceId: string) => {
    const current = energyById.get(sourceId);
    if (!current) return undefined;
    let bestEf = current.ef_kgco2_per_unit;
    for (const altId of altIdCandidates(current)) {
      const alt = energyById.get(altId);
      if (!alt) continue;
      bestEf = Math.min(bestEf, alt.ef_kgco2_per_unit);
    }
    return bestEf;
  };

  const minEfWater = (scenarioId: string) => {
    const current = waterById.get(scenarioId);
    if (!current) return undefined;
    let bestEf = current.ef_kgco2_per_unit;
    for (const altId of altIdCandidates(current)) {
      const alt = waterById.get(altId);
      if (!alt) continue;
      bestEf = Math.min(bestEf, alt.ef_kgco2_per_unit);
    }
    return bestEf;
  };

  const minEfChemical = (typeId: string) => {
    const current = chemicalsById.get(typeId);
    if (!current) return undefined;
    let bestEf = current.ef_kgco2_per_kg;
    for (const altId of altIdCandidates(current)) {
      const alt = chemicalsById.get(altId);
      if (!alt) continue;
      bestEf = Math.min(bestEf, alt.ef_kgco2_per_kg);
    }
    return bestEf;
  };

  let mf = 0;
  for (const line of input.materials) {
    const bestEf = minEfMaterial(line.typeId);
    if (bestEf === undefined) continue;
    mf += (line.quantityKg || 0) * bestEf;
  }

  let ef = 0;
  for (const line of input.energy) {
    const bestEf = minEfEnergy(line.sourceId);
    if (bestEf === undefined) continue;
    ef += (line.amount || 0) * bestEf;
  }

  let wf = 0;
  for (const line of input.water) {
    const bestEf = minEfWater(line.scenarioId);
    if (bestEf === undefined) continue;
    wf += (line.liters || 0) * bestEf;
  }

  let cf = 0;
  for (const line of input.chemicals) {
    const bestEf = minEfChemical(line.typeId);
    if (bestEf === undefined) continue;
    cf += (line.quantityKg || 0) * bestEf;
  }

  const total = mf + ef + wf + cf;
  return { mf, ef, wf, cf, total };
}

function scoreFromWeighted(current: FootprintBreakdown, alt: FootprintBreakdown, dss: DssData) {
  const w = dss.weights;
  const sCurrent =
    w.material * current.mf +
    w.energy * current.ef +
    w.water * current.wf +
    w.chemical * current.cf;
  const sAlt =
    w.material * alt.mf + w.energy * alt.ef + w.water * alt.wf + w.chemical * alt.cf;
  if (sCurrent <= 0) return 0;
  const raw = (1 - safeDiv(sAlt, sCurrent)) * 100;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

function pickPrimaryDriver(current: FootprintBreakdown): FootprintResults["primaryDriver"] {
  if (current.total <= 0) return "material";
  const thr = 0.4 * current.total;
  if (current.ef > thr) return "energy";
  if (current.wf > thr) return "water";
  if (current.cf > current.mf && current.cf > current.ef && current.cf > current.wf) return "chemical";
  if (current.mf >= current.ef && current.mf >= current.wf && current.mf >= current.cf) return "material";
  return "material";
}

function computeNormalized(current: FootprintBreakdown, dss: DssData): Normalized {
  const r = dss.industry_ranges;
  return {
    material: normalize(current.mf, r.material_kgco2.min, r.material_kgco2.max),
    energy: normalize(current.ef, r.energy_kgco2.min, r.energy_kgco2.max),
    water: normalize(current.wf, r.water_kgco2.min, r.water_kgco2.max),
    chemical: normalize(current.cf, r.chemical_kgco2.min, r.chemical_kgco2.max),
    total: normalize(current.total, r.total_kgco2.min, r.total_kgco2.max),
  };
}

function rankTopRecommendations(
  input: AuditInput,
  dss: DssData,
  current: FootprintBreakdown
): Recommendation[] {
  const materialsById = indexById<MaterialType>(dss.materials);
  const energyById = indexById<EnergySource>(dss.energy_sources);
  const waterById = indexById<WaterScenario>(dss.water_scenarios);
  const chemicalsById = indexById<ChemicalType>(dss.chemicals);

  const recs: Recommendation[] = [];

  input.materials.forEach((line) => {
    const curType = materialsById.get(line.typeId);
    if (!curType) return;
    for (const altId of altIdCandidates(curType)) {
      const altType = materialsById.get(altId);
      if (!altType) continue;
      const qty = line.quantityKg || 0;
      const delta = qty * (curType.ef_kgco2_per_kg - altType.ef_kgco2_per_kg);
      if (delta <= 0) continue;
      recs.push({
        category: "material",
        title: `Switch ${curType.name} → ${altType.name}`,
        change: { fromId: curType.id, toId: altType.id, quantity: qty, unit: "kg" },
        deltaKgCo2e: delta,
        improvementPercent: current.total > 0 ? (delta / current.total) * 100 : 0,
        projectedTotalKgCo2e: current.total - delta,
      });
    }
  });

  input.energy.forEach((line) => {
    const curSrc = energyById.get(line.sourceId);
    if (!curSrc) return;
    for (const altId of altIdCandidates(curSrc)) {
      const altSrc = energyById.get(altId);
      if (!altSrc) continue;
      const amt = line.amount || 0;
      const delta = amt * (curSrc.ef_kgco2_per_unit - altSrc.ef_kgco2_per_unit);
      if (delta <= 0) continue;
      recs.push({
        category: "energy",
        title: `Switch ${curSrc.name} → ${altSrc.name}`,
        change: { fromId: curSrc.id, toId: altSrc.id, quantity: amt, unit: curSrc.unit },
        deltaKgCo2e: delta,
        improvementPercent: current.total > 0 ? (delta / current.total) * 100 : 0,
        projectedTotalKgCo2e: current.total - delta,
      });
    }
  });

  input.water.forEach((line) => {
    const cur = waterById.get(line.scenarioId);
    if (!cur) return;
    for (const altId of altIdCandidates(cur)) {
      const alt = waterById.get(altId);
      if (!alt) continue;
      const L = line.liters || 0;
      const delta = L * (cur.ef_kgco2_per_unit - alt.ef_kgco2_per_unit);
      if (delta <= 0) continue;
      recs.push({
        category: "water",
        title: `Switch ${cur.name} → ${alt.name}`,
        change: { fromId: cur.id, toId: alt.id, quantity: L, unit: "L" },
        deltaKgCo2e: delta,
        improvementPercent: current.total > 0 ? (delta / current.total) * 100 : 0,
        projectedTotalKgCo2e: current.total - delta,
      });
    }
  });

  input.chemicals.forEach((line) => {
    const curType = chemicalsById.get(line.typeId);
    if (!curType) return;
    for (const altId of altIdCandidates(curType)) {
      const altType = chemicalsById.get(altId);
      if (!altType) continue;
      const qty = line.quantityKg || 0;
      const delta = qty * (curType.ef_kgco2_per_kg - altType.ef_kgco2_per_kg);
      if (delta <= 0) continue;
      recs.push({
        category: "chemical",
        title: `Switch ${curType.name} → ${altType.name}`,
        change: { fromId: curType.id, toId: altType.id, quantity: qty, unit: "kg" },
        deltaKgCo2e: delta,
        improvementPercent: current.total > 0 ? (delta / current.total) * 100 : 0,
        projectedTotalKgCo2e: current.total - delta,
      });
    }
  });

  return recs.sort((a, b) => b.deltaKgCo2e - a.deltaKgCo2e).slice(0, 3);
}

/**
 * DSS formulas:
 * - MF = Σ(M_i × EF_material,i)
 * - EF = Σ(E_i × EF_energy,i)  (E in kWh or MJ per line; EF matches unit)
 * - WF = Σ(W_i × EF_water,i)   (W in L; extends diagram "water quantity" into CO2e)
 * - CF = Σ(C_i × EF_chemical,i)
 * - Total = MF + EF + WF + CF
 * - Improvement % = (Current_total − Alt_total) / Current_total × 100
 * Alt scenario: per line-item, use minimum EF among declared alternatives (quantities fixed).
 */
export function calculateFootprint(input: AuditInput, dss: DssData): FootprintResults {
  const current = computeCurrentBreakdown(input, dss);
  const alt = computeAltBreakdown(input, dss);

  const improvementPercent =
    current.total > 0 ? ((current.total - alt.total) / current.total) * 100 : 0;

  const primaryDriver = pickPrimaryDriver(current);
  const score = scoreFromWeighted(current, alt, dss);
  const normalized = computeNormalized(current, dss);
  const topRecommendations = rankTopRecommendations(input, dss, current);

  return {
    current,
    alt,
    improvementPercent,
    score,
    normalized,
    primaryDriver,
    topRecommendations,
  };
}
