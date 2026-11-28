import { useState } from 'react';
import { X, UploadCloud } from 'lucide-react';

export default function UploadDialog({ open, onClose, onUpload }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [source, setSource] = useState('Teks');

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).filter(Boolean) : ['Dokumen baru yang diunggah untuk ditampilkan dalam dashboard.'];
    onUpload({ title: title.trim(), source, paragraphs });
    setTitle('');
    setText('');
    setSource('Teks');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="upload-title" className="relative w-full max-w-[480px] rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 id="upload-title" className="font-bold text-neutral-900">Unggah Dokumen</h2>
          <button type="button" onClick={onClose} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100"><X size={18} /></button>
        </div>
        <label className="block text-xs font-semibold text-neutral-600 mb-1">Judul</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} required aria-label="Judul dokumen" className="mb-4 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm text-neutral-800 outline-none focus:border-neutral-900" placeholder="Contoh: Cerita Nusantara" />
        <label className="block text-xs font-semibold text-neutral-600 mb-1">Sumber</label>
        <select value={source} onChange={(e)=>setSource(e.target.value)} aria-label="Sumber dokumen" className="mb-4 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm text-neutral-800 outline-none">
          <option value="PDF">PDF</option>
          <option value="DOCX">DOCX</option>
          <option value="Teks">Teks</option>
        </select>
        <label className="block text-xs font-semibold text-neutral-600 mb-1">Isi Dokumen</label>
        <textarea value={text} onChange={(e)=>setText(e.target.value)} rows={6} aria-label="Isi dokumen" className="w-full rounded-2xl border border-neutral-200 p-4 text-sm text-neutral-800 outline-none focus:border-neutral-900" placeholder="Tempel teks bacaan di sini. Pisahkan paragraf dengan baris kosong." />
        <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-neutral-800">
          <UploadCloud size={16} /> Unggah
        </button>
      </form>
    </div>
  );
}