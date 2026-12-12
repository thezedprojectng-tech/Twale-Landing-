import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Cookie Policy — Twale",
  description: "How Twale uses cookies on its website.",
};

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-paper px-4 pt-32 pb-20 text-ink sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-[0_8px_0_#0D1F1F] sm:p-10">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Cookie Policy
          </h1>
          <p className="mt-6 font-sans text-base leading-relaxed text-ink/90 sm:text-lg">
            Twale uses essential browser storage and cookies to remember your
            cookie preference and keep this site working reliably.
          </p>
          <h2 className="mt-8 font-display text-2xl font-extrabold text-ink">
            Essential storage
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
            Essential cookies and local storage remember whether you accepted
            or dismissed the cookie notice so you are not asked again on every
            visit.
          </p>
          <h2 className="mt-8 font-display text-2xl font-extrabold text-ink">
            Managing your choice
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/85">
            You can clear cookies or site data in your browser settings at any
            time. For questions, contact{" "}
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
