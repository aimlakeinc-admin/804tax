import Link from "next/link";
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
  /** White fill on dark sections (sidebar rails, hero, footer CTAs) */
  inverse:
    "border border-white/25 bg-white text-primary-dark shadow-sm hover:bg-secondary focus-visible:ring-white/80",
  ghostOnDark: "text-white hover:bg-white/10 focus-visible:ring-white/70",
};

type ButtonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & (
  | { href: string; onClick?: never; type?: never }
  | { href?: never; onClick?: () => void; type?: "button" | "submit" }
);

export function Button({
  variant = "primary",
  className,
  children,
  href,
  onClick,
  type = "button",
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  );
}