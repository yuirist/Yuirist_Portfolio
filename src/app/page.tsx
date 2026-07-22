import { BiographySection } from "@/components/about/biography-section";
import { CollaborativeCovers } from "@/components/about/collaborative-covers";
import { FingerstyleCovers } from "@/components/about/fingerstyle-covers";
import { InspirationsIdols } from "@/components/about/inspirations-idols";
import { QuoteSection } from "@/components/about/quote-section";
import { AmbientBackground } from "@/components/effects/ambient-background";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main id="top" className="relative z-10">
        <BiographySection />
        <CollaborativeCovers />
        <FingerstyleCovers />
        <InspirationsIdols />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
