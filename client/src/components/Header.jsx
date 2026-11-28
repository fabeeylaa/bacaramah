import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export default function Header({ title = 'Baca Ramah', onExit }) {
  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-amber-500/20 bg-[#0B0B0B] px-3 pb-3 pt-[max(12px,env(safe-area-inset-top))] text-[#F6EADA]">
      <div className="flex items-center gap-2">
        <Logo size={32} className="shrink-0" />
        <h1 className="min-w-0 flex-1 truncate text-lg font-bold">{title}</h1>
        {onExit ? (
          <button className="grid place-items-center rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 active:scale-95" onClick={onExit} aria-label="Keluar">
            <Icon name="log-out" size={20} />
          </button>
        ) : (
          <button className="grid place-items-center rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 active:scale-95" aria-label="Notifikasi">
            <Icon name="bell" size={21} />
          </button>
        )}
      </div>
    </header>
  );
}
