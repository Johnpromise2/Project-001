import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatStrip } from "@/components/sections/StatStrip";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { RolesSection } from "@/components/sections/RolesSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";
import { PublishAnywhereRow } from "@/components/sections/PublishAnywhereRow";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatStrip />
        <FeatureGrid />
        <RolesSection />
        <LanguagesSection />
        <PublishAnywhereRow />
        <Testimonials />
        <Pricing />
        <FAQAccordion />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
