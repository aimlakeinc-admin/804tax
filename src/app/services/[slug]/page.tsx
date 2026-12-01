import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryLabels } from "@/config/navigation";
import { services, serviceBySlug } from "@/config/services";
import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  BreadcrumbJsonLd,
  FaqPageJsonLd,
  ServiceJsonLd,
} from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${slug}` },
  ];

  const faqs = service.faqs ?? [];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ServiceJsonLd
        name={service.title}
        description={service.shortDescription}
        url={`${business.domain}/services/${slug}`}
      />
      {faqs.length ? <FaqPageJsonLd faqs={faqs} /> : null}
      <PageShell
        eyebrow={categoryLabels[service.category]}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={breadcrumbs}
      >
        <div className="grid gap-12 lg:grid-cols-3">
          <article className="prose-limit lg:col-span-2 space-y-4">
            {service.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <h2 className="pt-4 text-xl font-semibold text-foreground">
              How we help
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-muted">
              {service.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <aside className="h-fit rounded-2xl border border-border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-primary">Get started</p>
            <p className="mt-2 text-sm text-muted">
              Discuss scope, documents, and timeline with our team.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Button href="/book-consultation">Book a Consultation</Button>
              <Button href={`tel:${business.phoneTel}`} variant="outline">
                Call {business.phone}
              </Button>
            </div>
          </aside>
        </div>
        {faqs.length ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
            <dl className="mt-6 space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold">{faq.question}</dt>
                  <dd className="mt-2 text-sm text-muted">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        <p className="mt-12 text-sm">
          <Link href="/services" className="text-primary font-medium hover:underline">
            ← All services
          </Link>
        </p>
      </PageShell>
    </>
  );
}