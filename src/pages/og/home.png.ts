import type { APIRoute } from 'astro';
import { loadEvents } from '../../lib/content.mjs';
import { renderCard } from '../../lib/og.mjs';
import { daysSinceLastLeap } from '../../lib/clock.mjs';

export const GET: APIRoute = async () => {
  const events = loadEvents();
  const since = daysSinceLastLeap(events);
  const png = await renderCard({
    kicker: 'The Progress Register',
    title: `${since} days since the last confirmed milestone`,
    date: 'The living record of human progress',
    status: 'A daily record of AI, science and technology',
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
