// El registro largo: los doce hitos que van del fuego a la web, y el reloj que
// los pone todos en un mismo dia.
//
// Estos hitos no son noticias y no viven en src/content/events: no se publicaron
// el dia que pasaron, no mueven el reloj de los dias y no entran en el diario.
// Estan aqui porque sin ellos la cuenta de la portada empieza en 2012 y parece
// que el progreso humano es una cosa que inventaron las redes neuronales.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isoToday, utc } from './clock.mjs';
import { formatNumber } from './format.mjs';
import { ROOT } from './content.mjs';

// Se lee del disco y no con `import ... from './deep.json'` porque este archivo
// lo usan los dos lados: Astro al construir la web y `node scripts/check.mjs`
// desde la consola, y Node pide una ceremonia aparte para importar un JSON.
const deep = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'deep.json'), 'utf8'));

export const DAY_SECONDS = 86400;

/** El año en el que empieza el día: el fuego. */
export const FROM = deep.from;

/** Los hitos profundos, del más antiguo al más reciente. */
export const milestones = () => [...deep.milestones].sort((a, b) => a.year - b.year);

/** El año de hoy, con la parte del año ya transcurrida, para no redondear a saltos. */
export function nowYear(today = isoToday()) {
  const [y] = today.split('-').map(Number);
  const start = Date.UTC(y, 0, 1);
  const end = Date.UTC(y + 1, 0, 1);
  return y + (utc(today) - start) / (end - start);
}

/** Cuántos años dura el día entero. */
export const span = (today = isoToday()) => nowYear(today) - FROM;

/** Segundo del día en el que cae un año. El fuego es 0; hoy, 86.400. */
export const secondsInto = (year, today = isoToday()) =>
  ((year - FROM) / span(today)) * DAY_SECONDS;

/** Segundos que le faltan a ese año para la medianoche de hoy. */
export const secondsLeft = (year, today = isoToday()) => DAY_SECONDS - secondsInto(year, today);

const pad = (n) => String(Math.floor(n)).padStart(2, '0');

/** La hora del día: 23:43:26. */
export function timeOfDay(year, today = isoToday()) {
  const s = Math.min(DAY_SECONDS, Math.max(0, secondsInto(year, today)));
  return `${pad(s / 3600)}:${pad((s % 3600) / 60)}:${pad(s % 60)}`;
}

/**
 * Lo que falta para medianoche, dicho como lo diría una persona:
 * «16 min», «3,2 s». No se mezclan unidades, porque la cifra que importa es
 * el orden de magnitud y no la precisión.
 * @param {number} year
 * @param {'en'|'es'} lang
 */
export function leftLabel(year, lang, today = isoToday()) {
  const s = secondsLeft(year, today);
  const unit = lang === 'es' ? { h: 'h', m: 'min', s: 's' } : { h: 'h', m: 'min', s: 's' };
  if (s >= 3600) return `${formatNumber(Math.round(s / 360) / 10, lang)} ${unit.h}`;
  if (s >= 60) return `${formatNumber(Math.round(s / 60), lang)} ${unit.m}`;
  return `${formatNumber(Math.round(s * 10) / 10, lang)} ${unit.s}`;
}

/**
 * Los hitos profundos con su sitio en el día.
 * @param {'en'|'es'} lang
 */
export function dayRows(lang, today = isoToday()) {
  return milestones().map((m) => ({
    ...m,
    seconds: secondsInto(m.year, today),
    time: timeOfDay(m.year, today),
    left: leftLabel(m.year, lang, today),
  }));
}

/**
 * El tramo que se amplía: desde la agricultura hasta medianoche. Es donde cabe
 * todo lo que normalmente llamamos historia, y en el día entero no se ve.
 */
