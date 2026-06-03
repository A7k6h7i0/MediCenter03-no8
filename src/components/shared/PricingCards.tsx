"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

export function PricingCards() {
  return (
    <AnimatedSection stagger className="grid gap-8 md:grid-cols-3">
      {pricingPlans.map((plan) => (
        <AnimatedItem key={plan.name}>
          <motion.div
            whileHover={{ y: -8, scale: plan.featured ? 1.02 : 1 }}
            className={`relative flex flex-col border bg-white p-8 shadow-card ${
              plan.featured
                ? "border-mc-blue ring-2 ring-mc-blue"
                : "border-surface-section"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-mc-blue px-4 py-1 text-xs font-bold uppercase text-white">
                Popular
              </span>
            )}
            <h3 className="text-lg font-bold uppercase text-text-heading">
              {plan.name}
            </h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-light text-mc-blue">${plan.price}</span>
              <span className="text-sm text-text-muted">/{plan.period}</span>
            </div>
            <ul className="mt-8 flex-1 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-text">
                  <Check className="h-4 w-4 shrink-0 text-mc-green" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`mt-8 w-full py-3 text-sm font-bold uppercase tracking-wide transition ${
                plan.featured
                  ? "bg-mc-blue text-white hover:bg-mc-dark"
                  : "border-2 border-mc-blue text-mc-blue hover:bg-mc-blue hover:text-white"
              }`}
            >
              Choose Plan
            </button>
          </motion.div>
        </AnimatedItem>
      ))}
    </AnimatedSection>
  );
}
