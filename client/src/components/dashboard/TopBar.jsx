import { Plus } from 'lucide-react';
import AccountMenu from './AccountMenu.jsx';
import Logo from '../Logo.jsx';

export default function TopBar({ role, name, email, section = 'Dokumen', onUpload, onExit }) {
  return (
    <header className="fixed top-3 left-0 right-0 sm:sticky sm:top-3 z-30 flex items-center gap-3 bg-white/80 backdrop-blur-xl rounded-full px-4 py-3 border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)] shrink-0">
      <div className="flex items-center gap-2 md:hidden">
        <Logo size={28} />
        <span className="font-heading text-lg font-bold text-brand-text">Baca Ramah</span>
      </div>
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-sm font-medium">
        <span className="text-neutral-400">Beranda</span>
        <span className="text-neutral-500">/</span>
        <span className="text-neutral-900 font-semibold">{section}</span>
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-600">
          {role === 'guru' ? 'Guru' : 'Siswa'}
        </span>
        {role === 'guru' && (
          <button onClick={onUpload} className="flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800">
            <Plus size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Unggah Dokumen</span>
          </button>
        )}
        <AccountMenu name={name} email={email} role={role} onExit={onExit} />
      </div>
    </header>
  );
}
