// Markdown mínimo y seguro para los textos de las fichas.
// Escapa siempre el HTML y después admite enlaces, negrita y cursiva.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** @param {string} s */
export const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ESC[c]);

/** Solo se admiten enlaces externos https, raíces del sitio y anclas. */
const safeHref = (url) => /^(https:\/\/|\/|#)/.test(url);

/**
 * Convierte un párrafo a HTML. `[texto](url)`, `**negrita**`, `*cursiva*`.
 * @param {string} text
 * @returns {string}
 */
export function inlineToHtml(text) {
  let out = escapeHtml(text);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
    const href = url.replace(/&amp;/g, '&');
    if (!safeHref(href)) return label;
    const external = href.startsWith('https://');
    const attrs = external ? ' rel="noopener"' : '';
    return `<a href="${escapeHtml(href)}"${attrs}>${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  return out;
}

/**
 * Devuelve el texto plano de un párrafo (sin marcas), para resúmenes y comprobaciones.
 * @param {string} text
 */
export function inlineToText(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1$2');
}

/** @param {string[]} paragraphs */
export const paragraphsToHtml = (paragraphs) =>
  paragraphs.map((p) => `<p>${inlineToHtml(p)}</p>`).join('');
