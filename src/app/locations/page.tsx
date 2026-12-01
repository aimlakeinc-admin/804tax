import Link from "next/link";
import { locations } from "@/config/business";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Office Locations | 804 Tax Toronto & GTA",
  description: "804 Tax office locations and directions in the Greater Toronto Area.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <PageShell
      eyebrow="Locations"
      title="Our offices"
      description="Verified locations appear in search and maps listings. Additional addresses remain draft until confirmed."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Locations", href: "/locations" },
      ]}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {locations.map((loc) => (
          <li key={loc.id} className="rounded-2xl border border-border bg-white p-6">
            <p className="font-semibold">{loc.name}</p>
            <p className="mt-2 text-sm text-muted">{loc.formatted}</p>
            {!loc.clientVerified ? (
              <p className="mt-2 text-xs text-accent">Pending verification</p>
            ) : null}
            <Link href={`/locations/${loc.slug}`} className="mt-4 inline-block text-sm font-medium text-primary">
              Location details →
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}