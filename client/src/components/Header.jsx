import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export default function Header({ title, showBack, onBack, onSwitchRole, onBell }) {
  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-navyLine bg-navy px-3 pb-3 pt-[max(12px,env(safe-area-inset-top))] text-page">
      <div className="flex items-center gap-2">
        {showBack ? (
          <button className="grid place-items-center rounded-full bg-page/10 text-page active:scale-95" onClick={onBack} aria-label="Kembali">
            <Icon name="back" size={22} />
          </button>
        ) : null}
        <Logo size={32} className="shrink-0" />
        <h1 className="min-w-0 flex-1 truncate text-lg font-bold">{title}</h1>
        <button className="grid place-items-center rounded-full bg-page/10 text-page active:scale-95" onClick={onBell} aria-label="Notifikasi">
          <Icon name="bell" size={21} />
        </button>
        <button className="grid place-items-center rounded-full bg-amberLight text-navy active:scale-95" onClick={onSwitchRole} aria-label="Ganti peran">
          <Icon name="person" size={21} />
        </button>
      </div>
    </header>
  );
}
