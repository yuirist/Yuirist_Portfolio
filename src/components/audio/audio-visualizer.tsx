"use client";

import { useEffect, useRef } from "react";
import { useAudio } from "@/context/audio-context";

const BAR_COUNT = 16;

export function AudioVisualizer() {
  const { isPlaying, getAnalyser } = useAudio();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const analyser = getAnalyser();

    if (!canvas || !analyser) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const data = new Uint8Array(analyser.frequencyBinCount);
    context.fillStyle = getComputedStyle(canvas).color;

    const drawIdle = () => {
      const { width, height } = canvas;
      context.clearRect(0, 0, width, height);

      const gap = 2;
      const barWidth = (width - gap * (BAR_COUNT - 1)) / BAR_COUNT;
      context.globalAlpha = 0.35;

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const barHeight = 4;
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;
        context.beginPath();
        context.roundRect(x, y, barWidth, barHeight, 999);
        context.fill();
      }
    };

    const draw = () => {
      const { width, height } = canvas;
      analyser.getByteFrequencyData(data);
      context.clearRect(0, 0, width, height);

      const gap = 2;
      const barWidth = (width - gap * (BAR_COUNT - 1)) / BAR_COUNT;

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const value = data[i] ?? 0;
        const barHeight = Math.max(4, (value / 255) * height);
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;
        context.globalAlpha = 0.35 + (value / 255) * 0.65;
        context.beginPath();
        context.roundRect(x, y, barWidth, barHeight, 999);
        context.fill();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    if (isPlaying) {
      draw();
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      drawIdle();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [getAnalyser, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={72}
      height={28}
      className="hidden h-7 w-[4.5rem] shrink-0 text-copper sm:block"
      aria-hidden
    />
  );
}
