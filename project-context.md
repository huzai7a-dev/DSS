# Project Context: Loom DSS (Textile Sustainability Model)

## 1. Project Overview
* [cite_start]**Purpose**: Loom DSS is a Decision Support System (DSS) designed to calculate textile carbon footprints and suggest sustainable improvements[cite: 1].
* **User Journey**: The application follows a strict three-stage flow: **Process Selection** -> **Audit Input** -> **Impact Results**.
* **Industry Focus**: Specifically targeting the textile manufacturing sector, covering processes from spinning to packaging.

## 2. Mathematical Model & Formulas
The logic must strictly adhere to these formulas to ensure scientific accuracy for the final graduation demo:

* [cite_start]**Material Footprint ($MF$)**: Calculated as $\sum (M_i \times EF_{material,i})$[cite: 6]. 
    * [cite_start]Current Example: 10kg Cotton * 5 EF = 50 kg CO2[cite: 11, 12].
* [cite_start]**Energy Footprint ($EF$)**: Calculated as $\sum (E_i \times EF_{energy,i})$[cite: 14]. 
    * [cite_start]Current Example: 100 kWh * 0.5 EF = 50 kg CO2[cite: 19, 20].
* [cite_start]**Chemical Footprint ($CF$)**: Calculated as $\sum (C_i \times EF_{chemical,i})$[cite: 22]. 
    * [cite_start]Current Example: 5kg Dye * 8 EF = 40 kg CO2[cite: 28, 29].
* [cite_start]**Total Environmental Footprint ($TF$)**: The sum of $MF + EF + CF$[cite: 31].
* [cite_start]**Sustainability Improvement %**: Calculated as $((Current - Alternative) / Current) \times 100$[cite: 33].
* [cite_start]**Weighted Sustainability Score ($S$)**: Calculated as $w1(MF) + w2(EF) + w3(CF)$[cite: 40].
* [cite_start]**Normalization**: Used to rank data on a 0-1 scale using $(X - Xmin) / (Xmax - Xmin)$[cite: 38].

> **CRITICAL RULE**: Do not sum raw units (kg + kWh). Convert all inputs to kg CO2e using the Emission Factors (EF) before calculating the total impact.

## 3. Textile Industry Benchmarks (Smart Defaults)
When a user selects a department, the input form should pre-fill with these benchmark values:

| Process | Energy (kWh/kg) | Chemicals (kg/kg) | Water (L/kg) |
| :--- | :--- | :--- | :--- |
| **Dyeing** | 1.07 | 0.05 | 70 - 150 |
| **Spinning** | 1.80 (Ring) | 0.00 | 0.00 |
| **Finishing** | 0.30 | 0.02 | 5 - 10 |
| **Scouring** | 0.25 | 0.03 | 20 - 40 |

## 4. Design System & UI Requirements
* **Primary Color**: Emerald Green (`#10B981`) for sustainable metrics and active states.
* **Secondary Color**: Slate Gray (`#334155`) for headers and primary text.
* **Background**: Neutral Off-white (`#F8FAFC`).
* **Typography**: **Space Grotesk** for Headlines; **Inter** for Body and Labels.
* [cite_start]**Components**: Use a Comparative Output Table showing Metric, Current, Alternative, and Delta[cite: 48, 49].

## 5. AI Suggestion Engine
The system must generate recommendations based on the highest impact factor detected:
* [cite_start]**High Energy**: Suggest "energy-efficient machines"[cite: 45].
* [cite_start]**High Chemicals**: Suggest "eco-friendly chemicals"[cite: 46].
* [cite_start]**High Material Waste**: Suggest "recycling"[cite: 47].

## 6. Development Constraints
* **Tech Stack**: Node.js, React, TypeScript, Tailwind CSS, Shadcn UI, Recharts, Framer Motion.
* **Demo Goal**: A clean, working prototype showing the footprint reduction when switching to sustainable alternatives.