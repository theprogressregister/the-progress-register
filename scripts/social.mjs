// Anuncia en X y en Bluesky las fichas nuevas.
//
// Por defecto no publica nada: imprime lo que publicaría y se va. Hace falta
// --post para que salga de verdad, y aun así solo sale a la red donde haya
// claves. Las claves se leen del entorno, nunca de un archivo del repositorio.
//
//   node scripts/social.mjs                      lo del día más reciente, en seco
//   node scripts/social.mjs --ids a,b            esas fichas, en seco
//   node scripts/social.mjs --date 2026-12-17    las de ese día, en seco
//   node scripts/social.mjs --ids a --post       publica de verdad
//   node scripts/social.mjs --copiar             los textos pelados, para pegar a mano
//   node scripts/social.mjs --comprobar          ¿sigue valiendo la clave de Bluesky?
//   node scripts/social.mjs --pendientes         lo que la cuenta de Bluesky aún no ha dicho
//
// Cada ficha son dos mensajes: el inglés, y el español colgando de él como
// respuesta. Así quien siga la cuenta ve un hilo y no dos mensajes sueltos.
//
// En X se publica a mano. Su API dejó de ser gratis y cobra 0,20 $ por cada
// mensaje con enlace, que son todos los nuestros; con la cuenta recién abierta
// no sale a cuenta. --copiar escupe los textos sin adornos para pegarlos.
// Si algún día se pagan las claves de X, el automático ya está escrito.
//
// Y en X el enlace va aparte: un mensaje que saca al lector fuera de la red
// llega a menos gente, así que el titular viaja solo y los enlaces se cuelgan
// debajo, en la última respuesta del hilo. Solo afecta a --copiar. Bluesky no
// penaliza los enlaces y los suyos siguen dentro del mensaje, donde además los
// necesita para subrayarlos con una faceta.

import { createHmac, randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { loadEvents } from '../src/lib/content.mjs';

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const COPIAR = args.includes('--copiar');
const PENDIENTES = args.includes('--pendientes');
// --copiar nunca publica, aunque venga --post detrás.
const PUBLICAR = args.includes('--post') && !COPIAR;
const BASE = (process.env.SITE_URL || 'https://theprogressregister.com').replace(/\/$/, '');

const LIMITE = { x: 280, bluesky: 300 };
const ESTADO = {
  ok: { en: 'confirmed', es: 'confirmado' },
  by: { en: 'per its authors', es: 'según sus autores' },
  rev: { en: 'under review', es: 'en revisión' },
};

// ── Comprobar la conexión ───────────────────────────────────────────────────

// Entra en Bluesky y sale, sin publicar. Las app passwords se revocan y se
// escriben mal, y es mejor enterarse pulsando un botón que la mañana en que
// había algo que anunciar. Lo lanza el workflow "Comprobar redes" a mano.
if (args.includes('--comprobar')) {
  const handle = process.env.BLUESKY_HANDLE;
  const clave = process.env.BLUESKY_APP_PASSWORD;
  if (!handle || !clave) {
    console.error('✗ Bluesky: faltan BLUESKY_HANDLE o BLUESKY_APP_PASSWORD.');
    process.exit(1);
  }
  const r = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ identifier: handle, password: clave }),
  }).then((x) => x.json()).catch((e) => ({ error: 'SinRed', message: e.message }));

  if (r.accessJwt) {
    console.log(`✓ Bluesky: la clave vale. Entra como ${r.handle}`);
    process.exit(0);
  }
  // Lo que devuelve Bluesky es el motivo, nunca la clave.
  const motivo = [r.error, r.message].filter(Boolean).join(': ') || 'sin explicación';
  console.error(`✗ Bluesky no deja entrar como "${handle}" — ${motivo}`);
  if (r.error === 'AuthenticationRequired') {
    console.error('  Suele ser la contraseña mal copiada, o una app password revocada.');
  }
  process.exit(1);
}

// ── El texto ────────────────────────────────────────────────────────────────

const enlace = (e, lang) => `${BASE}${lang === 'es' ? '/es' : ''}/events/${e.id}/`;

