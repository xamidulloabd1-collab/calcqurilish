"use client";
import { useState } from "react";
import { calcPaint, PaintInput } from "@/lib/calculations/paint";
import { fmtUZS } from "@/lib/units";
import { Paintbrush } from "lucide-react";

export default function PaintPage() {
  const [i, setI] = useState<PaintInput>({
    walls: 4, length: 5, height: 3, openings: 4, coats: 2,
    coverage: 10, packageSize: 10, price: 350000,
  });
  const r = calcPaint(i);
  const set = (k: keyof PaintInput, v: number) => setI({ ...i, [k]: v });

  return (
    <div className="page-narrow">
      <div className="page-title"><Paintbrush /><h1>Bo'yoq kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          {Object.entries(i).map(([k, v]) => (
            <label key={k} className="field">
              <span className="field-label">{k}</span>
              <input type="number" step={0.01} value={v} onChange={e => set(k as keyof PaintInput, Number(e.target.value))}
                className="field-input mono" />
            </label>
          ))}
        </div>
        <div className="calc-result">
          <div className="result-label">Netto maydon</div>
          <div className="result-value">{r.net} m²</div>
          <div className="result-label">Jami litr</div>
          <div className="result-value base">{r.liters} L</div>
          <div className="result-label">Kerakli paketlar</div>
          <div className="result-value yellow">{r.packages} ta</div>
          <div className="result-label">Taxminiy narx</div>
          <div className="result-value base">{fmtUZS(r.cost)}</div>
        </div>
      </div>
    </div>
  );
}
