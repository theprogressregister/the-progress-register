// Fusiona la propuesta del día sola, pero solo cuando no hay nada que decidir.
//
//   node scripts/fusionar.mjs            la propuesta de la rama actual
//   node scripts/fusionar.mjs --pr 17    esa propuesta
//   node scripts/fusionar.mjs --seco     dice qué haría y no toca nada
//
// La idea: en un día normal no hay ninguna decisión que tomar —tres fuentes
// leídas, el comprobador en verde, nada en juego— y hacer que Alfonso pulse un
// botón solo le enseña a pulsarlo sin mirar, que es peor que no pulsarlo. Los
// días en que sí hay algo que decidir, la propuesta espera.
//
// Cierra en falso a propósito: si algo no se puede comprobar, no se fusiona.
// Un «no» de más cuesta un toque en el móvil; un «sí» de más publica algo que
// nadie ha leído, y lo que vende esta web es justamente que alguien lo leyó.

import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/lib/content.mjs';

const args = process.argv.slice(2);
const SECO = args.includes('--seco');
const pedido = args.includes('--pr') ? args[args.indexOf('--pr') + 1] : null;

// El `gh` de GitHub suele estar fuera del PATH de una tarea programada.
const GH = ['gh', `${process.env.HOME}/.local/bin/gh`].find((c) => {
  try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return true; } catch { return false; }
});
if (!GH) {
  console.error('✗ no encuentro `gh`. Sin él no se puede ni mirar la propuesta.');
  process.exit(1);
}
const gh = (...a) => execFileSync(GH, a, { encoding: 'utf8', cwd: ROOT });

// ── Las puertas ─────────────────────────────────────────────────────────────

// Solo las ramas que abren las tareas. Cualquier otra cosa la mira una persona.
const RAMAS = /^(noticias|semana|revision)\//;

