import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { BentoGrid } from "@/components/landing/BentoGrid";
import { Integrations } from "@/components/landing/Integrations";
import { DownloadSection } from "@/components/landing/DownloadSection";
import { AuditOffer } from "@/components/landing/AuditOffer";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dagz-bg text-foreground selection:bg-dagz-blue/30 overflow-x-hidden">
      <Navbar />
      <Hero />
      <HowItWorks />
      <BentoGrid />
      <Integrations />
      <DownloadSection />
      <AuditOffer />
      <Footer />
    </main>
  );
}
