"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { PILLARS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function Pillars() {
  const { t, lang } = useLang();
  return (
    <section id="pillars" className="hair-t py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="01" title={t(UI.pillars.title)} body={t(UI.pillars.body)} />

        <div className="mt-16 space-y-16">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-14"
            >
              <div>
                <div className="flex items-baseline gap-4 mb-2">
                  <div className="display numerals text-6xl font-black leading-none" style={{ color: p.hex }}>
                    {String(p.index).padStart(2, "0")}
                  </div>
                  <div
                    className="display text-3xl font-light leading-none"
                    style={{ color: p.hex, textShadow: `0 0 22px ${p.hex}44` }}
                  >
                    {p.glyph}
                  </div>
                </div>
                <div className="display text-2xl font-bold mt-3">{p.name[lang]}</div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-cosmos-200/70 mt-1">
                  {p.domain[lang]}
                </div>
                <div className="mt-4 text-sm text-cosmos-50/80 leading-relaxed italic">
                  &laquo; {p.goal[lang]} &raquo;
                </div>
                <div className="mt-5 text-[10px] uppercase tracking-[0.22em] text-cosmos-200/55 numerals">
                  {p.bandwidthLabel[lang]}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.techs[lang].map((tk) => (
                    <span
                      key={tk}
                      className="text-[11px] px-2 py-0.5 rounded-full hair text-cosmos-50/80"
                    >
                      {tk}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-4 leading-relaxed text-cosmos-50/85 max-w-2xl pt-1 text-[17px]">
                <p className="display text-xl" style={{ color: p.hex }}>{p.blurb[lang]}</p>
                {p.longform[lang].map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
