// Small SVG charts, drawn by hand — no library, no network. Both charts take a
// series of values across YEARS and return an inline SVG string.

import { YEARS } from './data.js';
import { fmt } from './format.js';

const INK = '#0b5563';
const ACCENT = '#d97b29';
const GRID = '#dbe4e6';

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const step = (max - min) / count;
  const ticks = [];
  for (let i = 0; i <= count; i++) ticks.push(min + step * i);
  return ticks;
}

// A line chart with dots and year labels under the axis.
export function lineChart(series, { decimals = 1, height = 220 } = {}) {
  const width = 640;
  const padL = 56;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => padL + (i * (width - padL - padR)) / (series.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (height - padT - padB);
  const points = series.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const ticks = niceTicks(lo, hi);
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik tren ${YEARS[0]}–${YEARS[YEARS.length - 1]}" preserveAspectRatio="xMidYMid meet">
${ticks.map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5a6b70">${fmt(t, decimals)}</text>`).join('')}
<polyline points="${points}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
${series.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="${INK}" stroke-width="2.5"><title>${YEARS[i]}: ${fmt(v, decimals)}</title></circle>`).join('')}
${series.map((v, i) => `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#243b40">${fmt(v, decimals)}</text>`).join('')}
${YEARS.map((yr, i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a6b70">${yr}</text>`).join('')}
</svg>`;
}

// Horizontal bars comparing labelled values; `highlight` marks one row.
export function barChart(rows, { decimals = 1, highlight = null } = {}) {
  const width = 640;
  const rowH = 34;
  const height = rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const labelW = 150;
  const valueW = 64;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan nilai" preserveAspectRatio="xMidYMid meet">
${rows.map((r, i) => {
  const y = 6 + i * rowH;
  const barW = ((width - labelW - valueW - 16) * r.value) / max;
  const strong = highlight !== null && r.label === highlight;
  return `<text x="0" y="${y + 17}" font-size="12" fill="${strong ? '#0b5563' : '#243b40'}" font-weight="${strong ? '700' : '400'}">${r.label}</text>
<rect x="${labelW}" y="${y}" width="${Math.max(barW, 2)}" height="20" rx="4" fill="${strong ? ACCENT : INK}" opacity="${strong ? 1 : 0.85}"/>
<text x="${labelW + Math.max(barW, 2) + 8}" y="${y + 15}" font-size="12" font-weight="600" fill="#243b40">${fmt(r.value, decimals)}</text>`;
}).join('')}
</svg>`;
}
