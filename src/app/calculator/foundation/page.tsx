"use client";
import { useState } from "react";
import { concreteRect } from "@/lib/calculations/concrete";
import { Building2 } from "lucide-react";

export default function FoundationPage() {
  const [length, setLength] = useState(20);
  const [width, setWidth] = useState(0.4);
  const [height, setHeight] = useState(0.5);
  const [qty, setQty] = useState(4);
  const r = concreteRect(length, width, height, qty, 5);
  return (
    <div className="page-narrow">
      <div className="page-title"><Building2 /><h1>Poydevor kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          <div className="form-grid form-grid-2">
            {[["Uzunlik (m)", length, setLength], ["Kenglik (m)", width, setWidth],
              ["Balandlik (m)", height, setHeight], ["Soni", qty, setQty]].map(([l, v, setter]: any) => (
              <label key={l} className="field">
                <span className="field-label">{l}</span>
                <input type="number" step={0.01} value={v} onChange={e => setter(Number(e.target.value))}
                  className="field-input mono" />
              </label>
            ))}
          </div>
        </div>
        <div className="calc-result">
          <div className="result-label">Beton hajmi</div>
          <div className="result-value">{r.value} m³</div>
          <div className="result-label">Waste bilan xarid</div>
          <div className="result-value yellow">{r.purchase} m³</div>
          <p className="disclaimer">⚠️ Armatura hisob-kitobi alohida kiritilishi shart. Sertifikatlangan konstruktiv hisob emas.</p>
        </div>
      </div>
    </div>
  );
}
