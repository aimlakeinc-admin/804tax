"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOut, fadeUp, viewport } from "@/lib/motion/easing";

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
} as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof tags;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  amount = 0.2,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = tags[as];

  return (
    <Component
      className={cn(className)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ ...viewport, amount }}
      variants={fadeUp}
      transition={{ duration: 0.6, ease: easeOut, delay }}
    >
      {children}
    </Component>
  );
}