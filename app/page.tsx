import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageBackground } from "@/components/layout/PageBackground";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { TypographyShowcaseSection } from "@/components/sections/TypographyShowcaseSection";

export default function Home() {
  return (
    <>
      <PageBackground />
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <div className="wavy-divider" aria-hidden />
        <ProductShowcaseSection />
        <TypographyShowcaseSection />
        <div className="wavy-divider" aria-hidden />
        <SocialProofSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
