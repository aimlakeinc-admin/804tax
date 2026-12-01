import Link from "next/link";
import { industries, publishedIndustries } from "@/config/industries";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata = buildMetadata({
  title: "Industries We Serve | 804 Tax Toronto",
  description:
    "Industry-focused tax and accounting guidance for small businesses, contractors, and operators across Toronto and the GTA.",
  path: "/industries",
});

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Industries", href: "/industries" },
];

export default function IndustriesIndexPage() {
  const published = publishedIndustries();
  const pending = industries.filter((i) => !i.clientVerifiedExpertise);

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <PageShell
        eyebrow="Industries"
        title="Solutions by sector"
        description="Dedicated pages for client profiles we support in the Greater Toronto Area. Unverified verticals remain available for preview but are excluded from search indexing."
        breadcrumbs={breadcrumbs}
      >
        <section>
          <h2 className="text-lg font-semibold">Featured industries</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {published.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="block rounded-2xl border border-border bg-white p-5 hover:border-primary/40"
                >
                  <p className="font-semibold">{industry.title}</p>
                  <p className="mt-2 text-sm text-muted">{industry.intro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {pending.length ? (
          <section className="mt-12">
            <h2 className="text-lg font-semibold">Additional profiles</h2>
            <p className="mt-2 text-sm text-muted">
              These pages are published with <code className="text-xs">noindex</code> until sector expertise
              is verified with the client.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {pending.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="rounded-lg border border-dashed border-border px-3 py-1.5 text-sm hover:border-primary/40"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </PageShell>
    </>
  );
}