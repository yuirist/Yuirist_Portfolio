"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Heart, Headphones, Play } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { useAudio } from "@/context/audio-context";

const fingerstyleCovers = [
  {
    id: "solo-1",
    title: "Pasilyo - SunKissed Lola",
    artist: "Yuirist",
    image: "/fingerstyle1.jpg",
    audioSrc: "/cover4.mp3",
    youtubeUrl: "https://youtu.be/1cAaqm5KnGQ?si=M_23vC41M4e2o6J4",
    initialLikes: 50,
  },
  {
    id: "solo-2",
    title: "Creep - Radiohead",
    artist: "Yuirist",
    image: "/fingerstyle2.jpg",
    audioSrc: "/cover5.mp3",
    youtubeUrl: "https://youtu.be/E8hgWH-cT70?si=YWHXvDmRugx5h7Xb",
    initialLikes: 30,
  },
  {
    id: "solo-3",
    title: "Medley Raya Songs",
    artist: "Yuirist",
    image: "/fingerstyle3.jpg",
    audioSrc: "/cover6.mp3",
    youtubeUrl: "https://youtu.be/VNOa9ErYQUo?si=gZTjU2Il0QgZ_DJ8",
    initialLikes: 20,
  },
] as const;

export function FingerstyleCovers() {
  const { playTrack } = useAudio();
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      fingerstyleCovers.map(({ id, initialLikes }) => [id, initialLikes]),
    ),
  );

  useEffect(() => {
    const storedLikes = Object.fromEntries(
      fingerstyleCovers.map(({ id }) => [
        id,
        localStorage.getItem(`yuirist_like_fingerstyle_${id}`) === "true",
      ]),
    );

    setLiked(storedLikes);
    setLikeCounts(
      Object.fromEntries(
        fingerstyleCovers.map(({ id, initialLikes }) => [
          id,
          initialLikes + (storedLikes[id] ? 1 : 0),
        ]),
      ),
    );
  }, []);

  const toggleLike = (
    event: MouseEvent<HTMLButtonElement>,
    cover: (typeof fingerstyleCovers)[number],
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const wasLiked = liked[cover.id] ?? false;
    const storageKey = `yuirist_like_fingerstyle_${cover.id}`;

    setLiked((current) => ({ ...current, [cover.id]: !wasLiked }));
    setLikeCounts((current) => ({
      ...current,
      [cover.id]: Math.max(
        cover.initialLikes,
        (current[cover.id] ?? cover.initialLikes) + (wasLiked ? -1 : 1),
      ),
    }));

    if (wasLiked) {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, "true");
    }
  };

  const handlePreview = (
    event: MouseEvent<HTMLButtonElement>,
    cover: (typeof fingerstyleCovers)[number],
  ) => {
    event.preventDefault();
    event.stopPropagation();
    playTrack({
      title: cover.title,
      artist: cover.artist,
      audioSrc: cover.audioSrc,
    });
  };

  return (
    <section id="fingerstyle" className="section-padding scroll-mt-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Solo arrangements</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Fingerstyle <span className="text-gold">Covers</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/45">
            Solo acoustic guitar arrangements and performance covers.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {fingerstyleCovers.map((cover, index) => (
            <motion.article
              key={cover.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="accent-card-hover group overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#181818]/90 shadow-[0_24px_70px_rgba(0,0,0,0.25)] hover:-translate-y-2"
            >
              <a
                href={cover.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`Watch ${cover.title} on YouTube`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
                  <Image
                    src={cover.image}
                    alt={`${cover.title} fingerstyle guitar cover`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <span className="absolute bottom-5 left-5 grid size-12 place-items-center rounded-full border border-white/20 bg-black/40 text-white shadow-glass backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-gold/50 group-hover:bg-gold group-hover:text-[#090909]">
                    <Play size={18} fill="currentColor" aria-hidden />
                  </span>
                </div>
              </a>

              <div className="flex min-h-40 flex-col justify-between p-6 sm:p-7">
                <a
                  href={cover.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <h3 className="text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold sm:text-2xl">
                    {cover.title}
                  </h3>
                </a>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <motion.button
                    type="button"
                    onClick={(event) => toggleLike(event, cover)}
                    whileTap={{ scale: 1.25 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    aria-pressed={liked[cover.id] ?? false}
                    aria-label={`${liked[cover.id] ? "Unlike" : "Like"} ${cover.title}`}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-300 ${
                      liked[cover.id]
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-border bg-bg-card/80 text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    <Heart
                      size={16}
                      fill={liked[cover.id] ? "currentColor" : "none"}
                      aria-hidden
                    />
                    <span>{likeCounts[cover.id] ?? cover.initialLikes}</span>
                  </motion.button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(event) => handlePreview(event, cover)}
                      aria-label={`Preview ${cover.title}`}
                      className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent transition-all duration-300 hover:border-accent/50 hover:bg-accent/15"
                    >
                      <Headphones size={14} aria-hidden />
                      <span>Preview</span>
                    </button>

                    <a
                      href={cover.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${cover.title} on YouTube`}
                      className="text-white/25 transition-colors hover:text-gold"
                    >
                      <ExternalLink size={18} aria-hidden />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
