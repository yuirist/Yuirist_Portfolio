"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Headphones, Pause, Play, X } from "lucide-react";
import { AudioVisualizer } from "@/components/audio/audio-visualizer";
import { useAudio } from "@/context/audio-context";

export function AudioPlayerBar() {
  const {
    currentTrack,
    isPlaying,
    audioElement,
    playTrack,
    pauseTrack,
    closePlayer,
  } = useAudio();

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.div
          initial={{ opacity: 0, y: 24, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 24, x: "-50%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] items-center justify-between gap-4 rounded-full border border-accent/30 bg-zinc-900/90 px-5 py-3 shadow-2xl backdrop-blur-md"
          role="region"
          aria-label="Audio preview player"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
            <Headphones size={16} aria-hidden />
          </span>

          <div className="min-w-0 max-w-[12rem] flex-1 sm:max-w-[18rem]">
            <p className="truncate text-base font-semibold text-white">{currentTrack.title}</p>
            <p className="truncate text-sm text-white/45">{currentTrack.artist}</p>
          </div>

          <AudioVisualizer audioElement={audioElement} isPlaying={isPlaying} />

          <button
            type="button"
            onClick={() =>
              isPlaying ? pauseTrack() : playTrack(currentTrack)
            }
            aria-label={isPlaying ? "Pause preview" : "Play preview"}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-[#090909] transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause size={16} fill="currentColor" aria-hidden />
            ) : (
              <Play size={16} fill="currentColor" className="ml-0.5" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={closePlayer}
            aria-label="Close audio player"
            className="grid size-8 shrink-0 place-items-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={16} aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
