#!/usr/bin/env node
// Comprobación de calidad. Falla si algo no cumple las reglas del proyecto.
//
//   node scripts/check.mjs              todo, enlaces incluidos
//   node scripts/check.mjs --no-links   sin tocar la red
//   node scripts/check.mjs --only <id>  una sola noticia
//
// Lo que se comprueba:
//   · el esquema de data.json y los dos idiomas de cada noticia
//   · que las cifras coincidan entre inglés y español
//   · que los enlaces respondan
//   · que no haya noticias repetidas
//   · las reglas editoriales que se pueden medir, incluida la fuente original

import { loadEvents, LANGS, PAGE_CARDS } from '../src/lib/content.mjs';
import { numbersIn, missing } from '../src/lib/numbers.mjs';
import { isoToday, utc } from '../src/lib/clock.mjs';
import { milestones, problemsIn, sources as deepSources } from '../src/lib/deep.mjs';
import { shapeToSvg } from '../src/lib/diagram.mjs';

const args = process.argv.slice(2);
const checkLinks = !args.includes('--no-links');
const onlyIndex = args.indexOf('--only');
const only = onlyIndex >= 0 ? args[onlyIndex + 1] : null;

/** @type {{level:'error'|'warn', where:string, message:string}[]} */
// Dominios que nunca cuentan como fuente original (regla 1). Agregadores,
// enciclopedias y redes sociales: sirven para encontrar la noticia, no para
// sostenerla. La lista se amplía según aparezcan.
const NEVER_ORIGINAL = new RegExp(
  [
    'wikipedia\\.org',
    'agihunt\\.info',
    'singularitytracker\\.ai',
    'marktechpost\\.com',
    'analyticsindiamag\\.com',
    'interestingengineering\\.com',
    'letsdatascience\\.com',
    'effortlessmath\\.com',
    'substack\\.com',
    'medium\\.com',
    '(^|//)(x|twitter)\\.com',
    'reddit\\.com',
    'news\\.ycombinator\\.com',
  ].join('|'),
  'i',
);

const found = [];
const error = (where, message) => found.push({ level: 'error', where, message });
const warn = (where, message) => found.push({ level: 'warn', where, message });

let events;
try {
  events = loadEvents();
} catch (err) {
  console.error(`✗ ${err.message}`);
  process.exit(1);
}
if (only) events = events.filter((e) => e.id === only);
if (!events.length) {
  console.error(only ? `✗ No existe la noticia "${only}"` : '✗ No hay noticias');
  process.exit(1);
}

const today = isoToday();
const allText = (e, lang) => {
  const t = e.text[lang];
  return [t.title, t.deck, ...t.what, ...t.why, ...t.unknown, t.figureCaption ?? ''].join(' ');
};

// ── 1. Cifras: las mismas en los dos idiomas ────────────────────────────────
for (const e of events) {
  const en = numbersIn(allText(e, 'en'), 'en');
  const es = numbersIn(allText(e, 'es'), 'es');
  const onlyEn = missing(en, es, 'up');
  const onlyEs = missing(es, en, 'down');
  if (onlyEn.length) error(e.id, `cifras solo en inglés: ${onlyEn.join(', ')}`);
  if (onlyEs.length) error(e.id, `cifras solo en español: ${onlyEs.join(', ')}`);

  if (e.figure) {
    const fEn = numbersIn(e.figure.en, 'en');
    const fEs = numbersIn(e.figure.es, 'es');
    if (missing(fEn, fEs, 'up').length || missing(fEs, fEn, 'down').length) {
      error(e.id, `la cifra clave no coincide: "${e.figure.en}" / "${e.figure.es}"`);
    }
  }
}

// ── 2. Noticias repetidas ───────────────────────────────────────────────────
const key = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(' ');

