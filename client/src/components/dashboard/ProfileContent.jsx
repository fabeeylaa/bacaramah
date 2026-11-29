import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import CalibrationDialog from '../CalibrationDialog.jsx';
import { useReadingProfile } from '../../context/ReadingProfileContext.jsx';
import { FONT_OPTIONS, THEME_OPTIONS } from '../../context/profileTokens.js';

export default function ProfileContent() {
  const { profile, update, reset } = useReadingProfile();
  return <ProfileControls profile={profile} update={update} reset={reset} />;
}

// Dipisah supaya halaman tautan publik (tanpa login) bisa memakainya dengan state lokal.
export function ProfileControls({ profile, update, reset }) {
  const [calibrating, setCalibrating] = useState(false);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-[#FFF8EE] p-4">
        <h3 className="font-bold text-sm text-neutral-900">Kalibrasi Nyaman</h3>
        <p className="mt-1 text-xs text-neutral-600">Bandingkan dua tampilan satu per satu, lalu terapkan hasilnya ke profil bacamu.</p>
        <button onClick={() => setCalibrating(true)} className="mt-3 flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800">
          <Sparkles size={14} aria-hidden="true" /> Mulai kalibrasi
        </button>
      </div>
      <CalibrationDialog open={calibrating} profile={profile} onApply={update} onClose={() => setCalibrating(false)} />

      <div>
        <h3 className="mb-3 font-bold text-sm text-neutral-900">Jenis Huruf</h3>
        <div className="grid grid-cols-2 gap-2">
          {FONT_OPTIONS.map(f => (
            <button key={f.id} onClick={()=>update({font:f.id})} aria-pressed={profile.font===f.id} style={{fontFamily: f.stack }}
              className={`rounded-xl border px-3 py-2 text-sm ${profile.font===f.id ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-bold text-sm text-neutral-900">Pengaturan Teks</h3>
        <Slider label="Ukuran Huruf" value={profile.fontSize} min={14} max={40} step={1} unit="px" onChange={(v)=>update({fontSize:v})} />
        <Slider label="Spasi Huruf" value={profile.letterSpacing} min={0} max={0.3} step={0.01} unit="em" onChange={(v)=>update({letterSpacing:v})} />
        <Slider label="Tinggi Baris" value={profile.lineHeight} min={1.2} max={2.4} step={0.1} unit="x" onChange={(v)=>update({lineHeight:v})} />
        <Slider label="Lebar Kolom" value={profile.columnWidth} min={30} max={100} step={1} unit="%" onChange={(v)=>update({columnWidth:v})} />
      </div>

      <div>
        <h3 className="mb-3 font-bold text-sm text-neutral-900">Tema Latar</h3>
        <div className="flex gap-3">
          {THEME_OPTIONS.map(t => (
            <button key={t.id} onClick={()=>update({theme:t.id})} aria-label={`Tema ${t.label}`} aria-pressed={profile.theme===t.id} className={`h-10 w-10 rounded-full border-2 ${profile.theme===t.id ? 'border-neutral-900' : 'border-neutral-200'}`} style={{ backgroundColor: t.bg }} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <ToggleRow label="Fokus Baris" desc="Sorot satu baris, redupkan lainnya" checked={profile.lineFocus} onChange={(v)=>update({lineFocus:v})} />
        <ToggleRow label="Pecah Suku Kata" desc="Tampilkan teks per suku kata" checked={profile.syllableSplit} onChange={(v)=>update({syllableSplit:v})} />
        <Slider label="Kecepatan Suara" value={profile.ttsSpeed} min={0.5} max={2} step={0.1} unit="x" onChange={(v)=>update({ttsSpeed:v})} />
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={reset} className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 py-3 text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
          <RotateCcw size={16} /> Atur ulang
        </button>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, unit, onChange }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-neutral-50 px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-neutral-800">{label}</p>
        <p className="text-xs text-neutral-400">Range {min} - {max} {unit}</p>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e)=>onChange(Number(e.target.value))}
        aria-label={label} className="h-8 w-32 accent-neutral-900" />
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-neutral-50 px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-neutral-800">{label}</p>
        <p className="text-xs text-neutral-400">{desc}</p>
      </div>
      <button onClick={()=>onChange(!checked)} role="switch" aria-checked={checked} aria-label={label}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-neutral-900' : 'bg-neutral-300'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </div>
  );
}
