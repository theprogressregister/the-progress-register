// Extrae las cifras de un texto para comprobar que coinciden entre idiomas.
// En español 1.081 son mil ochenta y uno y 15,3 son quince coma tres; en inglés al revés.

/**
 * @param {string} token
 * @param {'en'|'es'} lang
 * @returns {number|null}
 */
function normalise(token, lang) {
  let s = token.replace(/[.,]+$/, '');
  if (!s) return null;

  const thousands = lang === 'es' ? '.' : ',';
  const decimal = lang === 'es' ? ',' : '.';

  // Miles agrupados: 1.081 / 1,081 (y 1.234.567)
  const grouped = new RegExp(`^\\d{1,3}(\\${thousands}\\d{3})+(\\${decimal}\\d+)?$`);
  if (grouped.test(s)) {
    s = s.split(thousands).join('');
  }
  s = s.split(decimal).join('.');
  // Lo que quede del otro separador se descarta: era parte de un nombre (GPT-4.1, ARC-AGI-3)
  s = s.split(thousands).join('.');

  const parts = s.split('.');
  if (parts.length > 2) return null; // versiones tipo 5.2.1: no es una cifra
  const value = Number(s);
  return Number.isFinite(value) ? value : null;
}

/**
 * Cifras que aparecen en un texto, sin repetir.
 * @param {string} text
 * @param {'en'|'es'} lang
 * @returns {Set<number>}
 */
export function numbersIn(text, lang) {
  const out = new Set();
  for (const match of text.matchAll(/\d[\d.,]*/g)) {
    const value = normalise(match[0], lang);
    if (value !== null) out.add(value);
  }
  return out;
}

// El inglés dice «billion» donde el español dice «mil millones»: 50 frente a 50.000.
// Es una diferencia del idioma, no un error, así que las cifras sueltas que solo se
// distinguen por ese factor de mil se dan por iguales.
const SCALE = 1000;

/**
 * Cifras que están en un conjunto y no en el otro, descontando la escala billion/mil millones.
 * @param {Set<number>} a cifras del idioma que se revisa
 * @param {Set<number>} b cifras del otro idioma
 * @param {'up'|'down'} direction 'up' si `a` es el idioma de la cifra pequeña (inglés)
 */
export function missing(a, b, direction) {
  return [...a]
    .filter((x) => {
      if (b.has(x)) return false;
      const paired = direction === 'up' ? x * SCALE : x / SCALE;
      return !b.has(paired);
    })
    .sort((x, y) => x - y);
}
