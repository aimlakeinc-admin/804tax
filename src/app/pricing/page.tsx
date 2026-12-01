import { pricingCategories, pricingRequiresClientApproval } from "@/config/pricing";
import { PricingAccordion } from "@/components/home/PricingAccordion";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Pricing | 804 Tax & Accounting",
  description:
    "Transparent pricing structure for personal tax, corporate tax, incorporation, and bookkeeping—pending client-approved fee publication.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Engagement pricing"
      description="Fees depend on complexity. Final published amounts require approval from 804 Tax management."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Pricing", href: "/pricing" },
      ]}
    >
      {pricingRequiresClientApproval ? (
        <p className="mb-6 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm">
          Placeholder values are shown until the client confirms rates for production.
        </p>
      ) : null}
      <PricingAccordion categories={pricingCategories} />
      <Button href="/book-consultation" className="mt-8">
        Request a quote
      </Button>
    </PageShell>
  );
}