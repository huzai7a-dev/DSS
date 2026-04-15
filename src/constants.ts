import { Wind, Grid, Droplets, Layers, Shirt, Package, FlaskConical } from "lucide-react";

export interface Process {
  id: string;
  name: string;
  description: string;
  icon: any;
}

export const PROCESSES: Process[] = [
  {
    id: "spinning",
    name: "Spinning",
    description: "Fiber refinement",
    icon: Wind,
  },
  {
    id: "dyeing",
    name: "Dyeing",
    description: "Chemical treatment",
    icon: Droplets,
  },
  {
    id: "scouring",
    name: "Scouring",
    description: "Wet pretreatment",
    icon: FlaskConical,
  },
  {
    id: "finishing",
    name: "Finishing",
    description: "Surface completion",
    icon: Layers,
  },
  {
    id: "knitting",
    name: "Knitting",
    description: "Fabric construction",
    icon: Grid,
  },
  {
    id: "packaging",
    name: "Packaging",
    description: "Distribution ready",
    icon: Package,
  },
];

export interface AuditData {
  materialAmount: number;
  electricity_kwh: number;
  steam_mj: number;
  chemicalAmount: number;
  waterUsage: number;
}

export const INITIAL_AUDIT_DATA: AuditData = {
  materialAmount: 5000,
  electricity_kwh: 1.07,
  steam_mj: 3.16,
  chemicalAmount: 2.19,
  waterUsage: 110,
};
