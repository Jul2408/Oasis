import HeroSection from "@/app/components/sections/accueil/HeroSection";
import ImpactIndicators from "@/app/components/sections/accueil/ImpactIndicators";
import QuickIntro from "@/app/components/sections/accueil/QuickIntro";
import Programs from "@/app/components/sections/accueil/Programs";
import ImpactStories from "@/app/components/sections/accueil/ImpactStories";
import RecentAchievements from "@/app/components/sections/accueil/RecentAchievements";
import Testimonials from "@/app/components/sections/accueil/Testimonials";
import Partners from "@/app/components/sections/accueil/Partners";
import DonationCTA from "@/app/components/sections/accueil/DonationCTA";
import News from "@/app/components/sections/accueil/News";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImpactIndicators />
      <QuickIntro />
      <Programs />
      <ImpactStories />
      <RecentAchievements />
      <Testimonials />
      <Partners />
      <DonationCTA />
      <News />
    </>
  );
}
