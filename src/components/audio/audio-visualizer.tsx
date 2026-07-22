"use client";

import { useEffect, useRef } from "react";

type AudioVisualizerProps = {
  audioElement: HTMLAudioElement | null;
  isPlaying: boolean;
};

const BAR_COUNT = 16;

export function AudioVisualizer({ audioElement, isPlaying }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const dataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);

  useEffect(() => {
    if (!audioElement) return;

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContextClass();
    }

    const audioContext = audioContextRef.current;

    if (!sourceRef.current) {
      const source = audioContext.createMediaElementSource(audioElement);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.75;

      source.connect(analyser);
      analyser.connect(audioContext.destination);

      sourceRef.current = source;
      analyserRef.current = analyser;
      dataRef.current = new Uint8Array(analyser.frequencyBinCount);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [audioElement]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    const audioContext = audioContextRef.current;
    const data = dataRef.current;

    if (!canvas || !analyser || !data) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const getAccentRgb = () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent-rgb")
        .trim() || "245 158 11";

    const drawIdle = () => {
      const { width, height } = canvas;
      context.clearRect(0, 0, width, height);

      const gap = 2;
      const barWidth = (width - gap * (BAR_COUNT - 1)) / BAR_COUNT;
      const rgb = getAccentRgb();

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const barHeight = 4;
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;
        context.fillStyle = `rgb(${rgb} / 0.25)`;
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
      const rgb = getAccentRgb();

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const value = data[i] ?? 0;
        const barHeight = Math.max(4, (value / 255) * height);
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;
        const alpha = 0.35 + (value / 255) * 0.65;
        context.fillStyle = `rgb(${rgb} / ${alpha})`;
        context.beginPath();
        context.roundRect(x, y, barWidth, barHeight, 999);
        context.fill();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    if (isPlaying) {
      void audioContext?.resume();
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
  }, [isPlaying, audioElement]);

  return (
    <canvas
      ref={canvasRef}
      width={72}
      height={28}
      className="hidden h-7 w-[4.5rem] shrink-0 sm:block"
      aria-hidden
    />
  );
}
