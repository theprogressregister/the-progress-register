// Carga y valida las noticias de src/content/events.
// Lo usan tanto la web (en construcción) como scripts/check.mjs.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

export const LANGS = /** @type {const} */ (['en', 'es']);
export const AREAS = /** @type {const} */ (['ai', 'math', 'bio', 'tech', 'space', 'sec']);
export const STATUSES = /** @type {const} */ (['ok', 'by', 'rev']);
export const KINDS = /** @type {const} */ (['leap', 'candidate']);
export const SECTIONS = /** @type {const} */ (['what', 'why', 'unknown']);

// El registro empezó a publicar el 1 de diciembre de 2026. Todo lo que lleva
// fecha anterior se escribió mirando atrás, no el día que pasó: es archivo, no
// actualidad. Se publica igual —los días flojos se cubren con el archivo en vez
// de inflar una noticia— pero rotulado, para no confundir actividad editorial
// con progreso.
//
// No es un umbral que se pueda afinar, es una fecha: o el registro existía ese
// día o no existía. Por eso no hace falta marcar ninguna ficha a mano, y por eso
// no se puede olvidar el rótulo.
export const REGISTRO_DESDE = '2026-12-01';

/**
 * Las páginas que no son fichas y tienen tarjeta social propia en cada idioma,
 * en /og/<idioma>/<nombre>.png. Está aquí, al lado de los ids, porque el id de
 * una ficha no puede chocar con uno de estos nombres: el choque no daría error,
 * daría la tarjeta equivocada el día que alguien comparta la ficha.
 */
export const PAGE_CARDS = ['home', 'record', 'long', 'measures', 'method'];

/** ¿Esta ficha mira atrás? @param {{date: string}} e */
export const esArchivo = (e) => e.date < REGISTRO_DESDE;

/**
 * Un gran salto publicado que todavía no mueve el reloj.
 * La ficha está en la web y se lee entera; lo único que espera es el reloj.
 * @param {{kind: string|null, clock?: string|null}} e
 */
export const esperaReloj = (e) => e.kind === 'leap' && e.clock === 'pending';

// La raíz del proyecto: tanto `astro build` como `node scripts/check.mjs`
// se ejecutan desde ahí.
export const ROOT = process.env.PROJECT_ROOT || process.cwd();
export const EVENTS_DIR = join(ROOT, 'src', 'content', 'events');

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Un dibujo: un antes y un después, cada uno con sus figuras y su pie en los dos
// idiomas. Las figuras son listas cortas de números —los tipos están en
// src/lib/diagram.mjs— y no SVG escrito a mano, para que todos los dibujos de la
// web salgan del mismo sitio y se parezcan entre ellos.
const panelSchema = z.object({
  shapes: z.array(z.array(z.union([z.string(), z.number()]))).min(1),
  caption: z.object({ en: z.string().min(1), es: z.string().min(1) }),
});
export const diagramSchema = z.object({ before: panelSchema, after: panelSchema });

// Quién lo ha comprobado desde fuera, con nombre y apellidos. Esta web la
// escribe un modelo, y la única forma de que un gran salto pese es que haya una
// persona ajena dispuesta a que su nombre salga al lado. Mientras esté vacío, la
// ficha lo dice; no se finge una revisión que no existe.
const verifiedSchema = z.object({
  name: z.string().min(1),
  where: z.string().min(1),
  url: z.string().url().optional(),
});

export const dataSchema = z.object({
  id: z.string().regex(slug, 'el id debe ser minúsculas y guiones'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'la fecha debe ser AAAA-MM-DD'),
  area: z.enum(AREAS),
  status: z.enum(STATUSES),
  kind: z.enum(KINDS).nullable().default(null),
  // Un gran salto se publica como cualquier otra ficha, pero el reloj no se
  // mueve hasta que Alfonso lo confirma. Mientras tanto lleva "pending" aquí.
  //
  // Este es el único campo del esquema que no se deduce: poner el reloj a cero
  // es la afirmación más fuerte que hace esta web y es la que no debería tomar
  // sola la misma máquina que escribe la ficha. Todo lo demás —el rótulo del
  // archivo, el conflicto de interés— sale de los datos.
  //
  // Si falta, el salto cuenta. Es el lado seguro: una ficha escrita a mano a la
  // que se le olvide el campo mueve el reloj y se ve; al revés, el reloj se
  // quedaría quieto sin que nadie lo notara, que es el error que no avisa.
  clock: z.enum(['pending']).nullable().default(null),
  diagram: diagramSchema.nullable().default(null),
  verified: z.array(verifiedSchema).default([]),
  short: z.string().min(1).nullable().default(null),
  figure: z
    .object({ en: z.string().min(1), es: z.string().min(1) })
    .nullable()
    .default(null),
  sources: z
    .array(z.object({ name: z.string().min(1), url: z.string().url() }))
    .min(1, 'cada noticia necesita al menos una fuente'),
  corrections: z
    .array(
      z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        en: z.string().min(1),
        es: z.string().min(1),
      }),
    )
    .default([]),
});

