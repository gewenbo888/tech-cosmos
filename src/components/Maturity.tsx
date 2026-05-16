"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { MATURITY, PILLARS, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function Maturity() {
  const { t, lang } = useLang();
  const colorOf = (key: string) => PILLARS.find((p) => p.key === key)?.hex ?? "#f5e9c8";
  return (
    <section id="maturity" className="hair-t py-24 sm:py-32 bg-cosmos-950/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="04" title={t(UI.maturity.title)} body={t(UI.maturity.body)} />

        <div className="mt-12 overflow-x-auto -mx-5 sm:-mx-8 px-5 sm:px-8">
          <div className="min-w-[940px] hair rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[200px_repeat(5,1fr)] text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70 px-4 py-3 hair-b numerals">
              <div>{lang === "en" ? "Track" : "赛道"}</div>
              {t(UI.maturity.rungs).map((r, i) => (
                <div key={i} className="text-center">{r}</div>
              ))}
            </div>

            {MATURITY.map((track, i) => (
              <motion.div
                key={track.key}
                initial={{ opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.35) }}
                className="grid grid-cols-[200px_repeat(5,1fr)] items-stretch hair-b last:border-b-0"
              >
                <div className="px-4 py-3 hair-r flex flex-col justify-center">
                  <div className="display text-[15px] font-medium" style={{ color: colorOf(track.pillar) }}>
                    {track.name[lang]}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-cosmos-200/55 mt-0.5">
                    {lang === "en" ? "pillar · " : "支柱 · "}
                    {PILLARS.find((p) => p.key === track.pillar)?.name[lang]}
                  </div>
                </div>
                {track.levels[lang].map((cell, j) => (
                  <div key={j} className="px-3 py-3 hair-r last:border-r-0 text-[13px] leading-snug">
                    <div className="text-[10px] numerals tracking-[0.16em] uppercase mb-1" style={{ color: colorOf(track.pillar), opacity: 0.6 }}>
                      L{j + 1}
                    </div>
                    {cell}
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-cosmos-200/55 italic max-w-3xl">
          {lang === "en"
            ? "Each row is a track. Each column is a generation. The five rungs are not labels — they are checkpoints. Plot any country, any company, any team you know onto this grid."
            : "每一行是一条赛道；每一列是一代人。五级阶梯不是标签——是检查点。把你认识的任何国家、公司、团队投到这张网格上。"}
        </p>
      </div>
    </section>
  );
}
