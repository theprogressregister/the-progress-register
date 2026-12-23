// La plantilla de los dibujos: circulos, lineas y los tres colores de la casa.
//
// Un dibujo no se escribe como SVG en los datos, porque entonces cada ficha
// tendria su propio estilo y en un mes la web seria doce webs. Se escribe como
// una lista corta de figuras —un punto, una linea, un anillo de puntos, una
// rejilla— y este archivo las dibuja siempre igual. Asi el dibujo dice lo que
// cambio y no quien lo dibujo.
//
// Cada figura es un array: el primer elemento es el tipo y el resto, numeros en
// una caja de 100x100. El relleno es un codigo, no un color, para que el tema
// claro y el oscuro no haya que pensarlos dos veces:
//   0  solo el borde            2  tinta (el color del texto)
//   1  naranja                  3  el fondo de la pagina, con borde naranja
export const FILLS = {
  0: 'fill="none" stroke="currentColor" stroke-width="1.6"',
  1: 'fill="var(--hot)"',
  2: 'fill="currentColor"',
  3: 'fill="var(--bg)" stroke="var(--hot)" stroke-width="1.6"',
};

const STROKE = 'stroke="currentColor" stroke-width="1.4" stroke-linecap="round"';

const n2 = (v) => Number(v.toFixed(2));

/** Posiciones de `n` puntos repartidos en un circulo, empezando arriba. */
function ringPoints(cx, cy, r, n) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [n2(cx + r * Math.cos(a)), n2(cy + r * Math.sin(a))];
  });
}

const circle = (x, y, r, fill) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" ${FILLS[fill] ?? FILLS[2]}/>`;
const line = (x1, y1, x2, y2) => `<path d="M${n2(x1)} ${n2(y1)}L${n2(x2)} ${n2(y2)}" ${STROKE}/>`;

/**
 * Convierte una figura en trozos de SVG.
 * @param {any[]} shape
 */
export function shapeToSvg(shape) {
  const [kind, ...a] = shape;
  switch (kind) {
    case 'c':
      return circle(a[0], a[1], a[2], a[3] ?? 2);
    case 'l':
      return line(a[0], a[1], a[2], a[3]);
    case 'ring':
      return ringPoints(a[0], a[1], a[2], a[3])
        .map(([x, y]) => circle(x, y, a[4], a[5] ?? 2))
        .join('');
    case 'spokes':
      return ringPoints(a[0], a[1], a[2], a[3])
        .map(([x, y]) => line(a[0], a[1], x, y))
        .join('');
    case 'mesh': {
      const points = ringPoints(a[0], a[1], a[2], a[3]);
      let out = '';
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          out += line(points[i][0], points[i][1], points[j][0], points[j][1]);
        }
      }
      return out;
    }
    case 'grid': {
      const [x, y, w, h, cols, rows, r, fill] = a;
      let out = '';
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const px = cols === 1 ? x + w / 2 : x + (w * i) / (cols - 1);
          const py = rows === 1 ? y + h / 2 : y + (h * j) / (rows - 1);
          out += circle(px, py, r, fill ?? 2);
        }
      }
      return out;
    }
    case 'row': {
      const [x, y, w, count, r, fill] = a;
      let out = '';
      for (let i = 0; i < count; i++) {
        out += circle(count === 1 ? x + w / 2 : x + (w * i) / (count - 1), y, r, fill ?? 2);
      }
      return out;
    }
    default:
      return '';
  }
}

export const panelToSvg = (shapes) => (shapes ?? []).map(shapeToSvg).join('');

/** Ancho y alto de la caja de los dos paneles juntos, con el hueco de en medio. */
export const BOX = { w: 220, h: 100, gap: 120 };

/**
 * El SVG entero de un dibujo: el antes a la izquierda, el despues a la derecha
 * y una flecha de seis segundos entre los dos. Los dos paneles se ven siempre:
 * una animacion que esconda la mitad obliga a esperar para entender el dibujo.
 * @param {{before:{shapes:any[]}, after:{shapes:any[]}}} diagram
 */
export function diagramMarkup(diagram) {
  const before = panelToSvg(diagram?.before?.shapes);
  const after = panelToSvg(diagram?.after?.shapes);
  if (!before && !after) return '';
  const y = BOX.h / 2;
  const arrow =
    `<g class="dg-arrow" aria-hidden="true">` +
    `<path d="M104 ${y}h12" stroke="var(--hot)" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M112 ${y - 4}l5 4-5 4" fill="none" stroke="var(--hot)" stroke-width="2" ` +
    `stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return (
    `<g class="dg-a">${before}</g>` +
    `<g class="dg-b" transform="translate(${BOX.gap} 0)">${after}</g>` +
    arrow
  );
}
