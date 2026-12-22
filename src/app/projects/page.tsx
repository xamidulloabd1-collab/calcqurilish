"use client";
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { uid } from "@/lib/utils";
import { toast } from "sonner";
import { FolderKanban, Plus, Trash2, Search } from "lucide-react";
import { Project } from "@/types";

export default function ProjectsPage() {
  const projects = useLiveQuery(() => db.projects.toArray()) ?? [];
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", client: "", location: "" });

  const create = async () => {
    if (!form.name) return toast.error("Loyiha nomi kerak");
    const p: Project = {
      id: uid(), name: form.name, number: `P-${Date.now().toString().slice(-4)}`,
      type: "residential", client: form.client, location: form.location,
      startDate: new Date().toISOString().slice(0,10),
      plannedEnd: new Date(Date.now() + 90*86400000).toISOString().slice(0,10),
      area: 0, floors: 1, buildingType: "", description: "", status: "draft",
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    await db.projects.add(p);
    toast.success("Loyiha yaratildi");
    setForm({ name: "", client: "", location: "" });
  };
  const del = async (id: string) => { await db.projects.delete(id); toast.success("O'chirildi"); };
  const filtered = projects.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="page">
      <div className="page-title" style={{ justifyContent: "space-between" }}>
        <div className="flex items-center gap-3"><FolderKanban /><h1>Loyihalar</h1></div>
        <div style={{ position: "relative" }}>
          <Search style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "var(--concrete-grey)" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Qidirish..."
            className="field-input" style={{ paddingLeft: 32, width: 240 }} />
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="card-title">Yangi loyiha</h2>
        <div className="form-grid form-grid-2" style={{ gridTemplateColumns: "1fr 1fr 1fr auto" }}>
          <input placeholder="Loyiha nomi" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="field-input" />
          <input placeholder="Mijoz" value={form.client} onChange={e => setForm({...form, client: e.target.value})} className="field-input" />
          <input placeholder="Manzil" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="field-input" />
          <button onClick={create} className="btn btn-solid"><Plus style={{ width: 16, height: 16 }} /> Yaratish</button>
        </div>
      </div>

      <div className="stat-grid">
        {filtered.length === 0 && <p className="muted" style={{ gridColumn: "1/-1", textAlign: "center", padding: 32 }}>Loyihalar yo'q</p>}
        {filtered.map(p => (
          <div key={p.id} className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="strong" style={{ color: "var(--blueprint-navy)" }}>{p.name}</h3>
                <p className="text-xs muted mono" style={{ fontFamily: "var(--font-mono)" }}>{p.number}</p>
              </div>
              <button onClick={() => del(p.id)} className="icon-btn danger" style={{ padding: 4 }}>
                <Trash2 style={{ width: 16, height: 16, color: "var(--error-red)" }} />
              </button>
            </div>
            <p className="text-sm muted">Mijoz: {p.client || "—"}</p>
            <p className="text-sm muted">Manzil: {p.location || "—"}</p>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(167,176,186,.2)" }}>
              <span className={`badge ${p.status === "active" ? "success" : "grey"}`}>{p.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
