import { notFound } from "next/navigation";
import { business, locations } from "@/config/business";
import { Button } from "@/components/ui/Button";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) return {};
  return buildMetadata({
    title: `${location.name} | 804 Tax & Accounting`,
    description: `Visit 804 Tax at ${location.formatted}. Tax and accounting services in ${location.address.city}.`,
    path: `/locations/${slug}`,
    noIndex: !location.clientVerified,
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Locations", href: "/locations" },
    { name: location.name, href: `/locations/${slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      {location.clientVerified ? <LocalBusinessJsonLd location={location} /> : null}
      <PageShell
        eyebrow="Location"
        title={location.name}
        description={location.formatted}
        breadcrumbs={breadcrumbs}
      >
        {!location.clientVerified ? (
          <p className="mb-8 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3 text-sm">
            This address is listed on prior materials but requires client
            confirmation before local SEO and structured data publication.
          </p>
        ) : null}
        <LocationDetail location={location} />
      </PageShell>
    </>
  );
}

function LocationDetail({
  location,
}: {
  location: (typeof locations)[number];
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <LocationInfo location={location} />
      <iframe
        title={`Map — ${location.name}`}
        className="h-80 w-full rounded-2xl border border-border"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(location.formatted)}&z=14&output=embed`}
      />
    </div>
  );
}

function LocationInfo({
  location,
}: {
  location: (typeof locations)[number];
}) {
  return (
    <div className="space-y-4 text-sm text-muted">
      <p>
        <strong className="text-foreground">Hours:</strong> {business.hours.label} ·{" "}
        {business.hours.detail}
      </p>
      <p>
        <strong className="text-foreground">Phone:</strong>{" "}
        <a href={`tel:${business.phoneTel}`} className="text-primary">
          {business.phone}
        </a>
      </p>
      <p>
        <strong className="text-foreground">Email:</strong>{" "}
        <a href={`mailto:${business.email}`} className="text-primary">
          {business.email}
        </a>
      </p>
      {location.parkingNote ? <p>{location.parkingNote}</p> : null}
      <div className="flex flex-wrap gap-3 pt-2">
        <Button
          href={`https://www.google.com/maps/search/?api=1&query=${location.mapsQuery}`}
        >
          Get directions
        </Button>
        <Button href="/book-consultation" variant="outline">
          Book appointment
        </Button>
      </div>
    </div>
  );
}