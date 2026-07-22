import type { Metadata } from "next";
import { GuitarsSection } from "@/components/about/guitars-section";
import { AmbientBackground } from "@/components/effects/ambient-background";
import { GuitarHotspots } from "@/components/guitars/guitar-hotspots";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "Guitars & Gear",
  description:
    "The acoustic instruments and gear Yuirist uses in performances and recordings.",
};

export default function GuitarsPage() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main className="relative z-10">
        <GuitarsSection />
        <GuitarHotspots />
      </main>
      <Footer />
    </>
  );
}
