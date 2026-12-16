// Ajustes del sitio. La dirección definitiva se pone en SITE_URL cuando haya dominio.
export const SITE_URL = (process.env.SITE_URL || 'https://the-singularity.pages.dev').replace(/\/$/, '');
export const SITE_NAME = 'The Singularity';
export const DEFAULT_LANG = 'en';
export const LANGS = ['en', 'es'];
