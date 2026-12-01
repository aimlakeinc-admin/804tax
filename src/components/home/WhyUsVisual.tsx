import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock3, MapPin, Users } from "lucide-react";
import { business, publishedLocations } from "@/config/business";

const highlights = [
  {
    icon: BadgeCheck,
    label: "Federal & Ontario focus",
    detail: "Personal, corporate, and CRA matters",
  },
  {
    icon: Users,
    label: "Individuals & businesses",
    detail: "One team for filing year-round needs",
  },
  {
    icon: Clock3,
    label: business.hours.label,
    detail: `${business.hours.detail} · By appointment`,
  },
];

export function WhyUsVisual() {
  const primary = publishedLocations().find((l) => l.isPrimary);

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-3 rounded-[1.35rem] border border-white/10 bg-white/[0.04]"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-white/[0.12] via-white/[0.06] to-primary/25 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
              At a glance
            </p>
            <p className="mt-2 text-lg font-semibold leading-snug text-white">
              Trusted tax support in the GTA
            </p>
          </div>
          <Image
            src="/images/logo-804-mark.png"
            alt=""
            width={120}
            height={52}
            className="h-10 w-auto"
            aria-hidden
          />
        </div>

        <ul className="mt-6 space-y-4">
          {highlights.map(({ icon: Icon, label, detail }) => (
            <li key={label} className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white">{label}</span>
                <span className="mt-0.5 block text-sm text-white/70">{detail}</span>
              </span>
            </li>
          ))}
        </ul>

        {primary ? (
          <div className="mt-6 rounded-lg border border-white/10 bg-primary-dark/80 p-4">
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                <MapPin className="h-4 w-4 text-white" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{primary.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  {primary.formatted}
                </p>
                <Link
                  href={`/locations/${primary.slug}`}
                  className="mt-2 inline-block text-xs font-semibold text-secondary hover:text-white"
                >
                  Directions &amp; hours →
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        <p className="mt-5 text-xs leading-relaxed text-white/55">
          Serving {business.serviceAreas.slice(0, 4).join(", ")}, and surrounding
          communities.
        </p>
      </div>
    </div>
  );
}