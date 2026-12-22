"use client";
import { useApp } from "@/stores/app";
import { Settings as SettingsIcon } from "lucide-react";
import { Locale, Currency } from "@/types";

export default function SettingsPage() {
  const app = useApp();
  return (
    <div className="page-narrow">
      <div className="page-title"><SettingsIcon /><h1>Sozlamalar</h1></div>
      <div className="card">
        <label className="field">
          <span className="field-label">Til</span>
          <select value={app.locale} onChange={e => app.setLocale(e.target.value as Locale)} className="field-input">
            <option value="uz">O'zbek (lotin)</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Valyuta</span>
          <select value={app.currency} onChange={e => app.setCurrency(e.target.value as Currency)} className="field-input">
            <option value="UZS">UZS</option><option value="USD">USD</option><option value="EUR">EUR</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Aniqlik (decimal)</span>
          <input type="number" min={0} max={6} value={app.precision} onChange={e => app.setPrecision(Number(e.target.value))} className="field-input mono" />
        </label>
      </div>
    </div>
  );
}