const seenTitle = new Map();
const seenSource = new Map();
for (const e of events) {
  for (const lang of LANGS) {
    const k = `${lang}:${key(e.text[lang].title)}`;
    if (seenTitle.has(k)) error(e.id, `mismo titular que "${seenTitle.get(k)}" (${lang})`);
    else seenTitle.set(k, e.id);
  }
  for (const s of e.sources) {
    const url = s.url.replace(/[#?].*$/, '').replace(/\/$/, '');
    if (seenSource.has(url)) warn(e.id, `comparte fuente con "${seenSource.get(url)}": ${url}`);
    else seenSource.set(url, e.id);
  }
}

// ── 3. Reglas editoriales que se pueden medir ───────────────────────────────
const perDay = new Map();
for (const e of events) {
  perDay.set(e.date, (perDay.get(e.date) ?? 0) + 1);

  if (e.date > today) error(e.id, `la fecha ${e.date} está en el futuro`);

  if (e.kind === 'leap') {
    if (e.status !== 'ok') error(e.id, 'un gran salto solo puede estar en estado "ok" (Confirmado)');
    if (!e.short) error(e.id, 'un gran salto necesita el campo "short" para el reloj');
  }
  // Un gran salto se publica en cuanto esta escrito, pero el reloj espera a que
  // Alfonso lo confirme. Si esa confirmacion no llega, el reloj se queda parado
  // en el salto anterior y nadie lo nota: la ficha esta publicada y parece que
  // todo va bien. A las dos semanas, se dice.
  if (e.kind === 'leap' && e.clock === 'pending') {
    const pendingDays = Math.round((utc(today) - utc(e.date)) / 86400000);
    if (pendingDays > 14) {
      warn(e.id, `gran salto sin confirmar desde hace ${pendingDays} días: el reloj sigue contando desde el anterior`);
    }
  }
  if (e.kind === 'candidate' && e.status === 'ok') {
    warn(e.id, 'un candidato confirmado debería pasar a gran salto o dejar de ser candidato');
  }

  // Las noticias nuevas siempre dicen qué no se sabe.
  const isNew = e.date >= '2026-12-17';
  if (isNew && e.text.en.unknown.length === 0) error(e.id, 'falta la sección "## unknown"');
  if (isNew && e.text.es.unknown.length === 0) error(e.id, 'falta la sección "## unknown" en español');

  // Si la noticia es de Anthropic, "Confirmado" exige una fuente ajena.
  const mentionsAnthropic = /anthropic|claude/i.test(allText(e, 'en'));
  if (mentionsAnthropic && e.status === 'ok') {
    const outside = e.sources.some((s) => !/anthropic\.com/i.test(s.url));
    if (!outside) {
      error(e.id, 'noticia sobre Anthropic en estado "Confirmado" sin ninguna fuente ajena a Anthropic');
    }
  }

  // Solo avisa de los saltos recientes: los históricos ya están asentados.
  const ageDays = (utc(today) - utc(e.date)) / 86400000;
  if (e.sources.length < 2 && e.status === 'ok' && e.kind === 'leap' && ageDays < 365) {
    warn(e.id, 'un gran salto confirmado con una sola fuente');
  }

  // Un dibujo con una figura que nadie sabe dibujar no rompe la web: deja el
  // hueco y no lo ve nadie. Los doce hitos largos ya se comprobaban desde el
  // principio; las fichas del diario no, porque ninguna llevaba dibujo. Ya las
  // hay.
  if (e.diagram) {
    for (const side of ['before', 'after']) {
      for (const shape of e.diagram[side].shapes) {
        if (!shapeToSvg(shape)) {
          error(e.id, `figura que no se sabe dibujar en "${side}": ${JSON.stringify(shape)}`);
        }
      }
    }
  }

  // Cada página que no es ficha tiene su tarjeta en /og/<idioma>/<nombre>.png.
  // Una ficha que estrenase uno de esos nombres no daría error: daría la
  // tarjeta de la página en vez de la suya, y nadie lo vería hasta compartirla.
  if (PAGE_CARDS.includes(e.id)) {
    error(e.id, `el id choca con la tarjeta de página /og/<idioma>/${e.id}.png`);
  }

  // Regla 1: hace falta una fuente original. Estos dominios nunca lo son —
  // resumen, enciclopedian o reenvían el trabajo de otro. Si una noticia se
  // apoya solo en ellos, la cifra que lleva no la ha contrastado nadie.
  if (e.sources.length && e.sources.every((s) => NEVER_ORIGINAL.test(s.url))) {
    warn(e.id, 'ninguna fuente es original: hay que ir al artículo, el repositorio o el anuncio');
  }
}
for (const [date, n] of perDay) {
  if (n > 3) error(date, `${n} noticias ese día; el máximo son 3`);
}

// ── 3 bis. El registro largo: los hitos del fuego a la web ──────────────────
// No son noticias y no entran en el diario, pero se publican igual y con su
// fuente, asi que se comprueban igual: los dos idiomas, las cifras y que el
// dibujo se pueda dibujar.
if (!only) {
  for (const problem of problemsIn()) error('deep', problem);

  for (const m of milestones()) {
    const where = `deep/${m.id}`;
    const en = numbersIn(m.en.line, 'en');
    const es = numbersIn(m.es.line, 'es');
    const onlyEn = missing(en, es, 'up');
    const onlyEs = missing(es, en, 'down');
    if (onlyEn.length) error(where, `cifras solo en inglés: ${onlyEn.join(', ')}`);
    if (onlyEs.length) error(where, `cifras solo en español: ${onlyEs.join(', ')}`);

    for (const side of ['before', 'after']) {
      for (const shape of m.diagram[side].shapes) {
        if (!shapeToSvg(shape)) error(where, `figura que no se sabe dibujar en "${side}": ${JSON.stringify(shape)}`);
      }
    }
  }
}

// ── 3 ter. Quién ha comprobado los grandes saltos ───────────────────────────
// Esta web la escribe un modelo. Un gran salto que nadie de fuera firma con su
// nombre se sostiene solo sobre quien lo escribió, y eso es justo lo que no
// basta. No bloquea —ninguna ficha de hoy lo tiene— pero se dice el número, que
// es la unica forma de que no se olvide.
if (!only) {
  const leaps = events.filter((e) => e.kind === 'leap');
  const sinNombre = leaps.filter((e) => !(e.verified ?? []).length);
  if (sinNombre.length) {
    warn(
      'revisión',
      `${sinNombre.length} de ${leaps.length} grandes saltos sin ningún revisor externo con nombre`,
    );
  }
}

// ── 4. Enlaces ──────────────────────────────────────────────────────────────
const UA = 'the-progress-register-linkcheck/1.0 (+https://github.com/)';

// Un dominio que no resuelve está muerto de verdad, y eso es un error. Que un
// servidor no coja el teléfono es cosa suya: math.mit.edu rechaza las conexiones
// de los centros de datos donde corre GitHub, y la página se lee perfectamente
// desde un navegador. Eso es un aviso, no un motivo para no publicar.
const SIN_DOMINIO = new Set(['ENOTFOUND', 'EAI_AGAIN']);

async function pedir(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const response = await fetch(url, {
        method,
        redirect: 'follow',
        headers: { 'user-agent': UA, accept: '*/*' },
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 405 && method === 'HEAD') continue;
      return { status: response.status };
    } catch (err) {
      if (method === 'GET') {
        return {
          status: 0,
          code: err.cause?.code ?? err.name,
          reason: err.name === 'TimeoutError' ? 'sin respuesta' : err.message,
        };
      }
    }
  }
  return { status: 0, reason: 'sin respuesta' };
}

// Un fallo de red no es un enlace roto. El servidor de GitHub falla de vez en
// cuando, y sin reintento un parpadeo de medio segundo bloquea la publicación
// del día por un enlace que está perfectamente vivo. Solo se reintenta cuando
// no hubo respuesta: un 404 es un 404 a la primera.
async function head(url) {
  let ultimo = { status: 0, reason: 'sin respuesta' };
  for (let intento = 1; intento <= 3; intento++) {
    ultimo = await pedir(url);
    if (ultimo.status !== 0) return ultimo;
    if (intento < 3) await new Promise((listo) => setTimeout(listo, intento * 2000));
  }
  return ultimo;
}

async function pool(items, worker, size = 6) {
  const queue = [...items];
  const runners = Array.from({ length: Math.min(size, queue.length) }, async () => {
    while (queue.length) await worker(queue.shift());
  });
  await Promise.all(runners);
}

if (checkLinks) {
  const urls = [
    ...new Set([
      ...events.flatMap((e) => e.sources.map((s) => `${e.id}\u0000${s.url}`)),
      ...(only ? [] : deepSources().map((s) => `${s.id}\u0000${s.url}`)),
    ]),
  ];
  process.stderr.write(`Comprobando ${urls.length} enlaces…\n`);
  await pool(urls, async (item) => {
    const [id, url] = item.split('\u0000');
    const { status, reason, code } = await head(url);
    // 403, 429 y 451: el sitio bloquea a los robots, no es que el enlace esté roto.
    if (status === 404 || status === 410) error(id, `enlace roto (${status}): ${url}`);
    else if (status === 0 && SIN_DOMINIO.has(code)) error(id, `el dominio no existe (${code}): ${url}`);
    else if (status === 0) warn(id, `no se pudo conectar (${code}): ${url}`);
    else if (status >= 400) warn(id, `el enlace responde ${status} a un robot: ${url}`);
  });
}

// ── Resultado ───────────────────────────────────────────────────────────────
const errors = found.filter((f) => f.level === 'error');
const warnings = found.filter((f) => f.level === 'warn');

for (const f of warnings) console.log(`⚠ ${f.where}: ${f.message}`);
for (const f of errors) console.log(`✗ ${f.where}: ${f.message}`);

const n = events.length;
if (errors.length) {
  console.log(`\n${errors.length} problema(s) en ${n} noticia(s). No se publica.`);
  process.exit(1);
}
console.log(`\n✓ ${n} noticia(s) correctas${warnings.length ? `, ${warnings.length} aviso(s)` : ''}.`);
