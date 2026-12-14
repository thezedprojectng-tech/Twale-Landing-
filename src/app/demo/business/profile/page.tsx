"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  ChevronRight,
  HelpCircle,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Plus,
  User,
  Users,
} from "lucide-react";
import { BusinessShell } from "@/components/demo/BusinessShell";
import { useDemo } from "@/components/demo/DemoContext";

export default function BusinessProfilePage() {
  const router = useRouter();
  const { state, completeBusinessSignup } = useDemo();
  const [editingPickup, setEditingPickup] = useState(false);
  const [pickupAddress, setPickupAddress] = useState(
    state.businessAccount.pickupAddress
  );
  const [pickupLandmark, setPickupLandmark] = useState(
    state.businessAccount.pickupLandmark
  );
  const [showHelp, setShowHelp] = useState(false);

  const initials = state.businessAccount.businessName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  function savePickup(e: React.FormEvent) {
    e.preventDefault();
    completeBusinessSignup({
      ...state.businessAccount,
      pickupAddress: pickupAddress.trim() || state.businessAccount.pickupAddress,
      pickupLandmark:
        pickupLandmark.trim() || state.businessAccount.pickupLandmark,
    });
    setEditingPickup(false);
  }

  return (
    <BusinessShell>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {/* Top Business Identity Card */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border-2 border-ink bg-brand p-6 text-paper shadow-[0_6px_0_#0D1F1F] sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-accent font-display text-2xl font-extrabold text-ink">
              {initials || "TW"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-paper sm:text-3xl">
                  {state.businessAccount.businessName}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-paper/25 bg-ink/30 px-2.5 py-0.5 font-display text-[11px] font-extrabold text-accent">
                  <BadgeCheck size={13} />
                  Demo account
                </span>
              </div>
              <p className="mt-1 font-sans text-sm text-paper/80">
                {state.businessAccount.businessType} ·{" "}
                {state.businessAccount.pickupCity}
              </p>
            </div>
          </div>

          <Link
            href="/demo/business/create"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-5 py-2.5 font-display text-sm font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
          >
            <Plus size={16} strokeWidth={2.8} />
            Create delivery
          </Link>
        </header>

        {/* 2-Column Profile Workspace */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Account Details & Default Pickup */}
          <div className="space-y-6 lg:col-span-6">
            <section
              aria-labelledby="account-details-heading"
              className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6"
            >
              <h2
                id="account-details-heading"
                className="font-display text-lg font-extrabold text-ink"
              >
                Account details
              </h2>
              <dl className="mt-4 divide-y divide-ink/10 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-2 text-ink/70">
                    <User size={15} className="text-brand" />
                    Contact
                  </dt>
                  <dd className="font-display font-extrabold text-ink">
                    {state.businessAccount.ownerName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-2 text-ink/70">
                    <Mail size={15} className="text-brand" />
                    Email
                  </dt>
                  <dd className="font-display font-extrabold text-ink">
                    {state.businessAccount.ownerEmail}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-2 text-ink/70">
                    <Phone size={15} className="text-brand" />
                    Phone
                  </dt>
                  <dd className="font-display font-extrabold text-ink">
                    {state.businessAccount.phone}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex items-center gap-2 text-ink/70">
                    <Building2 size={15} className="text-brand" />
                    Category
                  </dt>
                  <dd className="font-display font-extrabold text-ink">
                    {state.businessAccount.businessType}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Default Pickup */}
            <section
              aria-labelledby="default-pickup-heading"
              className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="default-pickup-heading"
                  className="font-display text-lg font-extrabold text-ink"
                >
                  Default pickup
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingPickup((v) => !v)}
                  className="rounded-full border border-ink bg-accent/60 px-3 py-1 font-display text-xs font-extrabold text-ink hover:bg-accent"
                >
                  {editingPickup ? "Cancel" : "Edit"}
                </button>
              </div>

              {editingPickup ? (
                <form onSubmit={savePickup} className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="prof-pickup"
                      className="block text-xs font-semibold text-ink/75"
                    >
                      Pickup address (Sample)
                    </label>
                    <input
                      id="prof-pickup"
                      type="text"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      className="mt-1 w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prof-landmark"
                      className="block text-xs font-semibold text-ink/75"
                    >
                      Landmark
                    </label>
                    <input
                      id="prof-landmark"
                      type="text"
                      value={pickupLandmark}
                      onChange={(e) => setPickupLandmark(e.target.value)}
                      className="mt-1 w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full border-2 border-ink bg-brand px-4 py-2 font-display text-xs font-extrabold text-paper"
                  >
                    Save pickup
                  </button>
                </form>
              ) : (
                <div className="mt-4 rounded-2xl border border-ink/15 bg-accent/25 p-4">
                  <p className="flex items-start gap-2 font-display text-sm font-extrabold text-ink">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      {state.businessAccount.pickupAddress},{" "}
                      {state.businessAccount.pickupCity}
                    </span>
                  </p>
                  <p className="mt-1 pl-6 font-sans text-xs font-semibold text-ink/75">
                    Landmark: {state.businessAccount.pickupLandmark}
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Saved Recipients, Help & Sign out */}
          <div className="space-y-6 lg:col-span-6">
            <section
              aria-labelledby="saved-recipients-heading"
              className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="saved-recipients-heading"
                  className="flex items-center gap-2 font-display text-lg font-extrabold text-ink"
                >
                  <Users size={18} className="text-brand" />
                  Saved recipients ({state.savedRecipients.length})
                </h2>
                <Link
                  href="/demo/business/create"
                  className="font-display text-xs font-extrabold text-brand underline"
                >
                  Send to one
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {state.savedRecipients.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-ink/15 bg-brand/5 p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink bg-accent font-display text-sm font-extrabold text-ink">
                        {rec.name[0]}
                      </span>
                      <div>
                        <p className="font-display text-sm font-extrabold text-ink">
                          {rec.name}
                        </p>
                        <p className="font-sans text-xs text-ink/75">
                          {rec.address}, {rec.city}
                        </p>
                        <p className="mt-0.5 font-sans text-[11px] font-semibold text-brand">
                          {rec.landmark}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Help & Disputes + Sign Out */}
            <section className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_6px_0_#0D1F1F] sm:p-6">
              <button
                type="button"
                onClick={() => setShowHelp((v) => !v)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="flex items-center gap-2 font-display text-base font-extrabold text-ink">
                  <HelpCircle size={18} className="text-brand" />
                  Help &amp; disputes
                </span>
                <ChevronRight
                  size={18}
                  className={`transition-transform ${showHelp ? "rotate-90" : ""}`}
                />
              </button>

              {showHelp && (
                <div className="mt-3 rounded-2xl border border-ink/15 bg-accent/25 p-4 text-xs leading-relaxed text-ink">
                  <p className="font-semibold">
                    Money is held until delivery is confirmed. A failed delivery
                    is not paid for.
                  </p>
                  <p className="mt-1.5 text-ink/80">
                    Support: +2347074136444 · info@xdigitalsolutions.com
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => router.push("/demo")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-paper py-3 font-display text-sm font-extrabold text-ink transition-colors hover:bg-accent"
              >
                <LogOut size={16} />
                Sign out of demo
              </button>
            </section>
          </div>
        </div>
      </div>
    </BusinessShell>
  );
}
