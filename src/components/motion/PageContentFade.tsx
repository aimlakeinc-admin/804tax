"use client";

import { Reveal } from "@/components/motion/Reveal";

export function PageContentFade({ children }: { children: React.ReactNode }) {
  return (
    <Reveal delay={0.08} amount={0.15}>
      {children}
    </Reveal>
  );
}