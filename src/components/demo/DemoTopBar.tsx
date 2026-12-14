"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bike,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  SlidersHorizontal,
  Store,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useDemo } from "./DemoContext";

export function DemoTopBar() {
  const { resetDemo } = useDemo();
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed right-3 bottom-24 z-50 flex flex-col items-end gap-2 lg:right-5 lg:bottom-5">
      {/* Expandable Demo Controls Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 6 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto w-60 rounded-2xl border-2 border-ink bg-paper p-3 text-ink shadow-[0_6px_0_#0D1F1F]"
          >
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <span className="font-display text-xs font-extrabold text-brand">
                Demo controls
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close demo menu"
                className="rounded-full p-1 text-ink/60 hover:bg-accent/40 hover:text-ink"
              >
                <X size={14} />
              </button>
            </div>

            <div className="mt-2 flex flex-col gap-1.5">
              <Link
                href="/demo"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 font-display text-xs font-extrabold text-ink hover:bg-accent/50"
              >
                <SlidersHorizontal size={14} />
                Switch role (Entry)
              </Link>
              <Link
                href="/demo/business"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 font-display text-xs font-extrabold text-ink hover:bg-accent/50"
              >
                <Store size={14} />
                Seller dashboard
              </Link>
              <Link
                href="/demo/driver"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 font-display text-xs font-extrabold text-ink hover:bg-accent/50"
              >
                <Bike size={14} />
                Driver dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetDemo();
                  setOpen(false);
                }}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-left font-display text-xs font-extrabold text-ink hover:bg-accent/50"
              >
                <RotateCcw size={14} />
                Reset demo data
              </button>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-brand px-3 py-1.5 font-display text-xs font-extrabold text-paper"
              >
                <ExternalLink size={12} />
                Landing page
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Permanent Floating Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-3.5 py-1.5 text-ink shadow-[0_3px_0_#0D1F1F] transition-transform active:translate-y-0.5"
      >
        <span className="h-2 w-2 rounded-full bg-brand" />
        <span className="font-sans text-[11px] font-semibold">
          Demo. Nothing here is real.
        </span>
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
