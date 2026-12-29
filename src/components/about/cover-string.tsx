"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Heart, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GuitarString, type GuitarStringHandle } from "@/components/audio/guitar-string";
import { useAudio } from "@/context/audio-context";

export type Cover = {
  title: string;
  credit: string;
  image: string;
  audioSrc: string;
  youtubeUrl: string;
  likes: number;
  likeKey: string;
};

/** One cover song, drawn as one string of the guitar. Click it to hear the preview. */
export function CoverString({ cover, number }: { cover: Cover; number: number }) {
  const { currentTrack, isPlaying, playTrack, pauseTrack } = useAudio();
  const stringRef = useRef<GuitarStringHandle>(null);
  const [liked, setLiked] = useState(false);

  const active = currentTrack?.audioSrc === cover.audioSrc;
  const playing = active && isPlaying;

  useEffect(() => {
    setLiked(localStorage.getItem(cover.likeKey) === "true");
  }, [cover.likeKey]);

  const toggleLike = () => {
    if (liked) {
      localStorage.removeItem(cover.likeKey);
    } else {
      localStorage.setItem(cover.likeKey, "true");
    }
    setLiked(!liked);
  };

  const togglePreview = () => {
    stringRef.current?.pluck();
    if (playing) {
      pauseTrack();
    } else {
      playTrack({ title: cover.title, artist: cover.credit, audioSrc: cover.audioSrc });
    }
  };

  return (
    <article
      className="group relative transition-colors duration-300 hover:bg-white/[0.07]"
      onPointerEnter={() => stringRef.current?.pluck()}
    >
      <div className="shell grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 pt-6 pb-1 min-[400px]:grid-cols-[6.5rem_minmax(0,1fr)] sm:grid-cols-[10.5rem_minmax(0,1fr)_auto] sm:gap-x-7 lg:grid-cols-[13rem_minmax(0,1fr)_auto]">
        {/* The ::after covers the whole row, so clicking anywhere on the string plays it. */}
        <button
          type="button"
          onClick={togglePreview}
          aria-label={`${playing ? "Pause" : "Play"} the preview of ${cover.title}`}
          className="rounded-xl after:absolute after:inset-0"
        >
          <span className="relative block aspect-video overflow-hidden rounded-xl bg-ink">
            <Image
              src={cover.image}
              alt=""
              fill
              sizes="(max-width: 640px) 117px, 234px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`absolute inset-0 grid place-items-center transition-colors duration-300 ${
                playing ? "bg-ink/45" : "bg-ink/10 group-hover:bg-ink/35"
              }`}
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-accent sm:size-12">
                {playing ? (
                  <Pause fill="currentColor" className="size-4 sm:size-5" aria-hidden />
                ) : (
                  <Play fill="currentColor" className="ml-0.5 size-4 sm:size-5" aria-hidden />
                )}
              </span>
            </span>
          </span>
        </button>

        <div>
          <h4 className="font-display text-base leading-tight font-medium tracking-[-0.03em] text-balance sm:text-xl lg:text-[1.7rem]">
            {cover.title}
          </h4>
          <p className="mt-1.5 text-sm text-white/85 sm:text-base">{cover.credit}</p>
        </div>

        <div className="relative z-10 col-start-2 flex items-center gap-2 text-sm font-medium max-[359px]:col-span-2 max-[359px]:col-start-1 sm:col-start-auto sm:text-base">
          <motion.button
            type="button"
            onClick={toggleLike}
            whileTap={{ scale: 1.2 }}
            aria-pressed={liked}
            aria-label={`${liked ? "Unlike" : "Like"} ${cover.title}`}
            className={`flex h-10 items-center gap-2 rounded-full px-4 transition-colors ${
              liked ? "bg-white text-accent" : "bg-white/15 hover:bg-white/25"
            }`}
          >
            <Heart size={16} fill={liked ? "currentColor" : "none"} aria-hidden />
            <span className="tabular-nums">{cover.likes + (liked ? 1 : 0)}</span>
          </motion.button>
          <a
            href={cover.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${cover.title} on YouTube`}
            className="flex h-10 items-center gap-1 rounded-full bg-white/15 pr-3 pl-4 transition-colors hover:bg-white hover:text-accent"
          >
            Watch
            <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
      </div>

      <GuitarString ref={stringRef} number={number} active={active} playing={playing} />
    </article>
  );
}
