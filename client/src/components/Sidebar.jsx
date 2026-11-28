import { Home, Library, ArrowLeft } from './Icons.jsx';

export default function Sidebar({ onViewChange, currentView, onExit }) {
  const links = [
    { id: 'dashboard', name: 'Beranda', icon: <Home /> },
    { id: 'library', name: 'Perpustakaan', icon: <Library /> },
  ];

  return (
    <aside className="w-20 sm:w-64 bg-white border-r border-brand-border h-[calc(100dvh-64px)] flex flex-col p-4 sticky top-16">
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onViewChange(link.id)}
            className={`flex items-center gap-3 p-3 rounded-lg font-bold text-sm transition-colors ${
              currentView === link.id
                ? 'bg-brand-light text-brand'
                : 'text-brand-subtle hover:bg-brand-surface'
            }`}
          >
            <span className="shrink-0">{link.icon}</span>
            <span className="hidden sm:inline">{link.name}</span>
          </button>
        ))}
      </nav>

      <button
        onClick={onExit}
        className="mt-auto flex items-center gap-3 p-3 rounded-lg font-bold text-sm text-brand-subtle hover:bg-brand-surface transition-colors"
      >
        <ArrowLeft className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">Keluar</span>
      </button>
    </aside>
  );
}