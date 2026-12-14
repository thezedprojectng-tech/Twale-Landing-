import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t-2 border-paper/15 bg-brand px-4 py-12 text-paper sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" aria-label="Twale home" className="inline-block">
            <Image
              src="/images/twale-logo-white.png"
              alt="Twale"
              width={132}
              height={34}
              className="h-8 w-auto"
            />
          </Link>
          <p className="mt-4 font-sans text-base leading-relaxed text-paper/85">
            &ldquo;Twale&rdquo; is a Yoruba greeting of respect.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="flex flex-col gap-3 font-sans text-base">
            <p className="font-display text-sm font-extrabold text-accent">
              Explore &amp; Legal
            </p>
            <Link
              href="/demo"
              className="font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Try app demo
            </Link>
            <a
              href="https://app.twale.ng/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-paper underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Privacy Policy
            </a>
            <Link
              href="/terms"
              className="font-semibold text-paper underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="font-semibold text-paper underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Cookies
            </Link>
          </div>

          <div className="flex flex-col gap-3 font-sans text-base">
            <p className="font-display text-sm font-extrabold text-accent">
              Contact
            </p>
            <a
              href="tel:+2347074136444"
              className="font-semibold text-paper underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              +2347074136444
            </a>
            <a
              href="mailto:info@xdigitalsolutions.com"
              className="font-semibold text-paper underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              info@xdigitalsolutions.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
