"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Package } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArtPlaceholder } from "./ArtPlaceholder";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    title: "Enter pickup and delivery details",
    body: "Add where the package leaves from and where it lands using landmark directions. No printing or labels needed.",
    art: "step-1-details",
    src: "/images/step-1-details.png",
    alt: "Sender entering pickup and delivery details in Twale",
  },
  {
    number: "02",
    title: "See the price before booking",
    body: "Know the exact price up front before you book. Money is held safely until the package arrives.",
    art: "step-2-price",
    src: "/images/step-2-price.png",
    alt: "Clear delivery price shown before booking",
  },
  {
    number: "03",
    title: "A verified driver collects",
    body: "A verified driver is matched and picks up the parcel. Drivers never see your business name, customer name, or phone number.",
    art: "step-3-pickup",
    src: "/images/step-3-pickup.png",
    alt: "Verified driver collecting the parcel",
  },
  {
    number: "04",
    title: "Share tracking link and code",
    body: "Your customer gets a tracking link to follow the trip and a collection code for handoff.",
    art: "step-4-tracking",
    src: "/images/step-4-tracking.png",
    alt: "Customer checking tracking link and collection code",
  },
  {
    number: "05",
    title: "Delivered and paid",
    body: "Delivery is confirmed with the collection code and the driver gets paid. A failed delivery is not paid for.",
    art: "step-5-delivered",
    src: "/images/step-5-delivered.png",
    alt: "Package delivered and payment released",
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Smoothly fill the horizontal road progress line as user scrolls
      if (progressFillRef.current && sectionRef.current) {
        gsap.fromTo(
          progressFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 35%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      // Update active step as each milestone scrolls into the middle of the viewport
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  const current = STEPS[activeStep];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="relative bg-paper pt-8 text-ink sm:pt-12"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            How it works, step by step.
          </h2>
          <p className="mt-4 font-sans text-lg leading-relaxed text-ink/80 sm:text-xl">
            From your doorstep or shop to your customer&apos;s hands, with
            every naira protected on the way.
          </p>
        </div>

        {/* Sticky Stage (Desktop Left) + Scrollable Milestones (Right) */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Visual Stage & Horizontal Parcel Road */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <div className="rounded-[2.25rem] border-2 border-ink bg-brand p-6 text-paper shadow-[0_8px_0_#0D1F1F]">
              {/* Active Step Pill & Title */}
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full border-2 border-ink bg-accent px-4 py-1.5 font-display text-sm font-extrabold text-ink">
                  Step {current.number} of 05
                </span>
                <div className="flex gap-1.5">
                  {STEPS.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`Jump to step ${s.number}`}
                      className={`h-2.5 rounded-full transition-all ${
                        activeStep === idx
                          ? "w-7 bg-accent"
                          : "w-2.5 bg-paper/30 hover:bg-paper/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Swapping Illustration Frame */}
              <div className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.art}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -12 }
                    }
                    transition={{ duration: 0.2 }}
                  >
                    <ArtPlaceholder
                      name={current.art}
                      src={current.src}
                      alt={current.alt}
                      width={480}
                      height={340}
                      fitBoxClass="h-[340px]"
                      tone="on-dark"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean Connected Milestone Stepper */}
              <div className="mt-7 px-1">
                <div className="relative flex items-center justify-between">
                  {/* Base track */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 right-4 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-paper/20"
                  />
                  {/* Scroll-linked Warm Gold progress fill */}
                  <div
                    ref={progressFillRef}
                    aria-hidden="true"
                    className="absolute left-4 right-4 top-1/2 h-1.5 -translate-y-1/2 origin-left rounded-full bg-accent"
                  />

                  {STEPS.map((s, idx) => {
                    const isActive = activeStep === idx;
                    const isPast = idx < activeStep;
                    return (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        aria-label={`Jump to step ${s.number}: ${s.title}`}
                        aria-current={isActive ? "step" : undefined}
                        className="relative z-10 flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        <motion.span
                          animate={
                            isActive && !prefersReducedMotion
                              ? { scale: 1.15 }
                              : { scale: 1 }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 18,
                          }}
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink font-display text-xs font-extrabold transition-colors ${
                            isActive
                              ? "bg-accent text-ink shadow-[0_3px_0_#0D1F1F]"
                              : isPast
                                ? "bg-accent text-ink"
                                : "bg-paper text-ink hover:bg-accent/80"
                          }`}
                        >
                          {isActive ? (
                            <Package size={18} strokeWidth={2.5} />
                          ) : (
                            s.number
                          )}
                        </motion.span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Interactive Milestones */}
          <ol className="flex flex-col gap-6 lg:col-span-6 lg:gap-10">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <li
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-[2rem] border-2 border-ink p-6 transition-all duration-200 sm:p-8 ${
                    isActive
                      ? "bg-accent shadow-[0_6px_0_#0D1F1F]"
                      : "bg-paper shadow-[0_4px_0_#0D1F1F] hover:bg-accent/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center justify-center rounded-full border-2 border-ink px-4 py-1 font-display text-sm font-extrabold ${
                        isActive
                          ? "bg-brand text-paper"
                          : "bg-accent text-ink"
                      }`}
                    >
                      Step {step.number}
                    </span>
                    {isActive && (
                      <span className="font-sans text-xs font-semibold text-ink/80">
                        Active
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-base leading-relaxed text-ink/90 sm:text-lg">
                    {step.body}
                  </p>

                  {/* Mobile-only inline illustration so 375px sees each step's art */}
                  <div className="mt-5 lg:hidden">
                    <ArtPlaceholder
                      name={step.art}
                      src={step.src}
                      alt={step.alt}
                      width={460}
                      height={240}
                      fitBoxClass="h-[240px]"
                      tone="on-light"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Parcel-tape strip divider into Brand (#003333) */}
      <div className="relative w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path d="M0 0H1440V80H0V0Z" fill="#FAFBF9" />
          <path
            d="M0 36C360 8 720 64 1080 30C1260 14 1380 28 1440 36V80H0V36Z"
            fill="#003333"
          />
          <path
            d="M0 36C360 8 720 64 1080 30C1260 14 1380 28 1440 36"
            stroke="#FAC775"
            strokeWidth="6"
          />
        </svg>
      </div>
    </section>
  );
}
