"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Bell,
  ChevronRight,
  MapPin,
  Plus,
  Search,
} from "lucide-react";
import { BusinessShell } from "@/components/demo/BusinessShell";
import {
  DeliveryStatus,
  useDemo,
} from "@/components/demo/DemoContext";

const STATUS_LABEL: Record<DeliveryStatus, string> = {
  unpaid: "Unpaid · Retry",
  awaiting_pickup: "Awaiting pickup",
  in_transit: "In transit",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_STYLE: Record<DeliveryStatus, string> = {
  unpaid: "border-dashed border-ink bg-accent/55 text-ink",
  awaiting_pickup: "border-ink/25 bg-brand/10 text-brand",
  in_transit: "border-ink bg-accent text-ink",
  delivered: "border-ink bg-brand text-paper",
  cancelled: "border-ink/25 bg-ink/10 text-ink/70",
};

function BusinessDashboardInner() {
  const searchParams = useSearchParams();
  const { state, payDelivery, clearBusinessDeliveries, resetDemo } = useDemo();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<DeliveryStatus | "all">("all");
  const [notifOpen, setNotifOpen] = useState(false);
  const [readNotifs, setReadNotifs] = useState(false);

  const tab = searchParams.get("tab");

  const counts = useMemo(() => {
    const list = state.deliveries;
    return {
      total: list.length,
      delivered: list.filter((d) => d.status === "delivered").length,
      inTransit: list.filter((d) => d.status === "in_transit").length,
      awaitingPickup: list.filter((d) => d.status === "awaiting_pickup").length,
      unpaid: list.filter((d) => d.status === "unpaid").length,
      delayed: 0,
      failed: list.filter((d) => d.status === "cancelled").length,
    };
  }, [state.deliveries]);

  const filtered = useMemo(() => {
    return state.deliveries.filter((d) => {
      if (filter !== "all" && d.status !== filter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        d.trackingCode.toLowerCase().includes(q) ||
        d.recipientName.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q)
      );
    });
  }, [state.deliveries, filter, query]);

  const notifications = useMemo(() => {
    const items: {
      id: string;
      title: string;
      subtitle: string;
      href?: string;
      action?: () => void;
    }[] = [];
    state.deliveries.forEach((d) => {
      if (d.status === "unpaid") {
        items.push({
          id: `n-${d.id}`,
          title: `${d.trackingCode} awaiting payment`,
          subtitle: `${d.recipientName} · ${d.samplePrice} (Sample) — tap to pay`,
          action: () => {
            payDelivery(d.id);
            setNotifOpen(false);
          },
        });
      } else if (d.status === "in_transit") {
        items.push({
          id: `n-${d.id}`,
          title: `${d.trackingCode} is in transit`,
          subtitle: `Heading to ${d.city} · Code ${d.collectionCode}`,
          href: `/demo/business/deliveries/${d.id}`,
        });
      }
    });
    if (items.length === 0) {
      items.push({
        id: "n-welcome",
        title: "All caught up",
        subtitle: "No pending payment or transit alerts right now.",
      });
    }
    return items;
  }, [state.deliveries, payDelivery]);

  const unreadCount = readNotifs
    ? 0
    : state.deliveries.filter(
        (d) => d.status === "unpaid" || d.status === "in_transit"
      ).length;

  return (
    <BusinessShell>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {/* Clean Top Header Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/10 pb-5">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {tab === "deliveries"
                ? "All deliveries"
                : tab === "track"
                  ? "Track a package"
                  : `Welcome, ${state.businessAccount.ownerName}`}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 font-sans text-sm text-ink/70">
              <MapPin size={14} className="shrink-0 text-brand" />
              <span>
                {state.businessAccount.businessName} ·{" "}
                {state.businessAccount.pickupAddress}
              </span>
            </p>
          </div>

          <div className="relative flex items-center gap-2.5">
            <Link
              href="/demo/business/create"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-4 py-2 font-display text-xs font-extrabold text-ink shadow-[0_3px_0_#0D1F1F] active:translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm sm:shadow-[0_4px_0_#0D1F1F]"
            >
              <Plus size={16} strokeWidth={2.8} />
              Create delivery
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-expanded={notifOpen}
              aria-label={`Notifications (${unreadCount} unread)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:bg-accent/40"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-ink bg-accent px-1 font-display text-[10px] font-extrabold text-ink">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Interactive Notifications Popover */}
            {notifOpen && (
              <>
                <div
                  aria-hidden="true"
                  onClick={() => setNotifOpen(false)}
                  className="fixed inset-0 z-40 bg-ink/35 sm:hidden"
                />
                <div
                  role="dialog"
                  aria-label="Notifications"
                  className="fixed inset-x-4 top-20 z-50 rounded-2xl border-2 border-ink bg-paper p-4 shadow-[0_6px_0_#0D1F1F] sm:absolute sm:inset-x-auto sm:top-12 sm:right-0 sm:w-80 sm:p-3"
                >
                  <div className="flex items-center justify-between border-b border-ink/10 pb-2">
                    <span className="font-display text-sm font-extrabold text-ink">
                      Notifications
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setReadNotifs(true)}
                        className="font-sans text-xs font-semibold text-brand underline"
                      >
                        Mark all read
                      </button>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="font-display text-xs font-extrabold text-ink/60 sm:hidden"
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  <ul className="mt-2 max-h-72 space-y-2 overflow-y-auto">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        {n.href ? (
                          <Link
                            href={n.href}
                            onClick={() => setNotifOpen(false)}
                            className="block rounded-xl border border-ink/15 bg-brand/5 p-3 hover:bg-accent/35 sm:p-2.5"
                          >
                            <p className="font-display text-xs font-extrabold text-ink">
                              {n.title}
                            </p>
                            <p className="mt-0.5 font-sans text-[11px] text-ink/75">
                              {n.subtitle}
                            </p>
                          </Link>
                        ) : n.action ? (
                          <button
                            type="button"
                            onClick={n.action}
                            className="block w-full rounded-xl border border-ink/15 bg-accent/30 p-3 text-left hover:bg-accent/60 sm:p-2.5"
                          >
                            <p className="font-display text-xs font-extrabold text-ink">
                              {n.title}
                            </p>
                            <p className="mt-0.5 font-sans text-[11px] text-ink/75">
                              {n.subtitle}
                            </p>
                          </button>
                        ) : (
                          <div className="rounded-xl p-2.5">
                            <p className="font-display text-xs font-extrabold text-ink">
                              {n.title}
                            </p>
                            <p className="mt-0.5 font-sans text-[11px] text-ink/75">
                              {n.subtitle}
                            </p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </header>

        {/* 2-Column Workspace Grid (8 + 4) */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left 8 Cols: Compact Metrics Strip + Search + Deliveries List */}
          <div className="space-y-6 lg:col-span-8">
            {/* Compact 4-Metric Strip */}
            <section
              aria-label="Delivery counts"
              className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              <div className="rounded-2xl border-2 border-ink bg-brand px-4 py-3.5 text-paper shadow-[0_4px_0_#0D1F1F]">
                <p className="font-sans text-[11px] font-semibold text-paper/75">
                  Total
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-paper">
                  {counts.total}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-ink bg-accent px-4 py-3.5 text-ink shadow-[0_4px_0_#0D1F1F]">
                <p className="font-sans text-[11px] font-semibold text-ink/75">
                  In transit
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-ink">
                  {counts.inTransit}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-ink bg-paper px-4 py-3.5 text-ink shadow-[0_4px_0_#0D1F1F]">
                <p className="font-sans text-[11px] font-semibold text-ink/70">
                  Awaiting pickup
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-brand">
                  {counts.awaitingPickup}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-ink bg-paper px-4 py-3.5 text-ink shadow-[0_4px_0_#0D1F1F]">
                <p className="font-sans text-[11px] font-semibold text-ink/70">
                  Delivered
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-brand">
                  {counts.delivered}
                </p>
              </div>
            </section>

            {/* Search & Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink/50"
                />
                <input
                  type="search"
                  autoFocus={tab === "search"}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tracking code, name, or city"
                  aria-label="Search deliveries"
                  className="w-full rounded-full border-2 border-ink bg-paper py-2.5 pr-4 pl-10 font-sans text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["all", "All"],
                    ["unpaid", "Unpaid"],
                    ["awaiting_pickup", "Awaiting"],
                    ["in_transit", "In transit"],
                    ["delivered", "Delivered"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-full border-2 border-ink px-3 py-1.5 font-display text-xs font-extrabold transition-colors ${
                      filter === key
                        ? "bg-brand text-paper"
                        : "bg-paper text-ink hover:bg-accent/40"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Deliveries Header */}
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-ink">
                {tab === "deliveries" ? "All deliveries" : "Recent deliveries"}
              </h2>
              {state.deliveries.length > 0 ? (
                <button
                  type="button"
                  onClick={clearBusinessDeliveries}
                  className="font-sans text-xs font-semibold text-ink/60 underline hover:text-ink"
                >
                  Demo: test empty state
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetDemo}
                  className="font-sans text-xs font-semibold text-brand underline"
                >
                  Restore sample list
                </button>
              )}
            </div>

            {/* Empty State or Deliveries List */}
            {state.deliveries.length === 0 ? (
              <div className="flex flex-col items-center rounded-[2rem] border-2 border-ink bg-paper p-8 text-center shadow-[0_6px_0_#0D1F1F]">
                <div className="relative h-44 w-60 overflow-hidden rounded-2xl bg-accent/25 p-2">
                  <Image
                    src="/images/seller-packing.png"
                    alt="Seller packing first package"
                    fill
                    sizes="240px"
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-ink">
                  No packages yet
                </h3>
                <p className="mt-2 max-w-sm font-sans text-sm text-ink/75">
                  Book your first pickup to see live tracking, collection code,
                  and driver matching.
                </p>
                <Link
                  href="/demo/business/create"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F]"
                >
                  <Plus size={18} />
                  Send your first package
                </Link>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border-2 border-ink bg-paper p-6 text-center">
                <AlertCircle size={24} className="mx-auto text-brand" />
                <p className="mt-2 font-display text-base font-extrabold">
                  No matching deliveries
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-3 rounded-full border-2 border-ink bg-accent px-4 py-1.5 font-display text-xs font-extrabold"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="divide-y-2 divide-ink/10 overflow-hidden rounded-[1.75rem] border-2 border-ink bg-paper shadow-[0_6px_0_#0D1F1F]">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4 transition-colors hover:bg-accent/15 sm:px-5"
                  >
                    <Link
                      href={`/demo/business/deliveries/${item.id}`}
                      className="min-w-0 flex-1"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-base font-extrabold text-ink">
                          {item.recipientName} · {item.city}
                        </p>
                        <span className="rounded-md bg-ink/5 px-2 py-0.5 font-sans text-[11px] font-semibold text-ink/70">
                          {item.trackingCode}
                        </span>
                      </div>
                      <p className="mt-1 truncate font-sans text-xs text-ink/70">
                        {item.landmark || item.destinationAddress} ·{" "}
                        <strong className="text-ink">{item.samplePrice}</strong>{" "}
                        (Sample price)
                      </p>
                    </Link>

                    <div className="flex items-center gap-2">
                      {item.status === "unpaid" ? (
                        <button
                          type="button"
                          onClick={() => payDelivery(item.id)}
                          className={`rounded-full border-2 px-3.5 py-1.5 font-display text-xs font-extrabold ${STATUS_STYLE[item.status]} hover:bg-accent`}
                        >
                          {STATUS_LABEL[item.status]}
                        </button>
                      ) : (
                        <Link
                          href={`/demo/business/deliveries/${item.id}`}
                          className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1 font-display text-xs font-extrabold ${STATUS_STYLE[item.status]}`}
                        >
                          {STATUS_LABEL[item.status]}
                          <ChevronRight size={13} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right 4 Cols: Playful Dispatch Card, Attention Card & Quick Recipients */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Need your attention card */}
            {counts.unpaid > 0 && (
              <button
                type="button"
                onClick={() => setFilter("unpaid")}
                className="flex w-full items-center justify-between gap-3 rounded-[1.5rem] border-2 border-ink bg-accent p-4 text-left text-ink shadow-[0_5px_0_#0D1F1F] transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-base font-extrabold text-accent">
                    {counts.unpaid}
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold">
                      Need your attention
                    </p>
                    <p className="font-sans text-xs font-semibold text-ink/80">
                      {counts.unpaid} awaiting payment
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} />
              </button>
            )}

            {/* Playful Quick Dispatch Card */}
            <div className="rounded-[1.75rem] border-2 border-ink bg-brand p-5 text-paper shadow-[0_6px_0_#0D1F1F]">
              <div className="relative h-36 w-full overflow-hidden rounded-2xl border-2 border-ink bg-paper p-2">
                <Image
                  src="/images/seller-packing.png"
                  alt="Seller packing a parcel"
                  fill
                  sizes="320px"
                  className="object-contain"
                />
              </div>
              <h2 className="mt-4 font-display text-xl font-extrabold text-paper">
                Ready to dispatch?
              </h2>
              <p className="mt-1 font-sans text-xs leading-relaxed text-paper/80">
                Delayed: {counts.delayed} · Failed: {counts.failed} · Money
                stays safe until arrival.
              </p>
              <Link
                href="/demo/business/create"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-accent py-2.5 font-display text-sm font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
              >
                <Plus size={16} strokeWidth={2.8} />
                Send a package
              </Link>
            </div>

            {/* Quick Saved Recipients */}
            <div className="rounded-[1.75rem] border-2 border-ink bg-paper p-5 shadow-[0_5px_0_#0D1F1F]">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-extrabold text-ink">
                  Quick recipients
                </h2>
                <Link
                  href="/demo/business/profile"
                  className="font-sans text-xs font-semibold text-brand underline"
                >
                  Manage
                </Link>
              </div>
              <div className="mt-3 space-y-2">
                {state.savedRecipients.map((rec) => (
                  <Link
                    key={rec.id}
                    href="/demo/business/create"
                    className="flex items-center justify-between rounded-xl border border-ink/15 bg-brand/5 px-3 py-2.5 hover:bg-accent/35"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-ink bg-accent font-display text-xs font-extrabold text-ink">
                        {rec.name[0]}
                      </span>
                      <div>
                        <p className="font-display text-xs font-extrabold text-ink">
                          {rec.name}
                        </p>
                        <p className="font-sans text-[11px] text-ink/65">
                          {rec.city}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-ink/50" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </BusinessShell>
  );
}

export default function BusinessDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center font-display font-extrabold">
          Loading dashboard...
        </div>
      }
    >
      <BusinessDashboardInner />
    </Suspense>
  );
}
