import Image from "next/image";
import { cn } from "@/lib/cn";

type SiteLogoProps = {
  variant?: "header" | "footer";
  className?: string;
  priority?: boolean;
};

export function SiteLogo({
  variant = "header",
  className,
  priority = false,
}: SiteLogoProps) {
  const isFooter = variant === "footer";

  return (
    <Image
      src={isFooter ? "/images/logo-804-tax.png" : "/images/logo-804-mark.png"}
      alt="804 Tax and Accounting"
      width={654}
      height={isFooter ? 394 : 283}
      className={cn(
        "w-auto",
        isFooter ? "h-11" : "h-8 sm:h-9 lg:h-10",
        className,
      )}
      priority={priority}
    />
  );
}