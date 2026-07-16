import { HeroSection } from "@/components/home/HeroSection";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { ImpactNumbers } from "@/components/home/ImpactNumbers";
import { WhyTimes } from "@/components/home/WhyTimes";
import { CountriesSection } from "@/components/home/CountriesSection";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProgramsDial } from "@/components/home/ProgramsDial";
import { StudentStories } from "@/components/home/StudentStories";
import { ApplicationQuiz } from "@/components/home/ApplicationQuiz";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarquee />
      <ImpactNumbers />
      <WhyTimes />
      <CountriesSection />
      <FeaturedUniversities />
      <HowItWorks />
      <ProgramsDial />
      <StudentStories />
      <ApplicationQuiz />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
