// Qué sale en portada. Todo se decide con los datos, nada se escribe a mano.

import { utc } from './clock.mjs';

const DAYS = 7;

/**
 * La noticia principal: un gran salto o candidato reciente si lo hay;
 * si no, la más nueva que tenga cifra clave; si no, la más nueva.
 * @param {any[]} events ordenados de más nuevo a más antiguo
 */
export function featured(events) {
  if (!events.length) return null;
  const newest = utc(events[0].date);
  const recent = events.filter((e) => (newest - utc(e.date)) / 86400000 <= DAYS);
  return (
    recent.find((e) => e.kind === 'leap') ??
    recent.find((e) => e.kind === 'candidate') ??
    recent.find((e) => e.figure) ??
    events[0]
  );
}

/** Las tres siguientes, sin repetir la principal. */
export const secondary = (events, lead, n = 3) =>
  events.filter((e) => e.id !== lead?.id).slice(0, n);
