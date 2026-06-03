import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { TabsSection } from "@/components/home/TabsSection";
import { CountersSection } from "@/components/home/CountersSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export const metadata = {
  title: "About Us | MediCenter",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero
          title="About Us"
          subtitle="Medicenter holds the privilege of being Chicago's first choice hospital"
        />
        <WelcomeSection />
        <CountersSection />
        <TabsSection />
        <WhyChooseSection />
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
