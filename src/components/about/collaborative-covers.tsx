"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Heart, Headphones, Play } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { useAudio } from "@/context/audio-context";

const collaborations = [
  {
    id: 1,
    title: "Ada titik-titik di ujung doa - Sal Priadi",
    collaborator: "Vianna",
    image: "/collab1.jpg",
    audioSrc: "/cover1.mp3",
    youtubeUrl: "https://youtu.be/c7w9vzV2MCk?si=M4kXJIrMR5jhvxIj",
    likes: 128,
  },
  {
    id: 2,
    title: "Kota ini tak sama tanpamu - Nadhif Basalamah",
    collaborator: "Nazmee & Isma",
    image: "/collab2.jpg",
    audioSrc: "/cover2.mp3",
    youtubeUrl: "https://youtu.be/8np4BxCf7Zg?si=MytxbzzpqCWvs-YX",
    likes: 94,
  },
  {
    id: 3,
    title: "Cry - CAS (Her Version)",
    collaborator: "Rozu & Lisa",
    image: "/collab3.jpg",
    audioSrc: "/cover3.mp3",
    youtubeUrl: "https://youtu.be/2qlQn63jLF8?si=_TE6TIifNl_9TE4U",
    likes: 76,
  },
] as const;

export function CollaborativeCovers() {
  const { playTrack } = useAudio();
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<number, number>>(() =>
    Object.fromEntries(collaborations.map(({ id, likes }) => [id, likes])),
  );

  useEffect(() => {
    const storedLikes = Object.fromEntries(
      collaborations.map(({ id }) => [
        id,
        localStorage.getItem(`yuirist_like_collab_${id}`) === "true",
      ]),
    );

    setLiked(storedLikes);
    setLikeCounts(
      Object.fromEntries(
        collaborations.map(({ id, likes }) => [id, likes + (storedLikes[id] ? 1 : 0)]),
      ),
    );
  }, []);

  const toggleLike = (
    event: MouseEvent<HTMLButtonElement>,
    collaboration: (typeof collaborations)[number],
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const wasLiked = liked[collaboration.id] ?? false;
    const storageKey = `yuirist_like_collab_${collaboration.id}`;

    setLiked((current) => ({ ...current, [collaboration.id]: !wasLiked }));
    setLikeCounts((current) => ({
      ...current,
      [collaboration.id]: Math.max(
        collaboration.likes,
        (current[collaboration.id] ?? collaboration.likes) + (wasLiked ? -1 : 1),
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
    collaboration: (typeof collaborations)[number],
  ) => {
    event.preventDefault();
    event.stopPropagation();
    playTrack({
      title: collaboration.title,
      artist: collaboration.collaborator,
      audioSrc: collaboration.audioSrc,
    });
  };

  return (
    <section
      id="collaborative"
      className="section-padding scroll-mt-20 overflow-hidden bg-[#121212]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Music made together</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Collaborative <span className="text-gold">Covers</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/45">
            Special fingerstyle musical collaborations and arrangements.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {collaborations.map((collaboration, index) => (
            <motion.article
              key={collaboration.id}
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
                href={collaboration.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`Watch ${collaboration.title} with ${collaboration.collaborator} on YouTube`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
                  <Image
                    src={collaboration.image}
                    alt={`${collaboration.title} collaboration with ${collaboration.collaborator}`}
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

              <div className="flex min-h-44 flex-col justify-between p-6 sm:p-7">
                <a
                  href={collaboration.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      Artist : {collaboration.collaborator}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold sm:text-2xl">
                      {collaboration.title}
                    </h3>
                  </div>
                </a>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <motion.button
                    type="button"
                    onClick={(event) => toggleLike(event, collaboration)}
                    whileTap={{ scale: 1.25 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    aria-pressed={liked[collaboration.id] ?? false}
                    aria-label={`${liked[collaboration.id] ? "Unlike" : "Like"} ${collaboration.title}`}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-300 ${
                      liked[collaboration.id]
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-border bg-bg-card/80 text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    <Heart
                      size={16}
                      fill={liked[collaboration.id] ? "currentColor" : "none"}
                      aria-hidden
                    />
                    <span>{likeCounts[collaboration.id] ?? collaboration.likes}</span>
                  </motion.button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(event) => handlePreview(event, collaboration)}
                      aria-label={`Preview ${collaboration.title}`}
                      className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent transition-all duration-300 hover:border-accent/50 hover:bg-accent/15"
                    >
                      <Headphones size={14} aria-hidden />
                      <span>Preview</span>
                    </button>

                    <a
                      href={collaboration.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${collaboration.title} on YouTube`}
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
