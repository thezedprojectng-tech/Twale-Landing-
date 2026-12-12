"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const APP_SCREENS = [
  {
    step: "01",
    src: "/images/app-screens/screen-1-onboarding.webp",
    alt: "Twale app onboarding screen: Send packages across Lagos",
    caption: "Quick sign in",
    detail: "Sign in with your phone or email in seconds.",
  },
  {
    step: "02",
    src: "/images/app-screens/screen-2-dashboard.webp",
    alt: "Twale merchant dashboard showing deliveries in transit, awaiting pickup, and delivered",
    caption: "Live delivery dashboard",
    detail: "See in-transit, awaiting pickup, and delivered parcels.",
  },
  {
    step: "03",
    src: "/images/app-screens/screen-4-create.webp",
    alt: "Twale create delivery screen with Recipient, Package, and Price and pay steps",
    caption: "3-step booking & price",
    detail: "Know the exact price up front before you book.",
  },
  {
    step: "04",
    src: "/images/app-screens/screen-3-account.webp",
    alt: "Twale account screen with saved recipients and default pickup",
    caption: "Saved pickup & recipients",
    detail: "Keep your default shop pickup and frequent customers ready.",
  },
];

export function AppShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !pinWrapperRef.current || !railRef.current)
      return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const rail = railRef.current;
      const wrapper = pinWrapperRef.current;
      if (!rail || !wrapper) return;

      const getScrollDistance = () =>
        Math.max(0, rail.scrollWidth - wrapper.clientWidth + 128);

      gsap.to(rail, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(1200, getScrollDistance())}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              APP_SCREENS.length - 1,
              Math.floor(self.progress * APP_SCREENS.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      aria-labelledby="app-showcase-heading"
      className="relative overflow-hidden bg-brand text-paper"
    >
      <div
        ref={pinWrapperRef}
        className="flex flex-col justify-center py-16 lg:min-h-screen lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="app-showcase-heading"
                className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl"
              >
                Inside the Twale app.
              </h2>
              <p className="mt-3 font-sans text-lg leading-relaxed text-paper/85">
                Scroll to glide through the app before moving on.
              </p>
            </div>

            {/* Active screen indicator pills */}
            <div className="hidden items-center gap-2 lg:flex">
              {APP_SCREENS.map((s, idx) => (
                <span
                  key={s.step}
                  className={`rounded-full border-2 border-ink px-3.5 py-1 font-display text-xs font-extrabold transition-colors ${
                    idx === activeIndex
                      ? "bg-accent text-ink shadow-[0_3px_0_#0D1F1F]"
                      : "bg-paper/10 text-paper/75"
                  }`}
                >
                  {s.step}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Phone Rail (pinned scroll-glide on desktop, swipeable on mobile) */}
        <div className="mt-10 w-full overflow-x-auto px-4 pb-4 sm:px-6 lg:mt-12 lg:overflow-visible lg:px-8">
          <div
            ref={railRef}
            className="mx-auto flex w-max snap-x snap-mandatory gap-6 lg:mx-0 lg:gap-10 lg:pl-[max(2rem,calc((100vw-80rem)/2))]"
          >
            {APP_SCREENS.map((screen, idx) => {
              const isActive = idx === activeIndex;
              return (
                <figure
                  key={screen.src}
                  className={`flex w-[240px] shrink-0 snap-center flex-col items-center transition-transform duration-300 sm:w-[270px] lg:w-[290px] ${
                    isActive ? "lg:scale-[1.03]" : "lg:opacity-90"
                  }`}
                >
                  {/* Natural-fit phone bezel — hugs exact screenshot proportions */}
                  <div className="w-full overflow-hidden rounded-[2.25rem] border-4 border-ink bg-ink p-2 shadow-[0_10px_0_#0D1F1F]">
                    <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-paper/25" />
                    <div className="overflow-hidden rounded-[1.5rem] bg-paper">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={592}
                        height={1052}
                        sizes="(max-width: 640px) 240px, 290px"
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                  </div>

                  <figcaption className="mt-4 flex flex-col items-center text-center">
                    <span
                      className={`rounded-full border-2 border-ink px-4 py-1 font-display text-sm font-extrabold shadow-[0_3px_0_#0D1F1F] transition-colors ${
                        isActive
                          ? "bg-accent text-ink"
                          : "bg-paper text-ink"
                      }`}
                    >
                      {screen.step} · {screen.caption}
                    </span>
                    <p className="mt-2 max-w-[240px] font-sans text-sm leading-snug text-paper/85">
                      {screen.detail}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Curved edge divider into Warm Gold (#FAC775) */}
      <div className="relative w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-16"
        >
          <path d="M0 0H1440V72H0V0Z" fill="#003333" />
          <path
            d="M0 56C360 8 1080 8 1440 56V72H0V56Z"
            fill="#FAC775"
          />
        </svg>
      </div>
    </section>
  );
}
