// Fechas y números con el formato de cada idioma.

import { utc } from './clock.mjs';

export const LOCALE = { en: 'en-GB', es: 'es-ES' };

/**
 * @param {string} iso
 * @param {'en'|'es'} lang
 * @param {Intl.DateTimeFormatOptions} options
 */
export const formatDate = (iso, lang, options) =>
  new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', ...options }).format(utc(iso));

export const fullDate = (iso, lang) =>
  formatDate(iso, lang, { day: 'numeric', month: 'long', year: 'numeric' });

export const shortDate = (iso, lang) =>
  formatDate(iso, lang, { day: 'numeric', month: 'short', year: 'numeric' });

export const monthYear = (iso, lang) => formatDate(iso, lang, { month: 'long', year: 'numeric' });

/**
 * Un número con el formato de su idioma. `digits` sube los decimales para las
 * cifras muy pequeñas: el 0,003 % del tiempo desde el fuego se queda en «0»
 * con los dos decimales de siempre.
 */
export const formatNumber = (value, lang, digits = 2) =>
  value.toLocaleString(LOCALE[lang], { maximumFractionDigits: digits });

export const capitalise = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** Fecha en formato RFC 822 para el RSS. */
export const rssDate = (iso) => new Date(utc(iso)).toUTCString();
