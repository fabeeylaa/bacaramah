import { Plus, Settings } from 'lucide-react';
import Logo from '../Logo.jsx';

export default function TopBar({ role, setRole, onUpload, onOpenProfile, _onExit }) {
  return (
    <header className="flex items-center gap-3 bg-white rounded-3xl px-4 py-3 shadow-[0_2px_20px_rgba(31,42,40,0.06)] shrink-0">
      <div className="flex items-center gap-2 md:hidden">
        <Logo size={28} />
      </div>
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-sm font-medium">
        <span className="text-neutral-400">Beranda</span>
        <span className="text-neutral-500">/</span>
        <span className="text-neutral-900 font-semibold">Dokumen</span>
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <div role="group" aria-label="Pilih peran" className="flex items-center rounded-full bg-neutral-100 p-1">
          {['siswa','guru'].map((r) => (
            <button key={r} onClick={()=>setRole(r)} aria-pressed={role===r}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${role===r ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-800'}`}>
              {r === 'siswa' ? 'Siswa' : 'Guru'}
            </button>
          ))}
        </div>
        {role === 'guru' && (
          <button onClick={onUpload} className="flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800">
            <Plus size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Unggah Dokumen</span>
          </button>
        )}
        <button onClick={onOpenProfile} aria-label="Pengaturan Profil Baca"
          className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900">
          <Settings size={19} aria-hidden="true" />
        </button>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-[#E8981D] text-xs font-bold text-white" aria-label="Avatar pengguna">A</div>
      </div>
    </header>
  );
}