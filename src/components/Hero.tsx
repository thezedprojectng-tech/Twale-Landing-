"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArtPlaceholder } from "./ArtPlaceholder";
import { StoreBadges } from "./StoreBadges";

gsap.registerPlugin(ScrollTrigger);

const HEADLINES = [
  "Send it. Pay when it lands.",
  "You don send am?",
  "E don land?"
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const riderWrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !riderWrapRef.current || !sectionRef.current)
      return;
    const ctx = gsap.context(() => {
      gsap.to(riderWrapRef.current, {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative overflow-x-clip bg-brand pt-28 text-paper sm:pt-32 lg:pt-36"
    >
      {/* Moving interlocking capsule pattern in Twale's palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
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

      <div className="relative mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        {/* Centered Editorial Hero Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex min-h-[7.5rem] items-center justify-center sm:min-h-[9rem] lg:min-h-[10.5rem]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={HEADLINES[index]}
                initial={
                  prefersReducedMotion ? false : { y: 18, opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 22,
                }}
                className="font-display text-[2.75rem] font-extrabold leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-[4.75rem]"
              >
                {HEADLINES[index]}
              </motion.h1>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-xl font-sans text-lg font-normal leading-relaxed text-paper/90 sm:text-xl">
            Your money stays safe until your package arrives.
          </p>

          <div id="download" className="mt-8 flex justify-center">
            <StoreBadges variant="on-dark" className="justify-center" />
          </div>
        </div>

        {/* Layered Stage below CTAs: Tilted dispatch sticker cards + hero-rider overlapping road */}
        <div className="relative mx-auto mt-10 max-w-6xl sm:mt-12 lg:translate-y-8">
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-4">
            {/* Left Dispatch Sticker Card */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { x: -24, scale: 0.9, opacity: 0 }
              }
              animate={{
                x: 0,
                scale: 1,
                opacity: 1,
                y: prefersReducedMotion ? 0 : [0, -6, 0],
              }}
              transition={{
                x: { type: "spring", stiffness: 260, damping: 18, delay: 0.15 },
                scale: { type: "spring", stiffness: 260, damping: 18, delay: 0.15 },
                opacity: { duration: 0.25, delay: 0.15 },
                y: { repeat: Infinity, duration: 3.6, ease: "easeInOut", delay: 0.6 },
              }}
              className="flex justify-center lg:col-span-3 lg:justify-end"
            >
              <div className="relative -rotate-2 rounded-2xl border-2 border-ink bg-paper px-4 py-3.5 text-ink shadow-[0_6px_0_#0D1F1F] transition-transform hover:rotate-0">
                {/* Parcel tape tab */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-3 w-10 -translate-x-1/2 rounded-sm border border-ink bg-accent"
                />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-accent text-ink">
                    <MapPin size={20} strokeWidth={2.5} />
                  </span>
                  <div className="text-left">
                    <p className="font-display text-sm font-extrabold leading-tight text-ink">
                      Price before you book
                    </p>
                    <p className="mt-0.5 font-sans text-xs font-semibold text-ink/70">
                      No surprises at drop-off
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Centerpiece hero-rider rolling in once + gentle scroll parallax */}
            <div ref={riderWrapRef} className="relative z-10 lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? false : { x: 110, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 18,
                  mass: 0.9,
                }}
              >
                <ArtPlaceholder
                  name="hero-rider"
                  src="/images/hero-rider.png"
                  alt="Twale rider on a dispatch bike carrying a parcel"
                  width={960}
                  height={640}
                  fitBoxClass="h-[260px] sm:h-[360px] lg:h-[420px]"
                />
              </motion.div>
            </div>

            {/* Right Dispatch Sticker Card */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { x: 24, scale: 0.9, opacity: 0 }
              }
              animate={{
                x: 0,
                scale: 1,
                opacity: 1,
                y: prefersReducedMotion ? 0 : [0, -6, 0],
              }}
              transition={{
                x: { type: "spring", stiffness: 260, damping: 18, delay: 0.22 },
                scale: { type: "spring", stiffness: 260, damping: 18, delay: 0.22 },
                opacity: { duration: 0.25, delay: 0.22 },
                y: { repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 1.1 },
              }}
              className="flex justify-center lg:col-span-3 lg:justify-start"
            >
              <div className="relative rotate-2 rounded-2xl border-2 border-ink bg-accent px-4 py-3.5 text-ink shadow-[0_6px_0_#0D1F1F] transition-transform hover:rotate-0">
                {/* Parcel tape tab */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-3 w-10 -translate-x-1/2 rounded-sm border border-ink bg-paper"
                />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-brand text-accent">
                    <ShieldCheck size={20} strokeWidth={2.5} />
                  </span>
                  <div className="text-left">
                    <p className="font-display text-sm font-extrabold leading-tight text-ink">
                      Paid on arrival
                    </p>
                    <p className="mt-0.5 font-sans text-xs font-semibold text-ink/80">
                      Money held until delivery
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Realistic multi-lane curved road divider into Paper (#FAFBF9) */}
      <div className="relative w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-24 w-full sm:h-36 lg:h-44"
        >
          {/* Upper curb highlight */}
          <path
            d="M0 34C320 96 680 2 1060 44C1240 64 1360 50 1440 30V180H0V34Z"
            fill="#FAC775"
          />
          {/* Main asphalt roadway */}
          <path
            d="M0 42C320 104 680 10 1060 52C1240 72 1360 58 1440 38V180H0V42Z"
            fill="#0D1F1F"
          />
          {/* Top white shoulder line */}
          <path
            d="M0 54C320 116 680 22 1060 64C1240 84 1360 70 1440 50"
            stroke="#FAFBF9"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
          {/* Bold center dashed highway stripe */}
          <path
            d="M0 86C320 148 680 54 1060 96C1240 116 1360 102 1440 82"
            stroke="#FAC775"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="34 24"
          />
          {/* Bottom white shoulder line */}
          <path
            d="M0 118C320 180 680 86 1060 128C1240 148 1360 134 1440 114"
            stroke="#FAFBF9"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
          {/* Bottom curb into Paper */}
          <path
            d="M0 132C320 194 680 100 1060 142C1240 162 1360 148 1440 128V180H0V132Z"
            fill="#FAFBF9"
          />
        </svg>
      </div>
    </section>
  );
}
