"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, type MouseEvent as ReactMouseEvent } from "react";
import { biography } from "@/data/about";
import { Reveal } from "@/components/motion/reveal";

const ambientParticles = [
  { left: "8%", top: "20%", size: 3, duration: 7, delay: 0 },
  { left: "16%", top: "68%", size: 2, duration: 8, delay: 1.4 },
  { left: "34%", top: "35%", size: 2, duration: 6.5, delay: 0.7 },
  { left: "48%", top: "82%", size: 3, duration: 9, delay: 2 },
  { left: "63%", top: "18%", size: 2, duration: 7.5, delay: 1 },
  { left: "76%", top: "60%", size: 3, duration: 8.5, delay: 2.6 },
  { left: "88%", top: "30%", size: 2, duration: 6, delay: 1.8 },
  { left: "94%", top: "78%", size: 2, duration: 9.5, delay: 0.4 },
] as const;

export function BiographySection() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const section = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - section.left;
    const y = event.clientY - section.top;

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, var(--accent-glow-soft), transparent 80%)`;
    }
  };

  return (
    <section
      id="about"
      className="section-padding relative min-h-screen scroll-mt-20 overflow-hidden bg-black [padding-top:clamp(8.5rem,13vw,11rem)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
      }}
    >
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-300"
      />
      <div
        className="pointer-events-none absolute -left-40 -top-40 z-0 h-96 w-96 rounded-full blur-[128px]"
        style={{ background: "var(--accent-glow)" }}
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 z-0 h-96 w-96 rounded-full blur-[140px]"
        style={{ background: "var(--accent-glow)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/3 z-0 h-[30rem] w-[30rem] rounded-full blur-[160px]"
        style={{ background: "var(--accent-glow-soft)" }}
      />

      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {ambientParticles.map((particle, index) => (
          <motion.div
            key={`${particle.left}-${particle.top}`}
            className="absolute rounded-full bg-gold"
            style={{ boxShadow: "0 0 14px var(--accent-glow-strong)" }}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{ y: [0, -20, 0], opacity: [0.08, 0.2, 0.08] }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {index % 3 === 0 && (
              <svg
                className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 text-gold"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M9 18V5l10-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="16" cy="16" r="3" />
              </svg>
            )}
          </motion.div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-10">
        <svg
          className="h-full w-full text-gold/30"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M-100 100 C 300 200, 600 0, 1300 300" stroke="currentColor" />
          <path d="M-100 180 C 300 280, 600 80, 1300 380" stroke="currentColor" />
          <path d="M-100 260 C 300 360, 600 160, 1300 460" stroke="currentColor" />
          <path d="M-100 340 C 300 440, 600 240, 1300 540" stroke="currentColor" />
          <path d="M-100 420 C 300 520, 600 320, 1300 620" stroke="currentColor" />
          <path d="M-100 500 C 300 600, 600 400, 1300 700" stroke="currentColor" />
        </svg>
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-10 xl:gap-28">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col items-center gap-4">
            <motion.div
              id="portrait"
              whileHover={{ y: -8, rotate: -0.5 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="portrait-frame group relative aspect-[4/5] w-full max-w-[32rem] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#141414] p-2 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            >
              <div className="relative h-full overflow-hidden rounded-[1.35rem]">
                <Image
                  alt="Yuirist - Fingerstyle Guitarist"
                  className="rounded-xl object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  src="/yuirist_pp.jpg"
                />
              </div>
            </motion.div>

            <div
              className="mt-4 flex items-center justify-center gap-6"
              aria-label="Social profiles"
            >
              <a
                href="https://www.instagram.com/_dnishj?igsh=bXU3cjkwdHprbWVt&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Yuirist on Instagram"
                className="flex size-14 items-center justify-center rounded-full border border-border bg-bg-card/60 p-4 text-text-secondary shadow-glass transition-all duration-300 hover:scale-110 hover:border-accent/40 hover:text-accent sm:size-16"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="sm:size-8"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@yuirist?si=Lk5IqVfJTVGrK927"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch Yuirist on YouTube"
                className="flex size-14 items-center justify-center rounded-full border border-border bg-bg-card/60 p-4 text-text-secondary shadow-glass transition-all duration-300 hover:scale-110 hover:border-accent/40 hover:text-accent sm:size-16"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="sm:size-8"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow">Behind the music</p>
            <h1 className="mt-5 bg-gradient-to-r from-white via-zinc-200 to-amber-200 bg-clip-text text-4xl font-bold tracking-[-0.04em] text-transparent sm:text-5xl lg:text-6xl">
              Who is Yuirist?
            </h1>
            <div className="mt-7 h-px w-20 bg-gradient-to-r from-gold to-transparent" />
          </Reveal>

          <div className="mt-10 space-y-7">
            {biography.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.04} blur>
                <p
                  className={`leading-8 text-white/55 ${
                    index === 0
                      ? "text-lg text-white/70 sm:text-xl sm:leading-9"
                      : "text-base"
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
