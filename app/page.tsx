import Header from "@/components/header/Header";
import HeroBanner from "@/components/pages/home/HeroBanner/HeroBanner";
import BrandLogos from "@/components/pages/home/BrandLogos/BrandLogos";
import DigitalShift from "@/components/pages/home/DigitalShift/DigitalShift";
import WhyItMatters from "@/components/pages/home/WhyItMatters/WhyItMatters";
import HowWeBuildIt from "@/components/pages/home/HowWeBuildIt/HowWeBuildIt";
import TheImpact from "@/components/pages/home/TheImpact/TheImpact";
import WhyChooseAbhiwan from "@/components/pages/home/WhyChooseAbhiwan/WhyChooseAbhiwan";
import SelectedWork from "@/components/pages/home/SelectedWork/SelectedWork";
import ClientVoices from "@/components/pages/home/ClientVoices/ClientVoices";
import BuildTogether from "@/components/pages/home/BuildTogether/BuildTogether";
import FaqSection from "@/components/pages/home/FaqSection/FaqSection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-light d-flex flex-column">
      {/* Header */}
      <Header />

      {/* Chapter 01: Hero Banner */}
      <HeroBanner />

      {/* Trust Brands Strip */}
      <BrandLogos />

      {/* Chapter 02: The Digital Shift */}
      <DigitalShift />

      {/* Chapter 03: Why It Matters */}
      <WhyItMatters />

      {/* Chapter 04: How We Build It */}
      <HowWeBuildIt />

      {/* Chapter 05: The Impact (Hidden on mobile) */}
      <div className="d-none d-md-block">
        <TheImpact />
      </div>

      {/* Chapter 06: Why Abhiwan */}
      <WhyChooseAbhiwan />

      {/* Chapter 07: Proof of Work (Selected Work) */}
      <SelectedWork />

      {/* Client Voices (Testimonials - Hidden on mobile) */}
      <div className="d-none d-md-block">
        <ClientVoices />
      </div>

      {/* Chapter 08: Let's Build Together (Contact) */}
      <BuildTogether />

      {/* Frequently Asked Questions (FAQS) */}
      <FaqSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
