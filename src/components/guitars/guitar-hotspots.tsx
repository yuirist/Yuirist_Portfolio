"use client";

import Image from "next/image";
import { useState } from "react";
import { guitars } from "@/data/guitars";

type Guitar = (typeof guitars)[number];

function GuitarBand({ guitar, index: position }: { guitar: Guitar; index: number }) {
  const [active, setActive] = useState(0);

  return (
    <section
      id={guitar.id}
      aria-labelledby={`${guitar.id}-name`}
      className={`section-padding scroll-mt-15 overflow-hidden ${guitar.className}`}
    >
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          className={`relative mx-auto w-full max-w-[min(30rem,50svh)] ${
            position % 2 === 1 ? "lg:order-last" : ""
          }`}
        >
          <Image
            src={guitar.image}
            alt={`${guitar.brand} ${guitar.name}`}
            width={guitar.width}
            height={guitar.height}
            priority={position === 0}
            sizes="(max-width: 640px) 100vw, 540px"
            className={`h-auto w-full ${guitar.imageClassName}`}
          />
          {guitar.hotspots.map((hotspot, index) => (
            <button
              key={hotspot.title}
              type="button"
              aria-label={hotspot.title}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              className="group absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
            >
              <span
                className={`grid size-8 place-items-center rounded-full border-2 border-white text-sm font-semibold shadow-[0_2px_14px_rgb(0_0_0/45%)] transition-all duration-300 ${
                  active === index
                    ? "scale-125 bg-white text-ink"
                    : "bg-ink/70 text-white group-hover:scale-110"
                }`}
              >
                {index + 1}
              </span>
            </button>
          ))}
        </div>

        <div>
          <p className="text-lg font-medium">{guitar.brand}</p>
          <h2 id={`${guitar.id}-name`} className="heading mt-2">
            {guitar.name}
          </h2>
          <p className="mt-3 text-lg opacity-85">{guitar.subtitle}</p>

          <ol className="mt-9 border-t border-current/25">
            {guitar.hotspots.map((hotspot, index) => {
              const isActive = active === index;

              return (
                <li key={hotspot.title} className="border-b border-current/25">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    className="flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className="w-4 shrink-0 font-semibold tabular-nums opacity-85">
                      {index + 1}
                    </span>
                    <span className="font-display leading-snug font-medium tracking-[-0.03em]">
                      {hotspot.title}
                    </span>
                  </button>
                  <div
                    inert={!isActive}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden pl-8">
                      <span className="block max-w-lg pb-5 opacity-90">{hotspot.description}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function GuitarHotspots() {
  return guitars.map((guitar, index) => (
    <GuitarBand key={guitar.id} guitar={guitar} index={index} />
  ));
}
