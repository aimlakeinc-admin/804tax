import { business, publishedLocations } from "@/config/business";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "About 804 Tax & Accounting Inc. | Toronto",
  description:
    "Learn about 804 Tax & Accounting Inc.—personal and corporate tax, bookkeeping, and advisory in Toronto and the GTA.",
  path: "/about",
});

export default function AboutPage() {
  const locations = publishedLocations();

  return (
    <PageShell
      eyebrow="About"
      title="Built for clarity in Canadian tax"
      description={`${business.legalName} supports individuals, self-employed professionals, and owner-managed businesses with tax preparation, accounting, and advisory services.`}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
      ]}
    >
      <div className="prose-limit space-y-4">
        <p>
          We combine careful compliance work with explanations you can understand.
          Whether you need a personal T1, corporate T2, monthly bookkeeping, or
          help responding to CRA correspondence, our team focuses on accuracy and
          accessibility.
        </p>
        <p>
          With a primary office in {locations[0]?.address.city ?? "Toronto"}, we
          serve clients across Scarborough, North York, Mississauga, and the
          broader Greater Toronto Area—in person, by phone, or through virtual
          meetings.
        </p>
        <p>
          Professional designations, awards, and client counts are published only
          when verified. Ask us about credentials and experience during your
          consultation.
        </p>
      </div>
      <Button href="/book-consultation" className="mt-8">
        Book a Consultation
      </Button>
    </PageShell>
  );
}