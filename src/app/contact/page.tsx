import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { site, openingHours } from "@/lib/data";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export const metadata = {
  title: "Contact | MediCenter",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Contact Us" subtitle="Feel free to message us" />
        <section className="mc-section">
          <div className="mc-container">
            <div className="grid gap-12 lg:grid-cols-2">
              <AnimatedSection>
                <p className="mc-subtitle">Get in Touch</p>
                <h2 className="mc-title">Feel Free to Message Us!</h2>
                <ContactForm />
              </AnimatedSection>
              <AnimatedSection delay={0.15}>
                <div className="space-y-6">
                  <div className="flex gap-4 border-l-4 border-mc-blue bg-surface-muted p-6">
                    <MapPin className="h-6 w-6 shrink-0 text-mc-blue" />
                    <div>
                      <h4 className="font-bold text-text-heading">Address</h4>
                      <p className="mt-1 text-sm text-text">{site.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 border-l-4 border-mc-green bg-surface-muted p-6">
                    <Phone className="h-6 w-6 shrink-0 text-mc-green" />
                    <div>
                      <h4 className="font-bold text-text-heading">Phone</h4>
                      <p className="mt-1 text-sm text-text">{site.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 border-l-4 border-mc-blue bg-surface-muted p-6">
                    <Mail className="h-6 w-6 shrink-0 text-mc-blue" />
                    <div>
                      <h4 className="font-bold text-text-heading">Email</h4>
                      <p className="mt-1 text-sm text-text">{site.email}</p>
                    </div>
                  </div>
                  <div className="border border-surface-section bg-white p-6">
                    <h4 className="mb-4 flex items-center gap-2 font-bold text-text-heading">
                      <Clock className="h-5 w-5 text-mc-blue" />
                      Opening Hours
                    </h4>
                    <ul className="space-y-2 text-sm">
                      {openingHours.map((h) => (
                        <li key={h.day} className="flex justify-between border-b border-surface-section pb-2">
                          <span>{h.day}</span>
                          <span className="font-semibold text-mc-blue">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            <AnimatedSection className="mt-12">
              <div className="flex h-[350px] items-center justify-center bg-surface-section text-text-muted">
                <div className="text-center">
                  <MapPin className="mx-auto h-12 w-12 text-mc-blue" />
                  <p className="mt-3 font-semibold">Find Us On Map</p>
                  <p className="text-sm">{site.address}</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
