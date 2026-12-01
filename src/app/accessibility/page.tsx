import { business } from "@/config/business";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Accessibility Statement | 804 Tax",
  description: "Accessibility commitment for 804tax.ca.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <PageShell
      title="Accessibility"
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Accessibility", href: "/accessibility" },
      ]}
    >
      <div className="prose-limit space-y-4 text-sm">
        <p>
          We target WCAG 2.2 Level AA for public pages—keyboard navigation, visible
          focus, sufficient contrast, semantic headings, and form labels.
        </p>
        <p>
          Animations respect <code>prefers-reduced-motion</code>. If you encounter a
          barrier, contact{" "}
          <a href={`mailto:${business.email}`} className="text-primary">
            {business.email}
          </a>{" "}
          with the page URL and description.
        </p>
      </div>
    </PageShell>
  );
}