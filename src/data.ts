/**
 * 1. FORMULA CONSTANTS (DSS Model)
 * Used to convert raw resource usage into Carbon Footprint (kg CO2e)
 */
export const EMISSION_FACTORS = {
  material: {
    conventional: 5.0, // [cite: 11-12]
    sustainable: 2.5,   // Estimated for organic/recycled
  },
  energy: {
    electricity_grid: 0.5, // [cite: 19-20]
    electricity_solar: 0.05,
    steam_thermal: 0.35,   // kg CO2e per MJ
  },
  chemical: {
    standard: 8.0,      // [cite: 28-29]
    eco_friendly: 4.0,
  }
};

/**
 * 2. WEIGHTED SCORE CONFIGURATION
 * w1: Material, w2: Energy, w3: Chemical [cite: 40]
 */
export const SUSTAINABILITY_WEIGHTS = {
  w1: 0.4,
  w2: 0.3,
  w3: 0.3
};

/**
 * 3. PROCESS-WISE BENCHMARK DATA
 * Aggregated from the Textile Manufacturing Process Data 
 */
export const TEXTILE_PROCESS_DATA = {
  // FIBER/SPINNING DEPARTMENT 
  spinning: {
    id: "spinning",
    electricity_kwh: 2.8, // Sum of Blow room, Carding, Drawing, Ring, Winding
    steam_mj: 0,
    water_l: 0,
    chemicals_kg: 0,
    waste_percent: 8.0, // Combined waste percentages
  },

  // WET PROCESSING / DYEING DEPARTMENT 
  dyeing: {
    id: "dyeing",
    electricity_kwh: 1.07, 
    steam_mj: 3.16, 
    water_l: 110, // Average of 70-150 range
    chemicals_kg: 2.19, // Dye (0.05) + Salt (0.8) + Auxiliaries (1.34)
    chemicals_detail: { dye: 0.05, salt: 0.8, auxiliaries: 1.34 }
  },

  // PRETREATMENT (Often grouped with Dyeing) 
  bleaching: {
    id: "bleaching",
    electricity_kwh: 0.20,
    steam_mj: 26.7,
    water_l: 17.5, // Average of 10-25 range
    chemicals_kg: 0.06, // H2O2 (0.03) + NaOH (0.03)
  },

  // FINISHING DEPARTMENT 
  finishing: {
    id: "finishing",
    electricity_kwh: 0.60, // Softening + Stenter + Chemical finishing
    steam_mj: 46.8, // Sum of 10 + 28.8 + 8 MJ
    water_l: 25.0, // Combined ranges
    chemicals_kg: 0.04, // Softener + Resin
  },

  // WEAVING DEPARTMENT 
  weaving: {
    id: "weaving",
    electricity_kwh: 2.25, // Warping + Sizing + Weaving + Inspection
    steam_mj: 0,
    water_l: 0,
    chemicals_kg: 0.082, // Starch + Lubricants
  },

  // SCOURING DEPARTMENT
  scouring: {
    id: "scouring",
    electricity_kwh: 0.25,
    steam_mj: 5.0,
    water_l: 30,
    chemicals_kg: 0.03,
  }
};

/**
 * 4. TYPICAL OVERALL RESOURCE CONSUMPTION (For Normalization/Ranges)
 * Used to show how user factory ranks against industry averages 
 */
export const INDUSTRY_RANGES = {
  water: { min: 100, max: 200 }, // Liters per kg 
  electricity: { min: 3, max: 6 }, // kWh per kg 
  steam: { min: 15, max: 40 }, // MJ per kg 
  chemicals: { min: 1, max: 2 } // kg per kg 
};