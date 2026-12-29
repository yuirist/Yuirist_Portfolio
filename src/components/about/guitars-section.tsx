import { ArrowDown } from "lucide-react";
import { guitars } from "@/data/guitars";

export function GuitarsSection() {
  return (
    <section id="guitars" className="pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div className="shell">
        <h1 className="heading text-[clamp(2.5rem,9.4vw,8.2rem)]">Guitars &amp; gear</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 lg:mt-12">
          <p className="max-w-md text-lg leading-snug text-ink/85">
            The acoustic instruments used in my performances and recordings. Tap each pin to
            explore the details that shape their voice.
          </p>
          <nav className="flex flex-wrap gap-3" aria-label="Guitars on this page">
            {guitars.map((guitar) => (
              <a
                key={guitar.id}
                href={`#${guitar.id}`}
                className="flex h-12 items-center gap-2 rounded-full bg-ink/10 pr-4 pl-5 font-medium transition-colors duration-300 hover:bg-ink hover:text-white"
              >
                {guitar.name}
                <ArrowDown size={18} aria-hidden />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
