import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatStrip from "@/components/StatStrip";
import Work from "@/components/Work";
import Compare from "@/components/Compare";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatStrip />
        <Work />
        <Compare />
        <Process />
        <Pricing />
        <Faq />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
