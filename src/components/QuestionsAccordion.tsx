"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const FAQS = [
  {
    q: "When do I see the delivery price?",
    a: "You enter your pickup and delivery details first and see the exact price before booking.",
  },
  {
    q: "When is the driver paid?",
    a: "Money is held until the package arrives. The driver is paid once delivery is confirmed with the collection code. A failed delivery is not paid for.",
  },
  {
    q: "What does the driver see about my customer?",
    a: "Drivers never see your business name, your customer's name, or their phone number.",
  },
  {
    q: "How are Twale drivers verified?",
    a: "Every driver completes five checks: NIN, BVN, liveness check, vehicle details, and a guarantor.",
  },
  {
    q: "Do I need to print labels or use exact street numbers?",
    a: "No. Twale uses landmark directions, requires no printing or labels, and is light on data.",
  },
  {
    q: "Where does Twale operate?",
    a: "Lagos, Abuja, and Ibadan, with interstate corridors connecting them.",
  },
];

export function QuestionsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative bg-paper pt-8 text-ink sm:pt-12"
    >
      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <h2
          id="faq-heading"
          className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Questions.
        </h2>

        <div className="mt-10 flex flex-col gap-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-[1.5rem] border-2 border-ink transition-colors ${
                  isOpen
                    ? "bg-accent shadow-[0_6px_0_#0D1F1F]"
                    : "bg-paper shadow-[0_4px_0_#0D1F1F]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <span className="font-display text-lg font-extrabold text-ink sm:text-xl">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={22}
                    strokeWidth={2.5}
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${idx}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 font-sans text-base leading-relaxed text-ink/90 sm:px-7 sm:text-lg">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tape / curved divider into Brand (#003333) */}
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
            d="M0 40C480 80 960 0 1440 40V80H0V40Z"
            fill="#003333"
          />
        </svg>
      </div>
    </section>
  );
}
