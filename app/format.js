// Number formatting for the Indonesian locale: decimal comma, dot thousands.

export function fmt(value, decimals = 0) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtCompact(value) {
  if (value >= 1000) return fmt(Math.round(value / 100) / 10) + ' rb';
  return fmt(value);
}

export function signed(value, decimals = 1) {
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${fmt(Math.abs(value), decimals)}`;
}

export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
