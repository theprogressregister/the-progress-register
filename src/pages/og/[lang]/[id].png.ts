import type { APIRoute } from 'astro';
import { loadEvents, esperaReloj, PAGE_CARDS } from '../../../lib/content.mjs';
import { renderCard } from '../../../lib/og.mjs';
import { shortDate } from '../../../lib/format.mjs';
import { daysSinceLastLeap } from '../../../lib/clock.mjs';
import { t } from '../../../i18n/ui.mjs';

// Las páginas que no son fichas también tienen su tarjeta, y en los dos idiomas.
// Antes había una sola, `/og/home.png`, escrita en inglés a mano: la portada en
// español se compartía con una imagen en inglés, y «Del fuego a hoy» no tenía
// ninguna. Van en esta misma ruta porque la tarjeta se dibuja igual —mismo
// marco, mismos colores— y partirla en cinco archivos solo repartiría el mismo
// código en cinco sitios. La lista vive en src/lib/content.mjs, al lado de los
// ids con los que no puede chocar.

export function getStaticPaths() {
  const events = loadEvents();
  return (['en', 'es'] as const).flatMap((lang) => [
    ...events.map((event: any) => ({ params: { lang, id: event.id }, props: { event, lang } })),
    ...PAGE_CARDS.map((page) => ({ params: { lang, id: page }, props: { page, lang } })),
  ]);
}

export const GET: APIRoute = async ({ props }) => {
  const { event, page, lang } = props as any;
  const ui = t(lang);

  let card;
  if (event) {
    card = {
      title: event.text[lang].title,
      date: shortDate(event.date, lang),
      status: ui.status[event.status],
      candidate: event.kind === 'candidate' || esperaReloj(event),
    };
  } else {
    const since = daysSinceLastLeap(loadEvents());
    const pages: Record<string, { title: string; date: string; status: string }> = {
      home: { title: `${since} ${ui.sinceHeadline}`, date: ui.tagline, status: ui.clockEmbedTitle },
      record: { title: ui.recordTitle, date: ui.tagline, status: ui.nav.record },
      long: { title: ui.deepTitle, date: ui.dayTitle, status: ui.nav.deep },
      measures: { title: ui.measuresTitle, date: ui.tagline, status: ui.nav.measures },
      method: { title: ui.methodTitle, date: ui.tagline, status: ui.nav.method },
    };
    card = pages[page];
  }

  const png = await renderCard(card);
  return new Response(png, {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
