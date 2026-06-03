"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, HeartPulse } from "lucide-react";
import { site, openingHours } from "@/lib/data";
import { unsplash } from "@/lib/images";

export function Footer() {
  return (
    <footer className="bg-mc-dark text-white/85">
      <div className="mc-edge-inset grid gap-10 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <HeartPulse className="h-8 w-8 text-mc-light" />
            <span className="text-xl font-bold text-white">MediCenter</span>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            Since its founding we have become an integral part of the city,
            advancing our mission of providing access to compassionate care.
          </p>
          <div className="mt-5 flex gap-3">
            {["facebook", "twitter", "email"].map((s) => (
              <a
                key={s}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs uppercase transition hover:bg-mc-blue"
              >
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mc-light" />
              {site.address}
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 text-mc-light" />
              {site.phone}
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-mc-light" />
              {site.email}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Opening Hours
          </h4>
          <ul className="space-y-2 text-sm">
            {openingHours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-mc-light" />
                  {h.day}
                </span>
                <span className="text-mc-light">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "About Us", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Our Doctors", href: "/doctors" },
              { label: "Timetable", href: "/timetable" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="transition hover:text-mc-light hover:pl-1"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mc-edge-inset flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} MediCenter Theme. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-mc-light">
              Privacy
            </Link>
            <Link href="#" className="hover:text-mc-light">
              Terms
            </Link>
            <Link href="#" className="hover:text-mc-light">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function EmergencyBar() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden bg-mc-blue py-12 text-center text-white"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            `url(${unsplash("hospital", 1920)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative mc-edge-inset">
        <h2 className="text-2xl font-light md:text-[32px]">
          In Case of Emergency Call{" "}
          <a href={`tel:${site.emergency}`} className="font-semibold text-white underline-offset-4 hover:underline">
            {site.emergency}
          </a>
        </h2>
        <p className="mt-2 text-sm text-white/80">
          Please remember we care about your privacy.
        </p>
        <Link href="/contact" className="mc-btn mt-6 border-2 border-white bg-transparent hover:bg-white hover:text-mc-blue">
          Or Send Us A Message
        </Link>
      </div>
    </motion.section>
  );
}
