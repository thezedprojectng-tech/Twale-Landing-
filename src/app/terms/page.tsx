import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Service — Twale",
  description: "Terms of Service for Twale package delivery.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-paper px-4 pt-32 pb-20 text-ink sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-[0_8px_0_#0D1F1F] sm:p-10">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-6 font-sans text-base leading-relaxed text-ink/90 sm:text-lg">
            These terms govern your use of the Twale website and package
            delivery service across Lagos, Ibadan, Abuja, and interstate
            corridors between them.
          </p>
          <h2 className="mt-8 font-display text-2xl font-extrabold text-ink">
            Booking and payment
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
            Senders enter pickup and delivery details and see the price before
            booking. Payment is held until the package arrives and delivery is
            confirmed with the collection code. A failed delivery is not paid
            for.
          </p>
          <h2 className="mt-8 font-display text-2xl font-extrabold text-ink">
            Privacy and verification
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
            Drivers are verified through NIN, BVN, liveness check, vehicle
            details, and a guarantor. Drivers never see the sender&apos;s
            business name, the customer&apos;s name, or phone number. See our{" "}
            <a
              href="https://app.twale.ng/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline underline-offset-2"
            >
              Privacy Policy
            </a>{" "}
            for full details.
          </p>
          <h2 className="mt-8 font-display text-2xl font-extrabold text-ink">
            Contact
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
            Reach us at{" "}
            <a
              href="tel:+2347074136444"
              className="font-semibold text-brand underline underline-offset-2"
            >
              +2347074136444
            </a>{" "}
            or{" "}
            <a
              href="mailto:info@xdigitalsolutions.com"
              className="font-semibold text-brand underline underline-offset-2"
            >
              info@xdigitalsolutions.com
            </a>
            .
          </p>
          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex rounded-full border-2 border-ink bg-accent px-5 py-2.5 font-display text-sm font-extrabold text-ink shadow-[0_3px_0_#0D1F1F]"
            >
              Back to home
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
