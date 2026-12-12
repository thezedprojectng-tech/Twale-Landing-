"use client";

import { useState } from "react";
import { Eye, EyeOff, RefreshCw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SAMPLE_SELLER_VIEW = [
  { label: "Sender business", value: "Zainab Fabrics (Sample)" },
  { label: "Customer name", value: "Tunde Adeyemi (Sample)" },
  { label: "Phone number", value: "0803 000 0000 (Sample)" },
  {
    label: "Landmark",
    value: "Blue gate, after the mast, opposite the chemist",
  },
];

const SAMPLE_DRIVER_VIEW = [
  { label: "Sender business", value: "Hidden from driver", hidden: true },
  { label: "Customer name", value: "Hidden from driver", hidden: true },
  { label: "Phone number", value: "Hidden from driver", hidden: true },
  {
    label: "Landmark",
    value: "Blue gate, after the mast, opposite the chemist",
    hidden: false,
  },
];

export function CustomerPrivacyFlip() {
  const [driverView, setDriverView] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="safety"
      aria-labelledby="privacy-heading"
      className="relative bg-accent pt-8 text-ink sm:pt-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-20 sm:px-6 sm:pb-28 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Interactive Flip Card */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDriverView(false)}
              aria-pressed={!driverView}
              className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-display text-sm font-extrabold transition-colors ${
                !driverView
                  ? "bg-brand text-paper shadow-[0_3px_0_#0D1F1F]"
                  : "bg-paper text-ink"
              }`}
            >
              <Eye size={16} />
              What you see
            </button>
            <button
              type="button"
              onClick={() => setDriverView(true)}
              aria-pressed={driverView}
              className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-display text-sm font-extrabold transition-colors ${
                driverView
                  ? "bg-brand text-paper shadow-[0_3px_0_#0D1F1F]"
                  : "bg-paper text-ink"
              }`}
            >
              <EyeOff size={16} />
              What the driver sees
            </button>
          </div>

          <div className="mt-4" style={{ perspective: 1000 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={driverView ? "driver" : "seller"}
                initial={
                  prefersReducedMotion
                    ? false
                    : { rotateY: 90, opacity: 0.4 }
                }
                animate={{ rotateY: 0, opacity: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { rotateY: -90, opacity: 0.4 }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`rounded-[2rem] border-2 border-ink p-6 shadow-[0_8px_0_#0D1F1F] sm:p-8 ${
                  driverView ? "bg-brand text-paper" : "bg-paper text-ink"
                }`}
              >
                <div className="flex items-center justify-between gap-4 border-b-2 border-current/15 pb-4">
                  <div>
                    <p className="font-display text-xl font-extrabold">
                      {driverView ? "What the driver sees" : "What you see"}
                    </p>
                    <p className="font-sans text-xs font-semibold opacity-75">
                      Sample data for illustration
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDriverView((v) => !v)}
                    aria-label="Flip card view"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-accent text-ink shadow-[0_3px_0_#0D1F1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <RefreshCw size={16} />
                  </button>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4">
                  {(driverView ? SAMPLE_DRIVER_VIEW : SAMPLE_SELLER_VIEW).map(
                    (row) => (
                      <div
                        key={row.label}
                        className={`rounded-2xl border-2 px-4 py-3 ${
                          driverView
                            ? "border-paper/25 bg-ink/30"
                            : "border-ink/15 bg-accent/25"
                        }`}
                      >
                        <dt className="font-sans text-xs font-semibold opacity-75">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 font-display text-base font-extrabold">
                          {row.value}
                        </dd>
                      </div>
                    )
                  )}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <h2
            id="privacy-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Your customer stays yours.
          </h2>
          <p className="mt-5 font-sans text-lg leading-relaxed text-ink/90 sm:text-xl">
            Drivers never see your business name, your customer&apos;s name, or
            their phone number. They only get the landmark directions needed to
            collect and deliver.
          </p>
          <p className="mt-4 font-sans text-base font-semibold text-ink/80">
            Tap the buttons to flip between what you see and what the driver
            sees.
          </p>
        </div>
      </div>

      {/* Curved road divider into Paper (#FAFBF9) */}
      <div className="relative w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path d="M0 0H1440V80H0V0Z" fill="#FAC775" />
          <path
            d="M0 44C420 8 1020 8 1440 44V80H0V44Z"
            fill="#FAFBF9"
          />
        </svg>
      </div>
    </section>
  );
}
