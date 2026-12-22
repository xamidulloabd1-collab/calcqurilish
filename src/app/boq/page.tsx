"use client";
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { uid } from "@/lib/utils";
import { BOQItem } from "@/types";
import { fmtUZS, round } from "@/lib/units";
import { Table2, Plus, Trash2, Copy } from "lucide-react";
import { toast } from "sonner";

export default function BOQPage() {
  const items = useLiveQuery(() => db.boq.toArray()) ?? [];
  const [row, setRow] = useState({ category: "Umumiy", description: "", quantity: 1, unit: "m²", unitPrice: 0, notes: "" });

  const add = async () => {
    if (!row.description) return toast.error("Tavsif kerak");
    await db.boq.add({
      id: uid(), order: items.length + 1, category: row.category,
      description: row.description, quantity: row.quantity, unit: row.unit,
      unitPrice: row.unitPrice, total: round(row.quantity * row.unitPrice, 2), notes: row.notes,
    });
    toast.success("Qator qo'shildi");
    setRow({ ...row, description: "" });
  };

  const update = async (id: string, field: keyof BOQItem, value: any) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const updated = { ...item, [field]: value };
    updated.total = round(updated.quantity * updated.unitPrice, 2);
    await db.boq.update(id, updated);
  };
  const del = async (id: string) => { await db.boq.delete(id); toast.success("O'chirildi"); };
  const dup = async (item: BOQItem) => { await db.boq.add({ ...item, id: uid(), order: items.length + 1 }); toast.success("Nusxa olindi"); };

  const grandTotal = round(items.reduce((s, i) => s + i.total, 0), 2);

  return (
    <div className="page">
      <div className="page-title"><Table2 /><h1>BOQ Studio — Smeta jadvali</h1></div>

      <div className="card mb-6">
        <h2 className="card-title">Yangi qator qo'shish</h2>
        <div className="form-grid" style={{ gridTemplateColumns: "1fr 2fr 80px 80px 140px 1fr auto" }}>
          <input placeholder="Kategoriya" value={row.category} onChange={e => setRow({...row, category: e.target.value})} className="field-input" />
          <input placeholder="Tavsif" value={row.description} onChange={e => setRow({...row, description: e.target.value})} className="field-input" />
          <input type="number" placeholder="Miqdor" value={row.quantity} onChange={e => setRow({...row, quantity: Number(e.target.value)})} className="field-input mono" />
          <input placeholder="Birlik" value={row.unit} onChange={e => setRow({...row, unit: e.target.value})} className="field-input" />
          <input type="number" placeholder="Narx" value={row.unitPrice} onChange={e => setRow({...row, unitPrice: Number(e.target.value)})} className="field-input mono" />
          <input placeholder="Izoh" value={row.notes} onChange={e => setRow({...row, notes: e.target.value})} className="field-input" />
          <button onClick={add} className="btn btn-solid btn-sm"><Plus style={{ width: 14, height: 14 }} /> Qo'sh</button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>#</th><th>Kategoriya</th><th>Tavsif</th>
              <th className="right">Miqdor</th><th>Birlik</th>
              <th className="right">Narx</th><th className="right">Jami</th><th className="center">Amal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.id}>
                <td className="mono muted">{i+1}</td>
                <td><input value={it.category} onChange={e => update(it.id, "category", e.target.value)} className="table-input" /></td>
                <td><input value={it.description} onChange={e => update(it.id, "description", e.target.value)} className="table-input" /></td>
                <td className="right"><input type="number" value={it.quantity} onChange={e => update(it.id, "quantity", Number(e.target.value))} className="table-input right mono" style={{ width: 80 }} /></td>
                <td><input value={it.unit} onChange={e => update(it.id, "unit", e.target.value)} className="table-input" style={{ width: 64 }} /></td>
                <td className="right"><input type="number" value={it.unitPrice} onChange={e => update(it.id, "unitPrice", Number(e.target.value))} className="table-input right mono" style={{ width: 120 }} /></td>
                <td className="right mono strong">{fmtUZS(it.total)}</td>
                <td className="center">
                  <button onClick={() => dup(it)} className="icon-btn"><Copy style={{ width: 14, height: 14, color: "var(--concrete-grey)" }} /></button>
                  <button onClick={() => del(it.id)} className="icon-btn danger"><Trash2 style={{ width: 14, height: 14, color: "var(--error-red)" }} /></button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={6} className="right">UMUMIY SUMMA:</td>
              <td className="right strong" style={{ fontSize: 18, color: "var(--blueprint-navy)" }}>{fmtUZS(grandTotal)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
