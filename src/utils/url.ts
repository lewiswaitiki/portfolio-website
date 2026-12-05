// Turns "images/photo.webp" into "/portfolio-website/images/photo.webp".
// The site lives in a sub-folder on GitHub Pages (see `base` in astro.config.mjs),
// so links to files in /public need that prefix, both locally and when deployed.
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
