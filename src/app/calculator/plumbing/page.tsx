"use client";
import { useState } from "react";
import { Droplets } from "lucide-react";

export default function PlumbingPage() {
  const [pipeLength, setPipeLength] = useState(30);
  const [fittings, setFittings] = useState(15);
  const [valves, setValves] = useState(4);
  const [fixtures, setFixtures] = useState(3);
  return (
    <div className="page-narrow">
      <div className="page-title"><Droplets /><h1>Santexnika kalkulyatori</h1></div>
      <div className="calc-grid">
        <div className="calc-panel">
          <div className="form-grid form-grid-2">
            {[["Quvur uzunligi (m)", pipeLength, setPipeLength], ["Fitinglar", fittings, setFittings],
              ["Klapanlar", valves, setValves], ["Santexnika asboblari", fixtures, setFixtures]].map(([lb, v, setter]: any) => (
              <label key={lb} className="field">
                <span className="field-label">{lb}</span>
                <input type="number" value={v} onChange={e => setter(Number(e.target.value))}
                  className="field-input mono" />
              </label>
            ))}
          </div>
        </div>
        <div className="calc-result">
          <div className="result-label">Jami komponentlar</div>
          <div className="result-value">{fittings + valves + fixtures} ta</div>
          <p className="disclaimer">⚠️ Gidravlik hisob-kitob emas, faqat miqdor.</p>
        </div>
      </div>
    </div>
  );
}
