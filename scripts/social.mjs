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
//   node scripts/social.mjs --copiar --json      los mismos, en crudo, para otro programa
//   node scripts/social.mjs --comprobar          ¿sigue valiendo la clave de Bluesky?
//   node scripts/social.mjs --pendientes         lo que la cuenta de Bluesky aún no ha dicho
//
// X VA SOLO EN INGLÉS (decidido el 22 de diciembre de 2026). Es la ventana
// internacional del registro, y además cada mensaje suyo con enlace cuesta
// 0,20 $: no se paga por decir dos veces lo mismo a un público que en su mayoría
// solo va a leer una de las dos.
//
// Bluesky sigue en los dos idiomas. Es gratis y se publica sola, su público es
// mayoritariamente anglófono, y quitarle el inglés habría sido dejar el idioma
// grande de esa red fuera del único canal que no cuesta nada. Cada ficha son dos
// mensajes: el inglés, y el español colgando de él como respuesta, así que quien
// siga la cuenta ve un hilo y no dos mensajes sueltos.
//
// Cambiar de idioma un canal es cambiar la línea de IDIOMA y nada más.
//
// En X se publica a mano. Su API dejó de ser gratis y cobra 0,20 $ por cada
// mensaje con enlace, que son todos los nuestros; con la cuenta recién abierta
// no sale a cuenta. --copiar escupe los textos sin adornos para pegarlos.
// Si algún día se pagan las claves de X, el automático ya está escrito.
//
// Y en X el enlace va aparte: un mensaje que saca al lector fuera de la red
// llega a menos gente, así que el titular viaja solo y el enlace va debajo, en
// una respuesta. Bluesky no penaliza los enlaces y los suyos siguen dentro del
// mensaje, donde además los necesita para subrayarlos con una faceta.

