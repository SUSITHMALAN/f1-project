export interface Circuit {
  circuitId: number;
  circuitRef: string;
  name: string;
  location: string;
  country: string;
}

export type DriverCode = string; // e.g. "VER", "HAM", "NOR"