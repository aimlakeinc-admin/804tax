import Link from "next/link";
import {
  Shield,
  Users,
  Lock,
  Building2,
  CalendarClock,
} from "lucide-react";
import { business, publishedLocations } from "@/config/business";
import { homeIndustries } from "@/config/industries";
import { audienceSelectorOptions } from "@/config/navigation";
import { pricingCategories } from "@/config/pricing";
import { featuredArticles } from "@/config/resources";
import { homeServiceCards, serviceBySlug, services } from "@/config/services";
import { homeFaqs } from "@/config/home-faqs";
import { tools } from "@/config/tools";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AudienceSelector } from "@/components/home/AudienceSelector";
import { WhyUsVisual } from "@/components/home/WhyUsVisual";
import { PricingAccordion } from "@/components/home/PricingAccordion";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { HoverLift } from "@/components/motion/HoverLift";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export { HeroMotion as HeroSection } from "@/components/home/HeroMotion";
export { CtaMotion as CtaSection } from "@/components/home/CtaMotion";

const trustItems = [
  {
    icon: Shield,
    title: "Canadian tax expertise",
    copy: "Federal and Ontario compliance for individuals and corporations.",
  },
  {
    icon: Users,
    title: "Personalized solutions",
    copy: "Services shaped around your employment, business, and family situation.",
  },
  {
    icon: Lock,
    title: "Confidential handling",
    copy: "Your financial information is managed with professional care.",
  },
  {
    icon: Building2,
    title: "Individual & business",
    copy: "T1, T2, bookkeeping, payroll, and advisory under one team.",
  },
  {
    icon: CalendarClock,
    title: "Year-round support",
    copy: "Engagements available beyond the April filing rush.",
  },
];

