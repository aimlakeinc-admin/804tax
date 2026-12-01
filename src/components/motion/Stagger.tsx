"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import {
  easeOut,
  fadeUp,
  staggerContainer,
  viewport,
} from "@/lib/motion/easing";

const listTags = {
  ul: motion.ul,
  ol: motion.ol,
  div: motion.div,
} as const;

export function Stagger({
  children,
  className,
  as = "ul",
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof listTags;
}) {
  const reduceMotion = useReducedMotion();
  const Component = listTags[as];

  return (
    <Component
      className={cn(className)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewport}
      variants={staggerContainer}
    >
      {children}
    </Component>
  );
}

const itemTags = { li: motion.li, div: motion.div } as const;

export function StaggerItem({
  children,
  className,
  as = "li",
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof itemTags;
  hover?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const Component = itemTags[as];

  return (
    <Component
      className={cn(className)}
      variants={fadeUp}
      transition={{ duration: 0.5, ease: easeOut }}
      whileHover={
        hover && !reduceMotion
          ? { y: -3, boxShadow: "0 12px 40px -12px rgba(0, 107, 60, 0.25)" }
          : undefined
      }
    >
      {children}
    </Component>
  );
}