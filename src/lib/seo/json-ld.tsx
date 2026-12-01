import type { Article } from "@/config/resources";
import { business, publishedLocations, type OfficeLocation } from "@/config/business";

const openingHoursSpecification = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ],
  opens: "09:00",
  closes: "18:00",
};

function sameAsProfiles() {
  const links = [business.social.instagram, business.social.linkedin, business.social.googleBusiness];
  return links.filter((url): url is string => Boolean(url));
}

export function OrganizationJsonLd() {
  const locations = publishedLocations();
  const json = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: business.legalName,
    url: business.domain,
    telephone: business.phone,
    email: business.email,
    openingHoursSpecification,
    areaServed: business.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    address: locations.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: [loc.address.suite, loc.address.street].filter(Boolean).join(", "),
      addressLocality: loc.address.city,
      addressRegion: loc.address.province,
      postalCode: loc.address.postalCode,
      addressCountry: loc.address.country,
    })),
    sameAs: sameAsProfiles(),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function WebSiteJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.legalName,
    url: business.domain,
    publisher: { "@type": "Organization", name: business.legalName },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${business.domain}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function FaqPageJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "AccountingService",
      name: business.legalName,
      telephone: business.phone,
    },
    areaServed: business.serviceAreas,
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function LocalBusinessJsonLd({ location }: { location: OfficeLocation }) {
  const streetAddress = [location.address.suite, location.address.street]
    .filter(Boolean)
    .join(", ");

  const json = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${business.domain}/locations/${location.slug}#local`,
    name: `${business.legalName} — ${location.name}`,
    url: `${business.domain}/locations/${location.slug}`,
    telephone: business.phone,
    email: business.email,
    image: `${business.domain}/opengraph-image`,
    openingHoursSpecification,
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality: location.address.city,
      addressRegion: location.address.province,
      postalCode: location.address.postalCode,
      addressCountry: location.address.country,
    },
    parentOrganization: {
      "@type": "Organization",
      name: business.legalName,
      url: business.domain,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function ArticleJsonLd({ article }: { article: Article }) {
  const url = `${business.domain}/resources/${article.slug}`;
  const json = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.reviewedAt ?? article.publishedAt,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: article.reviewer ?? business.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: business.legalName,
      url: business.domain,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}