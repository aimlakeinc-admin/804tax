import { notFound } from "next/navigation";
import Link from "next/link";
import {
  articles,
  articleBySlug,
  categoryLabels,
} from "@/config/resources";
import { serviceBySlug } from "@/config/services";
import { toolBySlug } from "@/config/tools";
import { PageShell } from "@/components/layout/PageShell";
import { ConsultationRail } from "@/components/content/ConsultationRail";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
  FaqPageJsonLd,
} from "@/lib/seo/json-ld";
import { formatArticleDate, headingId } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  const metadata = buildMetadata({
    title: `${article.title} | 804 Tax Resources`,
    description: article.metaDescription,
    path: `/resources/${slug}`,
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.reviewedAt ?? article.publishedAt,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Resources", href: "/resources" },
    { name: article.title, href: `/resources/${slug}` },
  ];

  const relatedServices = (article.relatedServices ?? [])
    .map((serviceSlug) => serviceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const relatedTools = (article.relatedTools ?? [])
    .map((toolSlug) => toolBySlug(toolSlug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));
  const relatedArticles = (article.relatedArticles ?? [])
    .map((articleSlug) => articleBySlug(articleSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const faqs = article.faqs ?? [];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ArticleJsonLd article={article} />
      {faqs.length ? <FaqPageJsonLd faqs={faqs} /> : null}
      <PageShell
        eyebrow={categoryLabels[article.category]}
        title={article.title}
        description={article.summary}
        breadcrumbs={breadcrumbs}
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
          <div>
            <p className="text-xs text-muted">
              Published {formatArticleDate(article.publishedAt)}
              {article.reviewedAt
                ? ` · Reviewed ${formatArticleDate(article.reviewedAt)}${
                    article.reviewer ? ` by ${article.reviewer}` : ""
                  }`
                : " · Pending professional review"}
            </p>

            {article.keyFacts?.length ? (
              <section className="mt-8 border-l-2 border-primary bg-secondary/40 px-5 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  In brief
                </p>
                <ul className="mt-3 space-y-2 text-sm text-foreground">
                  {article.keyFacts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <nav aria-label="On this page" className="mt-8 border-b border-border pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                On this page
              </p>
              <ol className="mt-3 space-y-1 text-sm">
                {article.sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${headingId(section.heading)}`}
                      className="text-primary hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="prose-limit mt-8 space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading} id={headingId(section.heading)}>
                  <h2 className="text-xl font-semibold text-foreground">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="mt-3">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </article>

            {faqs.length ? (
              <section className="mt-12 border-t border-border pt-10">
                <h2 className="text-xl font-semibold text-foreground">
                  Questions we hear
                </h2>
                <dl className="mt-6 space-y-6">
                  {faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="font-semibold text-foreground">{faq.question}</dt>
                      <dd className="mt-2 text-sm text-muted">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {article.craLinks?.length ? (
              <aside className="mt-10 border border-border bg-white px-5 py-5 text-sm">
                <p className="font-semibold text-foreground">Official CRA resources</p>
                <p className="mt-1 text-xs text-muted">
                  Confirm rates, thresholds, and dates on Canada.ca before you file.
                </p>
                <ul className="mt-3 space-y-1">
                  {article.craLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-primary hover:underline"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            {relatedArticles.length ? (
              <section className="mt-12">
                <h2 className="text-xl font-semibold text-foreground">Keep reading</h2>
                <ul className="mt-4 space-y-3">
                  {relatedArticles.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/resources/${item.slug}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-1 text-sm text-muted">{item.summary}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <p className="mt-10 text-sm text-muted">
              This article is general information, not personalized tax advice. Rules
              change—use the CRA links above as the source of record.
            </p>
            <Link
              href="/resources"
              className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              ← All articles
            </Link>
          </div>

          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <ConsultationRail />
            {relatedServices.length ? (
              <RelatedList
                title="Related services"
                items={relatedServices.map((service) => ({
                  href: `/services/${service.slug}`,
                  label: service.title,
                }))}
              />
            ) : null}
            {relatedTools.length ? (
              <RelatedList
                title="Related tools"
                items={relatedTools.map((tool) => ({
                  href: `/tools/${tool.slug}`,
                  label: tool.title,
                }))}
              />
            ) : null}
          </div>
        </div>
      </PageShell>
    </>
  );
}

function RelatedList({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <section className="border border-border bg-white px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        {title}
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="font-medium text-primary hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
