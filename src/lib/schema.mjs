// Quién publica esto, dicho una sola vez.
//
// Antes cada página se inventaba su propia Organization con el nombre y la URL
// sueltos: la portada una, y cada ficha otras dos (autor y editor). Para un
// buscador eso no es una entidad repetida, son muchas entidades distintas que
// se llaman igual. Con un `@id` compartido son la misma, y lo que se diga de
// ella en cualquier página vale para todas.

import { SITE_NAME, SITE_URL, SITE_ALT_NAMES, SITE_PROFILES } from '../../site.config.mjs';

export const ORG_ID = `${SITE_URL}/#organizacion`;
export const SITIO_ID = `${SITE_URL}/#sitio`;

export const organizacion = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  alternateName: SITE_ALT_NAMES,
  url: SITE_URL,
  sameAs: SITE_PROFILES,
});
