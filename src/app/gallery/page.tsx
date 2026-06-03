"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { galleryImages } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Gallery" subtitle="A glimpse inside Medicenter facilities" />
        <section className="mc-section-muted w-full">
          <AnimatedSection stagger className="grid w-full grid-cols-2 gap-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {galleryImages.map((src, i) => (
                <AnimatedItem key={src}>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setLightbox(i)}
                    className="group relative aspect-square w-full overflow-hidden"
                  >
                    <Image
                      src={src}
                      alt={`Gallery ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-mc-blue/0 transition-colors group-hover:bg-mc-blue/40">
                      <span className="text-2xl font-light text-white opacity-0 transition-opacity group-hover:opacity-100">
                        +
                      </span>
                    </div>
                  </motion.button>
                </AnimatedItem>
              ))}
          </AnimatedSection>
        </section>

        <AnimatePresence>
          {lightbox !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
              onClick={() => setLightbox(null)}
            >
              <button
                type="button"
                className="absolute right-6 top-6 text-white"
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                <X className="h-8 w-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="relative h-[70vh] w-full max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={galleryImages[lightbox]}
                  alt="Gallery preview"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
