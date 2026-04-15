import { AuditData } from "@/constants";
import { EMISSION_FACTORS, SUSTAINABILITY_WEIGHTS } from "@/data";

export const calculateFootprint = (data: AuditData) => {
  // 1. Material Footprint (MF)
  const currentMF = data.materialAmount * EMISSION_FACTORS.material.conventional;
  const altMF = data.materialAmount * EMISSION_FACTORS.material.sustainable;

  // 2. Energy Footprint (EF)
  const currentEF = 
    (data.electricity_kwh * EMISSION_FACTORS.energy.electricity_grid) + 
    (data.steam_mj * EMISSION_FACTORS.energy.steam_thermal);
  const altEF = 
    (data.electricity_kwh * EMISSION_FACTORS.energy.electricity_solar) + 
    (data.steam_mj * 0.1); // Using 0.1 for Sustainable Steam Alt as per request

  // 3. Chemical Footprint (CF)
  const currentCF = data.chemicalAmount * EMISSION_FACTORS.chemical.standard;
  const altCF = data.chemicalAmount * EMISSION_FACTORS.chemical.eco_friendly;

  // 4. Totals
  const currentTotal = currentMF + currentEF + currentCF;
  const altTotal = altMF + altEF + altCF;

  // 5. Improvement %
  const improvement = currentTotal > 0 
    ? ((currentTotal - altTotal) / currentTotal) * 100 
    : 0;

  // 6. Weighted Sustainability Score (S)
  const sCurrent = (SUSTAINABILITY_WEIGHTS.w1 * currentMF) + 
                    (SUSTAINABILITY_WEIGHTS.w2 * currentEF) + 
                    (SUSTAINABILITY_WEIGHTS.w3 * currentCF);
  const sAlt = (SUSTAINABILITY_WEIGHTS.w1 * altMF) + 
                (SUSTAINABILITY_WEIGHTS.w2 * altEF) + 
                (SUSTAINABILITY_WEIGHTS.w3 * altCF);

  // 7. Normalization (0-100)
  const finalScore = sCurrent > 0 ? (1 - (sAlt / sCurrent)) * 100 : 100;

  // 8. AI Suggestion Engine Driver
  let primaryDriver: 'material' | 'energy' | 'chemical' = 'material';
  const impacts = {
    material: currentMF,
    energy: currentEF,
    chemical: currentCF
  };
  
  // High Energy Driver: Energy > 40% of Total
  if (impacts.energy > 0.4 * currentTotal) {
    primaryDriver = 'energy';
  } else if (impacts.chemical > impacts.material && impacts.chemical > impacts.energy) {
    primaryDriver = 'chemical';
  }

  const suggestions = {
    energy: [
      "Energy-efficient stenter drying systems",
      "Heat recovery from wash water"
    ],
    chemical: [
      "Switching to eco-friendly enzymes",
      "Caustic recovery for mercerizing"
    ],
    material: [
      "Recycling spinning waste",
      "Organic fiber sourcing"
    ]
  };

  return {
    current: { mf: currentMF, ef: currentEF, cf: currentCF, total: currentTotal },
    alt: { mf: altMF, ef: altEF, cf: altCF, total: altTotal },
    improvement: improvement.toFixed(1),
    score: Math.max(0, Math.min(100, Math.round(finalScore))),
    primaryDriver,
    suggestions: suggestions[primaryDriver]
  };
};