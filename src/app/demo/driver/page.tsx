"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Check,
  EyeOff,
  MapPin,
  Navigation,
  Package,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useDemo } from "@/components/demo/DemoContext";

export default function DriverDashboardPage() {
  const {
    state,
    approveDriverDemo,
    acceptDriverJob,
    declineDriverJob,
    completeDriverJob,
  } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const [online, setOnline] = useState(true);
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paidJobId, setPaidJobId] = useState<string | null>(null);

  const availableRequests = state.deliveries.filter(
    (d) => d.status === "awaiting_pickup" && !d.declinedByDriver
  );
  const activeJobs = state.deliveries.filter((d) => d.status === "in_transit");
  const completedJobs = state.deliveries.filter(
    (d) => d.status === "delivered"
  );

  function handleFinishJob(jobId: string) {
    const entered = codes[jobId] ?? "";
    const ok = completeDriverJob(jobId, entered);
    if (!ok) {
      setErrors((prev) => ({
        ...prev,
        [jobId]: "Wrong collection code. Enter the demo code shown on this card.",
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, [jobId]: "" }));
    setPaidJobId(jobId);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Fixed Desktop Sidebar for Driver Console */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:justify-between lg:border-r-2 lg:border-ink lg:bg-brand lg:p-5 lg:text-paper">
        <div>
          <div className="flex items-center justify-between px-1">
            <Image
              src="/images/twale-logo-white.png"
              alt="Twale"
              width={112}
              height={28}
              className="h-6 w-auto"
            />
            <span className="rounded-full border border-paper/25 bg-ink/30 px-2.5 py-0.5 font-display text-[10px] font-extrabold text-accent">
              Driver
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-paper/20 bg-ink/35 p-3.5">
            <p className="truncate font-display text-sm font-extrabold text-paper">
              {state.driverAccount.fullName}
            </p>
            <p className="mt-0.5 font-sans text-xs text-paper/70">
              {state.driverAccount.vehicleType}
            </p>
            <p className="mt-1 font-display text-xs font-extrabold text-accent">
              {state.driverAccount.vehiclePlate}
            </p>
          </div>

          <div className="mt-5 space-y-2">
            <a
              href="#active-jobs-heading"
              className="flex items-center justify-between rounded-xl bg-accent px-3.5 py-2.5 font-display text-sm font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
            >
              <span className="flex items-center gap-2.5">
                <Navigation size={16} />
                Active jobs
              </span>
              <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] text-accent">
                {activeJobs.length}
              </span>
            </a>
            <a
              href="#available-requests-heading"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 font-display text-sm font-extrabold text-paper/85 hover:bg-paper/10"
            >
              <span className="flex items-center gap-2.5">
                <Package size={16} />
                Requests
              </span>
              <span className="rounded-full bg-paper/15 px-2 py-0.5 text-[11px] text-paper">
                {availableRequests.length}
              </span>
            </a>
            <a
              href="#driver-checks-heading"
              className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-display text-sm font-extrabold text-paper/85 hover:bg-paper/10"
            >
              <ShieldCheck size={16} />
              5 Driver checks
            </a>
          </div>
        </div>

        <Link
          href="/demo/business"
          className="flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-accent px-4 py-2.5 font-display text-xs font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
        >
          <Store size={15} />
          Switch to Seller view
        </Link>
      </aside>

      {/* Main Driver Workspace */}
      <main className="pb-28 lg:pl-64 lg:pb-12">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {/* Top Bar: Driver Status + Online Toggle + Sample Earnings */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/10 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  Driver console
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-accent px-2.5 py-0.5 font-display text-[11px] font-extrabold text-ink">
                  <BadgeCheck size={13} />
                  {state.driverAccount.approved ? "Verified" : "Under review"}
                </span>
              </div>
              <p className="mt-1 font-sans text-sm text-ink/70">
                {state.driverAccount.fullName} ·{" "}
                {state.driverAccount.vehicleType}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOnline((v) => !v)}
                aria-pressed={online}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-display text-xs font-extrabold shadow-[0_3px_0_#0D1F1F] ${
                  online ? "bg-brand text-accent" : "bg-paper text-ink/70"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    online ? "bg-accent" : "bg-ink/30"
                  }`}
                />
                {online ? "Online · Ready" : "Offline"}
              </button>

              <div className="rounded-2xl border-2 border-ink bg-accent px-4 py-2 text-ink shadow-[0_3px_0_#0D1F1F]">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-wide text-ink/75">
                  Sample earnings
                </p>
                <p className="font-display text-lg font-extrabold text-ink">
                  ₦{state.driverEarnings.toLocaleString()}
                </p>
              </div>
            </div>
          </header>

          {/* Approval Banner if not yet approved */}
          {!state.driverAccount.approved && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-accent p-4 text-ink shadow-[0_4px_0_#0D1F1F]">
              <p className="font-sans text-sm font-semibold">
                Your demo driver account is currently under review.
              </p>
              <button
                type="button"
                onClick={approveDriverDemo}
                className="rounded-full border-2 border-ink bg-brand px-4 py-2 font-display text-xs font-extrabold text-paper"
              >
                Demo: approve me
              </button>
            </div>
          )}

          {/* Privacy Guarantee Banner */}
          <div className="mt-6 flex items-center gap-3 rounded-2xl border-2 border-ink bg-brand px-4 py-3.5 text-paper shadow-[0_4px_0_#0D1F1F]">
            <EyeOff size={18} className="shrink-0 text-accent" />
            <p className="font-sans text-xs font-semibold sm:text-sm">
              Privacy shield active: you see pickup and drop-off landmarks only
              — never the business name, customer name, or phone number.
            </p>
          </div>

          {/* Paid Stamp Celebration */}
          {paidJobId && (
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 1.18, opacity: 0 }
              }
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border-2 border-ink bg-accent p-5 text-ink shadow-[0_6px_0_#0D1F1F]"
            >
              <div className="flex items-center gap-4">
                <span className="-rotate-3 rounded-xl border-2 border-ink bg-brand px-4 py-1.5 font-display text-xl font-extrabold text-accent">
                  Paid
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold">
                    Delivery confirmed!
                  </p>
                  <p className="font-sans text-xs font-semibold text-ink/80">
                    +₦2,500 added to sample earnings.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPaidJobId(null)}
                className="rounded-full border-2 border-ink bg-paper px-4 py-2 font-display text-xs font-extrabold text-ink"
              >
                Dismiss
              </button>
            </motion.div>
          )}

          {/* 2-Column Driver Operations Grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Active Job + Available Requests */}
            <div className="space-y-8 lg:col-span-7">
              {/* Active Job */}
              <section aria-labelledby="active-jobs-heading">
                <h2
                  id="active-jobs-heading"
                  className="font-display text-xl font-extrabold text-ink"
                >
                  Current job ({activeJobs.length})
                </h2>

                {activeJobs.length === 0 ? (
                  <div className="mt-3 rounded-[1.5rem] border-2 border-dashed border-ink/25 bg-paper p-6 text-center">
                    <Truck size={24} className="mx-auto text-brand" />
                    <p className="mt-2 font-display text-base font-extrabold text-ink">
                      No active trip
                    </p>
                    <p className="mt-1 font-sans text-xs text-ink/70">
                      Accept an open request below to start a delivery.
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 space-y-4">
                    {activeJobs.map((job) => (
                      <div
                        key={job.id}
                        className="rounded-[1.75rem] border-2 border-ink bg-accent p-5 shadow-[0_6px_0_#0D1F1F]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border-2 border-ink bg-brand px-3 py-1 font-display text-xs font-extrabold text-accent">
                            In transit · {job.trackingCode}
                          </span>
                          <span className="rounded-full border border-ink bg-paper px-3 py-1 font-sans text-xs font-semibold text-ink">
                            Demo code: {job.collectionCode}
                          </span>
                        </div>

                        {/* Route Landmarks */}
                        <div className="mt-4 space-y-2.5 rounded-2xl border-2 border-ink bg-paper p-4">
                          <div className="flex items-start gap-2.5">
                            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                            <div>
                              <p className="font-sans text-[11px] font-semibold text-ink/60">
                                Pickup landmark
                              </p>
                              <p className="font-display text-sm font-extrabold text-ink">
                                {job.pickupLandmark}
                              </p>
                            </div>
                          </div>
                          <div className="ml-1 h-3 border-l-2 border-dashed border-ink/25" />
                          <div className="flex items-start gap-2.5">
                            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent border border-ink" />
                            <div>
                              <p className="font-sans text-[11px] font-semibold text-ink/60">
                                Drop-off landmark ({job.city})
                              </p>
                              <p className="font-display text-sm font-extrabold text-ink">
                                {job.landmark || job.city}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            aria-label={`Collection code for ${job.trackingCode}`}
                            value={codes[job.id] ?? ""}
                            onChange={(e) =>
                              setCodes((prev) => ({
                                ...prev,
                                [job.id]: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 4),
                              }))
                            }
                            placeholder={`Enter ${job.collectionCode}`}
                            className="rounded-full border-2 border-ink bg-paper px-4 py-2.5 font-display text-base font-extrabold tracking-widest text-ink focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleFinishJob(job.id)}
                            className="rounded-full border-2 border-ink bg-brand px-6 py-2.5 font-display text-sm font-extrabold text-paper shadow-[0_3px_0_#0D1F1F]"
                          >
                            Confirm &amp; get paid
                          </button>
                        </div>

                        {errors[job.id] && (
                          <p
                            role="alert"
                            className="mt-2 font-sans text-xs font-semibold text-ink"
                          >
                            {errors[job.id]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Available Requests */}
              <section aria-labelledby="available-requests-heading">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    id="available-requests-heading"
                    className="font-display text-xl font-extrabold text-ink"
                  >
                    Available requests ({availableRequests.length})
                  </h2>
                  <Link
                    href="/demo/business/create"
                    className="font-display text-xs font-extrabold text-brand underline"
                  >
                    + Create job as Seller
                  </Link>
                </div>

                {availableRequests.length === 0 ? (
                  <div className="mt-3 rounded-[1.5rem] border-2 border-ink bg-paper p-6 text-center">
                    <Package size={24} className="mx-auto text-brand" />
                    <p className="mt-2 font-display text-base font-extrabold">
                      No open requests
                    </p>
                    <Link
                      href="/demo/business/create"
                      className="mt-3 inline-block rounded-full border-2 border-ink bg-accent px-4 py-2 font-display text-xs font-extrabold"
                    >
                      Book a package as Seller
                    </Link>
                  </div>
                ) : (
                  <div className="mt-3 space-y-4">
                    {availableRequests.map((req) => (
                      <div
                        key={req.id}
                        className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-ink bg-accent px-3 py-0.5 font-display text-xs font-extrabold">
                            {req.trackingCode} · {req.packageSize}
                          </span>
                          <span className="font-display text-base font-extrabold text-brand">
                            {req.samplePrice}{" "}
                            <span className="text-xs font-semibold text-ink/60">
                              (Sample)
                            </span>
                          </span>
                        </div>

                        <div className="mt-4 space-y-2 text-sm">
                          <p className="flex items-start gap-2">
                            <MapPin
                              size={16}
                              className="mt-0.5 shrink-0 text-brand"
                            />
                            <span>
                              <strong>Pickup:</strong> {req.pickupLandmark}
                            </span>
                          </p>
                          <p className="flex items-start gap-2">
                            <MapPin
                              size={16}
                              className="mt-0.5 shrink-0 text-ink"
                            />
                            <span>
                              <strong>Drop ({req.city}):</strong>{" "}
                              {req.landmark || req.city}
                            </span>
                          </p>
                        </div>

                        <div className="mt-4 flex gap-2">
                          <button
                            type="button"
                            onClick={() => acceptDriverJob(req.id)}
                            className="flex-1 rounded-full border-2 border-ink bg-brand py-2.5 font-display text-sm font-extrabold text-paper shadow-[0_3px_0_#0D1F1F]"
                          >
                            Accept job
                          </button>
                          <button
                            type="button"
                            onClick={() => declineDriverJob(req.id)}
                            className="rounded-full border-2 border-ink bg-paper px-5 py-2.5 font-display text-sm font-extrabold text-ink hover:bg-accent/30"
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right 5 Cols: Verification Stamps + Completed Trips */}
            <div className="space-y-6 lg:col-span-5">
              <section
                id="driver-checks-heading"
                className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6"
              >
                <h2 className="font-display text-lg font-extrabold text-ink">
                  Verification checks
                </h2>
                <p className="mt-1 font-sans text-xs text-ink/70">
                  All 5 checks required before collecting packages.
                </p>

                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    ["NIN", state.driverAccount.nin],
                    ["BVN", state.driverAccount.bvn],
                    ["Liveness check", "Passed (Demo)"],
                    ["Vehicle", state.driverAccount.vehiclePlate],
                    ["Guarantor", state.driverAccount.guarantorName],
                  ].map(([label, val]) => (
                    <li
                      key={label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-ink/15 bg-brand/5 px-3.5 py-2.5"
                    >
                      <span className="flex items-center gap-2 font-display text-xs font-extrabold text-ink">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-accent">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {label}
                      </span>
                      <span className="font-sans text-xs font-semibold text-ink/75">
                        {val}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6">
                <h2 className="font-display text-lg font-extrabold text-ink">
                  Completed trips ({completedJobs.length})
                </h2>
                <div className="mt-3 divide-y divide-ink/10">
                  {completedJobs.map((job) => (
                    <div
                      key={job.id}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-display font-extrabold text-ink">
                          {job.trackingCode} · {job.city}
                        </p>
                        <p className="text-ink/65">{job.createdAt}</p>
                      </div>
                      <span className="rounded-full border border-ink bg-accent px-2.5 py-0.5 font-display font-extrabold text-ink">
                        {job.samplePrice}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Mobile Dock for Driver */}
      <nav
        aria-label="Mobile driver dock"
        className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-[1.75rem] border-2 border-ink bg-brand px-3 py-2 text-paper shadow-[0_6px_0_#0D1F1F] lg:hidden"
      >
        <div className="grid grid-cols-4 items-center text-center">
          <a
            href="#active-jobs-heading"
            className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-accent"
          >
            <Navigation size={18} />
            <span>Active</span>
          </a>
          <a
            href="#available-requests-heading"
            className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-paper/80"
          >
            <Package size={18} />
            <span>Requests</span>
          </a>
          <a
            href="#driver-checks-heading"
            className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-paper/80"
          >
            <ShieldCheck size={18} />
            <span>Checks</span>
          </a>
          <Link
            href="/demo/business"
            className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-paper/80"
          >
            <Store size={18} />
            <span>Seller</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