export function TrustSection() {
  return (
    <section className="border-b border-border bg-white">
      <Container className="section-padding">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map(({ icon: Icon, title, copy }) => (
            <li
              key={title}
              className="flex gap-4 rounded-lg border border-border bg-background p-5"
            >
              <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-semibold text-foreground">{title}</p>
                <p className="mt-1 text-sm text-muted">{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="border-b border-border">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Start here"
          title="Find the right service"
          description="Tell us who you are and we will highlight services that typically fit your situation."
        />
        <div className="mt-10">
          <AudienceSelector options={audienceSelectorOptions} />
        </div>
      </Container>
    </section>
  );
}

export function ServicesGridSection() {
  return (
    <section className="border-b border-border bg-secondary/40">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Services"
          title="Comprehensive tax and accounting"
          description="Dedicated landing pages for every core service—structured for clarity and search visibility."
        />
        <Stagger as="div" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeServiceCards.map((slug) => {
            const service = serviceBySlug(slug);
            if (!service) return null;
            return (
              <StaggerItem key={slug} as="div" className="h-full">
              <HoverLift
                href={`/services/${slug}`}
                className="group h-full rounded-lg border border-border bg-white p-6 transition-colors hover:border-primary/30"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {service.category}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary">
                  {service.title}
                </p>
                <p className="mt-2 text-sm text-muted">{service.shortDescription}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-primary">
                  Learn more →
                </span>
              </HoverLift>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="border-b border-border">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Industries"
          title="Solutions by sector"
          description="Sector-focused tax and accounting support for common client profiles across the GTA."
        />
        <IndustryGrid />
        <Button href="/industries" variant="ghost" className="mt-6 px-0">
          Browse industries
        </Button>
      </Container>
    </section>
  );
}

function IndustryGrid() {
  return (
    <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {homeIndustries.map((industry) => (
        <li key={industry.slug}>
          <HoverLift
            href={industry.href}
            className="rounded-lg border border-border bg-white px-4 py-3 text-sm font-medium hover:border-primary/40 hover:bg-secondary/50"
          >
            <span className="flex items-center justify-between gap-2">
              {industry.title}
              <span className="text-primary">→</span>
            </span>
          </HoverLift>
        </li>
      ))}
    </ul>
  );
}

export function WhyUsSection() {
  return (
    <section className="border-b border-border bg-primary-dark text-white">
      <Container className="section-padding grid items-center gap-12 lg:grid-cols-2">
        <WhyUsVisual />
        <div>
          <SectionHeading
            eyebrow="Why 804 Tax"
            title="Clarity you can build on"
            description="We prioritize accurate filings, accessible explanations, and relationships that extend beyond a single tax season."
            dark
          />
          <ul className="mt-8 space-y-4 text-sm leading-relaxed text-white/85">
            <li>
              <strong className="text-white">Accuracy first.</strong> Returns and
              statements prepared with methodical review.
            </li>
            <li>
              <strong className="text-white">Accessible guidance.</strong> Plain
              language explanations for complex tax topics.
            </li>
            <li>
              <strong className="text-white">Personalized service.</strong> Advice
              aligned with your structure—employee, sole proprietor, or corporation.
            </li>
            <li>
              <strong className="text-white">Long-term partnership.</strong> Bookkeeping,
              payroll, and planning alongside annual filings.
            </li>
          </ul>
          <div className="mt-8">
            <Button href="/about" variant="inverse">
              About our firm
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

const processSteps = [
  "Book a consultation",
  "Discuss your financial needs",
  "Prepare and review your documents",
  "Complete your filing or accounting service",
];

export function ProcessSection() {
  return (
    <section className="border-b border-border">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Process"
          title="A straightforward path"
          description="Four clear steps from first call to completed service."
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step} className="rounded-lg border border-border bg-white p-6">
              <p className="text-3xl font-semibold text-primary/30">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-semibold text-foreground">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="border-b border-border bg-white" id="pricing">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Pricing"
          title="Transparent engagement"
          description="Starting points for common engagements—final fees depend on complexity. Contact us for a quote tailored to your situation."
        />
        <div className="mt-8">
          <PricingAccordion categories={pricingCategories} />
        </div>
      </Container>
    </section>
  );
}

export function ResourcesSection() {
  const featuredTools = tools.slice(0, 4);
  const highlightedArticles = featuredArticles;

  return (
    <section className="border-b border-border pattern-grid">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="Resources"
          title="Tools, guides, and deadlines"
          description="Practical resources for individuals and small businesses. Calculators produce estimates—not advice."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">Tax tools</h3>
            <ul className="mt-4 space-y-2">
              {featuredTools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="text-sm font-medium text-primary hover:underline">
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/tools" variant="ghost" className="mt-4 px-0">
              Browse all tools
            </Button>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Knowledge centre</h3>
            <ul className="mt-4 space-y-2">
              {highlightedArticles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/resources" variant="ghost" className="mt-4 px-0">
              View articles
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="border-b border-border bg-secondary/30">
      <Container className="section-padding text-center">
        <AnimatedHeading
          align="center"
          eyebrow="Testimonials"
          title="Client stories"
          description="Authentic reviews will appear here after client approval. We do not display fabricated ratings."
        />
        <p className="mx-auto mt-8 max-w-xl rounded-lg border border-dashed border-border bg-white px-6 py-10 text-sm text-muted">
          Approved Google reviews and written testimonials can be integrated once
          verified. Connect your Google Business Profile during launch.
        </p>
      </Container>
    </section>
  );
}

export function LocationSection() {
  const locations = publishedLocations();
  const primary = locations.find((l) => l.isPrimary) ?? locations[0];

  return (
    <section className="border-b border-border">
      <Container className="section-padding grid gap-10 lg:grid-cols-2">
        <LocationCopy primary={primary} />
        <LocationMap primary={primary} />
      </Container>
    </section>
  );
}

function LocationCopy({
  primary,
}: {
  primary: ReturnType<typeof publishedLocations>[number] | undefined;
}) {
  if (!primary) return null;
  return (
    <div>
      <SectionHeading
        eyebrow="Visit us"
        title={primary.name}
        description={`${business.hours.label} · ${business.hours.detail}. ${business.hours.note}`}
      />
      <p className="mt-6 text-sm leading-relaxed text-muted">{primary.formatted}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          href={`https://www.google.com/maps/search/?api=1&query=${primary.mapsQuery}`}
          variant="outline"
        >
          Get directions
        </Button>
        <Button href={`tel:${business.phoneTel}`} variant="ghost">
          {business.phone}
        </Button>
      </div>
      {primary.parkingNote ? (
        <p className="mt-4 text-xs text-muted">{primary.parkingNote}</p>
      ) : null}
    </div>
  );
}

function LocationMap({
  primary,
}: {
  primary: ReturnType<typeof publishedLocations>[number] | undefined;
}) {
  if (!primary) return null;
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <iframe
        title={`Map for ${primary.name}`}
        className="h-80 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(primary.formatted)}&z=14&output=embed`}
      />
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="border-b border-border">
      <Container className="section-padding">
        <AnimatedHeading
          eyebrow="FAQ"
          title="Common questions"
          description="Straight answers to topics clients ask about most often."
        />
        <div className="mt-8">
          <FaqAccordion items={homeFaqs} />
        </div>
        <Button href="/faq" variant="ghost" className="mt-6 px-0">
          View all FAQs
        </Button>
      </Container>
    </section>
  );
}

export function servicesLinkCount() {
  return services.length;
}