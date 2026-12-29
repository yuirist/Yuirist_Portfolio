import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const idols = [
  {
    name: "Anwar Amzah",
    nationality: "Malaysia",
    image: "/idol1.jpg",
  },
  {
    name: "Sungha Jung",
    nationality: "South Korea",
    image: "/idol2.jpg",
  },
  {
    name: "Eddie van der Meer",
    nationality: "Netherlands",
    image: "/idol3.jpg",
  },
] as const;

export function InspirationsIdols() {
  return (
    <section
      id="inspirations"
      className="scroll-mt-15 overflow-hidden pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="lg:col-span-4">
          <h2 className="heading text-[clamp(1.75rem,3.4vw,2.75rem)]">Inspirations &amp; idols</h2>
          <p className="mt-6 max-w-md text-lg leading-snug text-pretty text-ink/85">
            Three fingerstyle guitarists whose creativity and passion continue to inspire
            Yuirist every day.
          </p>
        </Reveal>

        {/* On a phone the three portraits are one row that scrolls sideways. */}
        <ul className="-mx-[clamp(1.1rem,4vw,3rem)] flex snap-x scroll-px-[clamp(1.1rem,4vw,3rem)] gap-4 overflow-x-auto px-[clamp(1.1rem,4vw,3rem)] pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:col-span-8">
          {idols.map((idol, index) => (
            <li
              key={idol.name}
              className={`w-[62vw] shrink-0 snap-start sm:w-auto ${
                ["", "lg:mt-14", "lg:mt-28"][index]
              }`}
            >
              <Reveal delay={index * 0.08} className="group">
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-ink/10">
                  <Image
                    src={idol.image}
                    alt={`${idol.name}, fingerstyle guitarist from ${idol.nationality}`}
                    fill
                    sizes="(max-width: 640px) 62vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-base leading-tight font-semibold tracking-[-0.03em] lg:text-lg">
                  {idol.name}
                </h3>
                <p className="mt-1 text-ink/80">{idol.nationality}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
