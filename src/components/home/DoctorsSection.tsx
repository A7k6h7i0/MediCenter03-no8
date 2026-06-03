"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { doctors } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

export function DoctorsSection() {
  return (
    <section className="mc-section-muted">
      <div className="mc-container">
        <AnimatedSection className="mb-12 text-center">
          <p className="mc-subtitle">Our Team</p>
          <h2 className="mc-title">Meet the Team</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] text-text">
            It is the people who make Medicenter what it is and we are extremely
            proud of the achievements of our staff.
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {doctors.slice(0, 10).map((doc) => (
            <AnimatedItem key={doc.name}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group overflow-hidden bg-white shadow-card"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mc-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="border-t-2 border-mc-blue p-4 text-center">
                  <h4 className="text-sm font-bold text-text-heading">{doc.name}</h4>
                  <p className="mt-1 text-xs uppercase tracking-wide text-mc-blue">
                    {doc.role}
                  </p>
                </div>
              </motion.div>
            </AnimatedItem>
          ))}
        </AnimatedSection>

        <div className="mt-10 text-center">
          <Link href="/doctors" className="mc-btn">
            View All Doctors
          </Link>
        </div>
      </div>
    </section>
  );
}
