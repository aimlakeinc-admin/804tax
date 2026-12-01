export type { ArticleCategory } from "@/config/resource-categories";
import type { ArticleCategory } from "@/config/resource-categories";

export type ArticleLink = { label: string; href: string };

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  metaDescription: string;
  publishedAt: string;
  reviewedAt?: string;
  reviewer?: string;
  /** Answer-first summary shown in the hero and AI/answer surfaces. */
  summary: string;
  /** Short facts that answer the query before the long-form body. */
  keyFacts?: string[];
  sections: { heading: string; paragraphs: string[] }[];
  craLinks?: ArticleLink[];
  relatedServices?: string[];
  relatedTools?: string[];
  relatedArticles?: string[];
  faqs?: { question: string; answer: string }[];
  featured?: boolean;
};

export {
  categoryLabels,
  categoryOrder,
} from "@/config/resource-categories";

export { articles, articleBySlug, featuredArticles, articlesByCategory } from "@/content/articles";
