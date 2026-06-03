"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { unsplash } from "@/lib/images";

const tabs = [
  {
    id: "history",
    label: "Our History",
    subtitle: "Our story",
    title: "Care and Relief",
    content:
      "No appointment needed, most patients are seen, treated and released in about 60 minutes. Certified and experienced MD physicians not nurses and on site diagnostic tests with lab.",
    image: unsplash("hospital", 800),
  },
  {
    id: "technology",
    label: "Technology",
    subtitle: "Technology",
    title: "Licensed Professionals",
    content:
      "Urgent care physicians and nurses offer high-quality care. They are licensed and recognized as reputable members of the healthcare industry.",
    image: unsplash("hospitalCorridor", 800),
  },
  {
    id: "benefits",
    label: "The Benefits",
    subtitle: "The Benefits",
    title: "Cost Effective",
    content:
      "The cost of seeing a physician at a medical immediate care facility will be much more affordable than seeing a physician in an emergency room.",
    image: unsplash("medicalExam", 800),
  },
];

export function TabsSection() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section className="mc-section-light">
      <div className="mc-container">
        <AnimatedSection>
          <ul className="mb-10 flex flex-wrap border-b border-surface-section">
            {tabs.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative px-6 py-4 text-sm font-semibold uppercase tracking-wide transition-colors md:px-10 ${
                    i === active
                      ? "text-mc-blue"
                      : "text-text-muted hover:text-mc-blue"
                  }`}
                >
                  {t.label}
                  {i === active && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-mc-blue"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              <div>
                <p className="mc-subtitle">{tab.subtitle}</p>
                <h2 className="mc-title">{tab.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-text">
                  {tab.content}
                </p>
              </div>
              <div className="relative aspect-video overflow-hidden shadow-card">
                <Image src={tab.image} alt={tab.title} fill className="object-cover" />
              </div>
            </motion.div>
          </AnimatePresence>
        </AnimatedSection>
      </div>
    </section>
  );
}
