"use client";
import { useLang } from "./LangContext";
import { UI } from "@/lib/data";

const NAV_IDS = ["pillars", "planes", "trinity", "maturity", "intelligence", "civs", "units", "elements", "flows"];

export default function Header() {
  const { lang, toggle, t } = useLang();
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-cosmos-950/70 hair-b">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-14 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-3 group whitespace-nowrap shrink-0">
          <span className="text-xl pillar-text font-black tracking-tight display">◉</span>
          <span className="display text-base sm:text-lg font-medium whitespace-nowrap">{t(UI.brand)}</span>
          <span className="hidden xl:inline text-xs text-cosmos-200/55 numerals tracking-wider uppercase whitespace-nowrap">
            {t(UI.subtitle)}
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-4 text-[10.5px] uppercase tracking-[0.14em] text-cosmos-100/70 whitespace-nowrap overflow-hidden">
          {t(UI.nav).map((label, i) => (
            <a key={NAV_IDS[i]} href={`#${NAV_IDS[i]}`} className="hover:text-cosmos-50 transition-colors whitespace-nowrap">
              {label}
            </a>
          ))}
        </nav>
        <button
          onClick={toggle}
          aria-label="Toggle language"
          className="display text-sm px-3 py-1 rounded-full hair hover:bg-cosmos-50/5 transition-colors numerals"
        >
          {lang === "en" ? "中" : "EN"}
        </button>
      </div>
      <div className="pillar-bar h-px w-full opacity-70" />
    </header>
  );
}
