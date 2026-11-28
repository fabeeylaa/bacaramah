import { useEffect } from 'react';
import { X } from 'lucide-react';
import ProfileContent from './ProfileContent.jsx';

export default function ProfileDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <div className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-labelledby="profile-title" className="relative flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-neutral-100 p-5">
          <div>
            <h2 id="profile-title" className="font-bold text-neutral-900">Profil Baca</h2>
            <p className="text-xs text-neutral-400">Sesuaikan tampilan bacaanmu</p>
          </div>
          <button onClick={onClose} aria-label="Tutup Profil Baca" className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-5">
          <ProfileContent />
        </div>
      </aside>
    </div>
  );
}
