"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { PILLARS, PLANES, UI } from "@/lib/data";
import { SectionTitle } from "./Shared";

export default function PlanesMatrix() {
  const { t, lang } = useLang();
  const colorOf = (key: string) => {
    const p = PILLARS.find((x) => x.key === key);
    return p ? p.hex : "#f5e9c8";
  };
  return (
    <section id="planes" className="hair-t py-24 sm:py-32 bg-cosmos-950/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="02" title={t(UI.planes.title)} body={t(UI.planes.body)} />

        <div className="mt-12 hair rounded-2xl overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-[44px_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.2fr)] text-[10px] uppercase tracking-[0.18em] text-cosmos-200/70 px-4 py-3 hair-b numerals">
            <div className="text-right">№</div>
            <div>{lang === "en" ? "Layer" : "层级"}</div>
            <div>{lang === "en" ? "Emerging tech" : "新兴技术"}</div>
            <div>{lang === "en" ? "Plane" : "位面"}</div>
            <div>{lang === "en" ? "Value · Stance" : "价值观"}</div>
            <div>{lang === "en" ? "Product · Name" : "产品名"}</div>
          </div>
          {PLANES.map((row, i) => (
            <motion.div
              key={row.index}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.4) }}
              className="grid grid-cols-[44px_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.2fr)] items-center px-4 py-3 hair-b last:border-b-0 row-hover text-sm"
            >
              <div className="text-right numerals text-[12px] text-cosmos-200/55">
                {String(row.index).padStart(2, "0")}
              </div>
              <div className="display text-[15px]" style={{ color: colorOf(row.pillar) }}>
                {row.layer[lang]}
              </div>
              <div className="text-cosmos-50/90 font-medium">{row.tech[lang]}</div>
              <div className="text-cosmos-200/80 text-[13px]">{row.plane[lang]}</div>
              <div className="text-cosmos-50/80 text-[13px]">{row.value[lang]}</div>
              <div className="display text-cosmos-50 text-[14px]">{row.productName[lang]}</div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-xs text-cosmos-200/55 italic max-w-3xl">
          {lang === "en"
            ? "Read across: each row begins with the strata of reality the technology touches (from dimension down to design), then names the technology, the cognitive plane it inhabits, the value it serves, and a product-of-the-future name from Gewenbo's original table."
            : "横向阅读：每一行从该技术所触及的现实层级开始（从维度到设计），到这项技术本身、它栖居的认知面、它所服务的价值，再到原表中那个未来感的产品名。"}
        </p>
      </div>
    </section>
  );
}
