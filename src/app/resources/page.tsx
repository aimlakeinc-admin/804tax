import Link from "next/link";
import {
  articles,
  articlesByCategory,
  categoryLabels,
  categoryOrder,
} from "@/config/resources";
import { PageShell } from "@/components/layout/PageShell";
import { ConsultationRail } from "@/components/content/ConsultationRail";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatArticleDate } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Tax Resources & Guides | 804 Tax",
  description:
    "Canadian tax articles for Toronto and the GTA: personal filing, GST/HST, payroll, incorporation, deductions, and CRA notices—with review dates and official links.",
  path: "/resources",
});

export default function ResourcesPage() {
  const groups = articlesByCategory();

  return (
    <PageShell
      eyebrow="Knowledge centre"
      title="Tax & accounting resources"
      description="Original guides with answer-first summaries, review dates, and links to Canada.ca. Use them to prepare—then book a consultation for your numbers."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resources", href: "/resources" },
      ]}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div>
          <nav aria-label="Article categories" className="border-b border-border pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              {articles.length} guides across {categoryOrder.length} topics
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {groups.map((group) => (
                <li key={group.category}>
                  <a href={`#${group.category}`} className="text-primary hover:underline">
                    {categoryLabels[group.category]}
                    <span className="text-muted"> ({group.articles.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-12 space-y-16">
            {groups.map((group) => (
              <section key={group.category} id={group.category}>
                <h2 className="text-2xl font-semibold text-foreground">
                  {categoryLabels[group.category]}
                </h2>
                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {group.articles.map((article) => (
                    <li key={article.slug} className="py-5">
                      <p className="text-xs text-muted">
                        {formatArticleDate(article.reviewedAt ?? article.publishedAt)}
                      </p>
                      <Link
                        href={`/resources/${article.slug}`}
                        className="mt-1 block text-lg font-semibold text-foreground hover:text-primary"
                      >
                        {article.title}
                      </Link>
                      <p className="mt-2 max-w-2xl text-sm text-muted">{article.summary}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ConsultationRail
            title="Need this applied to your return?"
            description="Articles stay general on purpose. Bring slips, notices, or a year of books and we will map the next filing."
          />
        </div>
      </div>
    </PageShell>
  );
}
