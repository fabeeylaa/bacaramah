import { useRef, useState } from 'react';
import { X, UploadCloud, FileText } from 'lucide-react';
import { api } from '../../lib/api.js';

// batas yang sama dengan server/src/routes/documents.js
const MAX_FILE_MB = 5;
const ALLOWED_EXT = ['.pdf', '.docx'];

function extOf(name) {
  const i = name.lastIndexOf('.');
  return i === -1 ? '' : name.slice(i).toLowerCase();
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

// pengecekan awal di browser supaya file yang pasti ditolak tidak perlu diunggah
function checkFile(file) {
  if (!ALLOWED_EXT.includes(extOf(file.name))) return 'Hanya file PDF atau DOCX yang bisa diunggah';
  if (file.size === 0) return 'File kosong. Pilih file lain.';
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `Ukuran file maksimal ${MAX_FILE_MB} MB`;
  return '';
}

export default function UploadDialog({ open, onClose, onUpload, onImported }) {
  const [mode, setMode] = useState('file'); // 'file' | 'text'
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  if (!open) return null;

  const resetForm = () => {
    setMode('file');
    setTitle('');
    setText('');
    setFile(null);
    setError('');
  };

  const close = () => {
    if (busy) return;
    resetForm();
    onClose();
  };

  const switchMode = (next) => {
    if (busy) return;
    setMode(next);
    setError('');
  };

  const pickFile = (e) => {
    const picked = e.target.files?.[0];
    e.target.value = ''; // supaya memilih file yang sama lagi tetap terbaca
    if (!picked) return;
    const problem = checkFile(picked);
    if (problem) {
      setFile(null);
      setError(problem);
      return;
    }
    setError('');
    setFile(picked);
  };

  const submitFile = async () => {
    if (!file) {
      setError('Pilih file PDF atau DOCX dulu');
      return;
    }
    const form = new FormData();
    if (title.trim()) form.append('title', title.trim());
    form.append('file', file);

    setBusy(true);
    setError('');
    try {
      const { document: saved } = await api.upload('/documents/import', form);
      onImported(saved);
      resetForm();
      onClose();
    } catch (err) {
      // pesan 400 / 413 / 422 dari server sudah berbahasa Indonesia
      setError(err.message || 'Gagal mengunggah file. Coba lagi.');
    } finally {
      setBusy(false);
    }
  };

  const submitText = () => {
    if (!title.trim()) return;
    const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).filter(Boolean) : ['Dokumen baru yang diunggah untuk ditampilkan dalam dashboard.'];
    onUpload({ title: title.trim(), source: 'Teks', paragraphs });
    resetForm();
    onClose();
  };

  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    if (mode === 'file') submitFile();
    else submitText();
  };

  const tabClass = (active) =>
    `flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${active ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-100'}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm" onClick={close} aria-hidden="true" />
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="upload-title" className="relative w-full max-w-[480px] rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 id="upload-title" className="font-bold text-neutral-900">Unggah Dokumen</h2>
          <button type="button" onClick={close} disabled={busy} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100 disabled:opacity-40"><X size={18} /></button>
        </div>

        <div className="mb-4 flex gap-1 rounded-full bg-neutral-100 p-1" role="group" aria-label="Cara menambah dokumen">
          <button type="button" onClick={() => switchMode('file')} aria-pressed={mode === 'file'} className={tabClass(mode === 'file')}>File PDF / DOCX</button>
          <button type="button" onClick={() => switchMode('text')} aria-pressed={mode === 'text'} className={tabClass(mode === 'text')}>Tempel teks</button>
        </div>

        <label htmlFor="upload-doc-title" className="block text-xs font-semibold text-neutral-600 mb-1">
          Judul{mode === 'file' && <span className="font-normal text-neutral-400"> (opsional, kosongkan untuk memakai nama file)</span>}
        </label>
        <input id="upload-doc-title" value={title} onChange={(e)=>setTitle(e.target.value)} required={mode === 'text'} maxLength={200} disabled={busy} className="mb-4 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm text-neutral-800 outline-none focus:border-neutral-900 disabled:bg-neutral-50" placeholder="Contoh: Cerita Nusantara" />

        {mode === 'file' ? (
          <div>
            <input ref={fileInput} type="file" hidden accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={pickFile} />
            <button type="button" onClick={() => fileInput.current?.click()} disabled={busy} aria-label={file ? `File dipilih: ${file.name}. Pilih file lain` : 'Pilih file PDF atau DOCX'}
              className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-neutral-200 px-4 py-5 text-left hover:border-neutral-400 disabled:opacity-60">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-600"><FileText size={18} /></span>
              <span className="min-w-0">
                {file ? (
                  <>
                    <span className="block truncate text-sm font-semibold text-neutral-900">{file.name}</span>
                    <span className="block text-xs text-neutral-500">{formatSize(file.size)} · klik untuk ganti file</span>
                  </>
                ) : (
                  <>
                    <span className="block text-sm font-semibold text-neutral-900">Pilih file PDF atau DOCX</span>
                    <span className="block text-xs text-neutral-500">Maksimal {MAX_FILE_MB} MB</span>
                  </>
                )}
              </span>
            </button>
            <p className="mt-2 text-xs text-neutral-400">PDF hasil scan atau foto tidak bisa dibaca. Untuk file seperti itu, tempel teksnya langsung.</p>
          </div>
        ) : (
          <>
            <label htmlFor="upload-doc-text" className="block text-xs font-semibold text-neutral-600 mb-1">Isi Dokumen</label>
            <textarea id="upload-doc-text" value={text} onChange={(e)=>setText(e.target.value)} rows={6} className="w-full rounded-2xl border border-neutral-200 p-4 text-sm text-neutral-800 outline-none focus:border-neutral-900" placeholder="Tempel teks bacaan di sini. Pisahkan paragraf dengan baris kosong." />
          </>
        )}

        {error && (
          <p role="alert" className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        <button type="submit" disabled={busy || (mode === 'file' && !file)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50">
          <UploadCloud size={16} /> {busy ? 'Mengunggah…' : 'Unggah'}
        </button>
      </form>
    </div>
  );
}
