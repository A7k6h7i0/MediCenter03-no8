import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { HeroSlider } from "@/components/home/HeroSlider";
import { InfoBoxes } from "@/components/home/InfoBoxes";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CountersSection } from "@/components/home/CountersSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { BirthCenterSection } from "@/components/home/BirthCenterSection";
import { ImmediateCareSection } from "@/components/home/ImmediateCareSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TabsSection } from "@/components/home/TabsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export default function HomePage() {
  return (
    <>
      <Header transparent />
      <main className="w-full overflow-x-hidden">
        <HeroSlider />
        <InfoBoxes />
        <WelcomeSection />
        <CountersSection />
        <ServicesGrid />
        <BirthCenterSection />
        <ImmediateCareSection />
        <DoctorsSection />
        <TestimonialsSection />
        <TabsSection />
        <WhyChooseSection />
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
