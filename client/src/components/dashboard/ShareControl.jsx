import { useState } from 'react';
import { Check, Copy, Link2, Link2Off } from 'lucide-react';
import { api } from '../../lib/api.js';
import { shareUrl } from '../../lib/documentsApi.js';

const BADGE = {
  aktif: { label: 'Tautan aktif', cls: 'bg-[#E7F4EA] text-[#1F6B45]' },
  belum: { label: 'Belum dibagikan', cls: 'bg-neutral-100 text-neutral-600' },
  dicabut: { label: 'Tautan dicabut', cls: 'bg-[#FBE9DD] text-[#A33B0A]' },
};

// Buat, salin, dan cabut tautan berbagi untuk satu dokumen (khusus guru).
export default function ShareControl({ doc, onChange, onNotify }) {
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState(false);

  const status = doc.shareStatus in BADGE ? doc.shareStatus : 'belum';
  const url = doc.shareToken ? shareUrl(doc.shareToken) : '';

  const run = async (fn) => {
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const create = () =>
    run(async () => {
      const { link } = await api.post(`/documents/${doc.id}/share`);
      onChange(doc.id, { shareStatus: 'aktif', shareToken: link.token });
      onNotify('Tautan dibuat. Siapa pun yang punya tautan ini bisa membaca.');
    });

  const revoke = () =>
    run(async () => {
      await api.del(`/documents/${doc.id}/share`);
      onChange(doc.id, { shareStatus: 'dicabut', shareToken: null });
      setConfirmRevoke(false);
      onNotify('Tautan dicabut.');
    });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard bisa ditolak (mis. bukan HTTPS): kolom tautan tetap bisa disalin manual
      onNotify('Tidak bisa menyalin otomatis. Salin tautan dari kolom di bawah.', 'error');
    }
  };

  return (
    <div className="mt-3 rounded-2xl bg-neutral-50 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${BADGE[status].cls}`}>
          {BADGE[status].label}
        </span>
        {status !== 'aktif' && (
          <button
            onClick={create}
            disabled={busy}
            className="ml-auto flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            <Link2 size={14} aria-hidden="true" />
            {busy ? 'Membuat…' : status === 'dicabut' ? 'Buat tautan baru' : 'Buat tautan'}
          </button>
        )}
        {status === 'aktif' && !confirmRevoke && (
          <div className="ml-auto flex gap-2">
            <button
              onClick={copy}
              className="flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Tersalin' : 'Salin tautan'}
            </button>
            <button
              onClick={() => setConfirmRevoke(true)}
              className="flex min-h-11 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-600 hover:text-[#A33B0A]"
            >
              <Link2Off size={14} aria-hidden="true" /> Cabut
            </button>
          </div>
        )}
      </div>

      {status === 'aktif' && (
        <input
          readOnly
          value={url}
          onFocus={(e) => e.target.select()}
          aria-label="Tautan berbagi"
          className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-600 outline-none focus:border-neutral-900"
        />
      )}

      {confirmRevoke && (
        <div role="alertdialog" aria-label="Konfirmasi cabut tautan" className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-700">
          <span>Siswa yang membuka tautan ini tidak akan bisa membaca lagi. Lanjut?</span>
          <button onClick={revoke} disabled={busy} className="min-h-11 rounded-full bg-[#A33B0A] px-4 py-1.5 font-semibold text-white disabled:opacity-50">
            {busy ? 'Mencabut…' : 'Ya, cabut'}
          </button>
          <button onClick={() => setConfirmRevoke(false)} disabled={busy} className="min-h-11 rounded-full border border-neutral-200 bg-white px-4 py-1.5 font-semibold text-neutral-600">
            Batal
          </button>
        </div>
      )}
    </div>
  );
}
