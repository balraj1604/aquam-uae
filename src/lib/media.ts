export const media = (path: string) => `${import.meta.env.BASE_URL}media/${path}`;
export const scrollBehavior = (): ScrollBehavior => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
