import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const MAX_TITLE = 200;

export default function EditDialog({ doc, onSave, onClose }) {
  const [title, setTitle] = useState(doc.title);
  const [content, setContent] = useState(doc.content);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !saving) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, saving]);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Judul wajib diisi'); return; }
    if (!content.trim()) { setError('Isi bacaan wajib diisi'); return; }
    setSaving(true);
    setError('');
    try {
      await onSave({ title: title.trim(), content: content.trim() });
    } catch (err) {
      setError(err.message || 'Gagal menyimpan. Coba lagi.');
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col rounded-3xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="edit-title" className="text-lg font-bold text-neutral-900">Edit bacaan</h2>
          <button type="button" onClick={onClose} disabled={saving} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <label htmlFor="edit-judul" className="mb-1 text-sm font-semibold text-neutral-700">Judul</label>
        <input
          id="edit-judul"
          value={title}
          maxLength={MAX_TITLE}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 rounded-2xl bg-neutral-100 px-4 py-3 text-sm text-neutral-800 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
        />

        <label htmlFor="edit-isi" className="mb-1 text-sm font-semibold text-neutral-700">Isi bacaan</label>
        <textarea
          id="edit-isi"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          className="min-h-48 flex-1 resize-y rounded-2xl bg-neutral-100 px-4 py-3 text-sm leading-relaxed text-neutral-800 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
        />

        {error && <p role="alert" className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onClose} disabled={saving} className="min-h-11 rounded-full px-5 text-sm font-semibold text-neutral-600 hover:bg-neutral-100">Batal</button>
          <button type="submit" disabled={saving} className="min-h-11 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-60">
            {saving ? 'Menyimpan…' : 'Simpan'}
          </button>
        </div>
      </form>
    </div>
  );
}