// Y solo pueden tocar contenido. Un cambio de código, de workflow o de
// permisos no se fusiona solo aunque venga en la rama del día: ahí es donde
// un error deja de ser una ficha equivocada y pasa a ser otra cosa.
const TOCABLE = [/^src\/content\/events\//, /^src\/data\//];

// La tarea puede pedir que lo mire una persona, pero solo por los motivos que
// CLAUDE.md enumera, y entonces lo dice con todas las letras.
//
// Que no diga nada ya no para la propuesta. Antes hacia falta que escribiera
// «fusionate» y, si no, esperaba: eso convertia cualquier titubeo de la tarea en
// un dia sin publicar. Paso el 23 de diciembre de 2026 —dos fichas escritas y en
// verde, paradas por una cabecera `agent:` en la web de Moonshot, esperando un
// toque que nadie sabia que tenia que dar—.
//
// Quien decide son las cuatro puertas de arriba, que son hechos que se comprueban
// aqui mismo. Una tarea que se afirma segura de si misma no demuestra nada: si se
// equivoca al juzgar, se equivoca igual al firmar que no se ha equivocado.
//
// Sin el `-->` a proposito, para que valga tambien `<!-- fusion: a mano: gran
// salto -->` y el motivo salga en el veredicto.
const MARCA_NO = '<!-- fusion: a mano';
const MOTIVO = /<!-- fusion: a mano:?\s*([^>]*?)\s*-->/;

const motivos = [];
const para = (m) => motivos.push(m);

// Lo que conviene saber pero no cierra ninguna puerta.
const avisos = [];

const pr = JSON.parse(
  pedido
    ? gh('pr', 'view', pedido, '--json', 'number,title,body,headRefName,files,state,isDraft,comments')
    : gh('pr', 'view', '--json', 'number,title,body,headRefName,files,state,isDraft,comments'),
);

console.log(`Propuesta #${pr.number}: ${pr.title}`);
console.log(`Rama: ${pr.headRefName}`);

if (pr.state !== 'OPEN') para(`la propuesta está ${pr.state === 'MERGED' ? 'ya fusionada' : 'cerrada'}`);
if (pr.isDraft) para('está en borrador');
if (!RAMAS.test(pr.headRefName)) para(`la rama "${pr.headRefName}" no es de una tarea diaria, semanal ni mensual`);

const cuerpo = pr.body || '';
if (cuerpo.includes(MARCA_NO)) {
  const motivo = (cuerpo.match(MOTIVO) || [])[1];
  para(`la propia tarea ha pedido que la mires tú${motivo ? `: ${motivo}` : ''}`);
}

const ficheros = (pr.files || []).map((f) => f.path);
const fuera = ficheros.filter((p) => !TOCABLE.some((r) => r.test(p)));
if (fuera.length) para(`toca cosas que no son contenido: ${fuera.slice(0, 4).join(', ')}${fuera.length > 4 ? '…' : ''}`);

// ── Las fichas que trae ─────────────────────────────────────────────────────

const fichas = [...new Set(
  ficheros
    .map((p) => p.match(/^src\/content\/events\/([^/]+)\//))
    .filter(Boolean)
    .map((m) => m[1]),
)];

if (!fichas.length && !motivos.length) para('no trae ninguna ficha, así que no sé qué es');

for (const id of fichas) {
  const dir = join(ROOT, 'src', 'content', 'events', id);
  const jsonPath = join(dir, 'data.json');
  if (!existsSync(jsonPath)) {
    para(`la ficha "${id}" no está en esta copia: no puedo leerla para decidir`);
    continue;
  }
  let d;
  try { d = JSON.parse(readFileSync(jsonPath, 'utf8')); }
  catch (err) { para(`no puedo leer "${id}/data.json": ${err.message}`); continue; }

  // Un candidato no mueve el reloj —solo lo mueve un gran salto confirmado—,
  // asi que entra solo como cualquier otra ficha.
  //
  // Un gran salto si lo mueve, y esa es la unica decision editorial que sigue
  // esperando a Alfonso. Pero ya no espera la ficha: se publica con
  // `clock: "pending"`, se lee entera, se rotula «pendiente de confirmar» y el
  // reloj no se toca. Lo que espera es el reloj, que es lo unico que no deberia
  // mover sola la misma maquina que escribe la ficha.
  //
  // Un salto que llega sin ese campo moveria el reloj al fusionarse, asi que
  // espera. Es el lado seguro del olvido.
  if (d.kind === 'leap' && d.clock !== 'pending') {
    para(`"${id}" es un gran salto que movería el reloj: le falta "clock": "pending"`);
  }

  // Anthropic hace Claude, y Claude escribe esto. Esto cerraba la puerta, y la
  // cerraba en una de cada cuatro fichas: bastaba con mencionar a la empresa.
  //
  // La regla 2 no dice «que lo mire Alfonso», dice que una ficha sobre Anthropic
  // solo puede estar en `ok` con una fuente ajena. Y eso ya lo exige
  // `npm run check` —que es obligatorio para fusionar, y que ademas mira mas
  // ancho que esto: `anthropic|claude`—. Una puerta que solo añade espera sobre
  // una regla que ya se comprueba no protege de nada; entretiene. Asi que se
  // queda como aviso, y quien escribe esto lo dice el pie de cada pagina.
  const enAnthropic = (d.sources || []).some((s) => {
    try { return new URL(s.url).hostname.replace(/^www\./, '').endsWith('anthropic.com'); }
    catch { return false; }
  });
  const texto = ['en.md', 'es.md']
    .map((f) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), 'utf8') : ''))
    .join('\n');
  if (enAnthropic || /anthropic/i.test(texto)) {
    avisos.push(`"${id}" habla de Anthropic; la fuente ajena que exige la regla 2 la comprueba \`check\``);
  }
}

// ── Los textos de X, en la propuesta ────────────────────────────────────────

// En X se publica a mano, así que alguien tiene que leer esos textos. La tarea
// los dejaba en su mensaje final, y ahí es justo donde se perdían: ese mensaje
// vive en la pantalla de la tarea, y esa pantalla no la abre nadie. Pasó el 22
// de diciembre de 2026 —la propuesta entró sola, la web se actualizó, Bluesky
// lo anunció, y los dos textos de X no llegaron a ninguna parte—.
//
// Como comentario de la propuesta sí llegan: GitHub manda el aviso al correo y
// al móvil, que es donde se leen. Van en bloques sueltos, uno por mensaje,
// porque en el móvil cada bloque trae su botón de copiar y así no hay que
// seleccionar a dedo dentro de un pegote de texto.
//
// Va antes del veredicto a propósito: los textos hacen falta igual —o más— los
// días en que la propuesta se queda esperando.
//
// Y se sacan llamando al propio social.mjs en vez de rehacer el texto aquí. Un
// segundo sitio que arme los mensajes es un segundo sitio que se queda viejo el
// día que cambie el límite de caracteres o el idioma de un canal.
const MARCA_TEXTOS = '<!-- textos-x -->';
const IDIOMAS = { en: 'inglés', es: 'español' };

