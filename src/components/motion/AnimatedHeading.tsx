import { SectionHeading } from "@/components/ui/SectionHeading";

export function AnimatedHeading(
  props: React.ComponentProps<typeof SectionHeading>,
) {
  return (
    <div>
      <div
        className="mb-2 h-0.5 w-12 origin-left rounded-full bg-primary/60"
        aria-hidden
      />
      <SectionHeading {...props} />
    </div>
  );
}