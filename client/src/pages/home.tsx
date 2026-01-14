import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TrustStrip from "@/components/landing/TrustStrip";
import HowItWorks from "@/components/landing/HowItWorks";
import DecisionSimulator from "@/components/landing/DecisionSimulator";
import ChartSection from "@/components/landing/ChartSection";
import Packages from "@/components/landing/Packages";
import RenewalSection from "@/components/landing/RenewalSection";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FooterCTA from "@/components/landing/FooterCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <DecisionSimulator />
      <ChartSection />
      <Packages />
      <RenewalSection />
      <Testimonials />
      <FAQ />
      <FooterCTA />
    </main>
  );
}
