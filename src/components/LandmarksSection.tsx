"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ArtPlaceholder } from "./ArtPlaceholder";

gsap.registerPlugin(ScrollTrigger);

const LANDMARK_TEXT = "Blue gate, after the mast, opposite the chemist";

export function LandmarksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const [typedLength, setTypedLength] = useState(LANDMARK_TEXT.length);
  const [pinDropped, setPinDropped] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Reset to start typing when section enters viewport
    setTypedLength(0);
    setPinDropped(false);

    const ctx = gsap.context(() => {
      const state = { count: 0 };
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        once: true,
        onEnter: () => {
          gsap.to(state, {
            count: LANDMARK_TEXT.length,
            duration: 1.8,
            ease: "none",
            onUpdate: () => setTypedLength(Math.round(state.count)),
            onComplete: () => setPinDropped(true),
          });
          if (artRef.current) {
            gsap.from(artRef.current, {
              x: 36,
              duration: 0.6,
              ease: "back.out(1.4)",
              clearProps: "transform",
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const displayedText = LANDMARK_TEXT.slice(0, typedLength);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="landmarks-heading"
      className="bg-paper px-4 py-16 text-ink sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h2
            id="landmarks-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Describe the gate, not a postal code.
          </h2>
          <p className="mt-5 font-sans text-lg leading-relaxed text-ink/85 sm:text-xl">
            Use landmark directions that make sense on Nigerian streets. No
            printing or labels needed, and the app stays light on data.
          </p>

          {/* Live-typing landmark box with pin drop */}
          <div className="mt-8 rounded-[1.75rem] border-2 border-ink bg-accent p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6">
            <div className="flex items-start gap-4">
              <motion.div
                initial={false}
                animate={
                  pinDropped && !prefersReducedMotion
                    ? { y: [0, -14, 0], scale: [1, 1.15, 1] }
                    : { y: 0, scale: 1 }
                }
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 14,
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-brand text-accent"
              >
                <MapPin size={24} strokeWidth={2.5} />
              </motion.div>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-xs font-semibold text-ink/75">
                  Delivery landmark
                </p>
                <p className="mt-1 min-h-[3.5rem] font-display text-xl font-extrabold leading-snug text-ink sm:text-2xl">
                  {displayedText}
                  {typedLength < LANDMARK_TEXT.length && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-ink align-middle"
                    />
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div ref={artRef} className="lg:col-span-6">
          <ArtPlaceholder
            name="street-landmarks"
            src="/images/street-landmarks.png"
            alt="Nigerian street with landmarks like blue gate, mast, and chemist"
            width={560}
            height={420}
            fitBoxClass="h-[260px] sm:h-[360px]"
            tone="on-light"
          />
        </div>
      </div>
    </section>
  );
}
