"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { PILLARS, UI } from "@/lib/data";

export default function Hero() {
  const { t, lang } = useLang();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-24 pb-28 sm:pt-32 sm:pb-40 grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
        <div>
          <div className="text-[11px] uppercase tracking-[0.3em] text-cosmos-200/70 mb-6 numerals">
            {t(UI.hero.eyebrow)}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
          >
            {t(UI.hero.title)}
          </motion.h1>
          <p className="mt-8 text-lg leading-relaxed text-cosmos-50/85 max-w-xl">
            {t(UI.hero.body)}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-[12px] uppercase tracking-[0.16em]">
            <a href="#pillars" className="px-4 py-2 hair rounded-full hover:bg-cosmos-50/5 transition-colors">
              {lang === "en" ? "Enter the five pillars" : "走进五柱"} →
            </a>
            <a href="#maturity" className="px-4 py-2 rounded-full text-cosmos-200/70 hover:text-cosmos-50 transition-colors">
              {lang === "en" ? "Maturity ladder L1–L5" : "成熟度阶梯 L1–L5"}
            </a>
          </div>
        </div>

        <Orrery />
      </div>
    </section>
  );
}

function Orrery() {
  const { lang } = useLang();
  // 5 orbiting pillars around a central singularity
  const R = 200;
  return (
    <div className="relative w-full h-[420px] sm:h-[520px] flex items-center justify-center">
      {/* Backdrop rings */}
      <svg viewBox="-260 -260 520 520" className="absolute inset-0 w-full h-full" aria-hidden>
        {[80, 140, 200, 250].map((r, i) => (
          <circle key={i} cx="0" cy="0" r={r} fill="none" stroke="rgba(245,233,200,0.06)" strokeWidth="0.8" />
        ))}
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#f5e9c8" stopOpacity="1" />
            <stop offset="0.4" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="1" stopColor="#050405" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Core singularity */}
        <circle cx="0" cy="0" r="48" fill="url(#core)" />
        <circle cx="0" cy="0" r="6" fill="#f5e9c8" />
      </svg>
      {/* Orbiting pillars */}
      <div className="absolute inset-0 animate-orbit">
        {PILLARS.map((p, i) => {
          const angle = (i / PILLARS.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * R;
          const y = Math.sin(angle) * R;
          return (
            <motion.div
              key={p.key}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top:  `calc(50% + ${y}px)`,
                transform: "translate(-50%,-50%)",
              }}
            >
              {/* Counter-rotate so the label stays upright */}
              <div className="flex flex-col items-center animate-orbit" style={{ animationDirection: "reverse" }}>
                <div
                  className="display text-4xl font-bold leading-none"
                  style={{ color: p.hex, textShadow: `0 0 24px ${p.hex}55` }}
                >
                  {p.glyph}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-cosmos-50/85">
                  {p.name[lang]}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
