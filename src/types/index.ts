export type Currency = "UZS" | "USD" | "EUR";
export type Locale = "uz" | "ru" | "en";
export type UnitLength = "mm" | "cm" | "m";
export type UnitArea = "cm2" | "m2";
export type UnitVolume = "cm3" | "m3";

export type ProjectType =
  | "residential" | "apartment" | "commercial" | "office"
  | "warehouse" | "renovation" | "interior" | "infrastructure" | "other";

export interface Project {
  id: string;
  name: string;
  number: string;
  type: ProjectType;
  client: string;
  location: string;
  startDate: string;
  plannedEnd: string;
  area: number;
  floors: number;
  buildingType: string;
  description: string;
  status: "draft" | "active" | "completed" | "archived";
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  sku: string;
  brand: string;
  description: string;
  unit: string;
  purchasePrice: number;
  sellingPrice: number;
  supplier: string;
  stock: number;
  minStock: number;
  notes: string;
  priceHistory: { date: string; price: number }[];
}

export interface CalculationResult {
  id: string;
  projectId: string;
  module: string;
  title: string;
  inputs: Record<string, unknown>;
  geometricResult: number;
  resultUnit: string;
  wastePercent: number;
  purchaseQuantity: number;
  estimatedCost: number;
  steps: { label: string; formula: string; value: string }[];
  assumptions: string[];
  createdAt: string;
}

export interface BOQItem {
  id: string;
  order: number;
  category: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  notes: string;
}

export interface Estimate {
  id: string;
  number: string;
  projectId: string;
  client: string;
  contractor: string;
  date: string;
  validUntil: string;
  status: "draft" | "finalized";
  items: BOQItem[];
  materialCost: number;
  laborCost: number;
  equipmentCost: number;
  transportCost: number;
  otherCost: number;
  discount: number;
  taxPercent: number;
  total: number;
  snapshot?: string;
  createdAt: string;
}
