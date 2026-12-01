"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { business } from "@/config/business";
import { primaryNav, type NavChild, type NavItem } from "@/config/navigation";
import { Button } from "@/components/ui/Button";
import { SiteLogo } from "@/components/ui/SiteLogo";
import { cn } from "@/lib/cn";
import { easeOut, springSnappy } from "@/lib/motion/easing";

const navLinkClass =
  "rounded-full px-3 py-2 text-[0.8125rem] font-medium text-foreground transition-colors hover:bg-foreground/[0.06] xl:px-3.5 xl:text-sm";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!openDesktop) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDesktop(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openDesktop]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-3.5 lg:px-6"
      initial={false}
      animate={{ y: 0 }}
      transition={springSnappy}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <div
        className={cn(
          "nav-glass relative mx-auto w-full max-w-[var(--nav-shell-max)] overflow-visible rounded-[1.25rem] transition-[background,box-shadow] duration-300 sm:rounded-[1.4rem]",
          scrolled && "nav-glass--scrolled",
        )}
      >
        <div className="flex h-14 items-center gap-3 px-3 sm:px-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-6 lg:px-5">
          <Link
            href="/"
            className="flex min-w-0 items-center justify-self-start rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
            aria-label="804 Tax home"
          >
            <motion.span
              className="block shrink-0"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <SiteLogo variant="header" priority />
            </motion.span>
          </Link>

          <nav
            className="hidden items-center justify-center gap-0.5 lg:flex"
            aria-label="Main"
          >
            {primaryNav.map((item) =>
              item.children?.length ? (
                <DesktopNavDropdown
                  key={item.label}
                  item={item}
                  open={openDesktop === item.label}
                  onOpen={() => setOpenDesktop(item.label)}
                  onClose={() => setOpenDesktop(null)}
                  reduceMotion={reduceMotion ?? false}
                />
              ) : (
                <Link key={item.label} href={item.href} className={navLinkClass}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center justify-self-end gap-2">
            <Button
              href={`tel:${business.phoneTel}`}
              variant="ghost"
              className="hidden rounded-full text-sm hover:bg-foreground/[0.06] xl:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call
            </Button>
            <Button
              href="/book-consultation"
              className="hidden rounded-full text-sm shadow-sm shadow-primary/20 sm:inline-flex"
            >
              Book consultation
            </Button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-foreground transition-colors hover:bg-white lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="sr-only">Toggle menu</span>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-nav"
              className="border-t border-border/80 lg:hidden"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              <motion.div className="max-h-[min(72vh,32rem)] space-y-1 overflow-y-auto px-3 py-3">
                {primaryNav.map((item, index) => (
                  <MobileNavBlock
                    key={item.label}
                    item={item}
                    index={index}
                    reduceMotion={reduceMotion ?? false}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
                <div className="mt-3 grid gap-2 border-t border-border/80 pt-3 sm:grid-cols-2">
                  <Button
                    href={`tel:${business.phoneTel}`}
                    variant="outline"
                    className="rounded-full"
                  >
                    Call {business.phone}
                  </Button>
                  <Button href="/book-consultation" className="rounded-full sm:col-span-2">
                    Book consultation
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function DesktopNavDropdown({
  item,
  open,
  onOpen,
  onClose,
  reduceMotion,
}: {
  item: NavItem;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  reduceMotion: boolean;
}) {
  const grouped = useMemo(() => groupChildren(item.children), [item.children]);
  const isServices = item.label === "Services";

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocusCapture={onOpen}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onClose();
        }
      }}
    >
      <Link
        href={item.href}
        className={cn(navLinkClass, "inline-flex items-center gap-0.5")}
        aria-expanded={open}
        aria-haspopup="menu"
        onFocus={onOpen}
      >
        {item.label}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-3.5 w-3.5 opacity-50" aria-hidden />
        </motion.span>
      </Link>
      <AnimatePresence>
        {open ? (
          <motion.div
            className={cn(
              "absolute top-full z-50 pt-2",
              isServices ? "left-1/2 -translate-x-1/2" : "left-0",
            )}
            role="menu"
            aria-label={`${item.label} menu`}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: easeOut }}
          >
            {isServices ? (
              <ServicesMegaPanel groups={grouped} parentHref={item.href} />
            ) : (
              <CompactMegaPanel item={item} />
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ServicesMegaPanel({
  groups,
  parentHref,
}: {
  groups: { title: string; links: NavChild[] }[];
  parentHref: string;
}) {
  return (
    <div className="nav-glass-panel w-[min(100vw-1.5rem,40rem)] overflow-hidden rounded-[1.15rem] p-4">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
              {group.title}
            </p>
            <ul className="mt-2 space-y-0.5" role="none">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    role="menuitem"
                    className="block rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.05]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link
        href={parentHref}
        className="mt-4 flex items-center justify-between border-t border-border/80 pt-3 text-sm font-semibold text-primary"
      >
        All services
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

function CompactMegaPanel({ item }: { item: NavItem }) {
  return (
    <div className="nav-glass-panel w-52 overflow-hidden rounded-[1rem] p-1.5">
      {item.children?.map((child) => (
        <Link
          key={child.href}
          href={child.href}
          role="menuitem"
          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.05]"
        >
          {child.label}
        </Link>
      ))}
    </div>
  );
}

function MobileNavBlock({
  item,
  index,
  reduceMotion,
  onNavigate,
}: {
  item: NavItem;
  index: number;
  reduceMotion: boolean;
  onNavigate: () => void;
}) {
  const grouped = useMemo(() => groupChildren(item.children), [item.children]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="rounded-xl bg-foreground/[0.03] px-3 py-2"
    >
      <Link
        href={item.href}
        className="flex items-center justify-between py-1 text-sm font-semibold text-foreground"
        onClick={onNavigate}
      >
        {item.label}
        <span className="text-xs font-medium text-primary">Overview</span>
      </Link>
      {grouped.length ? (
        <ul className="mt-1 space-y-2 border-t border-border/60 pt-2">
          {grouped.map((group) => (
            <li key={group.title}>
              <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted">
                {group.title}
              </p>
              <ul className="mt-1 space-y-0.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-md py-1 text-sm text-foreground/90"
                      onClick={onNavigate}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : null}
      {item.children?.length && !item.children.some((c) => c.group) ? (
        <ul className="mt-1 space-y-0.5 border-t border-border/60 pt-2">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className="block rounded-md py-1 text-sm text-foreground/90"
                onClick={onNavigate}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </motion.div>
  );
}

function groupChildren(children: NavChild[] | undefined) {
  if (!children?.length) return [];
  if (!children.some((c) => c.group)) return [];
  const order: string[] = [];
  const map = new Map<string, NavChild[]>();
  for (const child of children) {
    const title = child.group ?? "More";
    if (!map.has(title)) {
      map.set(title, []);
      order.push(title);
    }
    map.get(title)?.push(child);
  }
  return order.map((title) => ({ title, links: map.get(title) ?? [] }));
}