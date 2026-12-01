import Link from "next/link";
import { tools } from "@/config/tools";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Tax Calculators & Tools | 804 Tax",
  description:
    "Canadian tax calculators, checklists, and estimators for individuals and small businesses.",
  path: "/tools",
});

export default function ToolsIndexPage() {
  return (
    <PageShell
      eyebrow="Tools"
      title="Financial tools"
      description="Professionally designed calculators with clear limitations—estimates only, not tax advice."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Tools", href: "/tools" },
      ]}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={`/tools/${tool.slug}`}
              className="block rounded-2xl border border-border bg-white p-5 hover:border-primary/40"
            >
              <p className="font-semibold">{tool.title}</p>
              <p className="mt-2 text-sm text-muted">{tool.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}