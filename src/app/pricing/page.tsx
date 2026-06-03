import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { PricingCards } from "@/components/shared/PricingCards";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export const metadata = {
  title: "Pricing Plans | MediCenter",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Pricing Plans" subtitle="Affordable healthcare packages for every family" />
        <section className="mc-section">
          <div className="mc-container">
            <AnimatedSection className="mb-12 text-center">
              <p className="mc-subtitle">Plans</p>
              <h2 className="mc-title">Choose the Right Plan for You</h2>
              <p className="mx-auto mt-4 max-w-xl text-text">
                Flexible pricing designed for individuals and families. No hidden fees.
              </p>
            </AnimatedSection>
            <PricingCards />
          </div>
        </section>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
