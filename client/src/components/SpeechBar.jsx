import { Pause, Play, Square } from 'lucide-react';

// Kontrol suara bacaan. `speech` dari useSpeech, `rate` dari profil baca (slider Kecepatan Suara).
export default function SpeechBar({ speech, rate }) {
  const { supported, status, hasText, voices, anyVoices, voiceURI, setVoiceURI, error } = speech;

  if (!supported) {
    return (
      <p className="mt-3 rounded-2xl bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
        Browser ini belum mendukung suara bacaan. Coba Chrome, Edge, atau Safari.
      </p>
    );
  }

  const main =
    status === 'playing'
      ? { label: 'Jeda', icon: Pause, onClick: speech.pause }
      : status === 'paused'
        ? { label: 'Lanjut', icon: Play, onClick: speech.resume }
        : { label: 'Putar suara', icon: Play, onClick: () => speech.play(0) };
  const Icon = main.icon;

  return (
    <div className="mt-3 rounded-2xl bg-neutral-50 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={main.onClick}
          disabled={!hasText}
          className="flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-40"
        >
          <Icon size={14} aria-hidden="true" /> {main.label}
        </button>
        {status !== 'idle' && (
          <button
            onClick={speech.stop}
            className="flex min-h-11 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900"
          >
            <Square size={12} aria-hidden="true" /> Berhenti
          </button>
        )}
        <span className="text-xs text-neutral-500">Kecepatan {Number(rate).toFixed(1)}x</span>
        {voices.length > 1 && (
          <select
            value={voiceURI}
            onChange={(e) => setVoiceURI(e.target.value)}
            aria-label="Pilih suara"
            className="ml-auto min-h-11 max-w-[180px] rounded-full border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-700"
          >
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>
            ))}
          </select>
        )}
      </div>
      {anyVoices && voices.length === 0 && (
        <p className="mt-2 text-xs text-neutral-500">
          Suara bahasa Indonesia belum terpasang di perangkat ini, jadi suara bawaan dipakai dan lafalnya bisa kurang pas.
        </p>
      )}
      {error && <p role="alert" className="mt-2 text-xs text-[#A33B0A]">{error}</p>}
    </div>
  );
}
