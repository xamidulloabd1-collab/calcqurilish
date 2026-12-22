"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function ReportsPage() {
  const calculations = useLiveQuery(() => db.calculations.toArray()) ?? [];
  const estimates = useLiveQuery(() => db.estimates.toArray()) ?? [];
  const byModule = calculations.reduce<Record<string, number>>((acc, c) => {
    acc[c.module] = (acc[c.module] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.entries(byModule).map(([name, value]) => ({ name, value }));
  const totalEstimated = estimates.reduce((s, e) => s + e.total, 0);

  return (
    <div className="page">
      <div className="page-title"><BarChart3 /><h1>Hisobotlar</h1></div>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">Hisob-kitoblar</div><p className="stat-value">{calculations.length}</p></div>
        <div className="stat-card"><div className="stat-label">Smetalari</div><p className="stat-value">{estimates.length}</p></div>
        <div className="stat-card"><div className="stat-label">Umumiy summa</div><p className="stat-value" style={{ fontSize: 22 }}>{fmt(totalEstimated)}</p></div>
      </div>
      <div className="card">
        <h2 className="card-title">Modul bo'yicha hisob-kitoblar</h2>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A7B0BA" />
              <XAxis dataKey="name" /><YAxis /><Tooltip />
              <Bar dataKey="value" fill="#244A70" />
            </BarChart>
          </ResponsiveContainer>
        ) : <p className="muted" style={{ textAlign: "center", padding: 32 }}>Ma'lumot yo'q</p>}
      </div>
    </div>
  );
}

function fmt(v: number) {
  return new Intl.NumberFormat("uz-UZ", { style: "currency", currency: "UZS", maximumFractionDigits: 0 }).format(v);
}
