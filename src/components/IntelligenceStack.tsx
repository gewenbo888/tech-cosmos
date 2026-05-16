"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { INTELLIGENCE_STACK, STACK_COLS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function IntelligenceStack() {
  const { t, lang } = useLang();
  return (
    <section id="intelligence" className="hair-t py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="05" title={t(UI.intelligence.title)} body={t(UI.intelligence.body)} />

        <div className="mt-12 hair rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[160px_repeat(4,1fr)] hair-b">
            <div className="px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70">
              {lang === "en" ? "Ingredient" : "成分"}
            </div>
            {STACK_COLS.map((c, i) => (
              <div key={i} className="px-4 py-3 hair-l text-center">
                <div className="display text-[14px]" style={{ color: c.hex }}>
                  {lang === "en" ? c.en : c.zh}
                </div>
              </div>
            ))}
          </div>
          {INTELLIGENCE_STACK.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="grid grid-cols-[160px_repeat(4,1fr)] hair-b last:border-b-0 text-[13px]"
            >
              <div className="px-4 py-4 display text-cosmos-50/95 font-medium">
                {row.feature[lang]}
              </div>
              {row.cols[lang].map((cell, j) => (
                <div key={j} className="px-4 py-4 hair-l text-cosmos-50/80">
                  {cell}
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-xs text-cosmos-200/55 italic max-w-3xl">
          {lang === "en"
            ? "Read down a column to see one species of intelligence; read across a row to see which ingredient differs across substrates. AI is not different in kind from nature — only in substrate."
            : "纵向阅读：看一种智能的全貌；横向阅读：看同一种成分在不同载体上有何不同。AI 与自然不在种类上不同——只在载体上不同。"}
        </p>
      </div>
    </section>
  );
}
