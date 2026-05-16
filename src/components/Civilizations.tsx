"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "./LangContext";
import { CIV_PAIRS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function Civilizations() {
  const { t, lang } = useLang();
  // Build era groups
  const eras: string[] = [];
  for (const p of CIV_PAIRS) {
    const key = p.era[lang];
    if (!eras.includes(key)) eras.push(key);
  }
  const [activeEra, setActiveEra] = useState<string | null>(null);

  const visible = activeEra
    ? CIV_PAIRS.filter((p) => p.era[lang] === activeEra)
    : CIV_PAIRS;

  return (
    <section id="civs" className="hair-t py-24 sm:py-32 bg-cosmos-950/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="06" title={t(UI.civs.title)} body={t(UI.civs.body)} />

        {/* Era filter chips */}
        <div className="mt-10 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em]">
          <button
            onClick={() => setActiveEra(null)}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              activeEra === null ? "bg-cosmos-50 text-cosmos-900" : "hair text-cosmos-100/80 hover:bg-cosmos-50/5"
            }`}
          >
            {lang === "en" ? "All eras" : "全部"}
          </button>
          {eras.map((e) => (
            <button
              key={e}
              onClick={() => setActiveEra(e)}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeEra === e ? "bg-cosmos-50 text-cosmos-900" : "hair text-cosmos-100/80 hover:bg-cosmos-50/5"
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <div className="mt-8 hair rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[140px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)] text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70 px-4 py-3 hair-b">
            <div>{lang === "en" ? "Era" : "时代"}</div>
            <div>{lang === "en" ? "West" : "西方"}</div>
            <div>{lang === "en" ? "China" : "中国"}</div>
            <div>{lang === "en" ? "Role" : "角色"}</div>
          </div>
          {visible.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.01, 0.25) }}
              className="grid grid-cols-[140px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)] items-center px-4 py-2.5 hair-b last:border-b-0 row-hover text-sm"
            >
              <div className="text-[11px] uppercase tracking-[0.16em] text-cosmos-200/70">{p.era[lang]}</div>
              <div className="display text-cosmos-50/95">{p.west[lang]}</div>
              <div className="display text-cosmos-50/95">{p.china[lang]}</div>
              <div className="text-cosmos-100/75 text-[12px]">{p.role[lang]}</div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-xs text-cosmos-200/55 italic max-w-3xl">
          {lang === "en"
            ? "Pair by pair, the two great civilisations of the Eurasian rim produce the same role at roughly the same moment. The rhyme is a structural feature of complex civilisations, not coincidence."
            : "一对一对地，欧亚大陆两端的两个伟大文明在大致同一时刻产生了相同的角色。这种押韵是复杂文明的结构特征，不是巧合。"}
        </p>
      </div>
    </section>
  );
}
