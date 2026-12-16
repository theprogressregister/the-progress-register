// Importa el prototipo (events.js) a src/content/events/<id>/{data.json,en.md,es.md}.
// Se ejecuta una sola vez. El archivo de entrada se trata como DATOS:
// se evalúa dentro de un contexto de vm sin require, sin process y sin acceso al disco.
//
//   node scripts/import-prototype.mjs <ruta a events.js>

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createContext, runInContext } from 'node:vm';

const SRC = process.argv[2];
if (!SRC) {
  console.error('Uso: node scripts/import-prototype.mjs <ruta a events.js>');
  process.exit(1);
}

const OUT = resolve(import.meta.dirname, '..', 'src', 'content', 'events');

const raw = readFileSync(resolve(SRC), 'utf8');
const sandbox = createContext(Object.create(null));
const EVENTS = runInContext(`${raw}\nEVENTS;`, sandbox, { timeout: 5000 });

const KIND = { leap: 'leap', cand: 'candidate' };

/** Valor YAML seguro: JSON.stringify produce un escalar entrecomillado válido. */
const y = (v) => JSON.stringify(v);

function markdown(parts, lang) {
  const [title, deck, what1, what2, why, unknown, caption] = parts;
  const fm = [
    '---',
    `title: ${y(title)}`,
    `deck: ${y(deck)}`,
    caption ? `figureCaption: ${y(caption)}` : null,
    '---',
    '',
  ].filter((l) => l !== null);

  const body = ['## what', '', what1];
  if (what2) body.push('', what2);
  body.push('', '## why', '', why);
  if (unknown) body.push('', '## unknown', '', unknown);
  body.push('');

  if (!title || !deck || !what1 || !why) {
    throw new Error(`${lang}: faltan campos obligatorios en "${title || '(sin título)'}"`);
  }
  return `${fm.join('\n')}\n${body.join('\n')}`;
}

let n = 0;
for (const e of EVENTS) {
  const dir = join(OUT, e.id);
  mkdirSync(dir, { recursive: true });

  const data = {
    id: e.id,
    date: e.d,
    area: e.a,
    status: e.st,
    kind: e.k ? KIND[e.k] : null,
    short: e.s ?? null,
    figure: e.f ? { en: e.f.en, es: e.f.es } : null,
    sources: (e.src ?? []).map(([name, url]) => ({ name, url })),
    corrections: [],
  };

  writeFileSync(join(dir, 'data.json'), `${JSON.stringify(data, null, 2)}\n`);
  writeFileSync(join(dir, 'en.md'), markdown(e.en, 'en'));
  writeFileSync(join(dir, 'es.md'), markdown(e.es, 'es'));
  n++;
}

console.log(`Importadas ${n} noticias a ${OUT}`);
