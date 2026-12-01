import Link from "next/link";
import { services } from "@/config/services";
import { categoryLabels } from "@/config/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Tax & Accounting Services Toronto | 804 Tax",
  description:
    "Personal tax, corporate tax, bookkeeping, payroll, incorporation, and advisory services in Toronto and the GTA.",
  path: "/services",
});

export default function ServicesIndexPage() {
  const byCategory = services.reduce(
    (acc, service) => {
      acc[service.category] = acc[service.category] ?? [];
      acc[service.category].push(service);
      return acc;
    },
    {} as Record<string, typeof services>,
  );

  return (
    <PageShell
      eyebrow="Services"
      title="Tax, accounting, and advisory"
      description="Dedicated service pages for every core offering—structured for search visibility and clear conversion paths."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
      ]}
    >
      <div className="space-y-12">
        {Object.entries(byCategory).map(([category, list]) => (
          <section key={category}>
            <h2 className="text-xl font-semibold">
              {categoryLabels[category as keyof typeof categoryLabels]}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((service) => (
                <li key={service.slug} data-gsap-reveal>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block rounded-xl border border-border bg-white p-4 transition-shadow hover:border-primary/40 hover:shadow-md"
                  >
                    <p className="font-semibold">{service.title}</p>
                    <p className="mt-1 text-sm text-muted">{service.shortDescription}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}