import { round } from "@/lib/units";
import { rectVolume, cylinderVolume, GeometryResult } from "./geometry";

export function concreteRect(l: number, w: number, h: number, qty = 1, waste = 5): GeometryResult & { purchase: number } {
  const one = rectVolume(l, w, h);
  const total = round(one.value * qty, 4);
  const purchase = round(total * (1 + waste / 100), 2);
  return {
    value: total, unit: "m³", purchase,
    steps: [
      ...one.steps,
      { label: "Soni bo'yicha", formula: `${one.value} × ${qty}`, value: `${total} m³` },
      { label: "Waste bilan", formula: `${total} × (1 + ${waste}%)`, value: `${purchase} m³` },
    ],
    assumptions: [
      "Geometrik hajm aniq",
      `Waste ${waste}% (o'zgartirilishi mumkin)`,
      "Bu hisob-kitob sertifikatlangan konstruktiv hisob emas",
    ],
  };
}

export function concreteCylinder(r: number, h: number, qty = 1, waste = 5): GeometryResult & { purchase: number } {
  const one = cylinderVolume(r, h);
  const total = round(one.value * qty, 4);
  const purchase = round(total * (1 + waste / 100), 2);
  return {
    value: total, unit: "m³", purchase,
    steps: [
      ...one.steps,
      { label: "Soni bo'yicha", formula: `${one.value} × ${qty}`, value: `${total} m³` },
      { label: "Waste bilan", formula: `${total} × (1 + ${waste}%)`, value: `${purchase} m³` },
    ],
    assumptions: ["Silindr shakli", "Bu sertifikatlangan hisob emas"],
  };
}
