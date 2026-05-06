import {
  Wind,
  Grid,
  Droplets,
  Layers,
  Package,
  Factory,
} from "lucide-react";
import type { ProcessId } from "@/lib/dssData";

export interface Process {
  id: ProcessId;
  name: string;
  description: string;
  icon: any;
}

export const PROCESSES: Process[] = [
  {
    id: "fiber_production",
    name: "Fiber Production",
    description: "Raw fiber preparation",
    icon: Factory,
  },
  {
    id: "spinning",
    name: "Spinning",
    description: "Fiber refinement",
    icon: Wind,
  },
  {
    id: "knitting",
    name: "Knitting",
    description: "Fabric construction",
    icon: Grid,
  },
  {
    id: "dyeing",
    name: "Dyeing",
    description: "Chemical treatment",
    icon: Droplets,
  },
  {
    id: "finishing",
    name: "Finishing",
    description: "Surface completion",
    icon: Layers,
  },
  {
    id: "garment_manufacturing",
    name: "Garment Manufacturing",
    description: "Cut, sew, assembly",
    icon: Factory,
  },
  {
    id: "packaging_distribution",
    name: "Packaging & Distribution",
    description: "Pack and ship",
    icon: Package,
  },
];
