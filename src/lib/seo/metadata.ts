import type { Metadata } from "next";
import { business } from "@/config/business";

const defaultOgImage = "/opengraph-image";

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${business.domain}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: business.legalName,
      locale: "en_CA",
      type: "website",
      images: [{ url: defaultOgImage, width: 1200, height: 630, alt: business.brandName }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: defaultOgImage, width: 1200, height: 630, alt: business.brandName }],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export const siteMetadata = buildMetadata({
  title: "Tax Accountant Toronto | 804 Tax & Accounting Inc.",
  description:
    "Professional tax preparation, corporate accounting, and business advisory in Toronto, Scarborough, and the GTA. Book a consultation with 804 Tax & Accounting Inc.",
  path: "/",
});