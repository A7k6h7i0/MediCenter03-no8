"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, Calendar, Clock } from "lucide-react";
import { infoBoxes, openingHours } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

const icons = {
  emergency: AlertCircle,
  calendar: Calendar,
  clock: Clock,
};

export function InfoBoxes() {
  return (
    <section className="relative z-20 -mt-12 w-full pb-0 sm:-mt-16 md:-mt-20">
      <AnimatedSection stagger className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {infoBoxes.map((box) => {
            const Icon = icons[box.icon as keyof typeof icons];
            return (
              <AnimatedItem key={box.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`${box.color} flex min-h-[200px] flex-col p-6 text-white sm:p-8 md:min-h-[220px]`}
                >
                  <Icon className="mb-4 h-10 w-10 opacity-90" strokeWidth={1.5} />
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    {box.title}
                  </h3>
                  {box.isHours ? (
                    <ul className="mt-4 space-y-2 text-sm">
                      {openingHours.map((h) => (
                        <li
                          key={h.day}
                          className="flex justify-between border-b border-white/20 pb-2"
                        >
                          <span>{h.day}</span>
                          <span className="font-semibold">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/90">
                        {box.description}
                      </p>
                      {box.link && (
                        <Link
                          href={box.link}
                          className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-white underline-offset-4 hover:underline"
                        >
                          Read More →
                        </Link>
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatedItem>
            );
          })}
      </AnimatedSection>
    </section>
  );
}
