"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Lock,
  ScanFace,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useDemo } from "@/components/demo/DemoContext";

const CHECK_STAMPS = [
  "Phone",
  "OTP",
  "Details",
  "NIN",
  "BVN",
  "Liveness",
  "Vehicle",
  "Guarantor",
  "Review",
] as const;

export default function DriverSignupPage() {
  const router = useRouter();
  const { completeDriverSignup, approveDriverDemo } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [nin] = useState("1234 5678 901 (Sample)");
  const [bvn] = useState("2210 9876 543 (Sample)");
  const [livenessPassed, setLivenessPassed] = useState(false);
  const [livenessRunning, setLivenessRunning] = useState(false);
  const [vehicleType, setVehicleType] = useState("Dispatch Bike (200cc)");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [guarantorName, setGuarantorName] = useState("");
  const [guarantorPhone, setGuarantorPhone] = useState("");

  function fillStepSample() {
    setError("");
    if (step === 1) setPhone("8023456789");
    if (step === 2) setOtp("123456");
    if (step === 3) {
      setFullName("Musa Rider (Sample)");
      setEmail("musa@sample-demo.ng");
    }
    if (step === 7) {
      setVehicleType("Dispatch Bike (200cc)");
      setVehiclePlate("LSD-000XY (Sample)");
    }
    if (step === 8) {
      setGuarantorName("Suleiman Sample");
      setGuarantorPhone("8030000000");
    }
  }

  function runDemoLiveness() {
    if (livenessRunning || livenessPassed) return;
    setError("");
    setLivenessRunning(true);
    window.setTimeout(() => {
      setLivenessRunning(false);
      setLivenessPassed(true);
    }, 900);
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (step === 1) {
      if (phone.replace(/\D/g, "").length < 10) {
        setError("Enter a 10-digit phone number after +234 (or tap Fill with sample data).");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (otp.trim() !== "123456") {
        setError("Enter demo OTP 123456 to continue.");
        return;
      }
      setStep(3);
      return;
    }
    if (step === 3) {
      if (fullName.trim().length < 2 || !email.includes("@")) {
        setError("Enter your sample full name and email.");
        return;
      }
      setStep(4);
      return;
    }
    if (step === 4 || step === 5) {
      setStep(step + 1);
      return;
    }
    if (step === 6) {
      if (!livenessPassed) {
        setError("Tap Run demo liveness check first (no camera is used).");
        return;
      }
      setStep(7);
      return;
    }
    if (step === 7) {
      if (vehiclePlate.trim().length < 3) {
        setError("Enter a sample plate number (e.g. LSD-000XY).");
        return;
      }
      setStep(8);
      return;
    }
    if (step === 8) {
      if (
        guarantorName.trim().length < 2 ||
        guarantorPhone.replace(/\D/g, "").length < 10
      ) {
        setError("Enter a sample guarantor name and 10-digit phone.");
        return;
      }
      setStep(9);
      return;
    }

    // Step 9 -> Under review
    completeDriverSignup({
      fullName: fullName.trim(),
      phone: `+234 ${phone}`,
      email: email.trim(),
      nin,
      bvn,
      livenessPassed: true,
      vehicleType,
      vehiclePlate: vehiclePlate.trim(),
      guarantorName: guarantorName.trim(),
      guarantorPhone: `+234 ${guarantorPhone}`,
      approved: false,
    });
    setSubmitted(true);
  }

  return (
    <main className="min-h-[calc(100vh-48px)] bg-brand px-4 py-8 text-paper sm:px-6 sm:py-12">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-accent hover:underline"
          >
            <ArrowLeft size={16} />
            Back to entry
          </Link>
          {!submitted && (
            <span className="rounded-full border border-paper/30 bg-ink/30 px-3 py-1 font-display text-xs font-extrabold">
              Check {step} of 9
            </span>
          )}
        </div>

        {/* Stamp Tracker */}
        {!submitted && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {CHECK_STAMPS.map((label, idx) => {
              const stepNum = idx + 1;
              const stamped = stepNum < step;
              const current = stepNum === step;
              return (
                <span
                  key={label}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-display text-[11px] font-extrabold ${
                    stamped
                      ? "border-ink bg-accent text-ink"
                      : current
                        ? "border-accent bg-paper text-ink"
                        : "border-paper/20 bg-ink/30 text-paper/60"
                  }`}
                >
                  {stamped && <BadgeCheck size={12} />}
                  {label}
                </span>
              );
            })}
          </div>
        )}

        {submitted ? (
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 rounded-[2rem] border-2 border-ink bg-paper p-6 text-center text-ink shadow-[0_8px_0_#0D1F1F] sm:p-10"
          >
            <div className="relative mx-auto h-48 w-64 overflow-hidden rounded-3xl border-2 border-ink bg-accent/25 p-2">
              <Image
                src="/images/driver-ready.png"
                alt="Driver under review"
                fill
                sizes="256px"
                className="object-contain"
              />
            </div>
            <span className="mt-5 inline-block rounded-full border-2 border-ink bg-accent px-4 py-1 font-display text-xs font-extrabold text-ink">
              Under review
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">
              All 5 driver checks submitted
            </h1>
            <p className="mt-2 font-sans text-sm text-ink/80">
              NIN, BVN, liveness check, vehicle details, and guarantor are
              recorded in this demo.
            </p>

            <button
              type="button"
              onClick={() => {
                approveDriverDemo();
                router.push("/demo/driver");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-brand px-6 py-3.5 font-display text-base font-extrabold text-paper shadow-[0_4px_0_#0D1F1F]"
            >
              <BadgeCheck size={18} />
              Demo: approve me
            </button>
          </motion.div>
        ) : (
          <div className="mt-5 rounded-[2rem] border-2 border-ink bg-paper p-6 text-ink shadow-[0_8px_0_#0D1F1F] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-sans text-xs font-semibold text-ink/70">
                Assumed driver flow · Do not type real details.
              </p>
              {[1, 2, 3, 7, 8].includes(step) && (
                <button
                  type="button"
                  onClick={fillStepSample}
                  className="rounded-full border border-ink bg-accent/60 px-3 py-1 font-display text-xs font-extrabold text-ink hover:bg-accent"
                >
                  Fill with sample data
                </button>
              )}
            </div>

            <form onSubmit={handleNext} className="mt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -12 }
                  }
                  transition={{ duration: 0.18 }}
                >
                  {step === 1 && (
                    <div>
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Driver phone number
                      </h1>
                      <div className="mt-4 flex overflow-hidden rounded-2xl border-2 border-ink bg-paper">
                        <span className="flex items-center border-r-2 border-ink/15 bg-brand/5 px-4 font-display text-sm font-extrabold">
                          +234
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          aria-label="Driver phone number"
                          value={phone}
                          onChange={(e) => {
                            setPhone(
                              e.target.value.replace(/\D/g, "").slice(0, 10)
                            );
                            setError("");
                          }}
                          placeholder="80 2345 6789"
                          className="w-full bg-transparent px-4 py-3 text-base focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Enter demo OTP
                      </h1>
                      <p className="mt-1 text-sm text-ink/75">
                        Demo OTP is{" "}
                        <kbd className="rounded border border-ink bg-accent px-1.5 font-display font-extrabold">
                          123456
                        </kbd>
                        .
                      </p>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        aria-label="Driver OTP"
                        value={otp}
                        onChange={(e) => {
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                          setError("");
                        }}
                        placeholder="123456"
                        className="mt-4 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-display text-xl font-extrabold tracking-[0.3em] focus:outline-none"
                      />
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Personal details
                      </h1>
                      <div>
                        <label
                          htmlFor="drv-name"
                          className="block text-sm font-semibold"
                        >
                          Full name
                        </label>
                        <input
                          id="drv-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setError("");
                          }}
                          placeholder="Musa Rider (Sample)"
                          className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="drv-email"
                          className="block text-sm font-semibold"
                        >
                          Email
                        </label>
                        <input
                          id="drv-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setError("");
                          }}
                          placeholder="musa@sample-demo.ng"
                          className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        NIN check (Locked sample)
                      </h1>
                      <p className="mt-1 text-sm text-ink/75">
                        Never enter a real NIN. This demo uses a locked sample
                        value.
                      </p>
                      <div className="mt-4 flex items-center justify-between rounded-2xl border-2 border-ink bg-accent/35 px-4 py-3.5">
                        <span className="font-display text-lg font-extrabold text-ink">
                          {nin}
                        </span>
                        <Lock size={18} className="text-brand" />
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div>
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        BVN check (Locked sample)
                      </h1>
                      <p className="mt-1 text-sm text-ink/75">
                        Never enter a real BVN. This demo uses a locked sample
                        value.
                      </p>
                      <div className="mt-4 flex items-center justify-between rounded-2xl border-2 border-ink bg-accent/35 px-4 py-3.5">
                        <span className="font-display text-lg font-extrabold text-ink">
                          {bvn}
                        </span>
                        <Lock size={18} className="text-brand" />
                      </div>
                    </div>
                  )}

                  {step === 6 && (
                    <div className="text-center">
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Liveness check
                      </h1>
                      <p className="mt-1 text-sm text-ink/75">
                        Animated demo frame only — no camera is accessed.
                      </p>

                      <div className="mx-auto mt-5 flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-dashed border-brand bg-accent/25">
                        <motion.div
                          animate={
                            livenessRunning && !prefersReducedMotion
                              ? { scale: [1, 1.15, 1] }
                              : undefined
                          }
                          transition={{ repeat: Infinity, duration: 0.6 }}
                          className="text-brand"
                        >
                          <ScanFace size={56} strokeWidth={2} />
                        </motion.div>
                        <span className="mt-2 font-display text-xs font-extrabold text-brand">
                          {livenessPassed
                            ? "Liveness passed"
                            : livenessRunning
                              ? "Checking..."
                              : "Ready"}
                        </span>
                      </div>

                      {!livenessPassed && (
                        <button
                          type="button"
                          onClick={runDemoLiveness}
                          className="mt-5 rounded-full border-2 border-ink bg-brand px-5 py-2.5 font-display text-sm font-extrabold text-paper shadow-[0_3px_0_#0D1F1F]"
                        >
                          Run demo liveness check
                        </button>
                      )}
                    </div>
                  )}

                  {step === 7 && (
                    <div className="space-y-4">
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Vehicle details
                      </h1>
                      <div>
                        <label
                          htmlFor="veh-type"
                          className="block text-sm font-semibold"
                        >
                          Vehicle type
                        </label>
                        <select
                          id="veh-type"
                          value={vehicleType}
                          onChange={(e) => setVehicleType(e.target.value)}
                          className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm"
                        >
                          <option value="Dispatch Bike (200cc)">
                            Dispatch Bike (200cc)
                          </option>
                          <option value="Mini Van">Mini Van</option>
                          <option value="Sedan">Sedan</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="veh-plate"
                          className="block text-sm font-semibold"
                        >
                          Plate number (Sample)
                        </label>
                        <input
                          id="veh-plate"
                          type="text"
                          value={vehiclePlate}
                          onChange={(e) => {
                            setVehiclePlate(e.target.value);
                            setError("");
                          }}
                          placeholder="LSD-000XY (Sample)"
                          className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {step === 8 && (
                    <div className="space-y-4">
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Guarantor details
                      </h1>
                      <div>
                        <label
                          htmlFor="gua-name"
                          className="block text-sm font-semibold"
                        >
                          Guarantor name
                        </label>
                        <input
                          id="gua-name"
                          type="text"
                          value={guarantorName}
                          onChange={(e) => {
                            setGuarantorName(e.target.value);
                            setError("");
                          }}
                          placeholder="Suleiman Sample"
                          className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="gua-phone"
                          className="block text-sm font-semibold"
                        >
                          Guarantor phone
                        </label>
                        <div className="mt-1 flex overflow-hidden rounded-2xl border-2 border-ink bg-paper">
                          <span className="flex items-center border-r-2 border-ink/15 bg-brand/5 px-4 font-display text-sm font-extrabold">
                            +234
                          </span>
                          <input
                            id="gua-phone"
                            type="tel"
                            inputMode="numeric"
                            value={guarantorPhone}
                            onChange={(e) => {
                              setGuarantorPhone(
                                e.target.value.replace(/\D/g, "").slice(0, 10)
                              );
                              setError("");
                            }}
                            placeholder="80 3000 0000"
                            className="w-full bg-transparent px-4 py-3 text-sm focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 9 && (
                    <div>
                      <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                        Review your checks
                      </h1>
                      <dl className="mt-4 space-y-2 rounded-2xl border-2 border-ink bg-accent/35 p-4 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-ink/70">Driver</dt>
                          <dd className="font-display font-extrabold">
                            {fullName}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-ink/70">NIN &amp; BVN</dt>
                          <dd className="font-display font-extrabold">
                            Sample locked &amp; verified
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-ink/70">Liveness</dt>
                          <dd className="font-display font-extrabold">
                            Passed
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-ink/70">Vehicle</dt>
                          <dd className="font-display font-extrabold">
                            {vehicleType} · {vehiclePlate}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-ink/70">Guarantor</dt>
                          <dd className="font-display font-extrabold">
                            {guarantorName}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-ink bg-accent/40 px-3 py-2 font-sans text-xs font-semibold text-ink"
                >
                  {error}
                </p>
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setStep((s) => s - 1);
                    }}
                    className="rounded-full border-2 border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold text-ink"
                  >
                    Previous
                  </button>
                ) : (
                  <span />
                )}

                <motion.button
                  type="submit"
                  whileTap={prefersReducedMotion ? undefined : { y: 2 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F]"
                >
                  {step === 9 ? "Submit for review" : "Continue"}
                  <ArrowRight size={18} />
                </motion.button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
