"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { THREE_FLOWS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function ThreeFlows() {
  const { t, lang } = useLang();
  return (
    <section id="flows" className="hair-t py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="09" title={t(UI.flows.title)} body={t(UI.flows.body)} />

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {THREE_FLOWS.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative p-7 rounded-2xl hair bg-cosmos-900/40"
            >
              <div className="absolute -top-px left-6 right-6 h-px" style={{ background: f.hex }} />
              <div className="flex items-baseline gap-3">
                <div className="display text-5xl" style={{ color: f.hex, textShadow: `0 0 28px ${f.hex}66` }}>
                  {f.glyph}
                </div>
                <div className="display text-2xl font-bold">{f.name[lang]}</div>
              </div>
              <dl className="mt-6 space-y-3 text-[13px]">
                <Row k={lang === "en" ? "Essence"   : "本质"}      v={f.essence[lang]} />
                <Row k={lang === "en" ? "Solves"    : "解决"}      v={f.problem[lang]} />
                <Row k={lang === "en" ? "Apps"      : "应用"}      v={f.apps[lang]} />
                <Row k={lang === "en" ? "Meaning"   : "意义"}      v={f.meaning[lang]} />
                <Row k={lang === "en" ? "Mastery"   : "掌控"}      v={f.mastery[lang]} hex={f.hex} />
              </dl>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, hex }: { k: string; v: string; hex?: string }) {
  return (
    <div className="grid grid-cols-[68px_1fr] gap-3">
      <dt className="uppercase tracking-[0.16em] text-cosmos-200/55 text-[10px] pt-0.5">{k}</dt>
      <dd className={hex ? "display font-medium" : "text-cosmos-50/85"} style={hex ? { color: hex } : undefined}>
        {v}
      </dd>
    </div>
  );
}
