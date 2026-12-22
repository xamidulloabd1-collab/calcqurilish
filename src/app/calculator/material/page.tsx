"use client";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";

export default function MaterialPage() {
  return (
    <div className="page-narrow">
      <div className="page-title"><Calculator /><h1>Material kalkulyatori</h1></div>
      <p className="muted mb-6">Material turini tanlang va tegishli kalkulyatorga o'ting.</p>
      <div className="action-grid">
        {[
          { href: "/calculator/concrete", title: "Beton", desc: "Poydevor, plita, ustun" },
          { href: "/calculator/masonry", title: "G'isht / Blok", desc: "Devor materiallari" },
          { href: "/calculator/paint", title: "Bo'yoq / Suvoq", desc: "Devor pardoz" },
          { href: "/calculator/foundation", title: "Poydevor", desc: "Fundament hisobi" },
          { href: "/calculator/roofing", title: "Tom", desc: "Tom qoplamasi" },
          { href: "/calculator/flooring", title: "Pol", desc: "Kafel, laminat" },
        ].map(m => (
          <Link key={m.href} href={m.href} className="action-card">
            <div className="flex items-center justify-between mb-4">
              <h3>{m.title}</h3>
              <ArrowRight style={{ width: 16, height: 16, color: "var(--concrete-grey)" }} />
            </div>
            <p>{m.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
