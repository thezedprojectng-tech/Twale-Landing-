"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export function ScrollControls() {
  const [showTop, setShowTop] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  return (
    <AnimatePresence>
      {showTop && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={
            prefersReducedMotion ? false : { scale: 0.6, y: 16, opacity: 0 }
          }
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion ? undefined : { scale: 0.6, y: 16, opacity: 0 }
          }
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          whileTap={prefersReducedMotion ? undefined : { y: 2 }}
          transition={{ type: "spring", stiffness: 380, damping: 20 }}
          className="fixed right-4 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-accent text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F] sm:right-6 sm:bottom-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowUp size={20} strokeWidth={2.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
