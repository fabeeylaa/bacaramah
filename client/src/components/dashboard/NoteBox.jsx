import { useState } from 'react';
import { Send } from 'lucide-react';

export default function NoteBox({ onSend }) {
  const [value, setValue] = useState('');
  const submit = (e) => { e.preventDefault(); if(!value.trim()) return; onSend?.(value.trim()); setValue(''); };
  return (
    <form onSubmit={submit} className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-2">
      <textarea value={value} onChange={e=>setValue(e.target.value)} rows={1} placeholder="Tulis catatanmu di sini..." aria-label="Catatan bacaan" className="min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-neutral-700 outline-none placeholder:text-neutral-400" />
      <button type="submit" aria-label="Kirim catatan" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-40" disabled={!value.trim()}>
        <Send size={18} />
      </button>
    </form>
  );
}