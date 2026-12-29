import type { Metadata } from "next";
import { GuitarsSection } from "@/components/about/guitars-section";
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
      <Navbar />
      <main>
        <GuitarsSection />
        <GuitarHotspots />
      </main>
      <Footer />
    </>
  );
}
