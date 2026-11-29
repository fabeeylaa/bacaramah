import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { FONT_OPTIONS, THEME_OPTIONS } from '../context/profileTokens.js';
import {
  STEPS,
  TOTAL_COMPARISONS,
  comparisonNumber,
  describe,
  finalChoice,
  initialKings,
  previewProfile,
} from '../lib/calibration.js';

const SAMPLE =
  'Belajar membaca bisa terasa lebih mudah kalau tampilan hurufnya nyaman. Coba perhatikan, mana yang matamu ikuti dengan lebih enak?';

function SampleBox({ settings, className = '' }) {
  const font = FONT_OPTIONS.find((f) => f.id === settings.font) || FONT_OPTIONS[0];
  const theme = THEME_OPTIONS.find((t) => t.id === settings.theme) || THEME_OPTIONS[1];
  return (
    <span className={`block rounded-2xl p-4 ${className}`} style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <span
        className="mx-auto block"
        style={{
          maxWidth: `${settings.columnWidth}%`,
          fontFamily: font.stack,
          fontSize: `${settings.fontSize}px`,
          lineHeight: settings.lineHeight,
          letterSpacing: `${settings.letterSpacing}em`,
        }}
      >
        {SAMPLE}
      </span>
    </span>
  );
}

export default function CalibrationDialog({ open, profile, onApply, onClose }) {
  if (!open) return null;
  return <Calibration profile={profile} onApply={onApply} onClose={onClose} />;
}

function Calibration({ profile, onApply, onClose }) {
  const [step, setStep] = useState(0);
  const [comp, setComp] = useState(0);
  const [kings, setKings] = useState(initialKings);
  const [skipped, setSkipped] = useState({});
  // sisi kandidat baru diacak per perbandingan supaya pilihan tidak condong ke satu sisi
  const [swaps, setSwaps] = useState(() => Array.from({ length: TOTAL_COMPARISONS }, () => Math.random() < 0.5));
  const [round, setRound] = useState(0);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const done = step >= STEPS.length;

  const advance = (nextKings) => {
    const s = STEPS[step];
    if (comp + 1 >= s.candidates.length - 1) {
      setStep(step + 1);
      setComp(0);
    } else {
      setComp(comp + 1);
    }
    setKings(nextKings);
  };

  const restart = () => {
    setStep(0);
    setComp(0);
    setKings(initialKings());
    setSkipped({});
    setSwaps(Array.from({ length: TOTAL_COMPARISONS }, () => Math.random() < 0.5));
    setRound((r) => r + 1);
  };

  let body;
  if (done) {
    const choice = finalChoice(kings, skipped);
    const result = { ...profile, ...choice };
    const decided = STEPS.filter((st) => !skipped[st.key]);
    body = (
      <>
        <h3 className="font-bold text-neutral-900">Ini yang paling nyaman buatmu</h3>
        <SampleBox settings={result} className="mt-3" />
        {decided.length > 0 ? (
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            {decided.map((st) => (
              <li key={st.key} className="flex justify-between gap-3 rounded-xl bg-neutral-50 px-3 py-2">
                <span>{st.label}</span>
                <span className="text-right font-semibold">{describe(st.key, kings[st.key])}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-neutral-600">Semua langkah dilewati, jadi pengaturanmu tidak berubah.</p>
        )}
        <p className="mt-2 text-xs text-neutral-500">Hasil ini bisa kamu ubah lagi kapan saja lewat pengaturan manual.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => { onApply(choice); onClose(); }} disabled={decided.length === 0}
            className="min-h-11 flex-1 rounded-full bg-neutral-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-40">
            Terapkan ke profil bacaku
          </button>
          <button onClick={restart} className="min-h-11 rounded-full border border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
            Ulangi
          </button>
        </div>
      </>
    );
  } else {
    const s = STEPS[step];
    const king = kings[s.key];
    const challenger = s.candidates[comp + 1];
    const swapped = swaps[comparisonNumber(step, comp)];
    const options = [
      { id: 'king', value: king },
      { id: 'challenger', value: challenger },
    ];
    if (swapped) options.reverse();

    const pick = (id) => advance(id === 'challenger' ? { ...kings, [s.key]: challenger } : kings);
    const skip = () => {
      setSkipped((prev) => ({ ...prev, [s.key]: true }));
      setStep(step + 1);
      setComp(0);
    };

    body = (
      <>
        <p className="text-xs font-semibold text-neutral-500">
          Perbandingan {comparisonNumber(step, comp) + 1} dari {TOTAL_COMPARISONS} · {s.label}
        </p>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-neutral-100" aria-hidden="true">
          <div className="h-full rounded-full bg-[#E8981D]" style={{ width: `${(comparisonNumber(step, comp) / TOTAL_COMPARISONS) * 100}%` }} />
        </div>
        <h3 className="mt-3 font-bold text-neutral-900">Mana yang lebih nyaman dibaca?</h3>
        <div className="mt-3 grid gap-3" key={`${round}-${step}-${comp}`}>
          {options.map((o, i) => (
            <button key={o.id} onClick={() => pick(o.id)} aria-label={`Pilih tampilan ${i === 0 ? 'A' : 'B'}`}
              className="rounded-2xl border-2 border-neutral-200 p-2 text-left hover:border-neutral-900 focus-visible:border-neutral-900">
              <span className="mb-1 block px-2 text-xs font-bold text-neutral-500">{i === 0 ? 'A' : 'B'}</span>
              <SampleBox settings={previewProfile(profile, step, kings, skipped, o.value)} />
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => pick('king')} className="min-h-11 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
            Sama saja
          </button>
          <button onClick={skip} className="min-h-11 rounded-full px-4 py-2.5 text-sm font-semibold text-neutral-500 hover:text-neutral-900">
            Lewati langkah ini
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="kalibrasi-title"
        className="relative max-h-[92dvh] w-full max-w-[520px] overflow-y-auto rounded-3xl bg-white p-6 text-neutral-900 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="kalibrasi-title" className="font-bold">Kalibrasi Nyaman</h2>
            <p className="text-xs text-neutral-400">Bandingkan dua tampilan, pilih yang matamu lebih enak mengikuti.</p>
          </div>
          <button onClick={onClose} aria-label="Tutup" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100">
            <X size={18} />
          </button>
        </div>
        {body}
      </div>
    </div>
  );
}
