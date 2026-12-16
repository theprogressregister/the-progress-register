// Dibuja el reloj de círculos concéntricos.
// La misma función la usan el servidor (al construir) y el navegador (al cambiar de tamaño),
// así el reloj se ve igual sin JavaScript.

import { utc, todayUTC } from './clock.mjs';

const HOT = [255, 84, 38];

/**
 * @param {{date:string, short:string|null, id:string}[]} leaps del más antiguo al más reciente
 * @param {{width:number, selected:number, today:number, nowLabel:string}} opts
 * @returns {string} contenido del <svg>
 */
export function ringsMarkup(leaps, { width, selected, today = todayUTC(), nowLabel = 'Today' }) {
  if (!leaps.length || !width) return '';
  const c = width / 2;
  const R = c - 3;
  const span = today - utc(leaps[0].date) || 1;
  const n = leaps.length;

  let circles = '';
  let labels = '';
  let prev = 1e9;

  leaps.forEach((e, i) => {
    const r = Math.max(2, (R * (today - utc(e.date))) / span);
    const k = 1 - (i + 1) / n;
    const fill = HOT.map((v) => Math.round(v * k)).join(',');
    circles += `<circle data-i="${i}" cx="${c}" cy="${c}" r="${r.toFixed(2)}" fill="rgb(${fill})"/>`;

    const short = e.short || '';
    const y = r - 18;
    const half = y > 0 ? Math.sqrt(r * r - y * y) : 0;
    const text = [`${e.date.slice(0, 4)} ${short}`, short].find((x) => x && x.length * 7.8 < half * 2);
    if (prev - r >= 17 && text) {
      labels += `<text x="${c}" y="${(c - y).toFixed(1)}" text-anchor="middle" fill="${
        i < 2 ? '#0f0c0b' : '#fff'
      }">${text}</text>`;
      prev = r;
    }
  });

  const rs = Math.max(5, (R * (today - utc(leaps[selected].date))) / span);
  const y2 = c + R * 0.36;
  labels +=
    `<path d="M${c} ${c}V${y2}" stroke="#fff" stroke-width="1.5"/>` +
    `<circle cx="${c}" cy="${c}" r="3.5" fill="#fff"/>` +
    `<text x="${c}" y="${y2 + 17}" text-anchor="middle" fill="#fff">${nowLabel}</text>` +
    `<circle cx="${c}" cy="${c}" r="${rs.toFixed(1)}" fill="none" stroke="#fff" stroke-width="3"/>`;

  return `${circles}<g pointer-events="none">${labels}</g>`;
}

/** Ancho que se supone al construir; el navegador lo recalcula con el real. */
export const DEFAULT_WIDTH = 560;
