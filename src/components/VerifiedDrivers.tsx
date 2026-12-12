"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const DRIVER_CHECKS = [
  {
    title: "NIN",
    detail: "National Identification Number verified.",
  },
  {
    title: "BVN",
    detail: "Bank Verification Number checked.",
  },
  {
    title: "Liveness check",
    detail: "Real-time identity check before activation.",
  },
  {
    title: "Vehicle details",
    detail: "Vehicle information recorded and reviewed.",
  },
  {
    title: "Guarantor",
    detail: "Verified guarantor on file for every driver.",
  },
];

export function VerifiedDrivers() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const stamps = stampRefs.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      gsap.from(stamps, {
        scale: 1.35,
        y: -18,
        duration: 0.45,
        stagger: 0.14,
        ease: "back.out(2.2)",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="verified-drivers-heading"
      className="bg-paper px-4 py-16 text-ink sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2
            id="verified-drivers-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Five checks before any driver collects.
          </h2>
          <p className="mt-4 font-sans text-lg leading-relaxed text-ink/85 sm:text-xl">
            Every driver on Twale passes all five checks before they are matched
            to a package.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {DRIVER_CHECKS.map((check, idx) => (
            <motion.div
              key={check.title}
              ref={(el) => {
                stampRefs.current[idx] = el;
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, rotate: -1 }}
              whileTap={prefersReducedMotion ? undefined : { y: 2 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="flex flex-col justify-between rounded-[1.75rem] border-2 border-ink bg-accent p-5 shadow-[0_6px_0_#0D1F1F]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-brand text-accent">
                  <Check size={18} strokeWidth={3} />
                </span>
                <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 font-display text-xs font-extrabold text-ink">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-xl font-extrabold text-ink">
                  {check.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink/85">
                  {check.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
