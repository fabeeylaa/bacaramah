import { FONT_OPTIONS, THEME_OPTIONS } from '../context/profileTokens.js';

// PRD F3: selesai dalam <= 8 perbandingan. Tiap langkah menguji satu aspek; kandidat
// dibandingkan berurutan (pemenang sementara melawan kandidat berikutnya).
// Kandidat berupa potongan profil (patch) supaya satu langkah bisa mengubah beberapa nilai.
export const STEPS = [
  { key: 'font', label: 'Jenis huruf', candidates: [{ font: 'lexend' }, { font: 'atkinson' }, { font: 'opendyslexic' }] },
  { key: 'fontSize', label: 'Ukuran huruf', candidates: [{ fontSize: 18 }, { fontSize: 22 }, { fontSize: 28 }] },
  {
    key: 'spacing',
    label: 'Jarak huruf dan baris',
    candidates: [
      { lineHeight: 1.6, letterSpacing: 0 },
      { lineHeight: 2, letterSpacing: 0.05 },
    ],
  },
  { key: 'columnWidth', label: 'Lebar kolom', candidates: [{ columnWidth: 80 }, { columnWidth: 55 }] },
  { key: 'theme', label: 'Warna latar', candidates: [{ theme: 'cream' }, { theme: 'yellow' }, { theme: 'gray' }] },
];

export const TOTAL_COMPARISONS = STEPS.reduce((n, s) => n + s.candidates.length - 1, 0);

// nomor perbandingan global (mulai 0) untuk langkah ke-step, perbandingan ke-comp
export function comparisonNumber(step, comp) {
  let n = 0;
  for (let i = 0; i < step; i++) n += STEPS[i].candidates.length - 1;
  return n + comp;
}

// Tampilan sebuah kandidat: profil pengguna + pilihan langkah sebelumnya + kandidat itu.
export function previewProfile(profile, step, kings, skipped, candidate) {
  let out = { ...profile };
  for (let i = 0; i < step; i++) {
    const s = STEPS[i];
    if (!skipped[s.key]) out = { ...out, ...kings[s.key] };
  }
  return { ...out, ...candidate };
}

// Hasil akhir: gabungan pemenang tiap langkah yang tidak dilewati.
export function finalChoice(kings, skipped) {
  let out = {};
  for (const s of STEPS) if (!skipped[s.key]) out = { ...out, ...kings[s.key] };
  return out;
}

export function initialKings() {
  return Object.fromEntries(STEPS.map((s) => [s.key, s.candidates[0]]));
}

// teks ringkas untuk ringkasan hasil
export function describe(key, patch) {
  switch (key) {
    case 'font':
      return FONT_OPTIONS.find((f) => f.id === patch.font)?.label ?? patch.font;
    case 'fontSize':
      return `${patch.fontSize} px`;
    case 'spacing':
      return `baris ${patch.lineHeight}x, huruf ${patch.letterSpacing} em`;
    case 'columnWidth':
      return `${patch.columnWidth}%`;
    case 'theme':
      return THEME_OPTIONS.find((t) => t.id === patch.theme)?.label ?? patch.theme;
    default:
      return '';
  }
}
