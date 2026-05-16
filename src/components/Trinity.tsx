"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { TRINITY, SUPREME_ENTITIES, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function Trinity() {
  const { t, lang } = useLang();
  return (
    <section id="trinity" className="hair-t py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="03" title={t(UI.trinity.title)} body={t(UI.trinity.body)} />

        <div className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-10">
          {/* Trinity table */}
          <div className="hair rounded-2xl overflow-hidden">
            <div className="grid grid-cols-[minmax(140px,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70 px-4 py-3 hair-b">
              <div>{lang === "en" ? "Scope" : "尺度"}</div>
              <div className="text-pillar-matter">{lang === "en" ? "Matter · 物质" : "物质 · Matter"}</div>
              <div className="text-pillar-info">{lang === "en" ? "Information · 信息" : "信息 · Info"}</div>
              <div className="text-pillar-energy">{lang === "en" ? "Energy · 能量" : "能量 · Energy"}</div>
            </div>
            {TRINITY.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.4) }}
                className="grid grid-cols-[minmax(140px,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center px-4 py-2.5 hair-b last:border-b-0 row-hover text-[14px]"
              >
                <div className="display text-cosmos-50 font-medium">{row.scope[lang]}</div>
                <div className="text-cosmos-50/85">{row.matter[lang]}</div>
                <div className="text-cosmos-50/85">{row.info[lang]}</div>
                <div className="text-cosmos-50/85">{row.energy[lang]}</div>
              </motion.div>
            ))}
          </div>

          {/* Supreme entities side panel */}
          <div>
            <div className="display text-lg font-medium mb-3 text-cosmos-100/90">
              {lang === "en" ? "Each system names its supreme entity" : "每一种系统都为它的至高之物起名"}
            </div>
            <div className="hair rounded-2xl overflow-hidden">
              {SUPREME_ENTITIES.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.3) }}
                  className="grid grid-cols-[1fr_1fr] items-center px-4 py-2.5 hair-b last:border-b-0 text-[13px]"
                >
                  <div className="display text-cosmos-50/90">{s.ideology[lang]}</div>
                  <div className="text-cosmos-200/85">{s.supreme[lang]}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