// Se arma por trozos y se van quitando los prescindibles hasta que cabe. El
// titular y el enlace no se tocan nunca: sin ellos el mensaje no sirve de nada.
function componer(e, lang, limite, conEnlace = true) {
  const t = e.text?.[lang];
  if (!t) return null;
  const url = enlace(e, lang);
  const estado = ESTADO[e.status][lang];
  const cifra = e.figure?.[lang];
  const pie = t.figureCaption;

  const candidatos = [
    cifra && pie ? `${cifra} ${pie}` : null,
    cifra ? String(cifra) : null,
    null,
  ];
  for (const medio of candidatos) {
    const partes = [t.title, medio, `· ${estado}`, conEnlace ? url : null].filter(Boolean);
    const texto = partes.join('\n\n').replace(/\n\n· /, '\n· ');
    if ([...texto].length <= limite) return { texto, url };
  }
  const minimo = `${t.title}\n· ${estado}`;
  return { texto: conEnlace ? `${minimo}\n\n${url}` : minimo, url };
}

// ── Bluesky ─────────────────────────────────────────────────────────────────

// El enlace no se subraya solo: hay que decirle a Bluesky en qué bytes está.
function facetas(texto, url) {
  const bytes = Buffer.from(texto, 'utf8');
  const pos = bytes.indexOf(Buffer.from(url, 'utf8'));
  if (pos < 0) return [];
  return [{
    index: { byteStart: pos, byteEnd: pos + Buffer.byteLength(url, 'utf8') },
    features: [{ $type: 'app.bsky.richtext.facet#link', uri: url }],
  }];
}

async function bluesky(mensajes) {
  const handle = process.env.BLUESKY_HANDLE;
  const clave = process.env.BLUESKY_APP_PASSWORD;
  if (!handle || !clave) return { saltado: 'faltan BLUESKY_HANDLE o BLUESKY_APP_PASSWORD' };

  const pds = 'https://bsky.social/xrpc';
  const sesion = await fetch(`${pds}/com.atproto.server.createSession`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ identifier: handle, password: clave }),
  }).then((r) => r.json());
  if (!sesion.accessJwt) throw new Error(`Bluesky no deja entrar: ${JSON.stringify(sesion)}`);

  const cab = { 'content-type': 'application/json', authorization: `Bearer ${sesion.accessJwt}` };
  let raiz = null, padre = null;
  const salida = [];
  for (const m of mensajes) {
    const registro = {
      $type: 'app.bsky.feed.post',
      text: m.texto,
      facets: facetas(m.texto, m.url),
      createdAt: new Date().toISOString(),
      langs: [m.lang],
      ...(padre ? { reply: { root: raiz, parent: padre } } : {}),
    };
    const r = await fetch(`${pds}/com.atproto.repo.createRecord`, {
      method: 'POST', headers: cab,
      body: JSON.stringify({ repo: sesion.did, collection: 'app.bsky.feed.post', record: registro }),
    }).then((x) => x.json());
    if (!r.uri) throw new Error(`Bluesky rechaza el mensaje: ${JSON.stringify(r)}`);
    const ref = { uri: r.uri, cid: r.cid };
    raiz ??= ref;
    padre = ref;
    salida.push(r.uri);
  }
  return { publicado: salida };
}

// ── Qué falta por anunciar ──────────────────────────────────────────────────

// La cuenta de Bluesky se acuerda de lo publicado mejor que nosotros: cada
// mensaje lleva dentro el enlace de su ficha. Así que en vez de llevar una
// lista aparte —que habría que escribir en el repositorio, y en `main` no se
// escribe— se le pregunta a la propia cuenta qué enlaces ya ha dicho, y sale
// lo que falte. Sin esto, un anuncio perdido se pierde para siempre: el diff
// de una fusión solo pasa por aquí una vez.
const VENTANA_DIAS = 21; // si la cuenta lleva semanas muda, no se vacía el archivo encima
const TOPE = 6;          // si algo se tuerce, que no salga una ráfaga

