import { useState } from 'react';
import { Link2 } from 'lucide-react';

// Ambil bagian token dari tautan lengkap (…/b/TOKEN) atau token saja.
function ambilToken(teks) {
  const t = teks.trim();
  if (!t) return '';
  const cocok = t.match(/\/b\/([^/?#\s]+)/);
  if (cocok) return cocok[1];
  return /^[\w-]+$/.test(t) ? t : '';
}

export default function PasteLinkBox({ onSubmit }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = ambilToken(value);
    if (!token) {
      setError('Tautan tidak valid. Tempel tautan lengkap dari gurumu.');
      return;
    }
    setError('');
    onSubmit(token);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Tempel tautan dari guru" className="rounded-2xl bg-white p-3 shadow-sm">
      <label htmlFor="tautan-guru" className="mb-2 flex items-center gap-2 text-xs font-semibold text-neutral-500">
        <Link2 size={14} aria-hidden="true" />
        Punya tautan dari guru?
      </label>
      <div className="flex gap-2">
        <input
          id="tautan-guru"
          type="text"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(''); }}
          placeholder="Tempel tautan di sini"
          className="min-w-0 flex-1 rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-700 outline-none placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-900"
        />
        <button type="submit" className="min-h-10 rounded-full bg-neutral-900 px-4 text-sm font-semibold text-white hover:bg-neutral-800">
          Buka
        </button>
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
    </form>
  );
}