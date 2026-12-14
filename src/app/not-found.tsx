"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const LANDMARK_EXCUSES = [
  "No be this street! Try the blue gate after the mast.",
  "You don pass the junction — reverse small!",
  "Wrong turn! The chemist is on the other page.",
  "Ask bike man: this address no dey Lagos, Ibadan, or Abuja.",
];

export default function NotFoundPage() {
  const [tipIndex, setTipIndex] = useState(0);
  const [riderNudge, setRiderNudge] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  function askDirections() {
    setTipIndex((i) => (i + 1) % LANDMARK_EXCUSES.length);
    setRiderNudge((n) => (n === 0 ? 24 : n === 24 ? -20 : 0));
  }

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-brand text-paper">
      {/* Moving interlocking capsule wave backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
      >
        <div className="flex h-full w-full flex-col justify-start">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
            <div
              key={row}
              className={`h-[88px] w-[200%] shrink-0 ${
                row % 2 === 0
                  ? "animate-hero-drift-left"
                  : "animate-hero-drift-right"
              }`}
              style={{
                backgroundImage:
                  row % 2 === 0
                    ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='144' height='88' viewBox='0 0 144 88'%3E%3Cpath d='M0 0 H72 A44 44 0 0 1 72 88 H0 A44 44 0 0 0 0 0 Z' fill='%230D1F1F' fill-opacity='0.28'/%3E%3Cpath d='M72 0 H144 A44 44 0 0 1 144 88 H72 A44 44 0 0 0 72 0 Z' fill='%23FAFBF9' fill-opacity='0.05'/%3E%3C/svg%3E")`
                    : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='144' height='88' viewBox='0 0 144 88'%3E%3Cpath d='M36 0 H108 A44 44 0 0 1 108 88 H36 A44 44 0 0 0 36 0 Z' fill='%23FAC775' fill-opacity='0.07'/%3E%3Cpath d='M108 0 H180 A44 44 0 0 1 180 88 H108 A44 44 0 0 0 108 0 Z' fill='%230D1F1F' fill-opacity='0.24'/%3E%3Cpath d='M-36 0 H36 A44 44 0 0 1 36 88 H-36 A44 44 0 0 0 -36 0 Z' fill='%230D1F1F' fill-opacity='0.24'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat-x",
                backgroundSize: "144px 88px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Top Logo */}
      <header className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border-2 border-ink bg-brand px-4 py-2.5 shadow-[0_4px_0_#0D1F1F]"
        >
          <Image
            src="/images/twale-logo-white.png"
            alt="Twale"
            width={112}
            height={28}
            className="h-6 w-auto"
          />
        </Link>
      </header>

      {/* Center Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        {/* Giant 404 + Slanted Stamp */}
        <div className="relative inline-flex items-center justify-center">
          <span className="font-display text-[5.25rem] font-extrabold leading-none tracking-tight text-paper sm:text-[9.5rem]">
            404
          </span>
          <motion.span
            initial={prefersReducedMotion ? false : { scale: 1.9, rotate: -14 }}
            animate={{ scale: 1, rotate: -7 }}
            transition={{ type: "spring", stiffness: 360, damping: 16 }}
            className="absolute -right-2 -bottom-2 rounded-2xl border-2 border-ink bg-accent px-3 py-1 font-display text-xs font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] sm:-right-10 sm:px-4 sm:py-1.5 sm:text-base"
          >
            Wrong junction!
          </motion.span>
        </div>

        <h1 className="mt-5 font-display text-2xl font-extrabold leading-tight text-paper sm:mt-6 sm:text-5xl">
          Rider miss road.
        </h1>

        {/* Interactive Landmark Speech Bubble */}
        <div className="mt-5 w-full max-w-md rounded-2xl border-2 border-ink bg-paper px-5 py-3.5 text-ink shadow-[0_5px_0_#0D1F1F]">
          <AnimatePresence mode="wait">
            <motion.p
              key={tipIndex}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center gap-2 font-sans text-sm font-semibold text-ink sm:text-base"
            >
              <MapPin size={16} className="shrink-0 text-brand" />
              <span>{LANDMARK_EXCUSES[tipIndex]}</span>
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Interactive Rider on Road */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: riderNudge }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="relative mt-4 h-40 w-60 sm:mt-6 sm:h-56 sm:w-80"
        >
          <Image
            src="/images/hero-rider.png"
            alt="Twale rider looking for the right street"
            fill
            sizes="320px"
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] active:translate-y-0.5"
          >
            <ArrowLeft size={18} />
            Back to home
          </Link>

          <button
            type="button"
            onClick={askDirections}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] hover:bg-accent/90 active:translate-y-0.5"
          >
            <Compass size={17} />
            Ask for landmark
          </button>

          <Link
            href="/demo"
            className="inline-flex items-center rounded-full border-2 border-paper/35 bg-ink/40 px-5 py-3 font-display text-sm font-extrabold text-paper hover:bg-ink/60"
          >
            Open app demo
          </Link>
        </div>
      </div>

      {/* Bottom Road Strip */}
      <div className="relative z-10 w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20"
        >
          <path d="M0 10H1440V80H0V10Z" fill="#0D1F1F" />
          <path d="M0 10H1440" stroke="#FAC775" strokeWidth="4" />
          <path
            d="M0 45H1440"
            stroke="#FAC775"
            strokeWidth="5"
            strokeDasharray="32 22"
          />
        </svg>
      </div>
    </main>
  );
}
