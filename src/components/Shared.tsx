"use client";
import { motion } from "framer-motion";

export function SectionTitle({
  eyebrow, title, body,
}: { eyebrow: string; title: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="max-w-3xl"
    >
      <div className="text-[11px] uppercase tracking-[0.3em] text-cosmos-200/55 numerals mb-3">
        §{eyebrow}
      </div>
      <h2 className="display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      <p className="mt-5 text-cosmos-50/80 leading-relaxed max-w-2xl">{body}</p>
    </motion.div>
  );
}
