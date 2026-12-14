"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Bike } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useDemo } from "@/components/demo/DemoContext";

const TOTAL_STEPS = 6;
const BUSINESS_TYPES = [
  "Fashion & Apparel",
  "Food & Pastries",
  "Beauty & Skincare",
  "Electronics",
  "Other",
];

export default function BusinessSignupPage() {
  const router = useRouter();
  const { completeBusinessSignup } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  // Form fields (one question group per screen)
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("Fashion & Apparel");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [pickupCity, setPickupCity] = useState("Lagos");
  const [pickupLandmark, setPickupLandmark] = useState("");

  function fillStepSample() {
    setError("");
    if (step === 1) setPhone("8012345678");
    if (step === 2) setOtp("123456");
    if (step === 3) {
      setBusinessName("Zainab Fabrics (Sample)");
      setBusinessType("Fashion & Apparel");
    }
    if (step === 4) {
      setOwnerName("Zainab Sample");
      setOwnerEmail("zainab@sample-demo.ng");
    }
    if (step === 5) {
      setPickupAddress("14 Allen Avenue, Ikeja");
      setPickupCity("Lagos");
      setPickupLandmark("Yellow gate beside the pharmacy");
    }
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
        setError("Enter demo OTP 123456 to verify this step.");
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (businessName.trim().length < 2) {
        setError("Enter your business or shop name (e.g. Zainab Fabrics (Sample)).");
        return;
      }
      setStep(4);
      return;
    }

    if (step === 4) {
      if (ownerName.trim().length < 2 || !ownerEmail.includes("@")) {
        setError("Enter your name and a valid sample email address.");
        return;
      }
      setStep(5);
      return;
    }

    if (step === 5) {
      if (pickupAddress.trim().length < 4 || pickupLandmark.trim().length < 4) {
        setError("Add a sample pickup address and a landmark so the rider can find you.");
        return;
      }
      setStep(6);
      return;
    }

    // Step 6: Review & Finish
    completeBusinessSignup({
      businessName: businessName.trim(),
      businessType,
      ownerName: ownerName.trim(),
      ownerEmail: ownerEmail.trim(),
      phone: `+234 ${phone}`,
      pickupAddress: pickupAddress.trim(),
      pickupCity,
      pickupLandmark: pickupLandmark.trim(),
    });
    router.push("/demo/business");
  }

  const progressPercent = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  return (
    <main className="min-h-[calc(100vh-48px)] bg-brand px-4 py-8 text-paper sm:px-6 sm:py-12">
      <div className="mx-auto max-w-lg">
        {/* Header + Road Progress Bar with moving rider */}
        <div className="mb-6">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-accent hover:underline"
            >
              <ArrowLeft size={16} />
              Back to entry
            </Link>
            <span className="rounded-full border border-paper/30 bg-ink/30 px-3 py-1 font-display text-xs font-extrabold text-paper">
              Step {step} of {TOTAL_STEPS}
            </span>
          </div>

          {/* Road Track with Rider */}
          <div className="relative mt-5 h-11 rounded-full border-2 border-ink bg-ink px-2">
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-accent/70" />
            <motion.div
              animate={{ left: `calc(${progressPercent}% - ${progressPercent * 0.36}px)` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 20 }
              }
              className="absolute top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-accent text-ink shadow-[0_2px_0_#0D1F1F]"
            >
              <Bike size={18} strokeWidth={2.5} />
            </motion.div>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 text-ink shadow-[0_8px_0_#0D1F1F] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-sans text-xs font-semibold text-ink/70">
              Assumed flow · Do not type real details.
            </p>
            {step < 6 && (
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
                initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
                transition={{ duration: 0.18 }}
              >
                {step === 1 && (
                  <div>
                    <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      What&apos;s your phone number?
                    </h1>
                    <p className="mt-1 font-sans text-sm text-ink/75">
                      We use this for demo sign in and delivery updates.
                    </p>
                    <label
                      htmlFor="biz-phone"
                      className="mt-5 block font-sans text-sm font-semibold text-ink"
                    >
                      Phone number
                    </label>
                    <div className="mt-1.5 flex overflow-hidden rounded-2xl border-2 border-ink bg-paper">
                      <span className="flex items-center border-r-2 border-ink/15 bg-brand/5 px-4 font-display text-sm font-extrabold">
                        +234
                      </span>
                      <input
                        id="biz-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                          setError("");
                        }}
                        placeholder="80 1234 5678"
                        className="w-full bg-transparent px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      Confirm your code
                    </h1>
                    <p className="mt-1 font-sans text-sm text-ink/75">
                      Demo OTP is{" "}
                      <kbd className="rounded border border-ink bg-accent px-1.5 font-display font-extrabold">
                        123456
                      </kbd>
                      .
                    </p>
                    <label
                      htmlFor="biz-otp"
                      className="mt-5 block font-sans text-sm font-semibold text-ink"
                    >
                      6-digit code
                    </label>
                    <input
                      id="biz-otp"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                        setError("");
                      }}
                      placeholder="123456"
                      className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-display text-xl font-extrabold tracking-[0.3em] focus:outline-none"
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                        Tell us about your shop
                      </h1>
                      <p className="mt-1 font-sans text-sm text-ink/75">
                        Drivers never see your business name during delivery.
                      </p>
                    </div>
                    <div>
                      <label
                        htmlFor="biz-name"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Business name
                      </label>
                      <input
                        id="biz-name"
                        type="text"
                        value={businessName}
                        onChange={(e) => {
                          setBusinessName(e.target.value);
                          setError("");
                        }}
                        placeholder="Zainab Fabrics (Sample)"
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="biz-type"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Business type
                      </label>
                      <select
                        id="biz-type"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      >
                        {BUSINESS_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                        Your contact details
                      </h1>
                    </div>
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Your name
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          setError("");
                        }}
                        placeholder="Zainab Sample"
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-email"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Email
                      </label>
                      <input
                        id="owner-email"
                        type="email"
                        value={ownerEmail}
                        onChange={(e) => {
                          setOwnerEmail(e.target.value);
                          setError("");
                        }}
                        placeholder="zainab@sample-demo.ng"
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                        Default pickup spot
                      </h1>
                      <p className="mt-1 font-sans text-sm text-ink/75">
                        Use landmark directions so riders find your gate fast.
                      </p>
                    </div>
                    <div>
                      <label
                        htmlFor="pickup-addr"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Pickup address
                      </label>
                      <input
                        id="pickup-addr"
                        type="text"
                        value={pickupAddress}
                        onChange={(e) => {
                          setPickupAddress(e.target.value);
                          setError("");
                        }}
                        placeholder="14 Allen Avenue, Ikeja"
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pickup-city"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        City
                      </label>
                      <select
                        id="pickup-city"
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      >
                        <option value="Lagos">Lagos</option>
                        <option value="Ibadan">Ibadan</option>
                        <option value="Abuja">Abuja</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="pickup-landmark"
                        className="block font-sans text-sm font-semibold text-ink"
                      >
                        Landmark
                      </label>
                      <input
                        id="pickup-landmark"
                        type="text"
                        value={pickupLandmark}
                        onChange={(e) => {
                          setPickupLandmark(e.target.value);
                          setError("");
                        }}
                        placeholder="Yellow gate beside the pharmacy"
                        className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-ink bg-accent p-1">
                        <Image
                          src="/images/seller-packing.png"
                          alt="Seller packing"
                          fill
                          sizes="64px"
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <h1 className="font-display text-2xl font-extrabold text-ink">
                          Ready to send!
                        </h1>
                        <p className="font-sans text-sm text-ink/75">
                          Review your sample business details.
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-2.5 rounded-2xl border-2 border-ink bg-accent/35 p-4 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-ink/70">Business</dt>
                        <dd className="font-display font-extrabold text-right">
                          {businessName} ({businessType})
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-ink/70">Contact</dt>
                        <dd className="font-display font-extrabold text-right">
                          {ownerName} · {ownerEmail}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-ink/70">Pickup</dt>
                        <dd className="font-display font-extrabold text-right">
                          {pickupAddress}, {pickupCity}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-semibold text-ink/70">Landmark</dt>
                        <dd className="font-display font-extrabold text-right">
                          {pickupLandmark}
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
                  className="rounded-full border-2 border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold text-ink hover:bg-accent/30"
                >
                  Previous
                </button>
              ) : (
                <span />
              )}

              <motion.button
                type="submit"
                whileTap={prefersReducedMotion ? undefined : { y: 2 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]"
              >
                {step === 6 ? "Open dashboard" : "Continue"}
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
