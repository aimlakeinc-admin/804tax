/**
 * Old WordPress / legacy URL → new App Router paths.
 * Extend after full legacy crawl; current live site is a default WP install.
 */
export const legacyRedirects: { source: string; destination: string; permanent: boolean }[] = [
  { source: "/sample-page", destination: "/about", permanent: true },
  { source: "/hello-world", destination: "/resources", permanent: true },
  { source: "/blog", destination: "/resources", permanent: true },
  { source: "/faqs", destination: "/faq", permanent: true },
  { source: "/feed", destination: "/resources", permanent: true },
];