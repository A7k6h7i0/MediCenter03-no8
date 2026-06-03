"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { doctors } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

export default function DoctorsPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Our Doctors" subtitle="Meet the team behind Medicenter" />
        <section className="mc-section-muted">
          <div className="mc-container">
            <AnimatedSection stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {doctors.map((doc) => (
                <AnimatedItem key={doc.name}>
                  <motion.article
                    whileHover={{ y: -8 }}
                    className="group overflow-hidden bg-white shadow-card"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <Image
                        src={doc.image}
                        alt={doc.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-mc-dark/90 via-mc-dark/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <p className="text-xs leading-relaxed text-white/90">
                          Donec sed odio dui. Nulla vitae elit libero, a pharetra
                          augue. Duis mollis, est non commodo luctus.
                        </p>
                      </div>
                    </div>
                    <div className="border-t-2 border-mc-blue p-5 text-center">
                      <h3 className="font-bold text-text-heading">{doc.name}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-mc-blue">
                        {doc.role}
                      </p>
                    </div>
                  </motion.article>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </section>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
