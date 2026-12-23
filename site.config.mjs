// Ajustes del sitio. SITE_URL manda: en GitHub se pone como variable del repositorio.
export const SITE_URL = (process.env.SITE_URL || 'https://the-progress-register.pages.dev').replace(/\/$/, '');
export const SITE_NAME = 'The Progress Register';
// Con qué nombres busca la gente esto. `SITE_NAME` es el de verdad; los demás
// están porque nadie teclea un nombre como se escribe: lo escribe todo junto, o
// sin el artículo, o con el dominio detrás. Un buscador que no sabe que
// «theprogressregister» y «The Progress Register» son la misma cosa enseña otra.
//
// Se declaran aquí y no en el texto visible de la web a propósito. Repetir el
// nombre sin espacios dentro de los párrafos para que lo lea un robot es escribir
// para la máquina y no para quien lee, y se nota.
export const SITE_ALT_NAMES = [
  'theprogressregister',
  'theprogressregister.com',
  'Progress Register',
  'progressregister',
];

// Los perfiles oficiales. En schema.org esto es `sameAs`, y es la señal que de
// verdad pesa: un nombre alternativo solo se declara, mientras que esto se puede
// comprobar, porque los perfiles enlazan de vuelta a la web. Por eso los enlaces
// del pie llevan `rel="me"`: son las dos mitades de la misma afirmación.
export const SITE_PROFILES = [
  'https://x.com/TheProgressReg',
  'https://bsky.app/profile/theprogress.bsky.social',
  'https://github.com/theprogressregister',
];

export const DEFAULT_LANG = 'en';
export const LANGS = ['en', 'es'];
