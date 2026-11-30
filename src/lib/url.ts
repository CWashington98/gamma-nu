/**
 * Prefixes a site path with the deploy base, so the same build works at a domain root
 * (pennstatealphas.com) and under a subpath (username.github.io/gamma-nu).
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
