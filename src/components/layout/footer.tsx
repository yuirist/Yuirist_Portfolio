export function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-white/[0.07] px-5 py-10 sm:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 text-center text-sm text-white/35">
        <p>© 2019-2026 Yuirist</p>
        <a
          href="/privacy"
          className="transition-colors hover:text-accent"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
