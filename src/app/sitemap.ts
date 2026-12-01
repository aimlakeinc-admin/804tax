import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { services } from "@/config/services";
import { industries } from "@/config/industries";
import { locations } from "@/config/business";
import { articles } from "@/config/resources";
import { tools } from "@/config/tools";

const staticPages = [
  "",
  "/about",
  "/services",
  "/pricing",
  "/contact",
  "/book-consultation",
  "/faq",
  "/industries",
  "/resources",
  "/tools",
  "/locations",
  "/privacy-policy",
  "/terms-of-service",
  "/disclaimer",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.domain;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  for (const service of services) {
    entries.push({
      url: `${base}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const industry of industries) {
    if (!industry.clientVerifiedExpertise) continue;
    entries.push({
      url: `${base}/industries/${industry.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const location of locations) {
    if (!location.clientVerified) continue;
    entries.push({
      url: `${base}/locations/${location.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const article of articles) {
    entries.push({
      url: `${base}/resources/${article.slug}`,
      lastModified: new Date(article.reviewedAt ?? article.publishedAt),
      changeFrequency: "yearly",
      priority: 0.6,
    });
  }

  for (const tool of tools) {
    entries.push({
      url: `${base}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  return entries;
}