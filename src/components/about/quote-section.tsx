"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function QuoteSection() {
  return (
    <section className="section-padding px-5 sm:px-8 lg:px-10">
      <motion.blockquote
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/[0.09] bg-white/[0.035] px-7 py-16 text-center shadow-[0_0_100px_var(--accent-glow-soft)] backdrop-blur-xl sm:px-16 sm:py-24"
      >
        <div
          className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
          style={{ background: "var(--accent-glow)" }}
        />
        <Quote
          className="mx-auto mb-8 size-9 fill-gold/15 text-gold sm:size-11"
          strokeWidth={1.3}
          aria-hidden
        />
        <p className="relative text-2xl font-medium leading-snug tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          “The guitar became my voice
          <br className="hidden sm:block" /> when words were never enough.”
        </p>
        <div className="mx-auto mt-9 h-px w-12 bg-gold/70" />
        <footer className="mt-5 text-xs font-semibold uppercase tracking-[0.32em] text-white/35">
          Yuirist
        </footer>
      </motion.blockquote>
    </section>
  );
}
