"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "inverse" | "ghostOnDark";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark focus-visible:ring-primary",
  secondary:
    "border border-border bg-white text-primary-dark hover:border-primary/30 hover:bg-secondary",
  ghost: "text-foreground hover:bg-secondary/80",
  outline:
    "border border-primary text-primary hover:bg-primary hover:text-white",
  inverse:
    "border border-white/25 bg-white text-primary-dark shadow-sm hover:bg-secondary focus-visible:ring-white/80",
  ghostOnDark: "text-white hover:bg-white/10 focus-visible:ring-white/70",
};

export function MotionButton({
  variant = "primary",
  className,
  children,
  href,
  type = "button",
  onClick,
}: {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    variants[variant],
    className,
  );

  const motionProps = {
    whileHover: reduceMotion ? undefined : { scale: 1.02, y: -1 },
    whileTap: reduceMotion ? undefined : { scale: 0.98 },
    transition: { type: "spring" as const, stiffness: 480, damping: 28 },
  };

  if (href) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link href={href} className={base}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={base}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}