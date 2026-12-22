"use client";
import { useState } from "react";
import { calcBricks, BrickInput } from "@/lib/calculations/masonry";
import { BrickWall } from "lucide-react";

export default function MasonryPage() {
  const [inp, setInp] = useState<BrickInput>({
    wallLength: 10, wallHeight: 3, wallThickness: 0.25, openingsArea: 4,
    brickL: 0.25, brickW: 0.12, brickH: 0.065, joint: 0.01, walls: 4, waste: 5,
  });
  const r = calcBricks(inp);
  const set = (k: keyof BrickInput, v: number) => setInp({ ...inp, [k]: v });

  return (
    <div className="page-narrow">
      <div className="page-title"><BrickWall /><h1>G'isht / Blok kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          {Object.entries(inp).map(([k, v]) => (
            <label key={k} className="field">
              <span className="field-label">{k}</span>
              <input type="number" step={0.01} value={v} onChange={e => set(k as keyof BrickInput, Number(e.target.value))}
                className="field-input mono" />
            </label>
          ))}
        </div>
        <div className="calc-result">
          <div className="result-label">Netto maydon</div>
          <div className="result-value">{r.net} m²</div>
          <div className="result-label">Devor hajmi</div>
          <div className="result-value base">{r.masonryVol} m³</div>
          <div className="result-label">Kerakli g'isht soni</div>
          <div className="result-value yellow">{r.count} dona</div>
          <div className="steps-title">Qadamlar</div>
          {r.steps.map((s, i) => (
            <div key={i} className="step-row">
              <span className="step-label">{s.label}:</span> {s.formula} = {s.value}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
