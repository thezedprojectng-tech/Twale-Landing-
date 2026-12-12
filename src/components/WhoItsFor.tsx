"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { ArtPlaceholder } from "./ArtPlaceholder";

gsap.registerPlugin(ScrollTrigger);

export function WhoItsFor() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return;
    const panels = Array.from(gridRef.current.children);
    const ctx = gsap.context(() => {
      gsap.from(panels, {
        y: 28,
        scale: 0.96,
        duration: 0.55,
        stagger: 0.12,
        ease: "back.out(1.6)",
        clearProps: "transform",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-its-for-heading"
      className="bg-paper px-4 py-16 text-ink sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2
            id="who-its-for-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Built for everyone on the trip.
          </h2>
          <p className="mt-4 font-sans text-lg leading-relaxed text-ink/80 sm:text-xl">
            Whether you sell online, run a shop, wait on a parcel, or drive the
            route.
          </p>
        </div>

        {/* Asymmetric 3-panel layout (differently sized panels) */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8"
        >
          {/* Panel 1: Sellers (Large 7-col panel) */}
          <motion.article
            whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex flex-col justify-between rounded-[2rem] border-2 border-ink bg-accent p-6 shadow-[0_6px_0_#0D1F1F] sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                For sellers
              </h3>
              <p className="mt-3 max-w-md font-sans text-base leading-relaxed text-ink/90 sm:text-lg">
                You sell on Instagram, WhatsApp, or from a shop. Enter pickup
                and delivery details, see the price before booking, and keep
                your customer&apos;s details private.
              </p>
            </div>
            <div className="mt-6">
              <ArtPlaceholder
                name="seller-packing"
                src="/images/seller-packing.png"
                alt="Seller packing an order from a shop or home"
                width={560}
                height={320}
                fitBoxClass="h-[240px] sm:h-[290px]"
                tone="on-light"
              />
            </div>
          </motion.article>

          {/* Panel 2: People receiving (Tall 5-col panel) */}
          <motion.article
            whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex flex-col justify-between rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-[0_6px_0_#0D1F1F] sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                For people receiving
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/85 sm:text-lg">
                Get a tracking link and a collection code. Your money stays
                safe until your package arrives.
              </p>
            </div>
            <div className="mt-6">
              <ArtPlaceholder
                name="customer-receiving"
                src="/images/customer-receiving.png"
                alt="Customer receiving a package at the gate"
                width={420}
                height={360}
                fitBoxClass="h-[240px] sm:h-[290px]"
                tone="on-light"
              />
            </div>
          </motion.article>

          {/* Panel 3: Drivers (Wide 12-col horizontal panel) */}
          <motion.article
            whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            whileTap={prefersReducedMotion ? undefined : { y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="grid grid-cols-1 items-center gap-6 rounded-[2rem] border-2 border-ink bg-brand p-6 text-paper shadow-[0_6px_0_#0D1F1F] sm:p-8 lg:col-span-12 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl font-extrabold text-paper sm:text-3xl">
                For drivers
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-paper/90 sm:text-lg">
                Verified with NIN, BVN, liveness check, vehicle details, and a
                guarantor. Collect parcels with landmark directions and get paid
                once delivery is confirmed.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ArtPlaceholder
                name="driver-ready"
                src="/images/driver-ready.png"
                alt="Verified Twale driver ready for pickup"
                width={640}
                height={300}
                fitBoxClass="h-[240px] sm:h-[300px]"
                tone="on-dark"
              />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