export function zoom(lang, today = isoToday()) {
  const rows = dayRows(lang, today);
  const start = rows[1] ?? rows[0];
  const from = start.seconds;
  const width = DAY_SECONDS - from || 1;
  return {
    start,
    rows: rows.slice(1).map((r) => ({ ...r, at: ((r.seconds - from) / width) * 100 })),
  };
}

/** Año (con decimales) de una fecha ISO, para colocar las fichas en el mismo día. */
export const yearOf = (iso) => {
  const [y] = iso.split('-').map(Number);
  const start = Date.UTC(y, 0, 1);
  return y + (utc(iso) - start) / (Date.UTC(y + 1, 0, 1) - start);
};

/**
 * Cuánto dura, en el día, todo lo que este registro ha contado: desde el primer
 * gran salto hasta hoy.
 * @param {any[]} leaps del más antiguo al más reciente
 * @param {'en'|'es'} lang
 */
export function registerSpan(leaps, lang, today = isoToday()) {
  if (!leaps.length) return null;
  const first = yearOf(leaps[0].date);
  const seconds = secondsLeft(first, today);
  return {
    firstYear: leaps[0].date.slice(0, 4),
    seconds,
    label:
      seconds >= 60
        ? `${formatNumber(Math.round(seconds / 60), lang)} min`
        : `${formatNumber(Math.round(seconds * 10) / 10, lang)} s`,
  };
}

/**
 * Cómo se escribe un año de estos. Antes de nuestra era lleva la marca; el
 * millón de años se dice con palabras, porque «998.000 a.C.» finge una
 * precisión que el radiocarbono no da.
 * @param {{year:number, about:boolean}} m
 * @param {'en'|'es'} lang
 */
export function yearLabel(m, lang) {
  if (m.year <= -100000) {
    const millions = Math.round(-m.year / 1000000);
    return lang === 'es'
      ? `hace ${millions === 1 ? 'un millón' : `${formatNumber(millions, 'es')} millones`} de años`
      : `${millions === 1 ? 'a million' : formatNumber(millions, 'en')} years ago`;
  }
  const era = m.year < 0 ? (lang === 'es' ? ' a.C.' : ' BC') : '';
  // Sin separador de miles: un año se escribe 1450 y 9500, no 1.450 ni 9,500.
  const value = String(Math.abs(m.year));
  if (!m.about) return `${value}${era}`;
  return lang === 'es' ? `hacia el ${value}${era}` : `around ${value}${era}`;
}

/** Edad de la Tierra y demás no hacen falta: esto solo valida lo que hay. */
export function problemsIn(data = deep) {
  const out = [];
  if (typeof data.from !== 'number') out.push('deep.json: falta "from"');
  const seen = new Set();
  for (const m of data.milestones ?? []) {
    const where = `deep/${m.id ?? '?'}`;
    if (!m.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.id)) out.push(`${where}: id no válido`);
    if (seen.has(m.id)) out.push(`${where}: id repetido`);
    seen.add(m.id);
    if (typeof m.year !== 'number') out.push(`${where}: falta el año`);
    if (m.year < data.from) out.push(`${where}: el año es anterior al principio del día`);
    if (!m.source?.url?.startsWith('https://')) out.push(`${where}: falta la fuente`);
    for (const lang of ['en', 'es']) {
      if (!m[lang]?.title) out.push(`${where}: falta el título en ${lang}`);
      if (!m[lang]?.line) out.push(`${where}: falta el texto en ${lang}`);
      for (const side of ['before', 'after']) {
        if (!m.diagram?.[side]?.caption?.[lang]) out.push(`${where}: falta el pie ${side} en ${lang}`);
      }
    }
    for (const side of ['before', 'after']) {
      if (!Array.isArray(m.diagram?.[side]?.shapes) || !m.diagram[side].shapes.length) {
        out.push(`${where}: el dibujo no tiene figuras en "${side}"`);
      }
    }
  }
  return out;
}

export const sources = () => milestones().map((m) => ({ id: `deep/${m.id}`, url: m.source.url }));

export const all = () => deep;
