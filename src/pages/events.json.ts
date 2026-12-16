import type { APIRoute } from 'astro';
import { loadEvents } from '../lib/content.mjs';
import { daysSinceLastLeap, leaps } from '../lib/clock.mjs';
import { eventPath } from '../i18n/ui.mjs';
import { SITE_URL, SITE_NAME } from '../../site.config.mjs';

export const GET: APIRoute = () => {
  const events = loadEvents();
  const body = {
    name: SITE_NAME,
    url: SITE_URL,
    generated: new Date().toISOString(),
    clock: {
      daysSinceLastConfirmedMilestone: daysSinceLastLeap(events),
      lastConfirmedMilestone: leaps(events).at(-1)?.id ?? null,
    },
    license: 'CC BY 4.0',
    events: events.map((e: any) => ({
      id: e.id,
      date: e.date,
      area: e.area,
      status: e.status,
      kind: e.kind,
      figure: e.figure,
      sources: e.sources,
      corrections: e.corrections,
      en: {
        title: e.text.en.title,
        deck: e.text.en.deck,
        url: `${SITE_URL}${eventPath('en', e.id)}`,
      },
      es: {
        title: e.text.es.title,
        deck: e.text.es.deck,
        url: `${SITE_URL}${eventPath('es', e.id)}`,
      },
    })),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' },
  });
};
