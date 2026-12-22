"use client";
import { useState } from "react";
import { Home } from "lucide-react";
import { round } from "@/lib/units";

export default function RoofingPage() {
  const [l, setL] = useState(10); const [w, setW] = useState(8);
  const [slopes, setSlopes] = useState(2); const [waste, setWaste] = useState(10);
  const area = round(l * w * slopes, 2);
  const purchase = round(area * (1 + waste / 100), 2);
  return (
    <div className="page-narrow">
      <div className="page-title"><Home /><h1>Tom kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          <div className="form-grid form-grid-2">
            {[["Uzunlik (m)", l, setL], ["Kenglik (m)", w, setW],
              ["Nishablik soni", slopes, setSlopes], ["Waste %", waste, setWaste]].map(([lb, v, setter]: any) => (
              <label key={lb} className="field">
                <span className="field-label">{lb}</span>
                <input type="number" step={0.01} value={v} onChange={e => setter(Number(e.target.value))}
                  className="field-input mono" />
              </label>
            ))}
          </div>
        </div>
        <div className="calc-result">
          <div className="result-label">Tom maydoni</div>
          <div className="result-value">{area} m²</div>
          <div className="result-label">Waste bilan</div>
          <div className="result-value yellow">{purchase} m²</div>
        </div>
      </div>
    </div>
  );
}
