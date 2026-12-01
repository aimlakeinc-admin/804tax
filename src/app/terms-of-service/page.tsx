import { business } from "@/config/business";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms of Service | 804 Tax",
  description: "Website terms of use for 804tax.ca.",
  path: "/terms-of-service",
});

export default function TermsPage() {
  return (
    <PageShell
      title="Terms of Service"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Terms", href: "/terms-of-service" },
      ]}
    >
      <div className="prose-limit space-y-4 text-sm">
        <p>
          By using {business.domain}, you agree to these terms. Website content is
          informational and does not constitute personalized tax, legal, or investment
          advice.
        </p>
        <p>
          Calculators and articles produce estimates or general guidance only. Engage{" "}
          {business.legalName} directly for advice specific to your circumstances.
        </p>
        <p>
          We may update these terms; continued use constitutes acceptance of the
          revised version.
        </p>
      </div>
    </PageShell>
  );
}