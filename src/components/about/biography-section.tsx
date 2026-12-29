import Image from "next/image";
import { biography } from "@/data/about";
import { Reveal } from "@/components/motion/reveal";

const [introduction, ...chapters] = biography;
const chapterTitles = ["The first guitar", "Out on YouTube", "Today"];

export function BiographySection() {
  return (
    <section id="about" className="section-padding scroll-mt-10 overflow-hidden">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-7">
            <h2 className="heading">Who is Yuirist?</h2>
            <p className="mt-7 text-xl leading-[1.4] font-medium text-pretty sm:text-2xl sm:leading-[1.4]">
              {introduction}
            </p>
          </Reveal>

          {/* Both pictures are video covers, zoomed in so their titles stay out of view. */}
          <Reveal delay={0.1} className="relative pb-[12%] pl-[14%] lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-ink/10">
              <Image
                src="/collab1.jpg"
                alt="Yuirist playing his blue guitar in his room, in front of a yellow wall"
                fill
                sizes="(max-width: 1024px) 190vw, 1100px"
                className="origin-top-left scale-125 object-cover object-left"
              />
            </div>
            <div className="absolute bottom-0 left-0 aspect-4/3 w-[48%] overflow-hidden rounded-3xl border-[6px] border-ground bg-ink/10">
              <Image
                src="/fingerstyle1.jpg"
                alt="Close-up of his hand on the strings of the teal Nova Go Sonic guitar"
                width={1170}
                height={654}
                sizes="(max-width: 1024px) 150vw, 800px"
                className="absolute top-[-131%] left-[-24%] w-[310%] max-w-none"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-12">
          {chapters.map((chapter, index) => (
            <Reveal key={chapter} delay={index * 0.08}>
              <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">
                {chapterTitles[index]}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/85">{chapter}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
