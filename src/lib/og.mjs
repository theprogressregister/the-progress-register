// Imagen social de 1200 × 630, con el mismo diseño que la tarjeta del final de cada ficha.
// Los círculos reproducen el degradado radial del CSS: centro en la esquina inferior derecha.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { ROOT } from './content.mjs';

export const WIDTH = 1200;
export const HEIGHT = 630;

const fontDir = join(ROOT, 'assets', 'fonts');
let fonts = null;
const loadFonts = () => {
  fonts ??= [
    { name: 'Schibsted Grotesk', data: readFileSync(join(fontDir, 'SchibstedGrotesk-Regular.ttf')), weight: 400, style: 'normal' },
    { name: 'Schibsted Grotesk', data: readFileSync(join(fontDir, 'SchibstedGrotesk-Bold.ttf')), weight: 700, style: 'normal' },
  ];
  return fonts;
};

// Radio del degradado: hasta la esquina más lejana.
const RAY = Math.hypot(WIDTH, HEIGHT);
const STOPS = [0.58, 0.44, 0.3, 0.19, 0.1, 60 / RAY];

const PALETTE = {
  normal: { base: '#ff5426', rings: ['#eb4d23', '#d84720', '#ad391a', '#7a2812', '#3d1409', '#0f0c0b'], ink: '#0f0c0b' },
  candidate: { base: '#0f0c0b', rings: ['#1b0e0a', '#2a1009', '#3d1409', '#5a1e0d', '#8e2f15', '#ff5426'], ink: '#ffffff' },
};

// Altura libre para el titular, descontados el rótulo de arriba, la fecha de abajo y los márgenes.
const TITLE_BUDGET = 330;
const SIZES = [98, 90, 82, 74, 66, 58, 52, 46];

/**
 * Elige el mayor tamaño de letra con el que el titular cabe sin pisar la fecha.
 * La anchura media de carácter de esta tipografía en negrita es ~0,55 del cuerpo,
 * y el 0,85 descuenta lo que se pierde al cortar por palabras.
 */
function fitTitle(title, width) {
  for (const size of SIZES) {
    const perLine = ((width / (0.55 * size)) * 0.85) || 1;
    const lines = Math.max(1, Math.ceil(title.length / perLine));
    if (lines * size * 1.06 <= TITLE_BUDGET) return size;
  }
  return SIZES.at(-1);
}

const circle = (radius, color) => ({
  type: 'div',
  props: {
    style: {
      position: 'absolute',
      left: WIDTH - radius,
      top: HEIGHT - radius,
      width: radius * 2,
      height: radius * 2,
      borderRadius: radius,
      background: color,
    },
  },
});

/**
 * @param {{title:string, date:string, status:string, candidate?:boolean, kicker?:string}} card
 */
function tree({ title, date, status, candidate = false, kicker = 'The Progress Register' }) {
  const palette = candidate ? PALETTE.candidate : PALETTE.normal;
  const pad = 60;
  const inner = WIDTH - pad * 2;
  // satori no entiende porcentajes ni `margin:auto`: todo va en píxeles.
  const titleWidth = Math.round(inner * 0.84);
  const size = fitTitle(title, titleWidth);

  return {
    type: 'div',
    props: {
      style: {
        width: WIDTH,
        height: HEIGHT,
        display: 'flex',
        position: 'relative',
        background: palette.base,
        fontFamily: 'Schibsted Grotesk',
        color: palette.ink,
        overflow: 'hidden',
      },
      children: [
        ...STOPS.map((s, i) => circle(RAY * s, palette.rings[i])),
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              left: 0,
              top: 0,
              width: WIDTH,
              height: HEIGHT,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: pad,
            },
            children: [
              {
                type: 'div',
                props: { style: { display: 'flex', fontSize: 40, fontWeight: 400 }, children: kicker },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    width: titleWidth,
                    fontSize: size,
                    fontWeight: 700,
                    lineHeight: 1.04,
                    letterSpacing: -2,
                    marginTop: 24,
                    marginBottom: 24,
                    flexShrink: 0,
                  },
                  children: title,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    fontSize: 38,
                    fontWeight: 400,
                    lineHeight: 1.3,
                    flexShrink: 0,
                  },
                  children: [
                    { type: 'div', props: { style: { display: 'flex' }, children: date } },
                    { type: 'div', props: { style: { display: 'flex' }, children: status } },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };
}

/** @returns {Promise<Buffer>} PNG de 1200 × 630 */
export async function renderCard(card) {
  const svg = await satori(tree(card), { width: WIDTH, height: HEIGHT, fonts: loadFonts() });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng());
}
