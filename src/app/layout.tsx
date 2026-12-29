import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Unbounded } from "next/font/google";
import { AudioPlayerBar } from "@/components/audio/audio-player";
import { AudioProvider } from "@/context/audio-context";
import { ThemeAccentProvider } from "@/context/theme-accent-context";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#d9dade" };

export const metadata: Metadata = {
  metadataBase: new URL("https://yuirist.vercel.app"),
  title: "Yuirist - Fingerstyle Guitarist",
  description:
    "Official portfolio of Yuirist, a Malaysian fingerstyle guitarist creating expressive acoustic guitar covers and arrangements.",
  keywords: [
    "Yuirist",
    "Fingerstyle Guitar",
    "Malaysian Guitarist",
    "Acoustic Cover",
    "Guitar Arrangements",
    "Kepma Guitars",
  ],
  authors: [{ name: "Yuirist" }],
  creator: "Yuirist",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yuirist.vercel.app",
    title: "Yuirist - Fingerstyle Guitarist",
    description:
      "Malaysian fingerstyle guitarist creating expressive acoustic guitar covers and arrangements.",
    siteName: "Yuirist",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yuirist - Fingerstyle Guitarist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuirist - Fingerstyle Guitarist",
    description:
      "Malaysian fingerstyle guitarist creating expressive acoustic guitar covers and arrangements.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${unbounded.variable} ${instrumentSans.variable} antialiased`}
    >
      <body className="bg-ground font-sans text-ink">
        <AudioProvider>
          <ThemeAccentProvider>
            {children}
            <AudioPlayerBar />
          </ThemeAccentProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
