"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, FolderKanban, Calculator, Box, BrickWall,
  Building2, Home, Layers, Paintbrush, Zap, Droplets,
  Table2, FileText, Package, BarChart3, Settings, Menu, X, PenTool,
} from "lucide-react";
import { useT } from "@/hooks/useT";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = useT();

  const NAV = [
    { group: "Ish maydoni", items: [
      { href: "/", label: t.nav.workspace, icon: LayoutDashboard },
      { href: "/projects", label: t.nav.projects, icon: FolderKanban },
      { href: "/drawing", label: t.nav.drawing, icon: PenTool },
    ]},
    { group: "Kalkulyatorlar", items: [
      { href: "/calculator/material", label: t.nav.material, icon: Calculator },
      { href: "/calculator/concrete", label: t.nav.concrete, icon: Box },
      { href: "/calculator/masonry", label: t.nav.masonry, icon: BrickWall },
      { href: "/calculator/foundation", label: t.nav.foundation, icon: Building2 },
      { href: "/calculator/roofing", label: t.nav.roofing, icon: Home },
      { href: "/calculator/flooring", label: t.nav.flooring, icon: Layers },
      { href: "/calculator/paint", label: t.nav.paint, icon: Paintbrush },
      { href: "/calculator/electrical", label: t.nav.electrical, icon: Zap },
      { href: "/calculator/plumbing", label: t.nav.plumbing, icon: Droplets },
    ]},
    { group: "Hujjatlar", items: [
      { href: "/boq", label: t.nav.boq, icon: Table2 },
      { href: "/estimates", label: t.nav.estimates, icon: FileText },
      { href: "/catalog", label: t.nav.catalog, icon: Package },
      { href: "/reports", label: t.nav.reports, icon: BarChart3 },
    ]},
    { group: "Tizim", items: [
      { href: "/settings", label: t.nav.settings, icon: Settings },
    ]},
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div>
            <h1 className="sidebar-title">{t.brand}</h1>
            <p className="sidebar-subtitle">{t.tagline}</p>
          </div>
          <button className="hamburger" style={{ color: "#fff" }} onClick={() => setOpen(false)}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {NAV.map((g) => (
            <div key={g.group} className="nav-group">
              <p className="nav-group-label">{g.group}</p>
              <div>
                {g.items.map((it) => {
                  const Icon = it.icon;
                  const active = pathname === it.href || (it.href !== "/" && pathname.startsWith(it.href));
                  return (
                    <Link key={it.href} href={it.href} onClick={() => setOpen(false)}
                      className={`nav-item ${active ? "active" : ""}`}>
                      <Icon />
                      <span>{it.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setOpen(true)}>
            <Menu style={{ width: 20, height: 20 }} />
          </button>
          <span className="topbar-meta hidden-mobile">UZS · O'zbekiston qurilish bozori</span>
          <div style={{ flex: 1 }} />
          <span className="topbar-version">v1.0</span>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
