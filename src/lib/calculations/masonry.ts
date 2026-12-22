import { round } from "@/lib/units";

export interface BrickInput {
  wallLength: number;
  wallHeight: number;
  wallThickness: number;
  openingsArea: number;
  brickL: number;
  brickW: number;
  brickH: number;
  joint: number;
  walls: number;
  waste: number;
}

export function calcBricks(inp: BrickInput) {
  const gross = round(inp.wallLength * inp.wallHeight * inp.walls, 4);
  const net = round(gross - inp.openingsArea, 4);
  const unitVol = round((inp.brickL + inp.joint) * (inp.brickW + inp.joint) * (inp.brickH + inp.joint), 6);
  const masonryVol = round(net * inp.wallThickness, 4);
  const rawCount = round(masonryVol / unitVol, 2);
  const count = Math.ceil(rawCount * (1 + inp.waste / 100));
  return {
    gross, net, masonryVol, rawCount, count,
    steps: [
      { label: "Brutto maydon", formula: `${inp.wallLength} × ${inp.wallHeight} × ${inp.walls}`, value: `${gross} m²` },
      { label: "Netto maydon", formula: `${gross} - ${inp.openingsArea}`, value: `${net} m²` },
      { label: "Devor hajmi", formula: `${net} × ${inp.wallThickness}`, value: `${masonryVol} m³` },
      { label: "Bitta g'isht hajmi", formula: `(${inp.brickL}+${inp.joint}) × (${inp.brickW}+${inp.joint}) × (${inp.brickH}+${inp.joint})`, value: `${unitVol} m³` },
      { label: "G'isht soni", formula: `${masonryVol} / ${unitVol}`, value: `${rawCount}` },
      { label: "Waste bilan", formula: `${rawCount} × (1 + ${inp.waste}%)`, value: `${count} dona` },
    ],
    assumptions: [
      `Bog'lovchi qatlam ${inp.joint*1000} mm`,
      `Waste ${inp.waste}%`,
      "Bu hisob taxminiy — aniq loyihaviy hisob emas",
    ],
  };
}