// El historial es público: esto no usa la contraseña, solo el identificador.
async function yaAnunciadas(handle) {
  const vistos = new Set();
  let cursor = null;
  for (let pagina = 0; pagina < 4; pagina += 1) {
    const u = new URL('https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed');
    u.searchParams.set('actor', handle);
    u.searchParams.set('limit', '100');
    if (cursor) u.searchParams.set('cursor', cursor);
    const r = await fetch(u).then((x) => x.json());
    if (r.error) throw new Error(`Bluesky no deja leer el historial de "${handle}": ${r.error}`);
    for (const item of r.feed || []) {
      // El id de la ficha va en el enlace, y el enlace está en el texto y en la
      // faceta; se miran los dos de una vez serializando el registro entero.
      const crudo = JSON.stringify(item.post?.record ?? {});
      for (const m of crudo.matchAll(/\/events\/([a-z0-9-]+)\//g)) vistos.add(m[1]);
    }
    cursor = r.cursor;
    if (!cursor || !(r.feed || []).length) break;
  }
  return vistos;
}

// Cuándo se abrió la cuenta. Lo que es anterior no es un anuncio perdido: es
// el archivo, que nunca estuvo en Bluesky y no tiene por qué entrar ahora.
async function cuentaAbierta(handle) {
  const u = `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${encodeURIComponent(handle)}`;
  const r = await fetch(u).then((x) => x.json());
  if (!r.createdAt) throw new Error(`Bluesky no dice cuándo se abrió "${handle}": ${r.error || 'sin fecha'}`);
  return r.createdAt;
}

// Cuándo ENTRÓ la ficha en el repositorio, que no es la fecha del avance: una
// ficha escrita ayer puede llevar fecha del martes pasado, porque se cubren los
// días que faltan. Lo que decide si hay que anunciarla es cuándo se escribió.
function entroEnElRepositorio(id) {
  try {
    const salida = execFileSync('git', [
      'log', '--diff-filter=A', '--format=%aI', '--reverse', '--', `src/content/events/${id}/`,
    ], { encoding: 'utf8' }).trim();
    return salida.split('\n')[0] || null;
  } catch {
    return null; // sin historial (clon superficial) no se adivina: mejor callar
  }
}

// ── X ───────────────────────────────────────────────────────────────────────

const pct = (s) => encodeURIComponent(s).replace(/[!*'()]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function cabeceraOauth(metodo, url, claves) {
  const p = {
    oauth_consumer_key: claves.key,
    oauth_nonce: randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: claves.token,
    oauth_version: '1.0',
  };
  // El cuerpo va en JSON, así que no entra en la firma: solo los parámetros oauth.
  const orden = Object.keys(p).sort().map((k) => `${pct(k)}=${pct(p[k])}`).join('&');
  const base = [metodo.toUpperCase(), pct(url), pct(orden)].join('&');
  const secreto = `${pct(claves.secret)}&${pct(claves.tokenSecret)}`;
  p.oauth_signature = createHmac('sha1', secreto).update(base).digest('base64');
  return 'OAuth ' + Object.keys(p).sort().map((k) => `${pct(k)}="${pct(p[k])}"`).join(', ');
}

async function equis(mensajes) {
  const claves = {
    key: process.env.X_API_KEY,
    secret: process.env.X_API_SECRET,
    token: process.env.X_ACCESS_TOKEN,
    tokenSecret: process.env.X_ACCESS_SECRET,
  };
  if (Object.values(claves).some((v) => !v)) {
    return { saltado: 'faltan X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN o X_ACCESS_SECRET' };
  }
  const url = 'https://api.x.com/2/tweets';
  let padre = null;
  const salida = [];
  for (const m of mensajes) {
    const cuerpo = { text: m.texto, ...(padre ? { reply: { in_reply_to_tweet_id: padre } } : {}) };
    const r = await fetch(url, {
      method: 'POST',
      headers: { authorization: cabeceraOauth('POST', url, claves), 'content-type': 'application/json' },
      body: JSON.stringify(cuerpo),
    }).then((x) => x.json());
    if (!r.data?.id) throw new Error(`X rechaza el mensaje: ${JSON.stringify(r)}`);
    padre = r.data.id;
    salida.push(r.data.id);
  }
  return { publicado: salida };
}

// ── Lo que hay que anunciar ─────────────────────────────────────────────────

const eventos = await loadEvents();
let elegidas;
const ids = flag('--ids');
const fecha = flag('--date');
if (ids) {
  const pedidos = ids.split(/[\s,]+/).filter(Boolean);
  elegidas = pedidos.map((id) => {
    const e = eventos.find((x) => x.id === id);
    if (!e) throw new Error(`no existe la ficha "${id}"`);
    return e;
  });
} else if (PENDIENTES) {
  const handle = process.env.BLUESKY_HANDLE;
  if (!handle) {
    console.error('✗ falta BLUESKY_HANDLE: sin saber de qué cuenta se habla no se puede mirar qué le falta.');
    process.exit(1);
  }
  const [dichas, abierta] = await Promise.all([yaAnunciadas(handle), cuentaAbierta(handle)]);
  const ventana = new Date(Date.now() - VENTANA_DIAS * 864e5).toISOString();
  const corte = abierta > ventana ? abierta : ventana;
  const faltan = eventos
    .filter((e) => {
      if (dichas.has(e.id)) return false;
      const entro = entroEnElRepositorio(e.id);
      return entro !== null && entro >= corte;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
  console.log(`${handle} ya ha anunciado ${dichas.size} fichas.`);
  console.log(`Se mira lo escrito desde ${corte.slice(0, 10)}: faltan ${faltan.length}.`);
  if (faltan.length > TOPE) console.log(`Salen las ${TOPE} primeras; el resto, en la siguiente pasada.`);
  elegidas = faltan.slice(0, TOPE);
} else {
  const dia = fecha || eventos.map((e) => e.date).sort().at(-1);
  elegidas = eventos.filter((e) => e.date === dia);
}

if (!elegidas.length) {
  console.log('No hay nada que anunciar.');
  process.exit(0);
}

for (const e of elegidas) {
  const mensajes = ['en', 'es']
    .map((lang) => {
      const limite = Math.min(LIMITE.x, LIMITE.bluesky);
      const m = componer(e, lang, limite);
      return m && { ...m, lang };
    })
    .filter(Boolean);

  if (COPIAR) {
    // Para X se rehacen sin enlace: al quitarlo sobran unos cincuenta
    // caracteres, que es justo lo que suele faltarle al pie de la cifra.
    const pelados = ['en', 'es']
      .map((lang) => {
        const m = componer(e, lang, LIMITE.x, false);
        return m && { ...m, lang };
      })
      .filter(Boolean);

    const idioma = { en: 'INGLÉS', es: 'ESPAÑOL' };
    const pasos = pelados.map((m, i) => ({
      rotulo: i === 0
        ? `${idioma[m.lang]} — 1) el mensaje, suelto`
        : `${idioma[m.lang]} — ${i + 1}) respuesta al anterior`,
      texto: m.texto,
    }));
    pasos.push({
      rotulo: `ENLACES — ${pasos.length + 1}) última respuesta del hilo`,
      texto: pelados.map((m) => `${m.lang.toUpperCase()}: ${m.url}`).join('\n'),
    });

    // Nada de etiquetas pegadas al texto: lo que va debajo de cada rótulo se
    // selecciona entero y se pega en X tal cual.
    console.log(`\n===== ${e.id} · ${e.date} =====`);
    for (const paso of pasos) {
      console.log(`\n--- ${paso.rotulo} (${[...paso.texto].length}/${LIMITE.x}) ---\n`);
      console.log(paso.texto);
    }
    continue;
  }

  console.log(`\n── ${e.id} (${e.date}) ─────────────────────────────`);
  for (const m of mensajes) {
    console.log(`\n[${m.lang}] ${[...m.texto].length} caracteres`);
    console.log(m.texto);
  }

  if (!PUBLICAR) continue;

  // Lo que falta se deduce del historial de Bluesky, así que solo se le puede
  // devolver a Bluesky: X no sabe qué dijo ya y acabaría repitiéndose.
  const redes = PENDIENTES ? [['Bluesky', bluesky]] : [['Bluesky', bluesky], ['X', equis]];
  for (const [nombre, fn] of redes) {
    try {
      const r = await fn(mensajes);
      console.log(r.saltado ? `\n${nombre}: saltado, ${r.saltado}` : `\n${nombre}: ${r.publicado.join(' ')}`);
    } catch (err) {
      // Que falle una red no puede tumbar el despliegue ni impedir la otra.
      console.error(`\n${nombre}: ERROR ${err.message}`);
      process.exitCode = 1;
    }
  }
}

if (COPIAR) console.log('\n(solo texto: aquí no se publica nada)');
else if (!PUBLICAR) console.log('\n(en seco: no se ha publicado nada; hace falta --post)');
