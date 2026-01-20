// src/utils/index.js

/**
 * Helper untuk membuat URL halaman
 * Dipakai di Layout, CTA, Hero, dll
 */
export const createPageUrl = (page) => {
  if (!page) return "/";

  // Home → /
  if (page.toLowerCase() === "home") return "/";

  // Services → /services, Portfolio → /portfolio, dll
  return "/" + page.toLowerCase();
};
