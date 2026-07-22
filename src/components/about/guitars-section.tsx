"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const guitars = [
  {
    id: 1,
    brand: "Enya",
    name: "Nexg 2",
    image: "/guitar1.png",
  },
  {
    id: 2,
    brand: "Enya",
    name: "Nova Go Sonic",
    image: "/guitar2.jpg",
  },
  {
    id: 3,
    brand: "Tiger Rogen",
    name: "The Jalur Gemilang",
    image: "/guitar3.jpg",
  },
] as const;

export function GuitarsSection() {
  return (
    <section
      id="guitars"
      className="section-padding scroll-mt-20 overflow-hidden bg-[#121212]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Instruments & Gear</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Guitars
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/45">
            The acoustic instruments used in my performances and recordings.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {guitars.map((guitar, index) => (
            <motion.article
              key={guitar.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="accent-card-hover group overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#181818]/90 shadow-[0_24px_70px_rgba(0,0,0,0.25)] hover:-translate-y-2"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#101010]">
                <Image
                  src={guitar.image}
                  alt={`${guitar.brand} ${guitar.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {guitar.brand}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold sm:text-2xl">
                  {guitar.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
