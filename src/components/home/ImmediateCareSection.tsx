"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { immediateCareItems } from "@/lib/data";
import { unsplash } from "@/lib/images";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function ImmediateCareSection() {
  return (
    <section className="relative w-full max-w-[100vw] overflow-hidden">
      <div className="grid w-full lg:grid-cols-2">
        <div className="mc-section-muted flex items-center py-12 sm:py-section-y-sm lg:py-section-y">
          <AnimatedSection className="mc-edge-inset w-full py-0 lg:pr-12">
            <p className="mc-subtitle">Learn why is it worth it</p>
            <h2 className="mc-title">
              Medicenter Immediate Care Facilities Provide{" "}
              <span className="mc-title-serif text-mc-blue">Quick Care and Relief</span>
            </h2>
            <p className="mt-4 text-[15px] text-text">
              No appointment needed, most patients are seen, treated and released
              in about 60 minutes. Certified and experienced MD physicians.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {immediateCareItems.map((col, ci) => (
                <ul key={ci} className="space-y-3">
                  {col.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-text">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mc-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </AnimatedSection>
        </div>
        <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[500px]">
          <Image
            src={unsplash("doctorPatient", 900)}
            alt="Immediate care"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
