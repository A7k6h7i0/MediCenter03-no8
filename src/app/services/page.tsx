import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ImmediateCareSection } from "@/components/home/ImmediateCareSection";
import { BirthCenterSection } from "@/components/home/BirthCenterSection";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { departments } from "@/lib/data";

export const metadata = {
  title: "Services | MediCenter",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Our Services" subtitle="Comprehensive medical care for your family" />
        <ServicesGrid />
        <section className="mc-section mc-edge w-full">
          <div className="mc-container">
            <AnimatedSection className="mb-8 text-center sm:mb-12">
              <p className="mc-subtitle">Departments</p>
              <h2 className="mc-title">Medical Departments</h2>
            </AnimatedSection>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 md:gap-8">
              {departments.map((d) => (
                <AnimatedSection key={d.title}>
                  <article className="group flex flex-col overflow-hidden bg-white shadow-card sm:flex-row">
                    <div className="relative aspect-[16/10] w-full sm:aspect-auto sm:h-auto sm:min-h-[180px] sm:w-2/5 sm:min-w-[160px]">
                      <Image
                        src={d.image}
                        alt={d.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 40vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center border-t-4 border-mc-blue p-5 sm:border-l-4 sm:border-t-0 sm:p-6">
                      <h3 className="text-lg font-bold text-text-heading">{d.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-text">{d.desc}</p>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
        <ImmediateCareSection />
        <BirthCenterSection />
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
