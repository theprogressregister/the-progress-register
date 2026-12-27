// La tarjeta vieja. Ya no la usa ninguna página: cada una tiene la suya en su
// idioma, en /og/<idioma>/<pagina>.png. Se queda porque hay mensajes ya
// publicados que apuntan aquí, y un enlace compartido que de pronto no tiene
// imagen se ve peor que un archivo de sobra.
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
