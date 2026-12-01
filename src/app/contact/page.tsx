import { business, publishedLocations } from "@/config/business";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Contact 804 Tax | Toronto Tax Accountant",
  description:
    "Contact 804 Tax & Accounting Inc. by phone, email, or appointment request.",
  path: "/contact",
});

export default function ContactPage() {
  const locations = publishedLocations();

  return (
    <PageShell
      eyebrow="Contact"
      title="We’re here to help"
      description="Reach our team by phone or email, or send an appointment request."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact" },
      ]}
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-sm text-muted">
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
          <p>
            <strong className="text-foreground">Hours:</strong> {business.hours.label} ·{" "}
            {business.hours.detail}
          </p>
          {locations.map((loc) => (
            <p key={loc.id}>
              <strong className="text-foreground">{loc.name}:</strong> {loc.formatted}
            </p>
          ))}
        </div>
        <ConsultationForm compact />
      </div>
    </PageShell>
  );
}