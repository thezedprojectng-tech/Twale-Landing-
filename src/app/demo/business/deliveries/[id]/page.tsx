"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { BusinessShell } from "@/components/demo/BusinessShell";
import { DeliveryStatus, useDemo } from "@/components/demo/DemoContext";

const TIMELINE = [
  {
    key: "created",
    title: "Details entered",
    img: "/images/step-1-details.png",
  },
  {
    key: "paid",
    title: "Sample price locked",
    img: "/images/step-2-price.png",
  },
  {
    key: "awaiting_pickup",
    title: "Driver matched & collecting",
    img: "/images/step-3-pickup.png",
  },
  {
    key: "in_transit",
    title: "On the road with tracking link",
    img: "/images/step-4-tracking.png",
  },
  {
    key: "delivered",
    title: "Delivered & paid",
    img: "/images/step-5-delivered.png",
  },
];

function statusIndex(status: DeliveryStatus): number {
  if (status === "unpaid") return 0;
  if (status === "awaiting_pickup") return 2;
  if (status === "in_transit") return 3;
  if (status === "delivered") return 4;
  return 0;
}

function DeliveryDetailInner() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { state, advanceDeliveryStatus } = useDemo();
  const [copied, setCopied] = useState(false);

  const delivery =
    state.deliveries.find((d) => d.id === id) ?? state.deliveries[0];

  if (!delivery) {
    return (
      <BusinessShell>
        <div className="mx-auto max-w-2xl p-8 text-center">
          <p className="font-display text-2xl font-extrabold">
            Delivery not found
          </p>
          <Link
            href="/demo/business"
            className="mt-4 inline-block rounded-full border-2 border-ink bg-accent px-5 py-2.5 font-display text-sm font-extrabold"
          >
            Back to dashboard
          </Link>
        </div>
      </BusinessShell>
    );
  }

  const currentIdx = statusIndex(delivery.status);
  const trackingUrl = `https://twale.ng/demo/track/${delivery.trackingCode}`;

  function copyLink() {
    try {
      navigator.clipboard?.writeText(trackingUrl);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <BusinessShell>
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <Link
          href="/demo/business"
          className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-brand hover:underline"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        {/* Summary Card */}
        <div className="mt-5 rounded-[2rem] border-2 border-ink bg-brand p-6 text-paper shadow-[0_8px_0_#0D1F1F]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="rounded-full border border-paper/30 bg-ink/30 px-3 py-1 font-display text-xs font-extrabold text-accent">
                Assumed tracking view · {delivery.trackingCode}
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold text-paper sm:text-3xl">
                To {delivery.recipientName} ({delivery.city})
              </h1>
              <p className="mt-1 font-sans text-sm text-paper/85">
                {delivery.destinationAddress} · {delivery.samplePrice} (Sample
                price)
              </p>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-accent px-4 py-3 text-center text-ink">
              <p className="font-sans text-[11px] font-semibold">
                Collection code
              </p>
              <p className="font-display text-2xl font-extrabold tracking-widest">
                {delivery.collectionCode}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 font-display text-xs font-extrabold text-ink"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied sample link" : "Copy tracking link"}
            </button>

            {delivery.status !== "delivered" &&
              delivery.status !== "cancelled" && (
                <button
                  type="button"
                  onClick={() => advanceDeliveryStatus(delivery.id)}
                  className="rounded-full border-2 border-ink bg-accent px-4 py-2 font-display text-xs font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
                >
                  Demo: move to next status
                </button>
              )}
          </div>
        </div>

        {/* Step Images Timeline */}
        <ol className="mt-8 space-y-4">
          {TIMELINE.map((step, idx) => {
            const done = idx <= currentIdx;
            return (
              <li
                key={step.key}
                className={`flex items-center gap-4 rounded-2xl border-2 border-ink p-4 transition-colors ${
                  done
                    ? "bg-accent/35 shadow-[0_4px_0_#0D1F1F]"
                    : "bg-paper opacity-60"
                }`}
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-ink bg-paper p-1">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-display text-base font-extrabold text-ink">
                    {step.title}
                  </p>
                  <p className="font-sans text-xs font-semibold text-ink/70">
                    {done ? "Completed" : "Upcoming"}
                  </p>
                </div>
                {done && (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink bg-brand text-accent">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </BusinessShell>
  );
}

export default function DeliveryDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center font-display font-extrabold">
          Loading delivery...
        </div>
      }
    >
      <DeliveryDetailInner />
    </Suspense>
  );
}
