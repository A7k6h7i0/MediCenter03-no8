"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { birthStats, birthCenterImage } from "@/lib/data";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-text">{label}</span>
        <span className="font-semibold text-mc-blue">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-section">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-mc-blue"
        />
      </div>
    </div>
  );
}

export function BirthCenterSection() {
  return (
    <section className="mc-section-light overflow-hidden">
      <div className="mc-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={birthCenterImage}
                alt="Family birth center"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="mc-subtitle">Family Birth Center</p>
            <h2 className="mc-title">
              Leading Edge Care for{" "}
              <span className="mc-title-serif text-mc-blue">Mom and Baby</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-text">
              The Family Birth Center at Medicenter is a unique, full-service
              facility offering moms-to-be leading edge care in a comfortable,
              nurturing setting.
            </p>
            <div className="mt-8">
              {birthStats.map((s) => (
                <ProgressBar key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
