import type { Metadata } from "next";
import { DemoProvider } from "@/components/demo/DemoContext";
import { DemoTopBar } from "@/components/demo/DemoTopBar";

export const metadata: Metadata = {
  title: "Twale App Demo — Interactive Walkthrough",
  description: "Interactive front-end demo of the Twale delivery app.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DemoProvider>
      <div className="min-h-screen bg-paper text-ink">
        <DemoTopBar />
        {children}
      </div>
    </DemoProvider>
  );
}
