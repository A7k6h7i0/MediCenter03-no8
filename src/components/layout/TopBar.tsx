"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden border-b border-white/10 bg-mc-dark text-[12px] text-white/90 sm:block sm:text-[13px]">
      <div className="mc-edge-inset flex h-9 flex-wrap items-center justify-between gap-2 sm:h-10 md:gap-4">
        <ul className="flex flex-wrap items-center gap-3 md:gap-6">
          <li className="hidden items-center gap-2 lg:flex">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-mc-light" />
            <span className="truncate">{site.address}</span>
          </li>
          <li className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-mc-light" />
            <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="hover:text-mc-light">
              {site.phone}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-mc-light" />
            <a href={`mailto:${site.email}`} className="hover:text-mc-light">
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
