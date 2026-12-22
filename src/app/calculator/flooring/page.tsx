"use client";
import { useState } from "react";
import { Layers } from "lucide-react";
import { round } from "@/lib/units";

export default function FlooringPage() {
  const [l, setL] = useState(5); const [w, setW] = useState(4);
  const [rooms, setRooms] = useState(3); const [waste, setWaste] = useState(10);
  const area = round(l * w * rooms, 2);
  const purchase = round(area * (1 + waste / 100), 2);
  return (
    <div className="page-narrow">
      <div className="page-title"><Layers /><h1>Pol kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          <div className="form-grid form-grid-2">
            {[["Uzunlik (m)", l, setL], ["Kenglik (m)", w, setW],
              ["Xonalar soni", rooms, setRooms], ["Waste %", waste, setWaste]].map(([lb, v, setter]: any) => (
              <label key={lb} className="field">
                <span className="field-label">{lb}</span>
                <input type="number" step={0.01} value={v} onChange={e => setter(Number(e.target.value))}
                  className="field-input mono" />
              </label>
            ))}
          </div>
        </div>
        <div className="calc-result">
          <div className="result-label">Umumiy maydon</div>
          <div className="result-value">{area} m²</div>
          <div className="result-label">Waste bilan</div>
          <div className="result-value yellow">{purchase} m²</div>
        </div>
      </div>
    </div>
  );
}
