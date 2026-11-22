import { CTA } from "@/components/CTA";
import { CurrencySection } from "@/components/CurrencySection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PaymentsSection } from "@/components/PaymentsSection";
import { Pricing } from "@/components/Pricing";
import { SecuritySection } from "@/components/SecuritySection";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Stats />
        <CurrencySection />
        <PaymentsSection />
        <SecuritySection />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
