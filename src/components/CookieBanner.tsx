"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GripHorizontal } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STORAGE_KEY = "twale-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }

    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  function saveChoice(choice: "all" | "essential") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  }

  return (
    <div
      ref={constraintsRef}
      className="pointer-events-none fixed inset-4 z-50"
      aria-live="polite"
    >
      <AnimatePresence>
        {visible && (
          <motion.aside
            aria-label="Cookie notice"
            drag={isDesktop}
            dragConstraints={constraintsRef}
            dragElastic={0.12}
            dragMomentum={false}
            whileDrag={prefersReducedMotion ? undefined : { scale: 1.02 }}
            initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: 24, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto fixed bottom-4 left-4 right-4 mx-auto max-w-xl rounded-[1.75rem] border-2 border-ink bg-paper p-4 text-ink shadow-[0_6px_0_#0D1F1F] sm:left-6 sm:right-auto sm:p-5 md:cursor-grab md:active:cursor-grabbing"
          >
            {/* Desktop drag handle */}
            <div className="mb-2 hidden items-center justify-between text-ink/50 md:flex">
              <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold select-none">
                <GripHorizontal size={14} />
                Drag to move
              </span>
            </div>

            <p className="font-sans text-sm leading-relaxed text-ink/90">
              We use essential cookies to keep this site working smoothly. Read
              our{" "}
              <Link
                href="/cookies"
                className="font-semibold text-brand underline underline-offset-2"
              >
                Cookie Policy
              </Link>{" "}
              and{" "}
              <a
                href="https://app.twale.ng/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand underline underline-offset-2"
              >
                Privacy Policy
              </a>
              .
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveChoice("all")}
                className="rounded-full border-2 border-ink bg-accent px-4 py-2 font-display text-xs font-extrabold text-ink shadow-[0_3px_0_#0D1F1F] active:translate-y-0.5"
              >
                Accept cookies
              </button>
              <button
                type="button"
                onClick={() => saveChoice("essential")}
                className="rounded-full border-2 border-ink bg-paper px-4 py-2 font-display text-xs font-extrabold text-ink hover:bg-accent/30"
              >
                Essential only
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
