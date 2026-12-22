"use client";
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { uid } from "@/lib/utils";
import { Material } from "@/types";
import { fmtUZS } from "@/lib/units";
import { Package, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function CatalogPage() {
  const materials = useLiveQuery(() => db.materials.toArray()) ?? [];
  const [form, setForm] = useState({ name: "", category: "Cement", unit: "kg", price: 0 });

  const add = async () => {
    if (!form.name) return toast.error("Nom kerak");
    await db.materials.add({
      id: uid(), name: form.name, category: form.category,
      sku: `SKU-${Date.now().toString().slice(-5)}`,
      brand: "", description: "", unit: form.unit,
      purchasePrice: form.price, sellingPrice: form.price,
      supplier: "", stock: 0, minStock: 0, notes: "", priceHistory: [],
    });
    toast.success("Material qo'shildi");
    setForm({ name: "", category: "Cement", unit: "kg", price: 0 });
  };
  const del = async (id: string) => { await db.materials.delete(id); toast.success("O'chirildi"); };

  return (
    <div className="page">
      <div className="page-title"><Package /><h1>Material katalog</h1></div>

      <div className="card mb-6">
        <div className="form-grid" style={{ gridTemplateColumns: "1fr 1fr 100px 140px auto" }}>
          <input placeholder="Nom" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="field-input" />
          <input placeholder="Kategoriya" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="field-input" />
          <input placeholder="Birlik" value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} className="field-input" />
          <input type="number" placeholder="Narx (UZS)" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} className="field-input mono" />
          <button onClick={add} className="btn btn-solid btn-sm"><Plus style={{ width: 14, height: 14 }} /> Qo'sh</button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Nom</th><th>Kategoriya</th><th>Birlik</th><th className="right">Narx</th><th className="center">Amal</th></tr>
          </thead>
          <tbody>
            {materials.map(m => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td className="muted">{m.category}</td>
                <td className="mono">{m.unit}</td>
                <td className="right mono">{fmtUZS(m.purchasePrice)}</td>
                <td className="center"><button onClick={() => del(m.id)} className="icon-btn danger"><Trash2 style={{ width: 14, height: 14, color: "var(--error-red)" }} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
