"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { DemoRole, useDemo } from "@/components/demo/DemoContext";

function SignInInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setRole, setPendingAuth } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  const initialRole: DemoRole =
    searchParams.get("role") === "driver" ? "driver" : "business";

  const [role, setLocalRole] = useState<DemoRole>(initialRole);
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function fillSample() {
    setError("");
    if (method === "phone") {
      setPhone("8012345678");
    } else {
      setEmail("sample@twale-demo.ng");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (method === "phone") {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10) {
        setError(
          "Enter a 10-digit Nigerian phone number after +234 (or tap Fill with sample data)."
        );
        return;
      }
      setRole(role);
      setPendingAuth({
        role,
        method: "phone",
        contact: `+234 ${digits}`,
        redirectTo: role === "driver" ? "/demo/driver" : "/demo/business",
      });
      router.push("/demo/otp");
    } else {
      if (!email.includes("@") || !email.includes(".")) {
        setError(
          "Enter a valid email address like sample@twale-demo.ng to continue."
        );
        return;
      }
      setRole(role);
      setPendingAuth({
        role,
        method: "email",
        contact: email.trim(),
        redirectTo: role === "driver" ? "/demo/driver" : "/demo/business",
      });
      router.push("/demo/otp");
    }
  }

  return (
    <main className="min-h-[calc(100vh-48px)] bg-brand px-4 py-10 text-paper sm:px-6 sm:py-14">
      <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border-2 border-ink bg-brand shadow-[0_8px_0_#0D1F1F]">
        {/* Top Brand Header matching real app screen */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-center justify-between gap-4">
            <Image
              src="/images/twale-logo-white.png"
              alt="Twale"
              width={120}
              height={30}
              className="h-7 w-auto"
            />
            <div className="flex rounded-full border border-paper/25 bg-ink/30 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLocalRole("business")}
                className={`rounded-full px-3 py-1 ${
                  role === "business"
                    ? "bg-accent text-ink"
                    : "text-paper/80"
                }`}
              >
                Seller
              </button>
              <button
                type="button"
                onClick={() => setLocalRole("driver")}
                className={`rounded-full px-3 py-1 ${
                  role === "driver" ? "bg-accent text-ink" : "text-paper/80"
                }`}
              >
                Driver
              </button>
            </div>
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight text-paper">
            {role === "driver"
              ? "Deliver packages across Lagos."
              : "Send packages across Lagos."}
          </h1>
          <p className="mt-2 font-sans text-sm text-paper/85">
            {role === "driver"
              ? "Sign in with the phone number or email on your driver account."
              : "Sign in with the phone number on your merchant account."}
          </p>
        </div>

        {/* Bottom Paper Form Sheet */}
        <div className="rounded-t-[2rem] bg-paper px-6 py-7 text-ink">
          {/* Phone / Email Tabs */}
          <div
            role="tablist"
            aria-label="Sign in method"
            className="grid grid-cols-2 rounded-full border-2 border-ink/15 bg-brand/5 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={method === "phone"}
              onClick={() => {
                setMethod("phone");
                setError("");
              }}
              className={`rounded-full py-2 font-display text-sm font-extrabold transition-colors ${
                method === "phone"
                  ? "bg-paper text-ink shadow-sm border border-ink/15"
                  : "text-ink/70"
              }`}
            >
              Phone
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === "email"}
              onClick={() => {
                setMethod("email");
                setError("");
              }}
              className={`rounded-full py-2 font-display text-sm font-extrabold transition-colors ${
                method === "email"
                  ? "bg-paper text-ink shadow-sm border border-ink/15"
                  : "text-ink/70"
              }`}
            >
              Email
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-sans text-xs font-semibold text-ink/70">
              Do not type real details.
            </p>
            <button
              type="button"
              onClick={fillSample}
              className="rounded-full border border-ink bg-accent/60 px-3 py-1 font-display text-xs font-extrabold text-ink hover:bg-accent"
            >
              Fill with sample data
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-4">
            {method === "phone" ? (
              <div>
                <label
                  htmlFor="signin-phone"
                  className="block font-sans text-sm font-semibold text-ink"
                >
                  Phone number
                </label>
                <div className="mt-1.5 flex overflow-hidden rounded-2xl border-2 border-ink bg-paper focus-within:ring-2 focus-within:ring-brand">
                  <span className="flex items-center border-r-2 border-ink/15 bg-brand/5 px-4 font-display text-sm font-extrabold text-ink">
                    +234
                  </span>
                  <input
                    id="signin-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                      setError("");
                    }}
                    placeholder="80 1234 5678"
                    className="w-full bg-transparent px-4 py-3 font-sans text-base text-ink placeholder:text-ink/35 focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="signin-email"
                  className="block font-sans text-sm font-semibold text-ink"
                >
                  Email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="sample@twale-demo.ng"
                  className="mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-sans text-base text-ink placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="mt-3 rounded-xl border border-ink bg-accent/40 px-3 py-2 font-sans text-xs font-semibold text-ink"
              >
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              whileTap={prefersReducedMotion ? undefined : { y: 2 }}
              className="mt-6 w-full rounded-full border-2 border-ink bg-accent py-3.5 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]"
            >
              Send code
            </motion.button>
          </form>

          <p className="mt-6 text-center font-sans text-sm text-ink/80">
            New to Twale?{" "}
            <Link
              href={
                role === "driver"
                  ? "/demo/signup/driver"
                  : "/demo/signup/business"
              }
              className="font-display font-extrabold text-brand underline underline-offset-2"
            >
              {role === "driver"
                ? "Create a driver account"
                : "Create a business account"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function DemoSignInPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-brand p-8 text-center text-paper">
          Loading sign in...
        </main>
      }
    >
      <SignInInner />
    </Suspense>
  );
}
