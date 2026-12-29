"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type AudioTrack = {
  title: string;
  artist: string;
  audioSrc: string;
};

type AudioContextType = {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  audioElement: HTMLAudioElement | null;
  getAnalyser: () => AnalyserNode | null;
  playTrack: (track: AudioTrack) => void;
  pauseTrack: () => void;
  closePlayer: () => void;
};

const AudioContext = createContext<AudioContextType | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const assignAudioRef = useCallback((node: HTMLAudioElement | null) => {
    audioRef.current = node;
    setAudioElement(node);
  }, []);

  const getAnalyser = useCallback(() => analyserRef.current, []);

  // The browser lets an <audio> element be connected only once. This used to live in the
  // player bar, so closing the bar and playing again crashed the page.
  const connectAnalyser = useCallback(() => {
    if (!audioRef.current) return;

    if (!analyserRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof window.AudioContext })
          .webkitAudioContext;
      const audioContext = new AudioContextClass();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.75;

      audioContext.createMediaElementSource(audioRef.current).connect(analyser);
      analyser.connect(audioContext.destination);
      analyserRef.current = analyser;
    }

    void (analyserRef.current.context as globalThis.AudioContext).resume();
  }, []);

  const playTrack = useCallback((track: AudioTrack) => {
    connectAnalyser();

    const audio = audioRef.current;
    const isSameTrack =
      currentTrack?.audioSrc === track.audioSrc &&
      currentTrack?.title === track.title;

    if (isSameTrack && audio) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      return;
    }

    setCurrentTrack(track);
    setIsPlaying(true);
  }, [connectAnalyser, currentTrack]);

  const pauseTrack = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const closePlayer = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setIsPlaying(false);
    setCurrentTrack(null);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.audioSrc;
    void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, [audioElement]);

  const value = useMemo(
    () => ({
      currentTrack,
      isPlaying,
      audioElement,
      getAnalyser,
      playTrack,
      pauseTrack,
      closePlayer,
    }),
    [
      currentTrack,
      isPlaying,
      audioElement,
      getAnalyser,
      playTrack,
      pauseTrack,
      closePlayer,
    ],
  );

  return (
    <AudioContext.Provider value={value}>
      {children}
      <audio
        ref={assignAudioRef}
        crossOrigin="anonymous"
        preload="none"
        className="hidden"
        aria-hidden
      />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
