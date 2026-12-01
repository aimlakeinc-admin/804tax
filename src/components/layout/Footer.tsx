import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { business, copyrightYear, publishedLocations } from "@/config/business";
import { footerResourceLinks, footerServiceLinks } from "@/config/navigation";
import { Container } from "@/components/ui/Container";
import { SiteLogo } from "@/components/ui/SiteLogo";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];


const legal = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-of-service" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Accessibility", href: "/accessibility" },
];

const linkClass =
  "inline-flex items-center text-sm text-white/65 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-primary-dark";

export function Footer() {
  const [primaryLocation] = publishedLocations();

  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              Professional tax support
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Get clarity on your taxes and finances.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Speak with our team about personal tax, corporate filings,
              bookkeeping, or year-round advisory support.
            </p>
          </div>
          <Link
            href="/book-consultation"
            className="group inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-primary-dark"
          >
            Book a consultation
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr] lg:gap-8 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-1 lg:pr-10">
            <Link
              href="/"
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label={`${business.brandName} home`}
            >
              <SiteLogo variant="footer" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
              Trusted tax, accounting, and advisory support for individuals and
              businesses across Toronto and the Greater Toronto Area.
            </p>

            <address className="mt-6 flex flex-col items-start gap-3 not-italic">
              <a href={`tel:${business.phoneTel}`} className={`${linkClass} gap-3`}>
                <Phone className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                {business.phone}
              </a>
              <a href={`mailto:${business.email}`} className={`${linkClass} gap-3`}>
                <Mail className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                {business.email}
              </a>
              {primaryLocation ? (
                <Link
                  href={`/locations/${primaryLocation.slug}`}
                  className={`${linkClass} gap-3 leading-6`}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                  <span>
                    {primaryLocation.address.street}
                    {primaryLocation.address.suite
                      ? `, ${primaryLocation.address.suite}`
                      : ""}
                    <br />
                    {primaryLocation.address.city}, {primaryLocation.address.province}{" "}
                    {primaryLocation.address.postalCode}
                  </span>
                </Link>
              ) : null}
              <p className="flex items-center gap-3 text-sm text-white/65">
                <Clock3 className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                {business.hours.label}, {business.hours.detail}
              </p>
            </address>
          </div>

          <FooterLinkGroup title="Services" links={footerServiceLinks} />
          <FooterLinkGroup title="Company" links={companyLinks} />
          <FooterLinkGroup title="Resources" links={footerResourceLinks} />
        </div>
      </Container>

      <FooterLegalBar />
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={`${title} footer navigation`}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FooterLegalBar() {
  return (
    <div className="relative border-t border-white/10 bg-black/10">
      <Container className="flex flex-col gap-4 px-4 py-6 text-xs text-white/45 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <p>
            © {copyrightYear} {business.legalName}. All rights reserved.
          </p>
          <span className="hidden text-white/20 sm:inline" aria-hidden="true">
            •
          </span>
          <p>Serving Toronto and the GTA.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={business.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
            aria-label="804 Tax on Instagram"
          >
            Instagram
          </a>
        </div>
      </Container>
    </div>
  );
}
