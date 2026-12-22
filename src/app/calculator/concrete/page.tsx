"use client";
import { useState } from "react";
import { concreteRect, concreteCylinder } from "@/lib/calculations/concrete";
import { fmtUZS, round } from "@/lib/units";
import { toast } from "sonner";
import { Box, Save, RotateCcw } from "lucide-react";
import { db } from "@/lib/database/db";
import { uid } from "@/lib/utils";

type Shape = "rect" | "cyl";

export default function ConcretePage() {
  const [shape, setShape] = useState<Shape>("rect");
  const [l, setL] = useState(10);
  const [w, setW] = useState(0.4);
  const [h, setH] = useState(0.5);
  const [r, setR] = useState(0.3);
  const [qty, setQty] = useState(1);
  const [waste, setWaste] = useState(5);
  const [price, setPrice] = useState(0);

  let result: ReturnType<typeof concreteRect> | null = null;
  let error: string | null = null;
  try {
    result = shape === "rect"
      ? concreteRect(l, w, h, qty, waste)
      : concreteCylinder(r, h, qty, waste);
  } catch (e) {
    error = e instanceof Error ? e.message : "Xatolik";
  }
  const cost = result ? round(result.purchase * price, 2) : 0;

  const save = async () => {
    if (!result) return;
    await db.calculations.add({
      id: uid(), projectId: "", module: "concrete",
      title: `Beton ${shape === "rect" ? "to'g'ri burchak" : "silindr"}`,
      inputs: { shape, l, w, h, r, qty, waste, price },
      geometricResult: result.value, resultUnit: "m³",
      wastePercent: waste, purchaseQuantity: result.purchase,
      estimatedCost: cost, steps: result.steps, assumptions: result.assumptions,
      createdAt: new Date().toISOString(),
    });
    toast.success("Hisob-kitob saqlandi");
  };

  return (
    <div className="page-narrow">
      <div className="page-title">
        <Box />
        <h1>Beton kalkulyatori</h1>
      </div>

      <div className="calc-grid">
        <div className="calc-panel">
          <div className="tabs">
            {(["rect","cyl"] as Shape[]).map(s => (
              <button key={s} onClick={() => setShape(s)}
                className={`tab ${shape === s ? "active" : ""}`}>
                {s === "rect" ? "To'g'ri burchak" : "Silindr"}
              </button>
            ))}
          </div>

          {shape === "rect" ? (
            <div className="form-grid form-grid-3">
              <Field label="Uzunlik (m)" value={l} onChange={setL} />
              <Field label="Kenglik (m)" value={w} onChange={setW} />
              <Field label="Balandlik (m)" value={h} onChange={setH} />
            </div>
          ) : (
            <div className="form-grid form-grid-2">
              <Field label="Radius (m)" value={r} onChange={setR} />
              <Field label="Balandlik (m)" value={h} onChange={setH} />
            </div>
          )}

          <div className="form-grid form-grid-3" style={{ marginTop: 12 }}>
            <Field label="Soni" value={qty} onChange={setQty} step={1} />
            <Field label="Waste %" value={waste} onChange={setWaste} step={0.5} />
            <Field label="Narx (UZS / m³)" value={price} onChange={setPrice} step={1000} />
          </div>

          <div className="flex gap-2" style={{ marginTop: 16 }}>
            <button onClick={save} disabled={!result} className="btn btn-solid btn-sm">
              <Save style={{ width: 14, height: 14 }} /> Saqlash
            </button>
            <button onClick={() => { setL(10); setW(0.4); setH(0.5); setR(0.3); setQty(1); setWaste(5); setPrice(0); }}
              className="btn btn-ghost btn-sm">
              <RotateCcw style={{ width: 14, height: 14 }} /> Tozalash
            </button>
          </div>
        </div>

        <div className="calc-result">
          {error && <p style={{ color: "var(--error-red)", fontSize: 14 }}>{error}</p>}
          {result && (
            <>
              <div className="result-label">Geometrik hajm</div>
              <div className="result-value">{result.value} <span style={{ fontSize: 16 }}>m³</span></div>
              <div className="result-label">Xarid hajmi (waste bilan)</div>
              <div className="result-value yellow">{result.purchase} m³</div>
              <div className="result-label">Taxminiy narx</div>
              <div className="result-value base">{fmtUZS(cost)}</div>
              <div className="steps-title">Hisoblash qadamlari</div>
              {result.steps.map((s, i) => (
                <div key={i} className="step-row">
                  <span className="step-label">{s.label}:</span>{" "}
                  <span className="step-formula">{s.formula}</span> ={" "}
                  <span className="step-value">{s.value}</span>
                </div>
              ))}
              <p className="disclaimer">⚠️ Bu sertifikatlangan konstruktiv hisob emas.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, step = 0.01 }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input type="number" step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        className="field-input mono" />
    </label>
  );
}
