import { AppShowcase } from "@/components/AppShowcase";
import { CoveredMarquee } from "@/components/CoveredMarquee";
import { CustomerPrivacyFlip } from "@/components/CustomerPrivacyFlip";
import { FinalCall } from "@/components/FinalCall";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LandmarksSection } from "@/components/LandmarksSection";
import { MoneyLockDemo } from "@/components/MoneyLockDemo";
import { Navbar } from "@/components/Navbar";
import { QuestionsAccordion } from "@/components/QuestionsAccordion";
import { VerifiedDrivers } from "@/components/VerifiedDrivers";
import { WhereWeGo } from "@/components/WhereWeGo";
import { WhoItsFor } from "@/components/WhoItsFor";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <WhoItsFor />
        <HowItWorks />
        <CoveredMarquee />
        <AppShowcase />
        <MoneyLockDemo />
        <CustomerPrivacyFlip />
        <LandmarksSection />
        <WhereWeGo />
        <VerifiedDrivers />
        <QuestionsAccordion />
        <FinalCall />
      </main>
      <Footer />
    </>
  );
}
