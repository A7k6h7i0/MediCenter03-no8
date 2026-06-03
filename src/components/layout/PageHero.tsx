"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { unsplash } from "@/lib/images";

type Props = {
  title: string;
  subtitle?: string;
  image?: string;
};

export function PageHero({
  title,
  subtitle,
  image = unsplash("hospital", 1920),
}: Props) {
  return (
    <section className="relative flex min-h-[220px] w-full max-w-[100vw] items-center justify-center overflow-hidden sm:min-h-[280px] md:min-h-[340px]">
      <Image src={image} alt="" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-mc-dark/70" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center text-white"
      >
        <h1 className="text-3xl font-light uppercase tracking-wide md:text-[42px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 font-serif text-lg italic text-white/85 md:text-xl">
            {subtitle}
          </p>
        )}
      </motion.div>
    </section>
  );
}
