"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { serviceBySlug } from "@/config/services";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { easeOut, springSnappy } from "@/lib/motion/easing";

type Option = {
  id: string;
  label: string;
  serviceSlugs: string[];
};

export function AudienceSelector({ options }: { options: Option[] }) {
  const [active, setActive] = useState(options[0]?.id ?? "");
  const reduceMotion = useReducedMotion();
  const groupId = useId();
  const panelId = `${groupId}-panel`;

  const selected = options.find((o) => o.id === active);
  const services = selected?.serviceSlugs
    .map((slug) => serviceBySlug(slug))
    .filter(Boolean);

  return (
    <motion.div layout className="rounded-lg border border-border bg-white p-6">
      <fieldset className="border-0 p-0">
        <legend id={`${groupId}-legend`} className="text-sm font-semibold text-foreground">
          Who are you?
        </legend>
        <div
          className="mt-3 flex flex-wrap gap-2"
          role="radiogroup"
          aria-labelledby={`${groupId}-legend`}
        >
          {options.map((option) => (
            <motion.button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active === option.id}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === option.id
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-background text-foreground hover:border-primary/40",
              )}
              onClick={() => setActive(option.id)}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              layout
            >
              {option.label}
            </motion.button>
          ))}
        </div>
      </fieldset>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id={panelId}
          aria-live="polite"
          className="mt-6"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: easeOut }}
        >
          <motion.ul
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            variants={{
              visible: { transition: { staggerChildren: 0.06 } },
            }}
            initial="hidden"
            animate="visible"
          >
            {services?.map((service) =>
              service ? (
                <motion.li
                  key={service.slug}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={springSnappy}
                  className="rounded-lg border border-border bg-secondary/30 p-4"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                >
                  <p className="font-semibold text-foreground">{service.title}</p>
                  <p className="mt-1 text-sm text-muted">{service.shortDescription}</p>
                </motion.li>
              ) : null,
            )}
          </motion.ul>
          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <Button href="/book-consultation">Book a Consultation</Button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}