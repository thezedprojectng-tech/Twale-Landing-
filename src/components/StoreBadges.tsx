"use client";

import { motion, useReducedMotion } from "motion/react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/config/links";

interface StoreBadgesProps {
  variant?: "on-dark" | "on-light";
  className?: string;
}

export function StoreBadges({
  variant = "on-dark",
  className = "",
}: StoreBadgesProps) {
  const prefersReducedMotion = useReducedMotion();

  const badgeBase =
    "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink px-3.5 py-2.5 transition-shadow sm:gap-3 sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  const playStyle =
    variant === "on-dark"
      ? "bg-accent text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]"
      : "bg-brand text-paper shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]";

  const appleStyle =
    variant === "on-dark"
      ? "bg-paper text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]"
      : "bg-accent text-ink shadow-[0_4px_0_#0D1F1F] active:shadow-[0_1px_0_#0D1F1F]";

  return (
    <div className={`flex flex-nowrap items-center gap-2.5 sm:gap-4 ${className}`}>
      <motion.a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        whileTap={prefersReducedMotion ? undefined : { y: 3 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className={`${badgeBase} ${playStyle}`}
      >
        <svg
          width="22"
          height="24"
          viewBox="0 0 24 26"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M1.2 1.1C0.9 1.4 0.7 1.9 0.7 2.6V23.4C0.7 24.1 0.9 24.6 1.2 24.9L1.3 25L13 13.3V13V12.7L1.3 1L1.2 1.1Z"
            fill="#4285F4"
          />
          <path
            d="M16.9 17.2L13 13.3V13V12.7L16.9 8.8L17 8.9L21.6 11.5C22.9 12.2 22.9 13.5 21.6 14.3L17 17.1L16.9 17.2Z"
            fill="#FBBC04"
          />
          <path
            d="M17 17.1L13 13L1.2 24.8C1.6 25.3 2.4 25.3 3.2 24.9L17 17.1Z"
            fill="#EA4335"
          />
          <path
            d="M17 8.9L3.2 1.1C2.4 0.6 1.6 0.7 1.2 1.2L13 13L17 8.9Z"
            fill="#34A853"
          />
        </svg>
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-semibold tracking-tight opacity-85 sm:text-[11px]">
            Get it on
          </span>
          <span className="font-display text-sm font-extrabold tracking-tight sm:text-base">
            Google Play
          </span>
        </span>
      </motion.a>

      <motion.a
        href={APP_STORE_URL}
        aria-label="Download on the App Store"
        whileTap={prefersReducedMotion ? undefined : { y: 3 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className={`${badgeBase} ${appleStyle}`}
      >
        <svg
          width="20"
          height="24"
          viewBox="0 0 20 24"
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M16.52 12.68C16.5 9.83 18.85 8.44 18.96 8.37C17.63 6.43 15.57 6.16 14.84 6.07C13.11 5.89 11.43 7.1 10.55 7.1C9.65 7.1 8.3 6.09 6.84 6.12C4.96 6.15 3.22 7.22 2.26 8.89C0.28 12.33 1.76 17.4 3.66 20.16C4.61 21.52 5.72 23.04 7.17 22.98C8.59 22.92 9.13 22.07 10.84 22.07C12.54 22.07 13.04 22.98 14.52 22.94C16.03 22.92 16.99 21.58 17.91 20.21C19 18.63 19.44 17.08 19.46 17C19.42 16.98 16.55 15.88 16.52 12.68ZM13.71 4.24C14.48 3.3 15.01 2.01 14.86 0.7C13.74 0.75 12.35 1.45 11.55 2.38C10.85 3.19 10.22 4.51 10.39 5.79C11.65 5.89 12.93 5.17 13.71 4.24Z" />
        </svg>
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-semibold tracking-tight opacity-85 sm:text-[11px]">
            Download on the
          </span>
          <span className="font-display text-sm font-extrabold tracking-tight sm:text-base">
            App Store
          </span>
        </span>
      </motion.a>
    </div>
  );
}
