import { ArrowUpRight } from "lucide-react";
import { socials } from "@/components/layout/social-links";

export function Footer() {
  return (
    <footer id="footer" className="-mt-px bg-ink text-white">
      <div className="shell pt-14 pb-28 sm:pt-20">
        <div className="flex flex-wrap gap-x-14 gap-y-5">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="group flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.04em] sm:text-4xl"
            >
              {social.name}
              <ArrowUpRight
                className="size-7 text-copper transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-10"
                aria-hidden
              />
            </a>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 text-white/70">
          <p className="py-2">© 2019-2026 Yuirist</p>
          <a href="/privacy" className="py-2 underline-offset-4 hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
