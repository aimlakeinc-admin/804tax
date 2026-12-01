"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { PricingTier } from "@/config/pricing";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion/easing";

type Category = {
  id: string;
  title: string;
  tiers: PricingTier[];
};

export function PricingAccordion({ categories }: { categories: Category[] }) {
  const [openId, setOpenId] = useState<string | null>(categories[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      className="divide-y divide-border rounded-lg border border-border bg-white"
    >
      {categories.map((category) => {
        const open = openId === category.id;
        const controlId = `pricing-${category.id}`;
        const panelId = `pricing-panel-${category.id}`;
        return (
          <motion.div key={category.id} layout="position">
            <button
              type="button"
              id={controlId}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : category.id)}
            >
              <span className="text-base font-semibold">{category.title}</span>
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25, ease: easeOut }}
              >
                <ChevronDown className="h-5 w-5" aria-hidden />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={controlId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: easeOut }}
                  className="overflow-hidden border-t border-border"
                >
                  <div className="space-y-4 px-5 py-4">
                    {category.tiers.map((tier, index) => (
                      <motion.div
                        key={tier.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                      >
                        <PricingTierCard tier={tier} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function PricingTierCard({ tier }: { tier: PricingTier }) {
  return (
    <article className={cn("rounded-xl bg-secondary/40 p-4")}>
      <h4 className="font-semibold text-foreground">{tier.name}</h4>
      <p className="mt-1 text-sm text-muted">{tier.description}</p>
      <dl className="mt-4 space-y-2">
        {tier.items.map((item) => (
          <div key={item.label} className="flex justify-between gap-4 text-sm">
            <dt className="text-muted">{item.label}</dt>
            <dd className="font-medium text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
      {tier.footnote ? (
        <p className="mt-3 text-xs text-muted">{tier.footnote}</p>
      ) : null}
    </article>
  );
}