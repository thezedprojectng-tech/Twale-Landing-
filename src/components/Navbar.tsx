"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GOOGLE_PLAY_URL } from "@/config/links";

const NAV_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Safety", href: "/#safety" },
  { label: "Where we go", href: "/#where-we-go" },
  { label: "Try demo", href: "/demo" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2"
      >
        {/* Left: Brand logo pill */}
        <a
          href="#"
          aria-label="Twale home"
          className="inline-flex items-center rounded-full border-2 border-ink bg-brand px-4 py-2.5 shadow-[0_4px_0_#0D1F1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src="/images/twale-logo-white.png"
            alt="Twale"
            width={112}
            height={28}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </a>

        {/* Center: Desktop navigation pill */}
        <div className="hidden items-center gap-1 rounded-full border-2 border-ink bg-paper px-2 py-1.5 shadow-[0_4px_0_#0D1F1F] md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 font-sans text-sm font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: Chunky CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2">
          <motion.a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={prefersReducedMotion ? undefined : { y: 3 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="inline-flex items-center rounded-full border-2 border-ink bg-accent px-4 py-2.5 font-display text-sm font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F] sm:px-5 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Get the app
          </motion.a>

          <motion.button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-3 max-w-7xl rounded-3xl border-2 border-ink bg-paper p-4 shadow-[0_6px_0_#0D1F1F] md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-display text-lg font-extrabold text-ink transition-colors hover:bg-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
