"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Package, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BusinessShell } from "@/components/demo/BusinessShell";
import { DemoDelivery, useDemo } from "@/components/demo/DemoContext";

const STEPS = ["Recipient", "Package", "Price & pay"] as const;

export default function CreateDeliveryPage() {
  const { state, createDelivery } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<DemoDelivery | null>(null);

  // Step 1: Recipient (exact fields from screen-4-create.webp)
  const [recipientName, setRecipientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destinationAddress, setDestinationAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Lagos");
  const [lga, setLga] = useState("");
  const [landmark, setLandmark] = useState("");

  // Step 2: Package (assumed)
  const [packageNote, setPackageNote] = useState("");
  const [packageSize, setPackageSize] = useState<"Small" | "Medium" | "Large">(
    "Small"
  );
  const [fragile, setFragile] = useState(false);

  const samplePrice =
    packageSize === "Small"
      ? "₦2,500"
      : packageSize === "Medium"
        ? "₦3,800"
        : "₦5,200";

  function applySavedRecipient(recId: string) {
    const rec = state.savedRecipients.find((r) => r.id === recId);
    if (!rec) return;
    setError("");
    setRecipientName(rec.name);
    setPhone(rec.phone);
    setDestinationAddress(rec.address);
    setCity(rec.city);
    setStateName(rec.state);
    setLga(rec.lga);
    setLandmark(rec.landmark);
  }

  function fillSampleStep() {
    setError("");
    if (step === 0) {
      setRecipientName("Adaeze Sample");
      setPhone("8012345678");
      setEmail("adaeze@sample-demo.ng");
      setDestinationAddress("22 Obafemi Awolowo Way, Ikeja");
      setCity("Ikeja");
      setStateName("Lagos");
      setLga("Ikeja");
      setLandmark("Blue gate, after the mast, opposite the chemist");
    } else if (step === 1) {
      setPackageNote("2 packaged dress boxes");
      setPackageSize("Medium");
      setFragile(false);
    }
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (step === 0) {
      if (
        recipientName.trim().length < 2 ||
        phone.replace(/\D/g, "").length < 10 ||
        destinationAddress.trim().length < 4 ||
        city.trim().length < 2
      ) {
        setError(
          "Fill recipient name, 10-digit phone, destination address, and city (or tap Fill with sample data)."
        );
        return;
      }
      setStep(1);
      return;
    }

    if (step === 1) {
      if (packageNote.trim().length < 2) {
        setError("Describe what is inside the parcel (e.g. 2 Ankara bundles).");
        return;
      }
      setStep(2);
      return;
    }

    // Step 2: Simulated Pay -> Create delivery
    const newDel = createDelivery({
      recipientName: recipientName.trim(),
      recipientPhone: `+234 ${phone}`,
      recipientEmail: email.trim() || undefined,
      destinationAddress: destinationAddress.trim(),
      city: city.trim(),
      state: stateName,
      lga: lga.trim() || undefined,
      landmark: landmark.trim() || undefined,
      packageNote: packageNote.trim(),
      packageSize,
      samplePrice,
    });
    setCreated(newDel);
  }

  return (
    <BusinessShell>
      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/demo/business"
            className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-brand hover:underline"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>
          {!created && step < 2 && (
            <button
              type="button"
              onClick={fillSampleStep}
              className="rounded-full border border-ink bg-accent/70 px-3 py-1 font-display text-xs font-extrabold text-ink hover:bg-accent"
            >
              Fill with sample data
            </button>
          )}
        </div>

        {created ? (
          /* Success celebration: parcel taped shut, stamped, rides off */
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 rounded-[2rem] border-2 border-ink bg-paper p-6 text-center shadow-[0_8px_0_#0D1F1F] sm:p-10"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { x: -30 }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative mx-auto h-44 w-64 overflow-hidden rounded-3xl border-2 border-ink bg-accent/25 p-2"
            >
              <Image
                src="/images/step-3-pickup.png"
                alt="Parcel taped and picked up"
                fill
                sizes="256px"
                className="object-contain"
              />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { scale: 1.8, rotate: -10 }}
              animate={{ scale: 1, rotate: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 16 }}
              className="mt-5 inline-block rounded-2xl border-4 border-brand bg-accent px-5 py-1.5 font-display text-xl font-extrabold text-brand shadow-[0_4px_0_#0D1F1F]"
            >
              E don send!
            </motion.div>

            <h1 className="mt-4 font-display text-3xl font-extrabold text-ink">
              Delivery booked
            </h1>
            <p className="mt-2 font-sans text-sm text-ink/80">
              Tracking code:{" "}
              <strong className="font-display text-ink">
                {created.trackingCode}
              </strong>{" "}
              · Collection code:{" "}
              <strong className="font-display text-brand">
                {created.collectionCode}
              </strong>
            </p>
            <p className="mt-2 font-sans text-xs font-semibold text-ink/70">
              This package is now live in the Driver demo requests!
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href={`/demo/business/deliveries/${created.id}`}
                className="rounded-full border-2 border-ink bg-brand px-6 py-3 font-display text-sm font-extrabold text-paper shadow-[0_4px_0_#0D1F1F]"
              >
                Track delivery
              </Link>
              <Link
                href="/demo/driver"
                className="rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-sm font-extrabold text-ink shadow-[0_4px_0_#0D1F1F]"
              >
                Accept as driver
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="mt-5 rounded-[2rem] border-2 border-ink bg-paper p-5 shadow-[0_8px_0_#0D1F1F] sm:p-8">
            <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {STEPS[step]}
            </h1>

            {/* 3-Step Bar matching screen-4-create.webp */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {STEPS.map((label, idx) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      idx <= step ? "bg-brand" : "bg-ink/15"
                    }`}
                  />
                  <span
                    className={`font-display text-xs font-extrabold ${
                      idx === step ? "text-brand" : "text-ink/55"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleNext} className="mt-6 space-y-4">
              {step === 0 && (
                <>
                  {/* Saved recipient quick chips */}
                  <div>
                    <p className="font-sans text-xs font-semibold text-ink/70">
                      Saved recipients (quick fill)
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {state.savedRecipients.map((rec) => (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => applySavedRecipient(rec.id)}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent/45 px-3.5 py-1.5 font-display text-xs font-extrabold text-ink hover:bg-accent"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] text-paper">
                            {rec.name[0]}
                          </span>
                          {rec.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rec-name"
                      className="block font-sans text-sm font-semibold"
                    >
                      Recipient name
                    </label>
                    <input
                      id="rec-name"
                      type="text"
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value);
                        setError("");
                      }}
                      placeholder="Adaeze Sample"
                      className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rec-phone"
                      className="block font-sans text-sm font-semibold"
                    >
                      Phone
                    </label>
                    <div className="mt-1 flex overflow-hidden rounded-2xl border-2 border-ink bg-paper">
                      <span className="flex items-center border-r-2 border-ink/15 bg-brand/5 px-3.5 font-display text-sm font-extrabold">
                        +234
                      </span>
                      <input
                        id="rec-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                          setError("");
                        }}
                        placeholder="80 1234 5678"
                        className="w-full bg-transparent px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rec-email"
                      className="block font-sans text-sm font-semibold"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="rec-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaeze@sample-demo.ng"
                      className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rec-addr"
                      className="block font-sans text-sm font-semibold"
                    >
                      Destination address
                    </label>
                    <input
                      id="rec-addr"
                      type="text"
                      value={destinationAddress}
                      onChange={(e) => {
                        setDestinationAddress(e.target.value);
                        setError("");
                      }}
                      placeholder="22 Obafemi Awolowo Way, Ikeja"
                      className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rec-city"
                        className="block font-sans text-sm font-semibold"
                      >
                        City
                      </label>
                      <input
                        id="rec-city"
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          setError("");
                        }}
                        placeholder="Ikeja"
                        className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="rec-state"
                        className="block font-sans text-sm font-semibold"
                      >
                        State
                      </label>
                      <select
                        id="rec-state"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none"
                      >
                        <option value="Lagos">Lagos</option>
                        <option value="Oyo">Oyo (Ibadan)</option>
                        <option value="FCT">FCT (Abuja)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rec-lga"
                        className="block font-sans text-sm font-semibold"
                      >
                        LGA (optional)
                      </label>
                      <input
                        id="rec-lga"
                        type="text"
                        value={lga}
                        onChange={(e) => setLga(e.target.value)}
                        placeholder="Ikeja"
                        className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="rec-landmark"
                        className="block font-sans text-sm font-semibold"
                      >
                        Landmark (optional)
                      </label>
                      <input
                        id="rec-landmark"
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="Blue gate opposite chemist"
                        className="mt-1 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <p className="font-sans text-xs font-semibold text-ink/65">
                    Assumed step fields · Do not type real details.
                  </p>
                  <div>
                    <label
                      htmlFor="pkg-note"
                      className="block font-sans text-sm font-semibold"
                    >
                      What are you sending?
                    </label>
                    <input
                      id="pkg-note"
                      type="text"
                      value={packageNote}
                      onChange={(e) => {
                        setPackageNote(e.target.value);
                        setError("");
                      }}
                      placeholder="2 packaged dress boxes"
                      className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>

                  <div>
                    <p className="font-sans text-sm font-semibold">
                      Package size
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(["Small", "Medium", "Large"] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setPackageSize(sz)}
                          className={`flex flex-col items-center rounded-2xl border-2 border-ink py-3 font-display text-sm font-extrabold ${
                            packageSize === sz
                              ? "bg-accent text-ink shadow-[0_3px_0_#0D1F1F]"
                              : "bg-paper text-ink"
                          }`}
                        >
                          <Package size={18} />
                          <span className="mt-1">{sz}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-ink/25 bg-accent/20 p-3.5">
                    <input
                      type="checkbox"
                      checked={fragile}
                      onChange={(e) => setFragile(e.target.checked)}
                      className="h-4 w-4 accent-brand"
                    />
                    <span className="font-sans text-sm font-semibold text-ink">
                      Handle with care (fragile item)
                    </span>
                  </label>
                </>
              )}

              {step === 2 && (
                <>
                  <p className="font-sans text-xs font-semibold text-ink/65">
                    Assumed step · Simulated payment only.
                  </p>
                  <div className="rounded-2xl border-2 border-ink bg-accent/45 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-sm font-semibold text-ink/80">
                        Sample price
                      </span>
                      <span className="font-display text-3xl font-extrabold text-brand">
                        {samplePrice}
                      </span>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink/80">
                      <ShieldCheck size={15} className="text-brand" />
                      Money is held safely until delivery is confirmed.
                    </p>
                  </div>

                  <dl className="space-y-2 rounded-2xl border-2 border-ink/20 p-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/70">Pickup</dt>
                      <dd className="font-semibold text-right">
                        {state.businessAccount.pickupAddress}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/70">Drop-off</dt>
                      <dd className="font-semibold text-right">
                        {destinationAddress}, {city}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/70">Package</dt>
                      <dd className="font-semibold text-right">
                        {packageNote} ({packageSize})
                      </dd>
                    </div>
                  </dl>
                </>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-ink bg-accent/40 px-3 py-2 font-sans text-xs font-semibold text-ink"
                >
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setStep((s) => s - 1);
                    }}
                    className="rounded-full border-2 border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold text-ink"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}

                <motion.button
                  type="submit"
                  whileTap={prefersReducedMotion ? undefined : { y: 2 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F]"
                >
                  {step === 2 ? (
                    <>
                      <Check size={18} />
                      Pay {samplePrice} (Sample)
                    </>
                  ) : (
                    "Continue"
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        )}
      </div>
    </BusinessShell>
  );
}
