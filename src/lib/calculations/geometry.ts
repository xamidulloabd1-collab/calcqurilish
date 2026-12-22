import { round } from "@/lib/units";

export interface CalcStep { label: string; formula: string; value: string; }

export interface GeometryResult {
  value: number;
  unit: string;
  steps: CalcStep[];
  assumptions: string[];
}

export function rectArea(l: number, w: number): GeometryResult {
  if (l <= 0 || w <= 0) throw new Error("O'lchamlar musbat bo'lishi kerak");
  const v = round(l * w, 4);
  return {
    value: v, unit: "m²",
    steps: [{ label: "Maydon", formula: `${l} × ${w}`, value: `${v} m²` }],
    assumptions: ["To'g'ri to'rtburchak shakli", "Metrda kiritilgan o'lchamlar"],
  };
}

export function circleArea(r: number): GeometryResult {
  if (r <= 0) throw new Error("Radius musbat bo'lishi kerak");
  const v = round(Math.PI * r * r, 4);
  return {
    value: v, unit: "m²",
    steps: [{ label: "Maydon", formula: `π × ${r}²`, value: `${v} m²` }],
    assumptions: ["Aylana shakli", `π = ${round(Math.PI, 6)}`],
  };
}

export function cylinderVolume(r: number, h: number): GeometryResult {
  if (r <= 0 || h <= 0) throw new Error("O'lchamlar musbat bo'lishi kerak");
  const v = round(Math.PI * r * r * h, 4);
  return {
    value: v, unit: "m³",
    steps: [{ label: "Hajm", formula: `π × ${r}² × ${h}`, value: `${v} m³` }],
    assumptions: ["Silindr shakli", `π = ${round(Math.PI, 6)}`],
  };
}

export function rectVolume(l: number, w: number, h: number): GeometryResult {
  if (l <= 0 || w <= 0 || h <= 0) throw new Error("O'lchamlar musbat bo'lishi kerak");
  const v = round(l * w * h, 4);
  return {
    value: v, unit: "m³",
    steps: [{ label: "Hajm", formula: `${l} × ${w} × ${h}`, value: `${v} m³` }],
    assumptions: ["To'g'ri burchakli parallelepiped"],
  };
}

export function trapezoidArea(a: number, b: number, h: number): GeometryResult {
  if (a <= 0 || b <= 0 || h <= 0) throw new Error("O'lchamlar musbat bo'lishi kerak");
  const v = round(((a + b) / 2) * h, 4);
  return {
    value: v, unit: "m²",
    steps: [{ label: "Maydon", formula: `((${a} + ${b}) / 2) × ${h}`, value: `${v} m²` }],
    assumptions: ["Trapetsiya shakli"],
  };
}
