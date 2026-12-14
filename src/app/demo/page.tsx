"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useDemo } from "@/components/demo/DemoContext";

export default function DemoEntryPage() {
  const router = useRouter();
  const { setRole } = useDemo();
  const prefersReducedMotion = useReducedMotion();

  function chooseRole(role: "business" | "driver") {
    setRole(role);
    router.push(`/demo/signin?role=${role}`);
  }

  return (
    <main className="bg-brand px-4 py-12 text-paper sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/images/twale-logo-white.png"
            alt="Twale"
            width={140}
            height={36}
            className="h-9 w-auto"
          />
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-paper sm:text-6xl">
            Who you be?
          </h1>
          <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-paper/85 sm:text-lg">
            Pick a role to try the interactive Twale app demo. All names,
            numbers, and prices are sample data.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Choice 1: I send packages */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex flex-col justify-between rounded-[2rem] border-2 border-ink bg-accent p-6 text-ink shadow-[0_8px_0_#0D1F1F] sm:p-8"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden rounded-2xl border-2 border-ink bg-paper p-2 sm:h-60">
                <Image
                  src="/images/seller-packing.png"
                  alt="Seller packing an order"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-contain"
                />
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold text-ink">
                I send packages
              </h2>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
                Book pickups, see sample prices before booking, share tracking
                links, and keep customer details private.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => chooseRole("business")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-brand px-6 py-3 font-display text-base font-extrabold text-paper shadow-[0_4px_0_#0D1F1F] active:translate-y-0.5"
              >
                Sign in as seller
                <ArrowRight size={18} />
              </button>
              <Link
                href="/demo/signup/business"
                className="rounded-full border-2 border-ink bg-paper px-4 py-3 font-display text-sm font-extrabold text-ink hover:bg-brand hover:text-paper"
              >
                Create account
              </Link>
            </div>
          </motion.div>

          {/* Choice 2: I deliver */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex flex-col justify-between rounded-[2rem] border-2 border-ink bg-paper p-6 text-ink shadow-[0_8px_0_#0D1F1F] sm:p-8"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden rounded-2xl border-2 border-ink bg-brand/5 p-2 sm:h-60">
                <Image
                  src="/images/driver-ready.png"
                  alt="Twale driver ready for pickup"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-contain"
                />
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold text-ink">
                I deliver
              </h2>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
                Go through driver verification checks, accept pickup requests,
                and confirm delivery with the collection code.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => chooseRole("driver")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-display text-base font-extrabold text-ink shadow-[0_4px_0_#0D1F1F] active:translate-y-0.5"
              >
                Sign in as driver
                <ArrowRight size={18} />
              </button>
              <Link
                href="/demo/signup/driver"
                className="rounded-full border-2 border-ink bg-paper px-4 py-3 font-display text-sm font-extrabold text-ink hover:bg-accent"
              >
                Driver sign up
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
