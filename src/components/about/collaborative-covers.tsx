import { CoverString, type Cover } from "@/components/about/cover-string";

const collaborations: Cover[] = [
  {
    title: "Ada titik-titik di ujung doa",
    credit: "Sal Priadi, with Vianna",
    image: "/collab1.jpg",
    audioSrc: "/cover1.mp3",
    youtubeUrl: "https://youtu.be/c7w9vzV2MCk?si=M4kXJIrMR5jhvxIj",
    likes: 128,
    likeKey: "yuirist_like_collab_1",
  },
  {
    title: "Kota ini tak sama tanpamu",
    credit: "Nadhif Basalamah, with Nazmee & Isma",
    image: "/collab2.jpg",
    audioSrc: "/cover2.mp3",
    youtubeUrl: "https://youtu.be/8np4BxCf7Zg?si=MytxbzzpqCWvs-YX",
    likes: 94,
    likeKey: "yuirist_like_collab_2",
  },
  {
    title: "Cry (Her Version)",
    credit: "CAS, with Rozu & Lisa",
    image: "/collab3.jpg",
    audioSrc: "/cover3.mp3",
    youtubeUrl: "https://youtu.be/2qlQn63jLF8?si=_TE6TIifNl_9TE4U",
    likes: 76,
    likeKey: "yuirist_like_collab_3",
  },
];

export function CollaborativeCovers() {
  return (
    <section id="collaborative" className="scroll-mt-15 bg-accent text-white">
      <div className="shell pt-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="heading max-w-[11ch]">Pluck a string, hear a song</h2>
          <p className="max-w-sm text-lg leading-snug text-white/85">
            Each string plays a short preview. The full videos are on YouTube.
          </p>
        </div>
        <h3 className="mt-14 text-xl font-semibold sm:mt-20">Collaborative covers</h3>
        <p className="mt-1 text-white/85">
          Special fingerstyle musical collaborations and arrangements.
        </p>
      </div>
      {/* The three thick strings: 6, 5 and 4. */}
      {collaborations.map((cover, index) => (
        <CoverString key={cover.audioSrc} cover={cover} number={6 - index} />
      ))}
    </section>
  );
}
