#!/usr/bin/env node
// Crea el esqueleto de una noticia nueva.
//   npm run new -- <id> [--date AAAA-MM-DD] [--area ai] [--status by]

import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { EVENTS_DIR, AREAS, STATUSES } from '../src/lib/content.mjs';
import { isoToday } from '../src/lib/clock.mjs';

const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
  console.error('Uso: npm run new -- <id-en-minusculas-con-guiones> [--date AAAA-MM-DD] [--area ai] [--status by]');
  process.exit(1);
}

const area = flag('area', 'ai');
const status = flag('status', 'by');
if (!AREAS.includes(area)) { console.error(`--area debe ser uno de: ${AREAS.join(', ')}`); process.exit(1); }
if (!STATUSES.includes(status)) { console.error(`--status debe ser uno de: ${STATUSES.join(', ')}`); process.exit(1); }

const dir = join(EVENTS_DIR, id);
if (existsSync(dir)) { console.error(`Ya existe ${dir}`); process.exit(1); }
mkdirSync(dir, { recursive: true });

const data = {
  id,
  date: flag('date', isoToday()),
  area,
  status,
  kind: null,
  short: null,
  figure: { en: '', es: '' },
  sources: [{ name: '', url: 'https://' }],
  corrections: [],
};
writeFileSync(join(dir, 'data.json'), `${JSON.stringify(data, null, 2)}\n`);

const template = (lang) => `---
title: ""
deck: ""
figureCaption: ""
---

## what

${lang === 'es' ? 'Qué ha pasado, en una o dos párrafos.' : 'What happened, in one or two paragraphs.'}

## why

${lang === 'es' ? 'Por qué importa.' : 'Why it matters.'}

## unknown

${lang === 'es' ? 'Qué no se sabe todavía. Esta sección es obligatoria.' : 'What is not known yet. This section is required.'}
`;

writeFileSync(join(dir, 'en.md'), template('en'));
writeFileSync(join(dir, 'es.md'), template('es'));
console.log(`Creada ${dir}\nRellena data.json, en.md y es.md y pasa: npm run check -- --only ${id}`);
