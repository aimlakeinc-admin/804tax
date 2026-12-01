import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";

export function ConsultationRail({
  title = "Talk through your situation",
  description = "This guide is general information. A consultation covers your documents, deadlines, and next filing.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <aside className="rounded-xl border border-white/10 bg-primary-dark p-6 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
        Next step
      </p>
      <h2 className="mt-3 text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/80">{description}</p>
      <div className="mt-5 flex flex-col gap-2">
        <Button href="/book-consultation" variant="inverse">
          Book a Consultation
        </Button>
        <Button href={`tel:${business.phoneTel}`} variant="ghostOnDark">
          Call {business.phone}
        </Button>
      </div>
    </aside>
  );
}
