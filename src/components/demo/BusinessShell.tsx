"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Bike,
  Home,
  Package,
  Plus,
  Search,
  Store,
  Truck,
} from "lucide-react";
import { useDemo } from "./DemoContext";

function BusinessShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { state } = useDemo();
  const tab = searchParams.get("tab");

  const isDashboard = pathname === "/demo/business" && !tab;
  const isDeliveries = pathname === "/demo/business" && tab === "deliveries";
  const isSearch = pathname === "/demo/business" && tab === "search";
  const isTrack = pathname === "/demo/business" && tab === "track";

  const mainNav = [
    {
      label: "Dashboard",
      href: "/demo/business",
      icon: Home,
      active: isDashboard,
    },
    {
      label: "Create delivery",
      href: "/demo/business/create",
      icon: Plus,
      active: pathname === "/demo/business/create",
    },
    {
      label: "Deliveries",
      href: "/demo/business?tab=deliveries",
      icon: Package,
      active: isDeliveries,
      badge: state.deliveries.length,
    },
  ];

  const opsNav = [
    {
      label: "Driver requests",
      href: "/demo/driver",
      icon: Bike,
      active: pathname === "/demo/driver",
    },
    {
      label: "Search",
      href: "/demo/business?tab=search",
      icon: Search,
      active: isSearch,
    },
    {
      label: "Profile",
      href: "/demo/business/profile",
      icon: Store,
      active: pathname === "/demo/business/profile",
    },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Fixed Desktop Sidebar */}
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
              Seller
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-paper/20 bg-ink/35 p-3.5">
            <p className="truncate font-display text-sm font-extrabold text-paper">
              {state.businessAccount.businessName}
            </p>
            <p className="mt-0.5 font-sans text-xs text-paper/70">
              {state.businessAccount.pickupCity} ·{" "}
              {state.businessAccount.businessType}
            </p>
          </div>

          <nav aria-label="Business demo navigation" className="mt-6 space-y-5">
            <div>
              <p className="px-3 font-sans text-[11px] font-semibold tracking-wider text-paper/50 uppercase">
                Workspace
              </p>
              <div className="mt-2 space-y-1">
                {mainNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-display text-sm font-extrabold transition-colors ${
                        item.active
                          ? "bg-accent text-ink shadow-[0_3px_0_#0D1F1F]"
                          : "text-paper/85 hover:bg-paper/10"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={17} strokeWidth={2.4} />
                        <span>{item.label}</span>
                      </span>
                      {typeof item.badge === "number" && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] ${
                            item.active
                              ? "bg-brand text-accent"
                              : "bg-paper/15 text-paper"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 font-sans text-[11px] font-semibold tracking-wider text-paper/50 uppercase">
                Operations
              </p>
              <div className="mt-2 space-y-1">
                {opsNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-display text-sm font-extrabold transition-colors ${
                        item.active
                          ? "bg-accent text-ink shadow-[0_3px_0_#0D1F1F]"
                          : "text-paper/85 hover:bg-paper/10"
                      }`}
                    >
                      <Icon size={17} strokeWidth={2.4} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>

        <Link
          href="/demo/driver"
          className="flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-accent px-4 py-2.5 font-display text-xs font-extrabold text-ink shadow-[0_3px_0_#0D1F1F] transition-transform active:translate-y-0.5"
        >
          <Truck size={15} />
          Switch to Driver view
        </Link>
      </aside>

      {/* Main Content offset for fixed sidebar on desktop */}
      <div className="pb-28 lg:pl-64 lg:pb-12">{children}</div>

      {/* Floating Mobile Dock */}
      <nav
        aria-label="Mobile business dock"
        className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-[1.75rem] border-2 border-ink bg-brand px-2 py-2 text-paper shadow-[0_6px_0_#0D1F1F] lg:hidden"
      >
        <div className="grid grid-cols-5 items-center text-center">
          <Link
            href="/demo/business"
            className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold ${
              isDashboard ? "text-accent" : "text-paper/75"
            }`}
          >
            <Home size={19} strokeWidth={isDashboard ? 2.6 : 2} />
            <span>Home</span>
          </Link>

          <Link
            href="/demo/business?tab=deliveries"
            className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold ${
              isDeliveries ? "text-accent" : "text-paper/75"
            }`}
          >
            <Package size={19} strokeWidth={isDeliveries ? 2.6 : 2} />
            <span>Deliveries</span>
          </Link>

          <Link
            href="/demo/business/create"
            aria-label="Create delivery"
            className="mx-auto -mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-accent text-ink shadow-[0_4px_0_#0D1F1F] active:translate-y-0.5"
          >
            <Plus size={24} strokeWidth={2.8} />
          </Link>

          <Link
            href="/demo/business?tab=track"
            className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold ${
              isTrack ? "text-accent" : "text-paper/75"
            }`}
          >
            <Search size={19} strokeWidth={isTrack ? 2.6 : 2} />
            <span>Track</span>
          </Link>

          <Link
            href="/demo/business/profile"
            className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold ${
              pathname === "/demo/business/profile"
                ? "text-accent"
                : "text-paper/75"
            }`}
          >
            <Store
              size={19}
              strokeWidth={pathname === "/demo/business/profile" ? 2.6 : 2}
            />
            <span>Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export function BusinessShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper p-8 text-center font-display font-extrabold">
          Loading...
        </div>
      }
    >
      <BusinessShellInner>{children}</BusinessShellInner>
    </Suspense>
  );
}
