"use client";

import { motion } from "framer-motion";
import { Building2, Zap, Microscope } from "lucide-react";
import { services } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

const icons = {
  healthcare: Building2,
  immediate: Zap,
  diagnostic: Microscope,
};

export function ServicesGrid() {
  return (
    <section className="mc-section w-full bg-white">
      <div className="mc-container">
        <AnimatedSection className="mb-12 text-center">
          <p className="mc-subtitle">Our Services</p>
          <h2 className="mc-title mx-auto max-w-2xl">
            We Value Your Family&apos;s{" "}
            <span className="mc-title-serif text-mc-blue">Health and Your Time</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-text">
            Welcome to Medicenter a full-service diagnostic center and medical care
            clinic located on the north side of Chicago in the historic neighborhood.
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="grid gap-6 md:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <AnimatedItem key={s.title}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260 }}
                  className="group border border-surface-section bg-surface-muted p-10 text-center transition-shadow hover:shadow-card"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-mc-blue/10 text-mc-blue transition-colors group-hover:bg-mc-blue group-hover:text-white">
                    <Icon className="h-9 w-9" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-text-heading">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-text">
                    {s.description}
                  </p>
                </motion.article>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
