import { useState } from 'react';
import { NAV_ITEMS } from '../../data/navigation.js';
import Logo from '../Logo.jsx';

export default function Sidebar({ active, onSelect }) {
  return (
    <>
      {/* Desktop: bar vertikal (in-flow, di samping konten) */}
      <aside
        className="hidden md:flex w-[58px] shrink-0 self-stretch flex-col items-center rounded-2xl bg-[#D9D9D9] shadow-lg z-20 overflow-visible"
        aria-label="Navigasi utama"
      >
        <div className="mt-8 flex items-center justify-center w-full">
          <Logo size={30} />
        </div>

        <nav className="flex-1 flex flex-col items-center gap-4 px-2 py-4">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.id} item={item} active={active === item.id} onSelect={onSelect} />
          ))}
        </nav>

        <div className="mb-8 flex items-center justify-center w-full">
          <div
            className="h-10 w-10 rounded-full bg-[#E8981D] flex items-center justify-center text-white text-xs font-bold shadow-sm"
            aria-label="Avatar pengguna"
          >
            A
          </div>
        </div>
      </aside>

      {/* Mobile: bottom navigation horizontal */}
      <nav
        className="fixed bottom-4 left-4 right-4 z-20 md:hidden flex items-center justify-center gap-2 px-3 py-2 h-[62px] rounded-3xl bg-white shadow-lg"
        aria-label="Navigasi bawah"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              aria-label={item.label}
              aria-current={active === item.id ? 'page' : undefined}
              className={`flex flex-col items-center gap-1 p-2 rounded-full min-h-[44px] min-w-[44px] transition-all duration-200 ease-out ${
                active === item.id
                  ? 'bg-[#D08127] text-white shadow-md'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-neutral-900'
              }`}
            >
              <Icon size={20} strokeWidth={1.75} />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

function NavItem({ item, active, onSelect }) {
  const Icon = item.icon;
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={() => onSelect(item.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={item.label}
      aria-current={active ? 'page' : undefined}
      className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ease-out ${
        active
          ? 'bg-[#D08127] text-white shadow-md'
          : 'bg-white text-gray-600 shadow-sm'
      } hover:z-20 hover:bg-white hover:text-neutral-900 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D08127] focus-visible:ring-offset-2`}
    >
      {/* Efek blur di belakang saat hover, posisi tetap, tidak keluar dari bar */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-200 ease-out pointer-events-none z-[-1] ${
          hovered
            ? 'bg-[#D08127]/15 blur-[12px] scale-110 opacity-100'
            : 'scale-0 opacity-0'
        }`}
      />
      <Icon size={20} strokeWidth={1.75} />
      <span className="sr-only">{item.label}</span>
    </button>
  );
}