"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { site, welcomeImage } from "@/lib/data";

const bullets = [
  "Medicenter is a people centered environment – which means you are at the center of everything we do and every decision we make.",
  "We are your partner for health, helping your live well by bringing the best in medicine and healthcare to your door.",
  "We provide fast, effective and affordable immediate care for non-life threatening illnesses. Most patients are seen, treated and released in about 60 minutes.",
];

export function WelcomeSection() {
  return (
    <section className="mc-section-muted w-full">
      <div className="mc-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <p className="mc-subtitle">Welcome to Medicenter</p>
            <h2 className="mc-title">
              Medicenter holds the privilege of being{" "}
              <span className="mc-title-serif text-mc-blue">
                Chicago&apos;s first choice hospital
              </span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-text">
              Since its founding we become an integral part of the city,
              advancing our mission of providing access to compassionate care to
              our communities. Today patients find care that combines
              world-class medicine with compassion.
            </p>
            <ul className="mt-6 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm leading-relaxed text-text">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mc-green text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-sm border-l-4 border-mc-blue bg-white p-6 shadow-card">
              <p className="text-sm font-semibold uppercase tracking-wide text-text-heading">
                In case of emergency call{" "}
                <a href={`tel:${site.emergency}`} className="text-mc-blue">
                  {site.emergency}
                </a>
              </p>
              <Link href="/contact" className="mc-btn mt-4 text-xs">
                Or Send Us A Message
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden shadow-card">
              <Image
                src={welcomeImage}
                alt="Hospital corridor"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
