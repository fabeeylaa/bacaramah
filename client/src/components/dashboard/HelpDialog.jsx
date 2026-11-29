import { useEffect } from 'react';
import { X } from 'lucide-react';

const TIPS = {
  siswa: [
    'Minta tautan bacaan dari gurumu, tempel di kotak "Punya tautan dari guru?", lalu klik Buka.',
    'Klik sebuah bacaan di daftar untuk membacanya. Klik Putar suara kalau mau didengarkan.',
    'Atur huruf, jarak, dan warna latar di kolom Kustomisasi Tampilan. Hasilnya tersimpan di akunmu.',
    'Bingung memilih tampilan? Klik Kalibrasi, pilih yang paling nyaman dari dua tampilan.',
  ],
  guru: [
    'Klik Unggah Dokumen untuk menambah bacaan dari file PDF/DOCX atau teks yang ditempel.',
    'Pilih sebuah bacaan, lalu buat tautan berbagi di atas panel baca. Salin dan kirim ke siswa.',
    'Tautan bisa dicabut kapan saja. Siswa yang sudah menyimpan tidak akan melihatnya lagi.',
    'Menu Dibagikan menampilkan bacaan yang tautannya masih aktif.',
  ],
};

export default function HelpDialog({ open, role, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const tips = TIPS[role === 'guru' ? 'guru' : 'siswa'];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="help-title" className="text-lg font-bold text-neutral-900">Bantuan</h2>
          <button onClick={onClose} aria-label="Tutup bantuan" className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-neutral-700">
          {tips.map((t) => <li key={t}>{t}</li>)}
        </ol>
      </div>
    </div>
  );
}