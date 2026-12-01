import { notFound } from "next/navigation";
import Link from "next/link";
import { tools, toolBySlug } from "@/config/tools";
import { serviceBySlug } from "@/config/services";
import { articleBySlug } from "@/config/resources";
import { PageShell } from "@/components/layout/PageShell";
import { ConsultationRail } from "@/components/content/ConsultationRail";
import { ToolCalculator } from "@/components/tools/ToolCalculator";
import { buildMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  return buildMetadata({
    title: tool.metaTitle,
    description: tool.metaDescription,
    path: `/tools/${slug}`,
  });
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: tool.title, href: `/tools/${slug}` },
  ];

  const relatedService = tool.relatedService
    ? serviceBySlug(tool.relatedService)
    : undefined;
  const relatedArticle = tool.relatedArticle
    ? articleBySlug(tool.relatedArticle)
    : undefined;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <PageShell
        eyebrow="Tax tool"
        title={tool.title}
        description={tool.description}
        breadcrumbs={breadcrumbs}
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
          <div>
            <p className="mb-6 border border-border bg-secondary/30 px-4 py-3 text-xs text-muted">
              {tool.disclaimer} Tax year 2026 rates where the estimator uses brackets
              or payroll constants. Results are not a filing position.
            </p>
            <ToolCalculator tool={tool} />
            <p className="mt-8 text-sm text-muted">
              When the estimate raises questions—credits, GST/HST, payroll, or a T2
              year-end—book a consultation rather than relying on the calculator alone.
            </p>
          </div>
          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <ConsultationRail
              title="Turn this estimate into a filing plan"
              description="We review your slips, books, or payroll setup and tell you what the calculator cannot."
            />
            {relatedService ? (
              <p className="border border-border bg-white px-5 py-4 text-sm">
                Related service:{" "}
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="font-medium text-primary hover:underline"
                >
                  {relatedService.title}
                </Link>
              </p>
            ) : null}
            {relatedArticle ? (
              <p className="border border-border bg-white px-5 py-4 text-sm">
                Related guide:{" "}
                <Link
                  href={`/resources/${relatedArticle.slug}`}
                  className="font-medium text-primary hover:underline"
                >
                  {relatedArticle.title}
                </Link>
              </p>
            ) : null}
          </div>
        </div>
      </PageShell>
    </>
  );
}
