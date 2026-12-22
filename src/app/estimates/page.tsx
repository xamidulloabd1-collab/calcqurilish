"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { uid } from "@/lib/utils";
import { Estimate } from "@/types";
import { fmtUZS, round } from "@/lib/units";
import { FileText, Plus, Download, Trash2 } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function EstimatesPage() {
  const estimates = useLiveQuery(() => db.estimates.toArray()) ?? [];
  const boq = useLiveQuery(() => db.boq.toArray()) ?? [];

  const createFromBOQ = async () => {
    if (boq.length === 0) return toast.error("BOQ bo'sh");
    const total = round(boq.reduce((s, i) => s + i.total, 0), 2);
    const e: Estimate = {
      id: uid(), number: `SM-${Date.now().toString().slice(-4)}`,
      projectId: "", client: "", contractor: "",
      date: new Date().toISOString().slice(0,10),
      validUntil: new Date(Date.now() + 30*86400000).toISOString().slice(0,10),
      status: "draft", items: boq,
      materialCost: total, laborCost: 0, equipmentCost: 0,
      transportCost: 0, otherCost: 0, discount: 0, taxPercent: 0,
      total, createdAt: new Date().toISOString(),
    };
    await db.estimates.add(e);
    toast.success("Smeta yaratildi (BOQ dan)");
  };
  const finalize = async (e: Estimate) => { await db.estimates.update(e.id, { status: "finalized", snapshot: JSON.stringify(e.items) }); toast.success("Snapshot saqlandi"); };
  const del = async (id: string) => { await db.estimates.delete(id); toast.success("O'chirildi"); };

  const exportPDF = (e: Estimate) => {
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text("QURILISHCALC", 14, 20);
    doc.setFontSize(10); doc.text(`Smeta: ${e.number}`, 14, 28); doc.text(`Sana: ${e.date}`, 14, 34);
    autoTable(doc, {
      startY: 42,
      head: [["#", "Tavsif", "Miqdor", "Birlik", "Narx", "Jami"]],
      body: e.items.map((i, idx) => [idx+1, i.description, i.quantity, i.unit, fmtUZS(i.unitPrice), fmtUZS(i.total)]),
      headStyles: { fillColor: [20, 38, 61] },
    });
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(12); doc.text(`UMUMIY: ${fmtUZS(e.total)}`, 14, finalY);
    doc.save(`smeta-${e.number}.pdf`);
    toast.success("PDF yuklab olindi");
  };

  return (
    <div className="page">
      <div className="page-title" style={{ justifyContent: "space-between" }}>
        <div className="flex items-center gap-3"><FileText /><h1>Smeta Studio</h1></div>
        <button onClick={createFromBOQ} className="btn btn-solid"><Plus style={{ width: 16, height: 16 }} /> BOQ dan yaratish</button>
      </div>

      <div className="stat-grid">
        {estimates.length === 0 && <p className="muted" style={{ gridColumn: "1/-1", textAlign: "center", padding: 32 }}>Smetalari yo'q</p>}
        {estimates.map(e => (
          <div key={e.id} className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="strong" style={{ color: "var(--blueprint-navy)" }}>{e.number}</h3>
                <p className="text-xs muted mono">{e.date}</p>
              </div>
              <span className={`badge ${e.status === "finalized" ? "success" : "warning"}`}>{e.status}</span>
            </div>
            <p className="strong" style={{ fontSize: 22, color: "var(--blueprint-navy)", marginBottom: 8 }}>{fmtUZS(e.total)}</p>
            <p className="text-xs muted mb-4">{e.items.length} qator</p>
            <div className="flex gap-2">
              {e.status === "draft" && <button onClick={() => finalize(e)} className="btn btn-success btn-sm">Yakunlash</button>}
              <button onClick={() => exportPDF(e)} className="btn btn-ghost btn-sm"><Download style={{ width: 14, height: 14 }} /> PDF</button>
              <button onClick={() => del(e.id)} className="btn btn-ghost btn-sm" style={{ marginLeft: "auto" }}>
                <Trash2 style={{ width: 14, height: 14, color: "var(--error-red)" }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
