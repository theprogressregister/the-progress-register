import type { APIRoute } from 'astro';
import { loadEvents, esperaReloj } from '../../../lib/content.mjs';
import { renderCard } from '../../../lib/og.mjs';
import { shortDate } from '../../../lib/format.mjs';
import { t } from '../../../i18n/ui.mjs';

export function getStaticPaths() {
  const events = loadEvents();
  return (['en', 'es'] as const).flatMap((lang) =>
    events.map((event: any) => ({ params: { lang, id: event.id }, props: { event, lang } })),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const { event, lang } = props as any;
  const ui = t(lang);
  const png = await renderCard({
    title: event.text[lang].title,
    date: shortDate(event.date, lang),
    status: ui.status[event.status],
    candidate: event.kind === 'candidate' || esperaReloj(event),
  });
  return new Response(png, {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
