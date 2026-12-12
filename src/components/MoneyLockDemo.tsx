"use client";

import { useState } from "react";
import { Lock, LockOpen, Package, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const DEMO_CODE = "2468";
const CONFETTI_PIECES = [
  { x: -120, y: -90, rotate: -35, delay: 0 },
  { x: -75, y: -125, rotate: 25, delay: 0.04 },
  { x: -20, y: -140, rotate: -15, delay: 0.02 },
  { x: 35, y: -135, rotate: 30, delay: 0.05 },
  { x: 90, y: -115, rotate: -25, delay: 0.03 },
  { x: 130, y: -85, rotate: 40, delay: 0.06 },
  { x: -100, y: -45, rotate: 18, delay: 0.07 },
  { x: 105, y: -50, rotate: -22, delay: 0.08 },
];

export function MoneyLockDemo() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"locked" | "unlocked" | "error">(
    "locked"
  );
  const [shakeKey, setShakeKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  function verifyCode(value: string) {
    if (value === DEMO_CODE) {
      setStatus("unlocked");
    } else {
      setStatus("error");
      setShakeKey((prev) => prev + 1);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCode(cleaned);
    if (status === "error") setStatus("locked");
    if (cleaned.length === 4) {
      verifyCode(cleaned);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    verifyCode(code);
  }

  function handleReset() {
    setCode("");
    setStatus("locked");
  }

  return (
    <section
      aria-labelledby="money-lock-heading"
      className="bg-accent px-4 py-12 text-ink sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full border-2 border-ink bg-paper px-3 py-1 font-sans text-xs font-semibold text-ink sm:px-4 sm:py-1.5 sm:text-sm">
            Interactive demo
          </span>
          <h2
            id="money-lock-heading"
            className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:mt-4 sm:text-5xl"
          >
            Money stays locked until it lands.
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-ink/90 sm:mt-4 sm:text-lg">
            Money is held until the package arrives. The driver is paid once
            delivery is confirmed with the collection code. A failed delivery is
            not paid for.
          </p>
          <p className="mt-2 font-sans text-sm font-semibold text-ink sm:mt-3 sm:text-base">
            Try the demo below with code{" "}
            <kbd className="rounded-lg border-2 border-ink bg-paper px-2.5 py-0.5 font-display font-extrabold">
              2468
            </kbd>
            .
          </p>
        </div>

        {/* Interactive Lock Card */}
        <div className="lg:col-span-6">
          <motion.div
            key={shakeKey}
            animate={
              status === "error" && !prefersReducedMotion
                ? { x: [-10, 10, -8, 8, -4, 4, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.38 }}
            className="relative overflow-hidden rounded-[1.5rem] border-2 border-ink bg-paper p-4 shadow-[0_6px_0_#0D1F1F] sm:rounded-[2rem] sm:p-8 sm:shadow-[0_8px_0_#0D1F1F]"
          >
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={
                    status === "unlocked" && !prefersReducedMotion
                      ? { scale: [1, 1.18, 1], rotate: [0, -8, 0] }
                      : undefined
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 18 }}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink sm:h-14 sm:w-14 sm:rounded-2xl ${
                    status === "unlocked"
                      ? "bg-brand text-accent"
                      : "bg-accent text-ink"
                  }`}
                >
                  {status === "unlocked" ? (
                    <LockOpen size={22} strokeWidth={2.5} className="sm:h-7 sm:w-7" />
                  ) : (
                    <Lock size={22} strokeWidth={2.5} className="sm:h-7 sm:w-7" />
                  )}
                </motion.div>
                <div>
                  <p className="font-display text-lg font-extrabold text-ink sm:text-xl">
                    {status === "unlocked"
                      ? "Payment released"
                      : "Money held safely"}
                  </p>
                  <p className="font-sans text-xs font-semibold text-ink/75 sm:text-sm">
                    {status === "unlocked"
                      ? "Collection code confirmed"
                      : "Waiting for collection code"}
                  </p>
                </div>
              </div>

              {status === "unlocked" && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1.5 font-sans text-xs font-semibold text-ink hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              )}
            </div>

            {/* Parcel Confetti Burst */}
            <AnimatePresence>
              {status === "unlocked" && !prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center"
                >
                  {CONFETTI_PIECES.map((piece, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                      animate={{
                        x: piece.x,
                        y: piece.y,
                        opacity: 0,
                        scale: 1,
                        rotate: piece.rotate,
                      }}
                      transition={{
                        duration: 0.9,
                        delay: piece.delay,
                        ease: "easeOut",
                      }}
                      className="absolute flex h-8 w-8 items-center justify-center rounded-lg border-2 border-ink bg-accent text-ink"
                    >
                      <Package size={16} />
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Delivered Stamp */}
            <AnimatePresence>
              {status === "unlocked" && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scale: 2.1, rotate: -14, opacity: 0 }
                  }
                  animate={{ scale: 1, rotate: -6, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 18,
                  }}
                  className="mt-4 inline-block rounded-2xl border-4 border-brand bg-accent px-4 py-1.5 font-display text-xl font-extrabold tracking-tight text-brand shadow-[0_4px_0_#0D1F1F] sm:mt-6 sm:px-6 sm:py-2 sm:text-2xl"
                >
                  Delivered
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="mt-4 sm:mt-6">
              <label
                htmlFor="demo-collection-code"
                className="block font-sans text-xs font-semibold text-ink sm:text-sm"
              >
                Enter collection code (demo: 2468)
              </label>
              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <input
                  id="demo-collection-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  value={code}
                  onChange={handleChange}
                  placeholder="2468"
                  aria-describedby="demo-code-status"
                  className="w-full rounded-full border-2 border-ink bg-paper px-4 py-2.5 font-display text-lg font-extrabold tracking-[0.25em] text-ink placeholder:text-ink/35 sm:px-5 sm:py-3 sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <motion.button
                  type="submit"
                  whileTap={prefersReducedMotion ? undefined : { y: 3 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  className="shrink-0 rounded-full border-2 border-ink bg-brand px-5 py-2.5 font-display text-sm font-extrabold text-paper shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F] sm:px-6 sm:py-3 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Confirm
                </motion.button>
              </div>
              <p
                id="demo-code-status"
                aria-live="polite"
                className={`mt-3 min-h-[1.5rem] font-sans text-sm font-semibold ${
                  status === "error" ? "text-ink" : "text-ink/75"
                }`}
              >
                {status === "error"
                  ? "Wrong demo code. Try 2468 to open the lock."
                  : status === "unlocked"
                    ? "Driver paid! Money is released only after confirmation."
                    : "Type 2468 and press Confirm (or finish typing 4 digits)."}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
