"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import { AudioVisualizer } from "@/components/audio/audio-visualizer";
import { useAudio } from "@/context/audio-context";

export function AudioPlayerBar() {
  const { currentTrack, isPlaying, playTrack, pauseTrack, closePlayer } = useAudio();

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.div
          initial={{ opacity: 0, y: 24, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 24, x: "-50%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[calc(100vw-2rem)] items-center gap-4 rounded-full bg-ink py-2.5 pr-3 pl-2.5 text-white shadow-[0_16px_40px_rgb(10_23_54/35%)]"
          role="region"
          aria-label="Audio preview player"
        >
          <button
            type="button"
            onClick={() => (isPlaying ? pauseTrack() : playTrack(currentTrack))}
            aria-label={isPlaying ? "Pause preview" : "Play preview"}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause size={18} fill="currentColor" aria-hidden />
            ) : (
              <Play size={18} fill="currentColor" className="ml-0.5" aria-hidden />
            )}
          </button>

          <div className="min-w-0 max-w-[18rem]">
            <p className="truncate font-semibold">{currentTrack.title}</p>
            <p className="truncate text-sm text-white/70">{currentTrack.artist}</p>
          </div>

          <AudioVisualizer />

          <button
            type="button"
            onClick={closePlayer}
            aria-label="Close audio player"
            className="grid size-10 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X size={18} aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
