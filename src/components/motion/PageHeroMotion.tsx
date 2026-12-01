"use client";

import { motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion/easing";

export function PageHeroMotion({
  title,
  description,
  eyebrow,
  dark,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  dark?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: easeOut }}
    >
      {eyebrow ? (
        <p
          className={
            dark
              ? "mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary"
              : "mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          }
        >
          {eyebrow}
        </p>
      ) : null}
      <motion.h1
        className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.05 }}
      >
        {title}
      </motion.h1>
      {description ? (
        <motion.p
          className={
            dark
              ? "mt-4 max-w-3xl text-base text-white/80"
              : "mt-4 max-w-3xl text-base text-muted"
          }
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}