export const textSchema = z.object({
  title: z.string().min(1).max(120),
  deck: z.string().min(1).max(300),
  figureCaption: z.string().min(1).optional(),
  what: z.array(z.string().min(1)).min(1, 'falta la sección "what"'),
  why: z.array(z.string().min(1)).min(1, 'falta la sección "why"'),
  unknown: z.array(z.string().min(1)).default([]),
});

/**
 * Separa el frontmatter YAML sencillo (clave: "valor JSON") del cuerpo.
 * @param {string} raw
 */
function splitFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error('falta el frontmatter entre --- y ---');
  /** @type {Record<string,string>} */
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const kv = line.match(/^([A-Za-z][\w]*):\s*(.*)$/);
    if (!kv) throw new Error(`línea de frontmatter no válida: ${line}`);
    const value = kv[2].trim();
    meta[kv[1]] =
      value.startsWith('"') || value.startsWith('[') || value.startsWith('{')
        ? JSON.parse(value)
        : value;
  }
  return { meta, body: match[2] };
}

/**
 * Divide el cuerpo en secciones `## what`, `## why`, `## unknown`.
 * @param {string} body
 */
function splitSections(body) {
  /** @type {Record<string,string[]>} */
  const out = { what: [], why: [], unknown: [] };
  let current = null;
  for (const block of body.split(/\r?\n\s*\r?\n/)) {
    const text = block.trim();
    if (!text) continue;
    const heading = text.match(/^##\s+(\w+)\s*$/);
    if (heading) {
      const key = heading[1].toLowerCase();
      if (!SECTIONS.includes(/** @type {any} */ (key))) {
        throw new Error(`sección desconocida "## ${heading[1]}"`);
      }
      current = key;
      continue;
    }
    if (!current) throw new Error('hay texto antes de la primera sección "## what"');
    out[current].push(text.replace(/\s*\r?\n\s*/g, ' '));
  }
  return out;
}

/**
 * @param {string} id
 * @param {'en'|'es'} lang
 */
export function loadText(id, lang) {
  const file = join(EVENTS_DIR, id, `${lang}.md`);
  if (!existsSync(file)) throw new Error(`falta ${lang}.md`);
  const { meta, body } = splitFrontmatter(readFileSync(file, 'utf8'));
  const parsed = textSchema.safeParse({ ...meta, ...splitSections(body) });
  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => `${i.path.join('.') || lang}: ${i.message}`).join('; '));
  }
  return parsed.data;
}

/** Lista de ids presentes en disco. */
export function eventIds() {
  return readdirSync(EVENTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

/**
 * Carga todas las noticias, de la más nueva a la más antigua.
 * Lanza un error con todos los problemas juntos si algo no valida.
 */
export function loadEvents() {
  /** @type {string[]} */
  const problems = [];
  /** @type {any[]} */
  const events = [];

  for (const id of eventIds()) {
    const dataFile = join(EVENTS_DIR, id, 'data.json');
    if (!existsSync(dataFile)) {
      problems.push(`${id}: falta data.json`);
      continue;
    }
    let data;
    try {
      data = dataSchema.parse(JSON.parse(readFileSync(dataFile, 'utf8')));
    } catch (err) {
      const issues = err?.issues
        ? err.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')
        : err.message;
      problems.push(`${id}/data.json: ${issues}`);
      continue;
    }
    if (data.id !== id) problems.push(`${id}: el campo id dice "${data.id}"`);

    /** @type {Record<string, any>} */
    const text = {};
    for (const lang of LANGS) {
      try {
        text[lang] = loadText(id, lang);
      } catch (err) {
        problems.push(`${id}/${lang}.md: ${err.message}`);
      }
    }
    if (text.en && text.es) events.push({ ...data, text });
  }

  if (problems.length) {
    const error = new Error(`Contenido no válido:\n  - ${problems.join('\n  - ')}`);
    error.problems = problems;
    throw error;
  }

  return events.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? -1 : 1));
}
