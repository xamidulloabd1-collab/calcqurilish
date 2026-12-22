"use client";
import { useApp } from "@/stores/app";
import { translations, Locale } from "@/lib/i18n/translations";

export function useT() {
  const locale = useApp(s => s.locale) as Locale;
  return translations[locale] || translations.uz;
}
