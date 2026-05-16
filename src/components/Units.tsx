"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { MIN_UNITS, PILLARS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function Units() {
  const { t, lang } = useLang();
  const colorOf = (k: string) => PILLARS.find((p) => p.key === k)?.hex ?? "#f5e9c8";
  return (
    <section id="units" className="hair-t py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="07" title={t(UI.units.title)} body={t(UI.units.body)} />

        <div className="mt-12 hair rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70 px-4 py-3 hair-b">
            <div>{lang === "en" ? "Domain" : "领域"}</div>
            <div>{lang === "en" ? "Nature's unit" : "自然基本单位"}</div>
            <div>{lang === "en" ? "Human handle" : "人类操纵的基本单位"}</div>
            <div>{lang === "en" ? "Generation tech" : "生成 / 处理技术"}</div>
            <div>{lang === "en" ? "'fi' economy" : "fi 经济"}</div>
          </div>
          {MIN_UNITS.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -4 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] items-center px-4 py-2.5 hair-b last:border-b-0 row-hover text-sm"
            >
              <div className="display text-cosmos-50/95" style={{ color: colorOf(row.pillar) }}>{row.domain[lang]}</div>
              <div className="text-cosmos-50/80">{row.natural[lang]}</div>
              <div className="text-cosmos-50/80">{row.human[lang]}</div>
              <div className="text-cosmos-50/85">{row.tech[lang]}</div>
              <div className="display text-[13px]" style={{ color: colorOf(row.pillar) }}>{row.fi}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-sm text-cosmos-50/80 leading-relaxed max-w-3xl space-y-3">
          <p>
            {lang === "en"
              ? "If matter's smallest unit is the atom, biology's is the gene, information's is the token, culture's is the meme, energy's is the photon, trade's is the container — what is spacetime's? The question is open. The answer will name the next economy."
              : "如果物质的最小单位是原子、生命的是基因、信息的是 token、文化的是 meme、能量的是光子、贸易的是集装箱——那么时空的最小单位是什么？这个问题尚未有答案；答案将命名下一个经济体。"}
          </p>
          <p className="text-cosmos-200/70 italic">
            {lang === "en"
              ? "Payfi · Infofi · Enerfi · Chronofi · Spacetimefi · Biofi · Cultufi · Visufi — every domain gets its own 'fi' once its minimum unit becomes liquid."
              : "Payfi · Infofi · Enerfi · Chronofi · Spacetimefi · Biofi · Cultufi · Visufi —— 一旦最小单元变得可流通，每个领域都会有自己的 fi。"}
          </p>
        </div>
      </div>
    </section>
  );
}
