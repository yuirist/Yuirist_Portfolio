"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const idols = [
  {
    name: "Anwar Amzah",
    nationality: "Malaysia",
    flag: "🇲🇾",
    image: "/idol1.jpg",
  },
  {
    name: "Sungha Jung",
    nationality: "South Korea",
    flag: "🇰🇷",
    image: "/idol2.jpg",
  },
  {
    name: "Eddie van der Meer",
    nationality: "Netherlands",
    flag: "🇳🇱",
    image: "/idol3.jpg",
  },
] as const;

export function InspirationsIdols() {
  return (
    <section
      id="inspirations"
      className="section-padding scroll-mt-20 overflow-hidden bg-[#121212]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">The artists who shaped the path</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Inspirations & <span className="text-gold">Idols</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/45">
            Three fingerstyle guitarists whose creativity and passion continue
            to inspire Yuirist every day.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {idols.map((idol, index) => (
            <motion.article
              key={idol.name}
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
                  src={idol.image}
                  alt={`${idol.name}, fingerstyle guitarist from ${idol.nationality}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold sm:text-2xl">
                  {idol.name}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-white/45">
                  <span aria-hidden>{idol.flag}</span>
                  <span>{idol.nationality}</span>
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
