import { UnitLength, UnitArea, UnitVolume } from "@/types";

export const toMeters = (v: number, u: UnitLength): number => {
  switch (u) {
    case "mm": return v / 1000;
    case "cm": return v / 100;
    case "m": return v;
  }
};

export const fromMeters = (v: number, u: UnitLength): number => {
  switch (u) {
    case "mm": return v * 1000;
    case "cm": return v * 100;
    case "m": return v;
  }
};

export const areaToM2 = (v: number, u: UnitArea): number =>
  u === "cm2" ? v / 10000 : v;

export const volumeToM3 = (v: number, u: UnitVolume): number =>
  u === "cm3" ? v / 1_000_000 : v;

export const round = (v: number, digits = 4): number => {
  const f = Math.pow(10, digits);
  return Math.round((v + Number.EPSILON) * f) / f;
};

export const fmt = (v: number, digits = 2): string =>
  new Intl.NumberFormat("uz-UZ", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);

export const fmtUZS = (v: number): string =>
  new Intl.NumberFormat("uz-UZ", { style: "currency", currency: "UZS", maximumFractionDigits: 0 }).format(v);
