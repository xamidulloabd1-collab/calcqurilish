import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Currency, Locale } from "@/types";

interface AppState {
  locale: Locale;
  currency: Currency;
  theme: "light" | "dark" | "system";
  precision: number;
  setLocale: (l: Locale) => void;
  setCurrency: (c: Currency) => void;
  setTheme: (t: AppState["theme"]) => void;
  setPrecision: (p: number) => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      locale: "uz",
      currency: "UZS",
      theme: "light",
      precision: 2,
      setLocale: (l) => set({ locale: l }),
      setCurrency: (c) => set({ currency: c }),
      setTheme: (t) => set({ theme: t }),
      setPrecision: (p) => set({ precision: p }),
    }),
    { name: "qurilishcalc-app" }
  )
);
