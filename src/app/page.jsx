import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { FeaturesGrid } from "../components/FeaturesGrid";
import { HowItWorks } from "../components/HowItWorks";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { FaqSection } from "../components/FaqSection";
import { FinalCta } from "../components/FinalCta";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-[#09090b] dark:text-zinc-50">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturesGrid />
        <HowItWorks />
        <ShowcaseSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
