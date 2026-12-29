"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/layout/social-links";
import { ThemePicker } from "@/components/ui/theme-picker";

const links = [
  { label: "Music", href: "/#collaborative" },
  { label: "About", href: "/#about" },
  { label: "Guitars & Gear", href: "/guitars" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastName, setPastName] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      setPastName(window.scrollY > window.innerHeight * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The home page opens with the name in giant letters, so the small one waits for a scroll.
  const showName = pathname !== "/" || pastName || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open
          ? "bg-accent text-white"
          : scrolled
            ? "bg-ground text-ink shadow-[0_1px_0_rgb(10_23_54/12%)]"
            : "text-ink"
      }`}
    >
      <nav
        className="shell flex h-16 items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className={`font-display text-lg font-extrabold tracking-[-0.04em] transition-opacity duration-300 focus-visible:opacity-100 ${
            showName ? "" : "opacity-0"
          }`}
          aria-label="Yuirist home"
        >
          YUIRIST
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
          <ThemePicker />
        </div>

        <button
          type="button"
          className="-mr-3 grid size-12 place-items-center rounded-full lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-accent pt-8 pb-10 lg:hidden"
          >
            <div className="shell flex flex-col gap-6">
              {links.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl font-semibold tracking-[-0.04em]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="shell mt-12 flex items-center justify-between">
              <SocialLinks />
              <div className="rounded-full bg-ground px-2 py-1 text-ink">
                <ThemePicker />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
