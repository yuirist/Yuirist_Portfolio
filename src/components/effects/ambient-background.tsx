"use client";

import { motion, useReducedMotion } from "framer-motion";

const particles = [
  { left: "8%", top: "18%", size: 2, duration: 8, delay: 0 },
  { left: "17%", top: "72%", size: 1, duration: 11, delay: 2 },
  { left: "31%", top: "35%", size: 2, duration: 10, delay: 4 },
  { left: "48%", top: "82%", size: 1, duration: 9, delay: 1 },
  { left: "64%", top: "22%", size: 2, duration: 12, delay: 3 },
  { left: "77%", top: "63%", size: 1, duration: 8, delay: 5 },
  { left: "89%", top: "31%", size: 2, duration: 10, delay: 2 },
  { left: "94%", top: "80%", size: 1, duration: 12, delay: 0 },
];

export function AmbientBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#090909]" />
      <div className="accent-glow-orb absolute -left-40 -top-40 h-96 w-96 rounded-full blur-[128px]" />
      <div
        className="absolute -right-40 top-1/2 h-96 w-96 rounded-full blur-[140px]"
        style={{ background: "var(--accent-glow)" }}
      />
      <div
        className="absolute -left-[20%] top-[5%] h-[55rem] w-[55rem] rounded-full blur-[130px]"
        style={{ background: "var(--accent-glow-soft)" }}
      />
      <div
        className="absolute -right-[15%] top-[45%] h-[45rem] w-[45rem] rounded-full blur-[140px]"
        style={{ background: "var(--accent-glow-soft)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, var(--accent-color) 0, transparent 24%), radial-gradient(circle at 82% 68%, var(--accent-color) 0, transparent 28%)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="acoustic-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </pattern>
          <linearGradient id="string-fade" x1="0" x2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.5" stopColor="currentColor" stopOpacity="1" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#acoustic-grid)" />
        {[340, 356, 372, 388, 404, 420].map((y) => (
          <path
            key={y}
            d={`M-40 ${y} Q 360 ${y - 20}, 720 ${y} T 1480 ${y}`}
            fill="none"
            stroke="url(#string-fade)"
            strokeWidth="1"
          />
        ))}
      </svg>
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-gold/50"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -18, 0], opacity: [0.15, 0.65, 0.15] }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="noise absolute inset-0 opacity-[0.025]" />
    </div>
  );
}
