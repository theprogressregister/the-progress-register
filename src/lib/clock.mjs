// El reloj: todo se calcula a partir de las fechas, nunca a mano.

export const DAY = 86400000;

/** @param {string} iso AAAA-MM-DD */
export const utc = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

/** Medianoche UTC de hoy. */
export const todayUTC = (now = new Date()) =>
  Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

/** @param {string} iso */
export const isoToday = (now = new Date()) => new Date(todayUTC(now)).toISOString().slice(0, 10);

/**
 * Grandes saltos que mueven el reloj, del más antiguo al más reciente.
 * Un salto con `clock: "pending"` está publicado pero todavía no cuenta: la
 * ficha se lee igual, y el reloj espera a que Alfonso lo confirme.
 */
export const leaps = (events) =>
  events
    .filter((e) => e.kind === 'leap' && e.status === 'ok' && e.clock !== 'pending')
    .sort((a, b) => utc(a.date) - utc(b.date));

/** Grandes saltos publicados que esperan confirmación, del más reciente al más antiguo. */
export const awaitingClock = (events) =>
  events.filter((e) => e.kind === 'leap' && e.clock === 'pending').sort((a, b) => utc(b.date) - utc(a.date));

/** Candidatos a gran salto, del más reciente al más antiguo. */
export const candidates = (events) =>
  events.filter((e) => e.kind === 'candidate').sort((a, b) => utc(b.date) - utc(a.date));

/** Días entre cada gran salto y el anterior. gaps[i] = de leaps[i] a leaps[i+1]. */
export const gapsBetween = (list) =>
  list.slice(1).map((e, i) => Math.round((utc(e.date) - utc(list[i].date)) / DAY));

/** Días desde el último gran salto confirmado. */
export function daysSinceLastLeap(events, now = new Date()) {
  const list = leaps(events);
  if (!list.length) return 0;
  return Math.max(0, Math.round((todayUTC(now) - utc(list.at(-1).date)) / DAY));
}

export const mean = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

/**
 * Reparte los intervalos en tres tramos contiguos para la sección «La espera se acorta».
 * Los tramos se calculan solos: al añadir un salto nuevo, el reparto se ajusta.
 * @returns {{from:string,to:string,gaps:number[],events:any[],mean:number,last:boolean}[]}
 */
export function gapGroups(events, groups = 3) {
  const list = leaps(events);
  const gaps = gapsBetween(list);
  if (gaps.length < groups) return [];

  const size = Math.floor(gaps.length / groups);
  const extra = gaps.length % groups;
  const out = [];
  let i = 0;
  for (let g = 0; g < groups; g++) {
    // los tramos más recientes se quedan con los intervalos sobrantes
    const n = size + (g >= groups - extra ? 1 : 0);
    const slice = gaps.slice(i, i + n);
    out.push({
      from: list[i].date,
      to: list[i + n].date,
      gaps: slice,
      events: list.slice(i + 1, i + n + 1),
      mean: mean(slice),
      last: g === groups - 1,
    });
    i += n;
  }
  return out;
}
