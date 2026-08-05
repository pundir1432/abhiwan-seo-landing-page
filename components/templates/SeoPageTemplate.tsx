"use client";

import React from "react";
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
import ScrollReveal from "@/components/common/ScrollReveal";
import NotFound from "@/app/not-found";
import { SeoPageData } from "@/lib/getSeoPage";

interface SeoPageTemplateProps {
  data: SeoPageData;
}

export default function SeoPageTemplate({ data }: SeoPageTemplateProps) {
  if (!data || !data.hero) {
    return <NotFound />;
  }
  return (
    <main className="min-h-screen bg-dark text-light d-flex flex-column">
      <Header />

      <HeroBanner data={data.hero} />

      <ScrollReveal>
        <BrandLogos items={data.brandLogos} />
      </ScrollReveal>

      <ScrollReveal>
        <DigitalShift data={data.digitalShift} />
      </ScrollReveal>

      <ScrollReveal>
        <WhyItMatters data={data.whyItMatters} />
      </ScrollReveal>

      <ScrollReveal>
        <HowWeBuildIt data={data.howWeBuildIt} />
      </ScrollReveal>

      <div className="d-none d-md-block">
        <ScrollReveal>
          <TheImpact data={data.theImpact} />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <WhyChooseAbhiwan data={data.whyChooseAbhiwan} />
      </ScrollReveal>

      <ScrollReveal>
        <SelectedWork />
      </ScrollReveal>

      <div className="d-none d-md-block">
        <ScrollReveal>
          <ClientVoices items={data.testimonials} />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <BuildTogether />
      </ScrollReveal>

      <ScrollReveal>
        <FaqSection items={data.faqs} />
      </ScrollReveal>

      <Footer />
    </main>
  );
}
