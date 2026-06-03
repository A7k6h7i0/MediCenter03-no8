"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { whyChoose } from "@/lib/data";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function WhyChooseSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mc-section-muted">
      <div className="mc-container">
        <AnimatedSection className="mb-10 text-center">
          <p className="mc-subtitle">Why Us</p>
          <h2 className="mc-title">Why Choose Us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] text-text">
            It is the people who make Medicenter what it is and we are extremely
            proud of the achievements of our staff.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mx-auto max-w-3xl">
          {whyChoose.map((item, i) => (
            <div
              key={item.title}
              className="mb-2 overflow-hidden border border-surface-section bg-white"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-surface-muted"
              >
                <span className="font-semibold text-text-heading">{item.title}</span>
                <motion.span
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-mc-blue" />
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="border-t border-surface-section px-6 py-4 text-sm leading-relaxed text-text">
                      {item.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
