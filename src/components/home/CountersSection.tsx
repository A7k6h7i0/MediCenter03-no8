"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Activity, FlaskConical, Stethoscope, BedDouble } from "lucide-react";
import { counters } from "@/lib/data";
import { formatNumber } from "@/lib/utils";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { unsplash } from "@/lib/images";

const iconMap = {
  bed: BedDouble,
  ambulatory: Activity,
  doctor: Stethoscope,
  lab: FlaskConical,
};

function CounterItem({
  value,
  label,
  icon,
}: {
  value: number;
  label: string;
  icon: keyof typeof iconMap;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const Icon = iconMap[icon];

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center text-white"
    >
      <div className="relative mb-6 flex h-[130px] w-[110px] items-center justify-center">
        <svg
          viewBox="0 0 122 142"
          className="absolute h-full w-full"
          aria-hidden
        >
          <motion.path
            d="M 0,103.5 0,34.5 60,0 120,34.5 120,103.5 60,138Z"
            fill="none"
            stroke="#FFF"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.2 }}
          />
        </svg>
        <Icon className="relative z-10 h-10 w-10 text-white/90" strokeWidth={1.5} />
      </div>
      <span className="text-3xl font-light tracking-wide md:text-[40px]">
        {formatNumber(count)}
      </span>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/90">
        {label}
      </p>
    </motion.div>
  );
}

export function CountersSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-20 md:py-24"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              `url(${unsplash("hospital", 1920)})`,
          }}
        />
      </motion.div>
      <div className="mc-parallax-overlay absolute inset-0 bg-mc-dark/80" />
      <div className="relative mc-edge-inset">
        <AnimatedSection>
          <div className="grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4 md:gap-6">
            {counters.map((c) => (
              <CounterItem
                key={c.label}
                value={c.value}
                label={c.label}
                icon={c.icon as keyof typeof iconMap}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
