import { BiographySection } from "@/components/about/biography-section";
import { CollaborativeCovers } from "@/components/about/collaborative-covers";
import { FingerstyleCovers } from "@/components/about/fingerstyle-covers";
import { HeroSection } from "@/components/about/hero-section";
import { InspirationsIdols } from "@/components/about/inspirations-idols";
import { QuoteSection } from "@/components/about/quote-section";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HeroSection />
        <CollaborativeCovers />
        <FingerstyleCovers />
        <BiographySection />
        <InspirationsIdols />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
