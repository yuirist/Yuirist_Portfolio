"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { useAudio } from "@/context/audio-context";

export type GuitarStringHandle = { pluck: () => void };

type GuitarStringProps = {
  ref?: Ref<GuitarStringHandle>;
  /** 6 is the thick low E string, 1 is the thin high E string. */
  number: number;
  /** This string's track is loaded in the player. */
  active?: boolean;
  playing?: boolean;
};

const HEIGHT = 48;
const MIDDLE = HEIGHT / 2;
const STEPS = 48;
const STRAIGHT = `M0 ${MIDDLE}H1000`;
const THICKNESS = [1.4, 1.9, 2.5, 3.6, 4.6, 5.6];

/** The path of a string held down at `fret` (0 to 1). Only the part after the fret moves. */
function stringPath(fret: number, swing: number, seconds: number, speed: number) {
  if (swing === 0) return STRAIGHT;

  let path = `M0 ${MIDDLE}H${(fret * 1000).toFixed(1)}`;

  for (let step = 1; step <= STEPS; step += 1) {
    const along = step / STEPS;
    const wave =
      0.78 * Math.sin(Math.PI * along) * Math.cos(seconds * speed) +
      0.3 * Math.sin(2 * Math.PI * along) * Math.cos(seconds * speed * 1.7 + 1) +
      0.16 * Math.sin(3 * Math.PI * along) * Math.cos(seconds * speed * 2.6 + 2);
    const x = (fret + (1 - fret) * along) * 1000;
    path += `L${x.toFixed(1)} ${(MIDDLE + wave * swing).toFixed(2)}`;
  }

  return path;
}

export function GuitarString({
  ref,
  number,
  active = false,
  playing = false,
}: GuitarStringProps) {
  const { audioElement, getAnalyser } = useAudio();
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);
  const fingerRef = useRef<HTMLSpanElement>(null);
  const swingRef = useRef(0);
  const startRef = useRef<() => void>(() => {});
  const wound = number > 3;

  const pluck = useCallback(() => {
    swingRef.current = 15;
    startRef.current();
  }, []);

  useImperativeHandle(ref, () => ({ pluck }), [pluck]);

  // Phones have no pointer to cross the string with, so it also moves when it comes into view.
  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) pluck();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [pluck]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const levels = new Uint8Array(32);
    let frame = 0;
    let previous = 0;

    const draw = (now: number) => {
      const elapsed = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      let loudness = 0;
      if (playing) {
        getAnalyser()?.getByteFrequencyData(levels);
        loudness = levels.reduce((sum, level) => sum + level, 0) / levels.length / 255;
      }

      // The music keeps the string moving. Without it, the string settles like a real one.
      const settled = swingRef.current * Math.exp(-elapsed * 3);
      const swing = Math.max(settled, playing ? 3 + loudness * 24 : 0);
      const moving = swing > 0.2;
      swingRef.current = moving ? swing : 0;

      const length = audioElement?.duration || 0;
      const fret =
        active && audioElement && length && !audioElement.ended
          ? audioElement.currentTime / length
          : 0;
      const path = stringPath(fret, still ? 0 : swingRef.current, now / 1000, 58 - number * 4);
      for (const line of [shadowRef, coreRef, lineRef]) {
        line.current?.setAttribute("d", path);
      }
      if (fingerRef.current) fingerRef.current.style.left = `${fret * 100}%`;

      frame = playing || moving ? requestAnimationFrame(draw) : 0;
    };

    startRef.current = () => {
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    };
    startRef.current();

    return () => cancelAnimationFrame(frame);
  }, [active, audioElement, getAnalyser, number, playing]);

  const stroke = {
    d: STRAIGHT,
    fill: "none",
    strokeWidth: THICKNESS[number - 1],
    vectorEffect: "non-scaling-stroke",
  } as const;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none relative"
      style={{ height: HEIGHT }}
      aria-hidden
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 1000 ${HEIGHT}`}
        preserveAspectRatio="none"
      >
        <path
          ref={shadowRef}
          {...stroke}
          className="translate-y-[5px] stroke-ink/25"
        />
        {/* The three thick strings are wound: light copper rings around a darker core. */}
        {wound && <path ref={coreRef} {...stroke} className="stroke-[#b9795a]" />}
        <path
          ref={lineRef}
          {...stroke}
          strokeDasharray={wound ? "1.6 0.8" : undefined}
          className={wound ? "stroke-copper" : "stroke-white"}
        />
      </svg>
      {active && (
        <span
          ref={fingerRef}
          className="absolute top-1/2 left-0 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_10px_rgb(10_23_54/45%)]"
        />
      )}
    </div>
  );
}
