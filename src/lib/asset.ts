// Prefixes root-relative asset paths with Vite's base path (e.g. '/Portfolio/' in production,
// '/' in dev) so hardcoded '/assets/...' strings resolve correctly under GitHub Pages.
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}${path}`
}
