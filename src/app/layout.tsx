import type { Metadata } from "next";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/600.css";
import { CookieBanner } from "@/components/CookieBanner";
import { ScrollControls } from "@/components/ScrollControls";
import "./globals.css";

export const metadata: Metadata = {
  title: "Twale — Send it. Pay when it lands.",
  description:
    "Nigerian package delivery for people who sell on Instagram, WhatsApp, or from a shop. Your money stays safe until your package arrives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased selection:bg-accent selection:text-ink"
      >
        <ScrollControls />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
