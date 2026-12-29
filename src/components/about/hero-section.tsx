"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { CSSProperties } from "react";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="hero relative isolate overflow-hidden bg-ground lg:h-svh lg:min-h-[640px]">
      <div className="h-[calc(var(--photo-height)*0.78)] lg:h-auto">
        <div className="hero-photo">
          <Image
            src="/yuirist_hero.webp"
            alt="Yuirist sitting on a wooden stool, holding his blue Enya Nexg guitar upright"
            fill
            priority
            unoptimized
          />
        </div>

        <h1 className="hero-name">
          <span className="sr-only">Yuirist</span>
          {Array.from("YUIRIST").map((letter, index) => (
            <span
              key={index}
              className="hero-letter"
              style={{ "--i": index } as CSSProperties}
              aria-hidden
            >
              {/* Each letter bounces like a plucked string when the pointer crosses it. */}
              <motion.span
                className="inline-block"
                whileHover={{ y: "-7%" }}
                whileTap={{ y: "-7%" }}
                transition={{ type: "spring", stiffness: 700, damping: 9 }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="hero-photo pointer-events-none">
          <Image src="/yuirist_hero_front.webp" alt="" fill priority unoptimized />
        </div>
      </div>

      <div className="relative -mb-px bg-accent text-white lg:absolute lg:mb-0 lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:text-ink">
        <div className="shell flex flex-wrap items-end justify-between gap-x-6 gap-y-7 pt-9 pb-2 lg:pb-10">
          <div className="max-w-sm lg:max-w-[17rem] xl:max-w-xs">
            <p className="text-xl leading-snug font-medium text-pretty">
              Malaysian fingerstyle guitarist turning popular songs into acoustic guitar
              arrangements.
            </p>
            <Button
              asChild
              className="mt-6 bg-white text-accent hover:text-white lg:bg-accent lg:text-white"
            >
              <a href="#collaborative">Hear the covers</a>
            </Button>
          </div>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
