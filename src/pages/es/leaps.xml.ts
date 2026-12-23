import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { loadEvents } from '../../lib/content.mjs';
import { buildFeed } from '../../lib/feed.mjs';

export const GET: APIRoute = (context) =>
  rss(buildFeed(loadEvents(), 'es', context.site, { only: 'leaps' }));
