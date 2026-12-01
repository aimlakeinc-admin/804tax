import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Disclaimer | 804 Tax",
  description: "Professional and informational disclaimers for 804tax.ca.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <PageShell
      title="Disclaimer"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Disclaimer", href: "/disclaimer" },
      ]}
    >
      <div className="prose-limit space-y-4 text-sm">
        <p>
          Content on this website is provided for general information. Tax rules
          change frequently; verify rates, deadlines, and eligibility on official
          Government of Canada and Ontario sources.
        </p>
        <p>
          No outcome is guaranteed. Past results do not predict future refunds or
          savings.
        </p>
        <p>
          Credentials such as CPA designations, SOC 2, or CRA certification are
          mentioned only when documented and authorized.
        </p>
      </div>
    </PageShell>
  );
}