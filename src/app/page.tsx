"use client";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/database/db";
import { seedIfEmpty } from "@/lib/database/seed";
import { useEffect } from "react";
import { FolderKanban, Calculator, FileText, ArrowRight, Ruler } from "lucide-react";

export default function HomePage() {
  useEffect(() => { seedIfEmpty(); }, []);
  const projects = useLiveQuery(() => db.projects.toArray()) ?? [];
  const calculations = useLiveQuery(() => db.calculations.toArray()) ?? [];
  const estimates = useLiveQuery(() => db.estimates.toArray()) ?? [];

  const stats = [
    { label: "Loyihalar", value: projects.length, icon: FolderKanban },
    { label: "Hisob-kitoblar", value: calculations.length, icon: Calculator },
    { label: "Smetalari", value: estimates.length, icon: FileText },
  ];

  return (
    <div className="page">
      <section className="blueprint-hero">
        <p className="hero-kicker">Engineering Estimation Studio</p>
        <h1 className="hero-title">
          Qurilishni aniq hisoblang.<br />
          <span className="accent">Xarajatlarni nazorat qiling.</span>
        </h1>
        <p className="hero-desc">
          O'zbekiston qurilish bozori uchun professional hisob-kitob platformasi.
          Geometriyadan tayyor smetagacha — barchasi bir joyda.
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="btn btn-primary">Loyiha yaratish</Link>
          <Link href="/calculator/concrete" className="btn btn-outline">Beton kalkulyatori</Link>
        </div>
        <Ruler className="hero-icon-deco" />
      </section>

      <div className="stat-grid">
        {stats.map((s) => {
          const I = s.icon;
          return (
            <div key={s.label} className="stat-card">
              <div className="stat-head">
                <span className="stat-label">{s.label}</span>
                <I />
              </div>
              <p className="stat-value">{s.value}</p>
            </div>
          );
        })}
      </div>

      <section>
        <h2 className="card-title" style={{ marginBottom: 16 }}>Tez boshlash</h2>
        <div className="action-grid">
          {[
            { href: "/calculator/concrete", title: "Beton hajmi", desc: "Poydevor, ustun, plita" },
            { href: "/calculator/masonry", title: "G'isht / Blok", desc: "Devor uchun material" },
            { href: "/boq", title: "BOQ Studio", desc: "Smeta jadvali" },
          ].map((a) => (
            <Link key={a.href} href={a.href} className="action-card">
              <div className="flex items-center justify-between mb-4">
                <h3>{a.title}</h3>
                <ArrowRight style={{ width: 16, height: 16, color: "var(--concrete-grey)" }} />
              </div>
              <p>{a.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
