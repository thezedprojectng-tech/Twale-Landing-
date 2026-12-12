"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { ArtPlaceholder } from "./ArtPlaceholder";
import { StoreBadges } from "./StoreBadges";

gsap.registerPlugin(ScrollTrigger);

export function FinalCall() {
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      if (artRef.current) {
        gsap.from(artRef.current, {
          x: -48,
          duration: 0.65,
          ease: "back.out(1.5)",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });
      }
      if (headlineRef.current) {
        gsap.from(headlineRef.current, {
          scale: 0.85,
          duration: 0.55,
          ease: "back.out(1.8)",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-call-heading"
      style={{ backgroundImage: "url('/images/street-landmarks.png')" }}
      className="relative overflow-hidden bg-brand bg-cover bg-center px-4 py-20 text-paper sm:px-6 sm:py-28 lg:px-8 md:bg-fixed"
    >
      {/* Solid brand scrim so text stays crisp over fixed-attachment backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-brand/88"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          ref={artRef}
          whileHover={prefersReducedMotion ? undefined : { y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="lg:col-span-5"
        >
          <ArtPlaceholder
            name="rider-salute"
            src="/images/rider-salute.png"
            alt="Twale rider giving a respectful Twale salute"
            width={460}
            height={420}
            fitBoxClass="h-[260px] sm:h-[360px]"
            tone="on-dark"
          />
        </motion.div>

        <div className="lg:col-span-7">
          <h2
            ref={headlineRef}
            id="final-call-heading"
            className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight text-accent sm:text-7xl lg:text-8xl"
          >
            Twale!
          </h2>
          <p className="mt-5 max-w-xl font-sans text-xl leading-relaxed text-paper/90 sm:text-2xl">
            Send packages across Lagos, Ibadan, and Abuja. Your money stays
            safe until your package arrives.
          </p>
          <div className="mt-8">
            <StoreBadges variant="on-dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