function textosDeX() {
  if (!fichas.length) return;
  // En seco se enseñan igual aunque la propuesta ya esté fusionada: así
  // `--pr 20 --seco` vuelve a dar los textos de un día que ya pasó, que es la
  // forma cómoda de recuperarlos si se perdieron.
  if (!SECO && pr.state !== 'OPEN') return;
  if (!SECO && (pr.comments || []).some((c) => (c.body || '').includes(MARCA_TEXTOS))) {
    console.log('\nLos textos de X ya estaban en la propuesta.');
    return;
  }

  let crudo;
  try {
    crudo = execFileSync(
      process.execPath,
      [join(ROOT, 'scripts', 'social.mjs'), '--copiar', '--json', '--ids', fichas.join(',')],
      { encoding: 'utf8', cwd: ROOT },
    );
  } catch (err) {
    console.error(`\n⚠ no he podido sacar los textos de X: ${err.stderr || err.message}`);
    return;
  }

  let datos;
  try { datos = JSON.parse(crudo); }
  catch (err) { console.error(`\n⚠ no entiendo lo que ha devuelto social.mjs: ${err.message}`); return; }
  if (!datos.fichas?.length) return;

  const lineas = [
    MARCA_TEXTOS,
    '## Para pegar en X',
    '',
    'En X se publica a mano: su API cobra 0,20 $ por cada mensaje con enlace, que',
    'son todos los nuestros. Cada ficha va partida en dos, porque un mensaje que',
    'saca al lector fuera de la red llega a menos gente: primero el mensaje suelto',
    'y después el enlace, colgado de él como respuesta. Se pegan en ese orden.',
    '',
    `En X solo se publica en ${datos.idioma.map((l) => IDIOMAS[l] || l).join(' y ')}. De Bluesky no hay`,
    'que hacer nada: sale sola al fusionar, y esa sí lleva los dos idiomas.',
  ];

  for (const f of datos.fichas) {
    lineas.push('', `### ${f.id} · ${f.date}${f.archivo ? ' · del archivo' : ''}`);
    for (const paso of f.pasos) {
      lineas.push('', `**${paso.rotulo}** · ${[...paso.texto].length}/${datos.limite}`, '', '```', paso.texto, '```');
    }
  }

  // En seco se enseña y no se toca nada, que es lo que --seco promete.
  const cuerpo = lineas.join('\n');
  if (SECO) {
    console.log('\n(en seco) el comentario que dejaría en la propuesta:\n');
    console.log(cuerpo);
    return;
  }

  try {
    gh('pr', 'comment', String(pr.number), '--body', cuerpo);
    console.log('\nLos textos de X quedan en un comentario de la propuesta.');
  } catch (err) {
    // Que no lleguen los textos no es motivo para no fusionar: la web es lo que
    // importa, y los textos se pueden volver a sacar a mano cuando sea.
    console.error(`\n⚠ no he podido comentar la propuesta: ${err.stderr || err.message}`);
    console.error(`  Se sacan con: npm run social -- --copiar --ids ${fichas.join(',')}`);
  }
}

textosDeX();

// ── El veredicto ────────────────────────────────────────────────────────────

if (avisos.length) {
  console.log('\nPara que conste:');
  for (const a of avisos) console.log(`  · ${a}`);
}

if (motivos.length) {
  console.log('\nNo se fusiona sola. Motivos:');
  for (const m of motivos) console.log(`  · ${m}`);
  console.log(pr.state === 'OPEN'
    ? '\nLa propuesta queda abierta para que la apruebe Alfonso.'
    : '\nNo hay nada que fusionar.');
  process.exit(0);
}

console.log(`\nFichas: ${fichas.join(', ')}`);
console.log('Nada que decidir: ni gran salto, ni candidato, ni Anthropic, y solo toca contenido.');

if (SECO) {
  console.log('\n(en seco: no se ha fusionado nada)');
  process.exit(0);
}

// --auto, no --merge: GitHub espera a que `check` acabe en verde. Si falla, la
// propuesta se queda abierta sola. Y como esto corre con las credenciales de
// Alfonso y no con las del robot, la fusión sí dispara el despliegue, que es
// quien sube la web y anuncia en Bluesky.
try {
  gh('pr', 'merge', String(pr.number), '--squash', '--auto', '--delete-branch');
  console.log('\nFusión automática activada: entra en cuanto `check` pase en verde.');
} catch (err) {
  console.error(`\n✗ GitHub no la acepta: ${err.stderr || err.message}`);
  console.error('La propuesta queda abierta; la fusiona Alfonso a mano.');
  process.exit(1);
}
