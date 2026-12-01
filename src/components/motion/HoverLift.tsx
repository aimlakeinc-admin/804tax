"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type HoverLiftProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function HoverLift({ href, className, children }: HoverLiftProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      <Link href={href} className={cn("block", className)}>
        {children}
      </Link>
    </motion.div>
  );
}