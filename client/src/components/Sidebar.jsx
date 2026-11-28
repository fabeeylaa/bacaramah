import { Home, Library, ArrowLeft } from './Icons.jsx';

export default function Sidebar({ onViewChange, currentView, onExit }) {
  const links = [
    { id: 'dashboard', name: 'Beranda', icon: <Home /> },
    { id: 'library', name: 'Perpustakaan', icon: <Library /> },
  ];

  return (
    <aside className="w-20 sm:w-64 bg-[#0B0B0B] border-r border-amber-500/20 h-[calc(100dvh-64px)] flex flex-col p-4 sticky top-16">
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onViewChange(link.id)}
            className={`flex items-center gap-3 p-3 rounded-lg font-bold text-sm transition-colors ${
              currentView === link.id
                ? 'bg-amber-500/10 border border-amber-500/40 text-amber-400'
                : 'text-[#F6EADA]/70 hover:bg-amber-500/5'
            }`}
          >
            <span className="shrink-0">{link.icon}</span>
            <span className="hidden sm:inline">{link.name}</span>
          </button>
        ))}
      </nav>

      <button
        onClick={onExit}
        className="mt-auto flex items-center gap-3 p-3 rounded-lg font-bold text-sm text-[#F6EADA]/70 hover:bg-amber-500/5 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">Keluar</span>
      </button>
    </aside>
  );
}
