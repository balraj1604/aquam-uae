// Datasheets live at the public root; imagery lives under public/media.
export const media = (path: string) => {
  const clean = path.replace(/^\/+/, "");
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return `${base}/${clean.startsWith("datasheets/") ? "" : "media/"}${clean}`;
};
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
