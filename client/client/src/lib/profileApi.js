import { FONT_OPTIONS } from '../context/profileTokens.js';

// Client dan server memakai nama field dan nilai yang berbeda.
// Semua pemetaannya ada di sini supaya tidak tersebar di komponen.

const THEME_TO_API = {
  white: 'putih',
  cream: 'krem',
  yellow: 'kuning',
  gray: 'abu',
  dark: 'gelap',
};
const THEME_FROM_API = Object.fromEntries(Object.entries(THEME_TO_API).map(([k, v]) => [v, k]));
const FONT_IDS = FONT_OPTIONS.map((f) => f.id);

const round = (n, digits) => Math.round(n * 10 ** digits) / 10 ** digits;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

// Batas angka mengikuti validasi di server/src/routes/profile.js.
// letterSpacing disimpan dalam em (server: 0 - 0.3).
const FIELDS = {
  font: {
    key: 'font_family',
    toApi: (v) => (FONT_IDS.includes(v) ? v : undefined),
    fromApi: (v) => (FONT_IDS.includes(v) ? v : undefined),
  },
  fontSize: {
    key: 'font_size',
    toApi: (v) => clamp(Math.round(v), 14, 40),
    fromApi: (v) => v,
  },
  lineHeight: {
    key: 'line_height',
    toApi: (v) => clamp(round(v, 1), 1.2, 2.5),
    fromApi: (v) => v,
  },
  letterSpacing: {
    key: 'letter_spacing',
    toApi: (v) => clamp(round(v, 2), 0, 0.3),
    fromApi: (v) => v,
  },
  columnWidth: {
    key: 'column_width',
    toApi: (v) => clamp(Math.round(v), 30, 100),
    fromApi: (v) => v,
  },
  theme: {
    key: 'background',
    toApi: (v) => THEME_TO_API[v],
    fromApi: (v) => THEME_FROM_API[v],
  },
  lineFocus: { key: 'line_focus', toApi: (v) => Boolean(v), fromApi: (v) => v },
  syllableSplit: { key: 'syllable_split', toApi: (v) => Boolean(v), fromApi: (v) => v },
  ttsSpeed: {
    key: 'tts_rate',
    toApi: (v) => clamp(round(v, 1), 0.5, 2),
    fromApi: (v) => v,
  },
};

// {fontSize: 20, theme: 'cream'} -> {font_size: 20, background: 'krem'}
// Field yang tidak dikenal atau nilainya tidak bisa dipetakan dilewati.
export function toApiProfile(patch) {
  const out = {};
  for (const [name, value] of Object.entries(patch)) {
    const field = FIELDS[name];
    if (!field || value === undefined || value === null) continue;
    const mapped = field.toApi(value);
    if (mapped !== undefined && !Number.isNaN(mapped)) out[field.key] = mapped;
  }
  return out;
}

// {font_size: 20, background: 'krem'} -> {fontSize: 20, theme: 'cream'}
export function fromApiProfile(data) {
  const out = {};
  for (const [name, field] of Object.entries(FIELDS)) {
    const value = data?.[field.key];
    if (value === undefined || value === null) continue;
    const mapped = field.fromApi(value);
    if (mapped !== undefined) out[name] = mapped;
  }
  return out;
}
