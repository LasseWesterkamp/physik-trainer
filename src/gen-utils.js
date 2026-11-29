// Hilfsfunktionen für Rechenaufgaben-Generatoren.
// Reines JavaScript ohne Browser-APIs, damit die Tests auch in Node laufen.
import { unitTex } from './units.js';

/** Seedbarer Zufallsgenerator (mulberry32) mit bequemen Helfern. */
export function makeRng(seed = Math.floor(Math.random() * 2 ** 32)) {
  let a = seed >>> 0;
  const next = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    next,
    /** Gleichverteilte Zahl in [a, b) */
    float: (lo, hi) => lo + (hi - lo) * next(),
    /** Ganze Zahl in [lo, hi] */
    int: (lo, hi) => Math.floor(lo + (hi - lo + 1) * next()),
    /** Zufälliges Vielfaches von s in [lo, hi], sauber gerundet */
    step: (lo, hi, s) => {
      const n = Math.round((hi - lo) / s);
      return roundTo(lo + s * Math.floor((n + 1) * next()), s);
    },
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p = 0.5) => next() < p,
    shuffle: (arr) => {
      const b = arr.slice();
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    },
  };
  return r;
}

function decimals(s) {
  const str = String(s);
  if (str.includes('e-')) return parseInt(str.split('e-')[1], 10);
  return str.includes('.') ? str.split('.')[1].length : 0;
}
export function roundTo(x, s) {
  return +(Math.round(x / s) * s).toFixed(decimals(s));
}

/** Auf n signifikante Stellen runden */
export function sig(x, n = 3) {
  if (!isFinite(x) || x === 0) return x;
  return parseFloat(x.toPrecision(n));
}

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

function splitSci(v) {
  const e = Math.floor(Math.log10(Math.abs(v)));
  let m = sig(v / 10 ** e, 6);
  return { m, e };
}
function useSci(v) {
  const av = Math.abs(v);
  return av !== 0 && (av >= 1e6 || av < 1e-3);
}

/** Zahl als Klartext im deutschen Format: 1,23 bzw. 1,6·10⁻¹⁹ */
export function fmt(x, n = 3) {
  if (!isFinite(x)) return '?';
  const v = sig(x, n);
  if (useSci(v)) {
    const { m, e } = splitSci(v);
    const ms = String(sig(m, n)).replace('.', ',');
    return `${ms}·10${String(e).split('').map((c) => SUP[c]).join('')}`;
  }
  return String(v).replace('.', ',');
}

/** Zahl für KaTeX: 1{,}23 bzw. 1{,}6\cdot 10^{-19} */
export function F(x, n = 3) {
  if (!isFinite(x)) return '?';
  const v = sig(x, n);
  if (useSci(v)) {
    const { m, e } = splitSci(v);
    const ms = String(sig(m, n)).replace('.', '{,}');
    return ms === '1' ? `10^{${e}}` : `${ms}\\cdot 10^{${e}}`;
  }
  return String(v).replace('-', '-').replace('.', '{,}');
}

/** Größe mit Einheit für KaTeX, z. B. Q(9.81,'m/s²') → 9{,}81\,\mathrm{\tfrac{m}{s^2}} */
export function Q(x, unit, n = 3) {
  const u = unitTex(unit);
  if (unit === '°') return `${F(x, n)}${u}`;
  return u ?`${F(x, n)}\\,${u}` : F(x, n);
}

/** Nur die Einheit als TeX */
export const U = (unit) => unitTex(unit);

export const T = String.raw;

/** Physikalische Konstanten (Schulwerte) */
export const C = {
  g: 9.81,
  c: 3.0e8,
  e: 1.602e-19,
  G: 6.674e-11,
  cSchall: 343,
  mErde: 5.97e24,
  rErde: 6.37e6,
  rhoWasser: 1000,
  cWasser: 4190,
};

/** Einfaches SVG-Koordinatendiagramm (für Diagramm-Aufgaben) */
export function plotSvg({ points, xLabel, yLabel, xMax, yMax, xTicks, yTicks, fill = false }) {
  const W = 320, H = 210, L = 44, B = 34, R = 14, Tp = 14;
  const pw = W - L - R, ph = H - B - Tp;
  const X = (x) => L + (x / xMax) * pw;
  const Y = (y) => Tp + ph - (y / yMax) * ph;
  let g = '';
  for (const t of xTicks) {
    g += `<line x1="${X(t)}" y1="${Tp}" x2="${X(t)}" y2="${Tp + ph}" class="grid"/>`;
    g += `<text x="${X(t)}" y="${H - B + 16}" text-anchor="middle">${String(t).replace('.', ',')}</text>`;
  }
  for (const t of yTicks) {
    g += `<line x1="${L}" y1="${Y(t)}" x2="${L + pw}" y2="${Y(t)}" class="grid"/>`;
    g += `<text x="${L - 6}" y="${Y(t) + 4}" text-anchor="end">${String(t).replace('.', ',')}</text>`;
  }
  const path = points.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
  const area = fill
    ? `<path d="${path} L${X(points[points.length - 1][0]).toFixed(1)},${Y(0)} L${X(points[0][0]).toFixed(1)},${Y(0)} Z" class="area"/>`
    : '';
  return `<svg class="fig plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagramm">
${g}${area}
<line x1="${L}" y1="${Tp + ph}" x2="${L + pw}" y2="${Tp + ph}" class="axis"/>
<line x1="${L}" y1="${Tp}" x2="${L}" y2="${Tp + ph}" class="axis"/>
<path d="${path}" class="curve"/>
<text x="${L + pw}" y="${H - 4}" text-anchor="end" class="lbl">${xLabel}</text>
<text x="6" y="${Tp - 2}" class="lbl">${yLabel}</text>
</svg>`;
}
