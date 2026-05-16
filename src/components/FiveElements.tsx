"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { FIVE_ELEMENTS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function FiveElements() {
  const { t, lang } = useLang();
  return (
    <section id="elements" className="hair-t py-24 sm:py-32 bg-cosmos-950/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="08" title={t(UI.elements.title)} body={t(UI.elements.body)} />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          {FIVE_ELEMENTS.map((e, i) => (
            <motion.div
              key={e.el}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative p-6 rounded-2xl hair bg-cosmos-900/40"
            >
              <div className="absolute -top-px left-6 right-6 h-px" style={{ background: e.hex }} />
              <div className="display text-6xl font-black leading-none" style={{ color: e.hex, textShadow: `0 0 28px ${e.hex}55` }}>
                {e.cn}
              </div>
              <div className="display text-xl font-medium mt-2">{e.el}</div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {e.forces[lang].map((f) => (
                  <span key={f} className="text-[11px] px-2 py-0.5 rounded-full hair text-cosmos-50/85">
                    {f}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-[13px] text-cosmos-50/80 leading-relaxed">{e.blurb[lang]}</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-xs text-cosmos-200/55 italic max-w-3xl">
          {lang === "en"
            ? "人法地，地法天，天法道，道法自然 — Man follows Earth, Earth follows Heaven, Heaven follows the Dao, the Dao follows what is so of itself. The five elements are not metaphors. They are stable attractors of how power organises matter, energy and information."
            : "「人法地，地法天，天法道，道法自然」——五行不是比喻。它们是「权力如何组织物质、能量、信息」的稳态吸引子。"}
        </p>
      </div>
    </section>
  );
}
