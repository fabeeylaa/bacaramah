import Icon from './Icon.jsx';

export default function BottomTabs({ tabs, active, onSelect }) {
  return (
    <nav className="shrink-0 border-t border-navyLine bg-page px-1 pb-[max(8px,env(safe-area-inset-bottom))] pt-1" aria-label="Navigasi utama">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              className={`relative grid min-h-14 place-items-center rounded-2xl px-1 py-1.5 text-[11px] font-semibold active:scale-95 ${selected ? 'text-navy' : 'text-textSecondary'}`}
              onClick={() => onSelect(tab.id)}
              aria-current={selected ? 'page' : undefined}
            >
              <Icon name={tab.icon} size={21} />
              <span className="mt-0.5 block max-w-full truncate">{tab.label}</span>
              {selected ? <span className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-amber" /> : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
