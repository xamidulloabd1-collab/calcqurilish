"use client";
import { useState } from "react";
import { Zap } from "lucide-react";

export default function ElectricalPage() {
  const [points, setPoints] = useState(20);
  const [cablePerPoint, setCablePerPoint] = useState(8);
  const [sockets, setSockets] = useState(10);
  const [switches, setSwitches] = useState(6);
  const cable = points * cablePerPoint;
  return (
    <div className="page-narrow">
      <div className="page-title"><Zap /><h1>Elektr kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          <div className="form-grid form-grid-2">
            {[["Nuqtalar soni", points, setPoints], ["Kabel (m / nuqta)", cablePerPoint, setCablePerPoint],
              ["Rozetkalar", sockets, setSockets], ["Ulagichlar", switches, setSwitches]].map(([lb, v, setter]: any) => (
              <label key={lb} className="field">
                <span className="field-label">{lb}</span>
                <input type="number" value={v} onChange={e => setter(Number(e.target.value))}
                  className="field-input mono" />
              </label>
            ))}
          </div>
        </div>
        <div className="calc-result">
          <div className="result-label">Kabel uzunligi</div>
          <div className="result-value">{cable} m</div>
          <p className="disclaimer">⚠️ Faqat material miqdori. Elektr xavfsizligi uchun professional loyiha talab qilinadi.</p>
        </div>
      </div>
    </div>
  );
}
