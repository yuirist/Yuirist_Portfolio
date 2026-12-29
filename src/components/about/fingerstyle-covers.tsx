import { CoverString, type Cover } from "@/components/about/cover-string";

const fingerstyleCovers: Cover[] = [
  {
    title: "Pasilyo",
    credit: "SunKissed Lola",
    image: "/fingerstyle1.jpg",
    audioSrc: "/cover4.mp3",
    youtubeUrl: "https://youtu.be/1cAaqm5KnGQ?si=M_23vC41M4e2o6J4",
    likes: 50,
    likeKey: "yuirist_like_fingerstyle_solo-1",
  },
  {
    title: "Creep",
    credit: "Radiohead",
    image: "/fingerstyle2.jpg",
    audioSrc: "/cover5.mp3",
    youtubeUrl: "https://youtu.be/E8hgWH-cT70?si=YWHXvDmRugx5h7Xb",
    likes: 30,
    likeKey: "yuirist_like_fingerstyle_solo-2",
  },
  {
    title: "Medley Raya Songs",
    credit: "Yuirist",
    image: "/fingerstyle3.jpg",
    audioSrc: "/cover6.mp3",
    youtubeUrl: "https://youtu.be/VNOa9ErYQUo?si=gZTjU2Il0QgZ_DJ8",
    likes: 20,
    likeKey: "yuirist_like_fingerstyle_solo-3",
  },
];

export function FingerstyleCovers() {
  return (
    <section
      id="fingerstyle"
      className="-mt-px scroll-mt-15 bg-accent pb-[clamp(3rem,6vw,6rem)] text-white"
    >
      <div className="shell pt-12 sm:pt-16">
        <h3 className="text-xl font-semibold">Fingerstyle covers</h3>
        <p className="mt-1 text-white/85">
          Solo acoustic guitar arrangements and performance covers.
        </p>
      </div>
      {/* The three thin strings: 3, 2 and 1. */}
      {fingerstyleCovers.map((cover, index) => (
        <CoverString key={cover.audioSrc} cover={cover} number={3 - index} />
      ))}
    </section>
  );
}
