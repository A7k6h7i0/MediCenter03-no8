"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="bg-white mc-section">
      <div className="mc-container max-w-4xl">
        <AnimatedSection className="text-center">
          <Quote className="mx-auto h-12 w-12 text-mc-light" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mt-6 font-serif text-xl italic leading-relaxed text-text-heading md:text-2xl"
            >
              &ldquo;{t.quote}&rdquo;
            </motion.blockquote>
          </AnimatePresence>
          <motion.p
            key={`author-${active}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-sm font-bold uppercase tracking-wider text-mc-blue"
          >
            {t.author}
          </motion.p>
          <div className="mt-8 flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === active ? "w-8 bg-mc-blue" : "w-2.5 bg-surface-section"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
