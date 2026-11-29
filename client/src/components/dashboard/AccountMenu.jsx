import { useEffect, useRef, useState } from 'react';
import { LogOut } from 'lucide-react';

export default function AccountMenu({ name, email, role, onExit }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Menu akun"
        className="grid h-10 w-10 place-items-center rounded-full bg-[#E8981D] text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
      >
        {(name || '?').trim().charAt(0).toUpperCase()}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-12 z-50 w-64 rounded-2xl bg-white p-2 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-bold text-neutral-900">{name}</p>
            <p className="truncate text-xs text-neutral-500">{email}</p>
            <span className="mt-2 inline-block rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-semibold text-neutral-600">
              {role === 'guru' ? 'Guru' : 'Siswa'}
            </span>
          </div>
          <div className="my-1 border-t border-neutral-100" />
          <button
            role="menuitem"
            onClick={() => { setOpen(false); onExit(); }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
          >
            <LogOut size={16} aria-hidden="true" />
            Keluar
          </button>
        </div>
      )}
    </div>
  );
}