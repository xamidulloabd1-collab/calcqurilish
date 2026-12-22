import { round } from "@/lib/units";

export interface PaintInput {
  walls: number;
  length: number;
  height: number;
  openings: number;
  coats: number;
  coverage: number;
  packageSize: number;
  price: number;
}

export function calcPaint(i: PaintInput) {
  const gross = round(i.length * i.height * i.walls, 4);
  const net = round(gross - i.openings, 4);
  const total = round(net * i.coats, 4);
  const liters = round(total / i.coverage, 4);
  const packages = Math.ceil(liters / i.packageSize);
  const cost = round(packages * i.price, 2);
  return {
    gross, net, total, liters, packages, cost,
    steps: [
      { label: "Brutto maydon", formula: `${i.length} × ${i.height} × ${i.walls}`, value: `${gross} m²` },
      { label: "Netto", formula: `${gross} - ${i.openings}`, value: `${net} m²` },
      { label: "Qatlamlar bilan", formula: `${net} × ${i.coats}`, value: `${total} m²` },
      { label: "Litr", formula: `${total} / ${i.coverage}`, value: `${liters} L` },
      { label: "Paket", formula: `ceil(${liters} / ${i.packageSize})`, value: `${packages} ta` },
      { label: "Narx", formula: `${packages} × ${i.price}`, value: `${cost} UZS` },
    ],
    assumptions: [
      `Qoplash darajasi ${i.coverage} m²/L — ishlab chiqaruvchi ma'lumotiga qarab o'zgartiring`,
      "Bu kafolatlangan sarf emas, taxminiy hisob",
    ],
  };
}