import { createHmac, randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { loadEvents, esArchivo } from '../src/lib/content.mjs';

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const COPIAR = args.includes('--copiar');
// --copiar escupe los textos para leerlos en una consola. Con --json salen
// ademas en crudo, para que otro programa los coloque donde se lean mejor:
// scripts/fusionar.mjs los deja como comentario de la propuesta, un bloque
// por mensaje, que en el movil se copia de un toque.
const JSON_SALIDA = args.includes('--json');
const PENDIENTES = args.includes('--pendientes');
// --copiar nunca publica, aunque venga --post detrás.
const PUBLICAR = args.includes('--post') && !COPIAR;
const BASE = (process.env.SITE_URL || 'https://theprogressregister.com').replace(/\/$/, '');

const LIMITE = { x: 280, bluesky: 300 };
const IDIOMA = { x: ['en'], bluesky: ['en', 'es'] };
const ESTADO = {
  ok: { en: 'confirmed', es: 'confirmado' },
  by: { en: 'per its authors', es: 'según sus autores' },
  rev: { en: 'under review', es: 'en revisión' },
};
// Una ficha del archivo se anuncia rotulada y con su año delante del titular.
// En la web se distingue sola porque se ordena por fecha; en una red social, no:
// ahí todo parece de hoy, y un avance de 2012 anunciado a secas se lee como una
// novedad. El rótulo es lo que impide confundir actividad editorial con progreso.
const ARCHIVO = { en: 'From the archive', es: 'Del archivo' };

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

  const encabezado = esArchivo(e)
    ? `${ARCHIVO[lang]} · ${e.date.slice(0, 4)}\n${t.title}`
    : t.title;

  const candidatos = [
    cifra && pie ? `${cifra} ${pie}` : null,
    cifra ? String(cifra) : null,
    null,
  ];
  for (const medio of candidatos) {
    const partes = [encabezado, medio, `· ${estado}`, conEnlace ? url : null].filter(Boolean);
    const texto = partes.join('\n\n').replace(/\n\n· /, '\n· ');
    if ([...texto].length <= limite) return { texto, url };
  }
  const minimo = `${encabezado}\n· ${estado}`;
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

// Bluesky se cae a ratos. El 21 de diciembre de 2026 devolvió UpstreamFailure
// justo en el segundo mensaje de una ficha: el inglés salió y el español no, y
// la ficha quedó coja. Un tropiezo de un segundo no debería costar un anuncio.
//
// Solo se reintenta lo que suena a pasajero. Un rechazo de verdad —la clave no
// vale, el texto es muy largo— falla a la primera, porque repetirlo no lo va a
// arreglar y solo retrasa el aviso.
const PASAJEROS = /UpstreamFailure|RateLimit|InternalServerError|Timeout|ECONNRESET|ETIMEDOUT|fetch failed|502|503|504/i;

async function conReintentos(que, fn, intentos = 4) {
  for (let i = 1; ; i += 1) {
    try {
      return await fn();
    } catch (err) {
      if (i >= intentos || !PASAJEROS.test(err.message)) throw err;
      const espera = 2 ** i * 500;
      console.error(`  ${que}: ${err.message}`);
      console.error(`  reintento ${i} de ${intentos - 1} dentro de ${espera / 1000} s`);
      await new Promise((r) => setTimeout(r, espera));
    }
  }
}

// `ancla` es el mensaje del que colgar el primero. Lo usa el rescate cuando el
// inglés ya está publicado y solo falta colgarle el español debajo.
async function bluesky(mensajes, ancla = null) {
  const handle = process.env.BLUESKY_HANDLE;
  const clave = process.env.BLUESKY_APP_PASSWORD;
  if (!handle || !clave) return { saltado: 'faltan BLUESKY_HANDLE o BLUESKY_APP_PASSWORD' };

  const pds = 'https://bsky.social/xrpc';
  const sesion = await conReintentos('entrando en Bluesky', async () => {
    const r = await fetch(`${pds}/com.atproto.server.createSession`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ identifier: handle, password: clave }),
    }).then((x) => x.json());
    if (!r.accessJwt) throw new Error(`Bluesky no deja entrar: ${JSON.stringify(r)}`);
    return r;
  });

  const cab = { 'content-type': 'application/json', authorization: `Bearer ${sesion.accessJwt}` };
  let raiz = ancla, padre = ancla;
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
    // Si un reintento llegara a duplicar un mensaje se vería en la cuenta y se
    // borra a mano; perderlo, en cambio, no se ve, que es lo que pasó el 21.
    const r = await conReintentos(`publicando el ${m.lang}`, async () => {
      const x = await fetch(`${pds}/com.atproto.repo.createRecord`, {
        method: 'POST', headers: cab,
        body: JSON.stringify({ repo: sesion.did, collection: 'app.bsky.feed.post', record: registro }),
      }).then((y) => y.json());
      if (!x.uri) throw new Error(`Bluesky rechaza el mensaje: ${JSON.stringify(x)}`);
      return x;
    });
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
  // Por idioma, no por ficha. Contar por ficha fue el error del 21 de
  // diciembre de 2026: con el inglés publicado y el español perdido, la ficha
  // figuraba como dicha y el rescate no la veía. El enlace ya distingue los
  // dos —`/events/x/` y `/es/events/x/`—, así que basta con mirarlo entero.
  const vistos = new Map();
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
      for (const m of crudo.matchAll(/(\/es)?\/events\/([a-z0-9-]+)\//g)) {
        const clave = `${m[1] ? 'es' : 'en'}:${m[2]}`;
        // Se guarda la referencia del mensaje, que es de lo que se cuelga el
        // que falte para que el hilo quede como si no hubiera fallado nada.
        if (!vistos.has(clave)) vistos.set(clave, { uri: item.post.uri, cid: item.post.cid });
      }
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
  const faltan = [];
  for (const e of eventos) {
    const entro = entroEnElRepositorio(e.id);
    if (entro === null || entro < corte) continue;
    const idiomas = IDIOMA.bluesky.filter((lang) => !dichas.has(`${lang}:${e.id}`));
    if (!idiomas.length) continue;
    // Si el inglés ya salió y solo falta el español, el español se cuelga de
    // él en vez de salir suelto: el hilo queda igual que si no hubiera fallado.
    const ancla = idiomas.includes('en') ? null : dichas.get(`en:${e.id}`) || null;
    faltan.push({ ...e, _idiomas: idiomas, _ancla: ancla });
  }
  faltan.sort((a, b) => a.date.localeCompare(b.date));
  const sueltos = faltan.reduce((n, e) => n + e._idiomas.length, 0);
  console.log(`${handle} tiene ${dichas.size} mensaje(s) publicados.`);
  console.log(`Se mira lo escrito desde ${corte.slice(0, 10)}: faltan ${sueltos} mensaje(s) en ${faltan.length} ficha(s).`);
  for (const e of faltan) {
    console.log(`  · ${e.id}: falta ${e._idiomas.join(' y ')}${e._ancla ? ' (se cuelga del inglés que ya está)' : ''}`);
  }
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

// Qué le toca a cada canal. Son mensajes distintos, no el mismo en dos sitios:
// cada red tiene su idioma, su límite de caracteres y su manera de llevar el
// enlace. En X el titular viaja solo y el enlace va en una respuesta; en Bluesky
// el enlace va dentro del mensaje, que es donde la faceta puede subrayarlo.
function mensajesPara(e, canal) {
  const idiomas = IDIOMA[canal].filter((lang) => !e._idiomas || e._idiomas.includes(lang));
  if (!idiomas.length) return [];

  if (canal === 'bluesky') {
    return idiomas
      .map((lang) => { const m = componer(e, lang, LIMITE.bluesky); return m && { ...m, lang }; })
      .filter(Boolean);
  }

  const pelados = idiomas
    .map((lang) => { const m = componer(e, lang, LIMITE.x, false); return m && { ...m, lang }; })
    .filter(Boolean);
  if (!pelados.length) return [];
  // La última del hilo: solo el enlace, que es lo que se penaliza.
  const enlaces = pelados.map((m) => m.url).join('\n');
  return [...pelados, { texto: enlaces, url: pelados[0].url, lang: pelados[0].lang, soloEnlace: true }];
}

const bloques = [];

for (const e of elegidas) {
  if (COPIAR) {
    const pasos = mensajesPara(e, 'x').map((m, i, todos) => ({
      rotulo: m.soloEnlace
        ? `${i + 1}) respuesta con el enlace`
        : i === 0
          ? `1) el mensaje, suelto`
          : `${i + 1}) respuesta al anterior`,
      texto: m.texto,
    }));
    if (!pasos.length) continue;

    if (JSON_SALIDA) {
      bloques.push({ id: e.id, date: e.date, archivo: esArchivo(e), pasos });
      continue;
    }

    // Nada de etiquetas pegadas al texto: lo que va debajo de cada rótulo se
    // selecciona entero y se pega en X tal cual.
    console.log(`\n===== ${e.id} · ${e.date} · X (${IDIOMA.x.join(', ')}) =====`);
    for (const paso of pasos) {
      console.log(`\n--- ${paso.rotulo} (${[...paso.texto].length}/${LIMITE.x}) ---\n`);
      console.log(paso.texto);
    }
    continue;
  }

  const mensajes = mensajesPara(e, 'bluesky');
  console.log(`\n── ${e.id} (${e.date}) ─────────────────────────────`);
  for (const m of mensajes) {
    console.log(`\n[Bluesky · ${m.lang}] ${[...m.texto].length} caracteres`);
    console.log(m.texto);
  }
  if (!mensajes.length) console.log('\n(nada que decir en Bluesky)');

  if (!PUBLICAR) continue;

  // Lo que falta se deduce del historial de Bluesky, así que solo se le puede
  // devolver a Bluesky: X no sabe qué dijo ya y acabaría repitiéndose.
  const canales = PENDIENTES
    ? [['Bluesky', bluesky, 'bluesky']]
    : [['Bluesky', bluesky, 'bluesky'], ['X', equis, 'x']];
  for (const [nombre, fn, canal] of canales) {
    const suyos = canal === 'bluesky' ? mensajes : mensajesPara(e, canal);
    if (!suyos.length) continue;
    try {
      const r = await fn(suyos, e._ancla || null);
      console.log(r.saltado ? `\n${nombre}: saltado, ${r.saltado}` : `\n${nombre}: ${r.publicado.join(' ')}`);
    } catch (err) {
      // Que falle una red no puede tumbar el despliegue ni impedir la otra.
      console.error(`\n${nombre}: ERROR ${err.message}`);
      process.exitCode = 1;
    }
  }
}

if (COPIAR && JSON_SALIDA) {
  console.log(JSON.stringify({ limite: LIMITE.x, idioma: IDIOMA.x, fichas: bloques }, null, 2));
} else if (COPIAR) console.log('\n(solo texto: aquí no se publica nada)');
else if (!PUBLICAR) console.log('\n(en seco: no se ha publicado nada; hace falta --post)');
