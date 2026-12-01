"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion/easing";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-lg border border-border bg-white px-5">
      {items.map((item, index) => {
        const open = openIndex === index;
        const controlId = `faq-${index}`;
        const panelId = `faq-panel-${index}`;
        return (
          <div key={item.question} className="border-b border-border py-2 last:border-b-0">
            <button
              type="button"
              id={controlId}
              className="flex w-full items-center justify-between gap-4 py-3 text-left"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="font-semibold text-foreground">{item.question}</span>
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25, ease: easeOut }}
              >
                <ChevronDown className="h-5 w-5 shrink-0" aria-hidden />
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
                  transition={{ duration: 0.28, ease: easeOut }}
                  className="overflow-hidden"
                >
                  <p className={cn("pb-4 text-sm leading-relaxed text-muted")}>
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}