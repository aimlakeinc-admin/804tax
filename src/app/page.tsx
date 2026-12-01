import {
  HeroSection,
  TrustSection,
  AudienceSection,
  ServicesGridSection,
  IndustriesSection,
  WhyUsSection,
  ProcessSection,
  PricingSection,
  LocationSection,
  FaqSection,
  CtaSection,
} from "@/components/home/HomeSections";
import { homeFaqs } from "@/config/home-faqs";
import { FaqPageJsonLd } from "@/lib/seo/json-ld";

export default function HomePage() {
  return (
    <>
      <FaqPageJsonLd faqs={homeFaqs} />
      <HeroSection />
      <TrustSection />
      <AudienceSection />
      <ServicesGridSection />
      <IndustriesSection />
      <WhyUsSection />
      <ProcessSection />
      <PricingSection />
      <LocationSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}