"use client";

import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t(ui.languageToggle.label)}
      className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
    >
      {locale === "es" ? "EN" : "ES"}
    </button>
  );
}
