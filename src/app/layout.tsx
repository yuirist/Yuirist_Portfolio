import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AudioPlayerBar } from "@/components/audio/audio-player";
import { ThemePicker } from "@/components/ui/theme-picker";
import { AudioProvider } from "@/context/audio-context";
import { ThemeAccentProvider } from "@/context/theme-accent-context";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yuirist.com"),
  title: {
    default: "Yuirist — Malaysian Fingerstyle Guitarist & Composer",
    template: "%s | Yuirist",
  },
  description:
    "Official portfolio of Yuirist, a Malaysian fingerstyle guitarist creating expressive acoustic guitar covers, collaborations, and original arrangements.",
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
    url: "https://yuirist.com",
    title: "Yuirist — Malaysian Fingerstyle Guitarist",
    description:
      "Explore acoustic fingerstyle guitar covers, collaborations, and arrangements by Yuirist.",
    siteName: "Yuirist Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yuirist Fingerstyle Guitarist Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuirist — Malaysian Fingerstyle Guitarist",
    description:
      "Explore acoustic fingerstyle guitar covers, collaborations, and arrangements by Yuirist.",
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
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-[#090909] font-sans text-white">
        <AudioProvider>
          <ThemeAccentProvider>
            {children}
            <AudioPlayerBar />
            <ThemePicker />
          </ThemeAccentProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
