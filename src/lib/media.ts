export const media = (path: string) => `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/media/${path.replace(/^\/+/, '')}`;
export const scrollBehavior = (): ScrollBehavior => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
