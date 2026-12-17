// Ajustes del sitio. SITE_URL manda: en GitHub se pone como variable del repositorio.
export const SITE_URL = (process.env.SITE_URL || 'https://the-progress-register.pages.dev').replace(/\/$/, '');
export const SITE_NAME = 'The Progress Register';
export const DEFAULT_LANG = 'en';
export const LANGS = ['en', 'es'];
