"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, HeartPulse } from "lucide-react";
import { TopBar } from "./TopBar";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverlay = transparent && !sticky;

  return (
    <header
      className={cn(
        "left-0 right-0 top-0 z-50 transition-all duration-500",
        transparent ? "fixed" : "sticky bg-white shadow-header",
        sticky && transparent && "bg-white/98 shadow-header backdrop-blur-md"
      )}
    >
      {!transparent && <TopBar />}
      {transparent && !sticky && <TopBar />}

      <div
        className={cn(
          "transition-colors duration-300",
          isOverlay ? "bg-black/40 backdrop-blur-sm" : "bg-white"
        )}
      >
        <div className="mc-edge-inset flex h-[64px] items-center justify-between sm:h-[70px] md:h-[80px]">
          <Link href="/" className="flex items-center gap-2">
            <HeartPulse
              className={cn(
                "h-9 w-9",
                isOverlay ? "text-mc-light" : "text-mc-blue"
              )}
            />
            <div>
              <span
                className={cn(
                  "block text-xl font-bold leading-none tracking-tight",
                  isOverlay ? "text-white" : "text-mc-blue"
                )}
              >
                MediCenter
              </span>
              <span
                className={cn(
                  "text-[10px] uppercase tracking-[0.2em]",
                  isOverlay ? "text-white/70" : "text-text-muted"
                )}
              >
                Health Clinic
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 text-[14px] font-semibold uppercase tracking-wide transition-colors",
                      isOverlay
                        ? "text-white hover:text-mc-light"
                        : "text-text-heading hover:text-mc-blue"
                    )}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  <AnimatePresence>
                    {dropdown === link.label && (
                      <motion.ul
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full min-w-[200px] border-t-2 border-mc-blue bg-white py-2 shadow-lg"
                      >
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-5 py-2.5 text-[13px] text-text hover:bg-surface-muted hover:text-mc-blue"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-[14px] font-semibold uppercase tracking-wide transition-colors",
                    isOverlay
                      ? "text-white hover:text-mc-light"
                      : "text-text-heading hover:text-mc-blue"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <button
            type="button"
            className={cn(
              "lg:hidden",
              isOverlay ? "text-white" : "text-mc-blue"
            )}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t bg-white lg:hidden"
          >
            <nav className="mc-edge-inset py-4">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="mb-2">
                    <p className="px-2 py-2 text-xs font-bold uppercase text-mc-blue">
                      {link.label}
                    </p>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-2 text-sm text-text hover:text-mc-blue"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-2 py-3 text-sm font-semibold uppercase text-text-heading hover:text-mc-blue"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
