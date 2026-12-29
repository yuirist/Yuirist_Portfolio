export const socials = [
  {
    name: "TikTok",
    label: "Follow Yuirist on TikTok",
    href: "https://www.tiktok.com/@yuirist?_r=1&_t=ZS-9Cco1t986Ue",
    paths: [
      "M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z",
    ],
  },
  {
    name: "YouTube",
    label: "Watch Yuirist on YouTube",
    href: "https://youtube.com/@yuirist?si=Lk5IqVfJTVGrK927",
    paths: [
      "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      "m10 15 5-3-5-3z",
    ],
  },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="grid size-12 place-items-center rounded-full bg-current/10 transition-transform duration-300 hover:scale-110"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6"
            aria-hidden
          >
            {social.paths.map((path) => (
              <path key={path} d={path} />
            ))}
          </svg>
        </a>
      ))}
    </div>
  );
}
