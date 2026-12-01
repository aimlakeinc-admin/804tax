"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Check,
  FileCheck2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { easeOut, fadeUp, scaleIn, staggerContainer } from "@/lib/motion/easing";

const supportAreas = [
  "Personal & business tax",
  "Bookkeeping & payroll",
  "CRA support",
];

const serviceCards = [
  {
    icon: FileCheck2,
    title: "Personal tax",
    copy: "Returns, planning, and tax credits",
    href: "/services/personal-tax",
  },
  {
    icon: Building2,
    title: "Business accounting",
    copy: "Corporate tax, payroll, and bookkeeping",
    href: "/services/corporate-tax",
  },
  {
    icon: ShieldCheck,
    title: "Advisory & CRA support",
    copy: "Clear guidance when the stakes are high",
    href: "/services/business-advisory",
  },
];

export function HeroMotion() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:64px_64px]"
        aria-hidden="true"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-primary/50 blur-[120px]"
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 text-[22rem] font-semibold leading-none tracking-tighter text-white/[0.025] [font-family:var(--font-display)]"
        aria-hidden="true"
      >
        804
      </div>

      <Container className="relative grid min-h-[calc(100svh-var(--site-header-offset))] items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.03fr_0.97fr] lg:px-8 lg:py-20 xl:gap-24">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
          >
            <MapPin className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
            Toronto tax &amp; accounting
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.65, ease: easeOut, delay: 0.04 }}
            className="mt-7 text-[clamp(2.8rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
          >
            Clarity for every financial decision.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut, delay: 0.08 }}
            className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
          >
            Thoughtful tax, accounting, and advisory services for individuals
            and businesses—delivered with accuracy, plain-language guidance,
            and year-round support.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut, delay: 0.12 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MotionCtaPulse>
              <Button
                href="/book-consultation"
                variant="inverse"
                className="w-full px-6 py-3 sm:w-auto"
              >
                Book a consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </MotionCtaPulse>
            <Button
              href={`tel:${business.phoneTel}`}
              variant="ghostOnDark"
              className="w-full px-6 py-3 sm:w-auto"
            >
              Call {business.phone}
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut, delay: 0.16 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60"
          >
            {supportAreas.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                  <Check className="h-3 w-3 text-white" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={scaleIn}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.12 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-5 rounded-[2.25rem] border border-white/[0.06] bg-white/[0.025]" />
          <div className="relative overflow-hidden rounded-[1.65rem] border border-white/10 bg-[#f5f8f5] p-5 text-foreground shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  How we can help
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                  One team. A clearer financial picture.
                </h2>
              </div>
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white sm:flex">
                804
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {serviceCards.map(({ icon: Icon, title, copy, href }, index) => (
                <motion.div
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: easeOut, delay: 0.28 + index * 0.08 }}
                >
                  <Link
                    href={href}
                    className="group flex items-center gap-4 rounded-xl border border-transparent px-3 py-4 transition-colors hover:border-border hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-foreground">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-muted sm:text-sm">
                        {copy}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-xl bg-primary-dark p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Toronto office</p>
                  <p className="mt-0.5 text-xs text-white/55">
                    Serving clients across the GTA
                  </p>
                </div>
              </div>
              <Link
                href="/locations/toronto"
                className="text-xs font-semibold text-white/75 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Office details →
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function MotionCtaPulse({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      className="w-full sm:w-auto"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}
