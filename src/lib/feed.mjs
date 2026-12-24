// El RSS de cada idioma. Lo que publica es lo mismo que la web.

import { t, eventPath, base } from '../i18n/ui.mjs';
import { utc } from './clock.mjs';
import { SITE_NAME } from '../../site.config.mjs';
import { esperaReloj } from './content.mjs';

/**
 * @param {any[]} events
 * @param {'en'|'es'} lang
 * @param {URL|string|undefined} site
 * @param {{only?: 'leaps'}} options `only: 'leaps'` deja solo los grandes saltos
 *   confirmados. Es lo más parecido a un aviso por correo que se puede dar sin
 *   depender de nadie: una entrada cada vez que el reloj vuelve a cero, que al
 *   ritmo de ahora son unas pocas al año.
 */
export function buildFeed(events, lang, site, options = {}) {
  const ui = t(lang);
  const origin = String(site ?? '').replace(/\/$/, '');
  const onlyLeaps = options.only === 'leaps';
  if (onlyLeaps) {
    events = events.filter((e) => e.kind === 'leap' && e.status === 'ok' && e.clock !== 'pending');
  }
  return {
    title: onlyLeaps ? ui.leapsFeedTitle : `${SITE_NAME} — ${ui.tagline}`,
    description: onlyLeaps ? ui.leapsFeedLead : ui.description,
    site: `${origin}${base(lang)}/`,
    trailingSlash: false,
    xmlns: { content: 'http://purl.org/rss/1.0/modules/content/' },
    customData: `<language>${ui.locale}</language>`,
    items: events.slice(0, 60).map((e) => ({
      title: e.text[lang].title,
      description: e.text[lang].deck,
      link: `${origin}${eventPath(lang, e.id)}`,
      pubDate: new Date(utc(e.date)),
      categories: [ui.area[e.area], esperaReloj(e) ? ui.kindAwaiting : e.kind ? ui.kind[e.kind] : ui.status[e.status]],
      content: [
        `<p><strong>${escapeXml(e.text[lang].deck)}</strong></p>`,
        `<h2>${escapeXml(ui.what)}</h2>`,
        ...e.text[lang].what.map((p) => `<p>${escapeXml(p)}</p>`),
        `<h2>${escapeXml(ui.why)}</h2>`,
        ...e.text[lang].why.map((p) => `<p>${escapeXml(p)}</p>`),
        ...(e.text[lang].unknown.length
          ? [`<h2>${escapeXml(ui.unknown)}</h2>`, ...e.text[lang].unknown.map((p) => `<p>${escapeXml(p)}</p>`)]
          : []),
        `<h2>${escapeXml(ui.sources)}</h2><ul>${e.sources
          .map((s) => `<li><a href="${escapeXml(s.url)}">${escapeXml(s.name)}</a></li>`)
          .join('')}</ul>`,
      ].join(''),
    })),
  };
}

const escapeXml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
