"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useDemo } from "@/components/demo/DemoContext";

const DEMO_OTP = "123456";

export default function DemoOtpPage() {
  const router = useRouter();
  const { state } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [verified, setVerified] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [secondsLeft]);

  function verifyDigits(nextDigits: string[]) {
    const code = nextDigits.join("");
    if (code.length < 6) return;

    if (code === DEMO_OTP) {
      setError("");
      setVerified(true);
      const target =
        state.pendingAuth?.redirectTo ??
        (state.role === "driver" ? "/demo/driver" : "/demo/business");
      window.setTimeout(() => {
        router.push(target);
      }, 950);
    } else {
      setError("Wrong demo code. Type 123456 (or tap Fill with sample data).");
      setShakeKey((k) => k + 1);
    }
  }

  function handleDigitChange(index: number, value: string) {
    const cleaned = value.replace(/\D/g, "");
    if (!cleaned) {
      const copy = [...digits];
      copy[index] = "";
      setDigits(copy);
      setError("");
      return;
    }

    // Support typing or autofill of multiple digits
    const chars = cleaned.slice(0, 6 - index).split("");
    const copy = [...digits];
    chars.forEach((ch, offset) => {
      copy[index + offset] = ch;
    });
    setDigits(copy);
    setError("");

    const nextFocus = Math.min(5, index + chars.length);
    inputRefs.current[nextFocus]?.focus();

    if (copy.every((d) => d !== "")) {
      verifyDigits(copy);
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const copy = ["", "", "", "", "", ""];
    pasted.split("").forEach((ch, i) => {
      copy[i] = ch;
    });
    setDigits(copy);
    setError("");
    const focusIdx = Math.min(5, pasted.length);
    inputRefs.current[focusIdx]?.focus();
    if (pasted.length === 6) {
      verifyDigits(copy);
    }
  }

  function fillSample() {
    const sample = DEMO_OTP.split("");
    setDigits(sample);
    setError("");
    verifyDigits(sample);
  }

  return (
    <main className="min-h-[calc(100vh-48px)] bg-brand px-4 py-10 text-paper sm:px-6 sm:py-14">
      <div className="mx-auto max-w-md rounded-[2rem] border-2 border-ink bg-paper p-6 text-ink shadow-[0_8px_0_#0D1F1F] sm:p-8">
        <Link
          href="/demo/signin"
          className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-brand hover:underline"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        {verified ? (
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 flex flex-col items-center text-center"
          >
            <div className="relative h-56 w-56 overflow-hidden rounded-3xl border-2 border-ink bg-brand/5 p-2">
              <Image
                src="/images/rider-salute.png"
                alt="Twale rider saluting"
                fill
                sizes="224px"
                className="object-contain"
              />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-brand">
              E don enter!
            </h1>
            <p className="mt-2 font-sans text-sm font-semibold text-ink/75">
              Opening your demo dashboard...
            </p>
          </motion.div>
        ) : (
          <>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-ink">
              Enter your code
            </h1>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/80">
              Sent to{" "}
              <span className="font-semibold text-ink">
                {state.pendingAuth?.contact ?? "+234 8012345678"}
              </span>
              . Demo OTP is{" "}
              <kbd className="rounded-lg border-2 border-ink bg-accent px-2 py-0.5 font-display text-sm font-extrabold text-ink">
                123456
              </kbd>
              .
            </p>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-sans text-xs font-semibold text-ink/65">
                Paste works too
              </span>
              <button
                type="button"
                onClick={fillSample}
                className="rounded-full border border-ink bg-accent/60 px-3 py-1 font-display text-xs font-extrabold text-ink hover:bg-accent"
              >
                Fill with sample data
              </button>
            </div>

            {/* 6 Bouncing Digit Boxes */}
            <motion.div
              key={shakeKey}
              animate={
                error && !prefersReducedMotion
                  ? { x: [-10, 10, -8, 8, -4, 4, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.35 }}
              className="mt-6 grid grid-cols-6 gap-2 sm:gap-2.5"
            >
              {digits.map((digit, idx) => (
                <motion.div
                  key={`${idx}-${digit}`}
                  animate={
                    digit && !prefersReducedMotion
                      ? { scale: [1, 1.12, 1] }
                      : { scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 450, damping: 18 }}
                >
                  <input
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    aria-label={`Digit ${idx + 1}`}
                    value={digit}
                    onChange={(e) => handleDigitChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={handlePaste}
                    className={`h-14 w-full rounded-2xl border-2 border-ink text-center font-display text-2xl font-extrabold text-ink focus:outline-none focus:ring-2 focus:ring-brand ${
                      digit ? "bg-accent" : "bg-paper"
                    }`}
                  />
                </motion.div>
              ))}
            </motion.div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-ink bg-accent/40 px-3 py-2 font-sans text-xs font-semibold text-ink"
              >
                {error}
              </p>
            )}

            <div className="mt-6 flex items-center justify-between text-sm">
              {secondsLeft > 0 ? (
                <span className="font-sans text-ink/70">
                  Resend code in {secondsLeft}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setSecondsLeft(30)}
                  className="font-display font-extrabold text-brand underline"
                >
                  Resend demo code
                </button>
              )}

              <button
                type="button"
                onClick={() => verifyDigits(digits)}
                className="rounded-full border-2 border-ink bg-brand px-5 py-2 font-display text-sm font-extrabold text-paper shadow-[0_3px_0_#0D1F1F]"
              >
                Verify
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
