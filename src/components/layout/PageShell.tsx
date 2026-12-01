import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageContentFade } from "@/components/motion/PageContentFade";
import { PageHeroMotion } from "@/components/motion/PageHeroMotion";

export function PageShell({
  title,
  description,
  eyebrow,
  breadcrumbs,
  children,
  darkHero = false,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: { name: string; href: string }[];
  children: React.ReactNode;
  darkHero?: boolean;
}) {
  return (
    <>
      <div
        className={
          darkHero
            ? "border-b border-border bg-primary-dark text-white"
            : "border-b border-border bg-secondary/30"
        }
      >
        <Container className="px-4 py-12 sm:px-6 lg:px-8">
          {breadcrumbs?.length ? (
            <ShellBreadcrumbs dark={darkHero} items={breadcrumbs} />
          ) : null}
          <PageHeroMotion
            title={title}
            description={description}
            eyebrow={eyebrow}
            dark={darkHero}
          />
        </Container>
      </div>
      <Container className="section-padding">
        <PageContentFade>{children}</PageContentFade>
      </Container>
    </>
  );
}

function ShellBreadcrumbs({
  items,
  dark,
}: {
  items: { name: string; href: string }[];
  dark: boolean;
}) {
  return (
    <div className={dark ? "text-white/70 [&_a]:hover:text-white" : undefined}>
      <Breadcrumbs items={items} />
    </div>
  );
}