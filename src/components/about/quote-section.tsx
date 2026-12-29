"use client";

import { useRef } from "react";
import { GuitarString, type GuitarStringHandle } from "@/components/audio/guitar-string";

function PluckableString({ number }: { number: number }) {
  const stringRef = useRef<GuitarStringHandle>(null);

  return (
    <div onPointerEnter={() => stringRef.current?.pluck()}>
      <GuitarString ref={stringRef} number={number} />
    </div>
  );
}

export function QuoteSection() {
  return (
    <section className="overflow-hidden bg-ink pt-[clamp(4.5rem,9vw,8.5rem)] text-white">
      <blockquote className="shell">
        <p className="font-display text-[clamp(1.75rem,6vw,5.25rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-balance">
          “The guitar became my voice when words were never enough.”
        </p>
        <footer className="mt-7 text-lg text-white/75">Yuirist</footer>
      </blockquote>
      {/* Six strings to strum with the pointer. */}
      <div className="mt-10 sm:mt-14">
        {[6, 5, 4, 3, 2, 1].map((number) => (
          <PluckableString key={number} number={number} />
        ))}
      </div>
    </section>
  );
}
