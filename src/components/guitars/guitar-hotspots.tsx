"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";

const guitarsData = [
  {
    id: "nexg-2",
    name: "Enya Nexg 2",
    subtitle: "Smart Acoustic-Electric Guitar",
    image: "/guitar1.png",
    hotspots: [
      {
        id: "tuners",
        x: "31%",
        y: "14%",
        title: "Custom Gold Tuning Machines",
        description:
          "Precision 18:1 ratio gold tuners for rock-solid stability in alternate fingerstyle tunings.",
      },
      {
        id: "neck",
        x: "38%",
        y: "35%",
        title: "Carbon Fiber Composite Body & Neck",
        description:
          "Seamless acoustic-electric carbon fiber frame engineered for maximum resonance and pitch stability.",
      },
      {
        id: "touchscreen",
        x: "42%",
        y: "68%",
        title: "Color Touchscreen & DSP",
        description:
          "Onboard high-definition touchscreen for selecting onboard effects, drum tracks, loopers, and custom EQ presets.",
      },
      {
        id: "speaker",
        x: "45%",
        y: "80%",
        title: "80W AR Bluetooth Speaker System",
        description:
          "Integrated high-fidelity speaker system delivering full acoustic projection without external amplification.",
      },
    ],
  },
  {
    id: "nova-go-sonic",
    name: "Enya Nova Go Sonic",
    subtitle: "Smart Electric Guitar",
    image: "/guitar2.jpg",
    hotspots: [
      {
        id: "tuners",
        x: "35%",
        y: "18%",
        title: "Precision Tuning Machines",
        description:
          "Custom black die-cast tuners designed for rock-solid tuning stability in alternate fingerstyle & electric tunings.",
      },
      {
        id: "neck",
        x: "39%",
        y: "35%",
        title: "Carbon Fiber Composite Neck & Fretboard",
        description:
          "Weatherproof and ultra-durable carbon fiber construction that stays perfectly straight regardless of temperature or humidity changes.",
      },
      {
        id: "pickup",
        x: "42%",
        y: "56%",
        title: "Dual Humbucker Pickup System",
        description:
          "High-output humbuckers combined with built-in DSP for versatile acoustic simulations and high-gain electric tones.",
      },
      {
        id: "speaker-dsp",
        x: "46%",
        y: "72%",
        title: "Smart DSP Effects & Built-In Speaker",
        description:
          "Integrated wireless speaker powered by an onboard S1 DSP chip with built-in effects (Overdrive, Delay, Reverb, Chorus) for playing anywhere.",
      },
    ],
  },
  {
    id: "jalur-gemilang",
    name: "The Jalur Gemilang",
    subtitle: "Tiger Roden Acoustic Guitar",
    image: "/guitar3.jpg",
    hotspots: [
      {
        id: "headstock",
        x: "50%",
        y: "12%",
        title: "Classic Mahogany Headstock & Tuners",
        description:
          "Traditional 3+3 tuning peg setup with smooth gearing for delicate acoustic fingerstyle adjustments.",
      },
      {
        id: "soundhole-rosette",
        x: "50%",
        y: "46%",
        title: "Solid Spruce Top & Custom Rosette",
        description:
          "Solid Sitka Spruce top delivering warm, organic resonance and clear note articulation for fingerpicking.",
      },
      {
        id: "cutaway",
        x: "56%",
        y: "52%",
        title: "Venetian Cutaway & Pickup",
        description:
          "Provides easy access to higher frets with an under-saddle piezo pickup system for natural acoustic amplifications.",
      },
    ],
  },
] as const;

type GuitarId = (typeof guitarsData)[number]["id"];
type HotspotId = (typeof guitarsData)[number]["hotspots"][number]["id"];

export function GuitarHotspots() {
  const [activeGuitarId, setActiveGuitarId] = useState<GuitarId>("nexg-2");
  const [activeHotspotId, setActiveHotspotId] = useState<HotspotId>(
    guitarsData[0].hotspots[0].id,
  );

  const activeGuitar =
    guitarsData.find((guitar) => guitar.id === activeGuitarId) ?? guitarsData[0];
  const activeHotspot =
    activeGuitar.hotspots.find((hotspot) => hotspot.id === activeHotspotId) ??
    activeGuitar.hotspots[0];

  const selectGuitar = (guitarId: GuitarId) => {
    const nextGuitar =
      guitarsData.find((guitar) => guitar.id === guitarId) ?? guitarsData[0];
    setActiveGuitarId(guitarId);
    setActiveHotspotId(nextGuitar.hotspots[0].id);
  };

  return (
    <section
      id="gear"
      className="section-padding scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Anatomy of tone</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Gear <span className="text-gold">Hotspots</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/45">
            Switch between instruments and tap each pin to explore the details
            that shape their voice.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-10 sm:mt-12">
          <div
            className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3"
            role="tablist"
            aria-label="Select guitar"
          >
            {guitarsData.map((guitar) => {
              const isActive = activeGuitarId === guitar.id;

              return (
                <button
                  key={guitar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectGuitar(guitar.id)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5 sm:text-base ${
                    isActive
                      ? "border-accent/40 bg-accent/15 text-accent"
                      : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {guitar.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#101010] shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGuitar.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeGuitar.image}
                    alt={`${activeGuitar.name} with interactive gear hotspots`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

              {activeGuitar.hotspots.map((hotspot) => {
                const isActive = activeHotspot.id === hotspot.id;

                return (
                  <button
                    key={`${activeGuitar.id}-${hotspot.id}`}
                    type="button"
                    aria-label={hotspot.title}
                    aria-pressed={isActive}
                    onClick={() => setActiveHotspotId(hotspot.id)}
                    onMouseEnter={() => setActiveHotspotId(hotspot.id)}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: hotspot.x, top: hotspot.y }}
                  >
                    <span className="relative grid size-8 place-items-center">
                      <span
                        className={`absolute inset-0 rounded-full bg-accent/50 ${
                          isActive ? "animate-ping" : "animate-ping opacity-70"
                        }`}
                      />
                      <span
                        className={`relative size-3 rounded-full border-2 border-white transition-all duration-300 ${
                          isActive
                            ? "scale-125 bg-accent"
                            : "bg-accent group-hover:scale-110"
                        }`}
                        style={{ boxShadow: "0 0 16px var(--accent-glow-strong)" }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.08}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeGuitar.id}-${activeHotspot.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[1.5rem] border border-accent/25 bg-zinc-900/80 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                    {activeGuitar.name}
                  </p>
                  <p className="mt-2 text-sm text-white/40">{activeGuitar.subtitle}</p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    {activeHotspot.title}
                  </h3>
                  <div className="mt-5 h-px w-14 bg-gradient-to-r from-gold to-transparent" />
                  <p className="mt-5 text-base leading-7 text-white/55">
                    {activeHotspot.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex flex-col gap-2">
                {activeGuitar.hotspots.map((hotspot, index) => {
                  const isActive = activeHotspot.id === hotspot.id;

                  return (
                    <button
                      key={`${activeGuitar.id}-${hotspot.id}-list`}
                      type="button"
                      onClick={() => setActiveHotspotId(hotspot.id)}
                      className={`flex items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-accent/35 bg-accent/10"
                          : "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                      }`}
                    >
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                          isActive
                            ? "bg-accent text-[#090909]"
                            : "bg-white/10 text-white/50"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm font-medium sm:text-base ${
                          isActive ? "text-white" : "text-white/55"
                        }`}
                      >
                        {hotspot.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
