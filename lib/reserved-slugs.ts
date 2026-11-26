export const RESERVED_SLUGS: readonly string[] = [
  "about",
  "admin",
  "api",
  "app",
  "auth",
  "blog",
  "dashboard",
  "docs",
  "editor",
  "explore",
  "faq",
  "folio",
  "help",
  "home",
  "login",
  "logout",
  "new",
  "pricing",
  "privacy",
  "profile",
  "register",
  "settings",
  "signin",
  "signout",
  "signup",
  "status",
  "support",
  "terms",
  "templates",
  "user",
  "users",
  "verify",
  "_next",
  "static",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
] as const;

export const RESERVED_SLUGS_SET = new Set<string>(RESERVED_SLUGS);

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS_SET.has(slug.toLowerCase().trim());
}

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlugFormat(slug: string): boolean {
  if (slug.length < 3 || slug.length > 30) return false;
  return SLUG_REGEX.test(slug);
}
