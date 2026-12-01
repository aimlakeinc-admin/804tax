import { notFound } from "next/navigation";
import Link from "next/link";
import { industries, industryBySlug } from "@/config/industries";
import { serviceBySlug } from "@/config/services";
import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${slug}`,
    noIndex: !industry.clientVerifiedExpertise,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
    { name: industry.title, href: `/industries/${slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      {industry.clientVerifiedExpertise ? (
        <ServiceJsonLd
          name={industry.title}
          description={industry.metaDescription}
          url={`${business.domain}/industries/${slug}`}
        />
      ) : null}
      <PageShell
        eyebrow="Industry"
        title={industry.title}
        description={industry.intro}
        breadcrumbs={breadcrumbs}
      >
        {!industry.clientVerifiedExpertise ? (
          <p className="mb-8 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3 text-sm">
            Industry positioning requires client verification before emphasizing
            this vertical in campaigns.
          </p>
        ) : null}
        <div className="grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="text-lg font-semibold">Common challenges</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {industry.painPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold">Related services</h2>
            <ul className="mt-4 space-y-2">
              {industry.services.map((slug) => {
                const service = serviceBySlug(slug);
                if (!service) return null;
                return (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="text-primary font-medium hover:underline">
                      {service.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Button href="/book-consultation" className="mt-6">
              Book a Consultation
            </Button>
            <p className="mt-4 text-xs text-muted">
              Serving {business.serviceAreas.join(", ")}.
            </p>
          </section>
        </div>
      </PageShell>
    </>
  );
}