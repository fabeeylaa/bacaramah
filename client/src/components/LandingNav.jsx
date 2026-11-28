import { useState } from 'react';
import { BookOpen, Menu, X } from './Icons.jsx';

export default function LandingNav({ onEnter }) {
  const [open, setOpen] = useState(false);

  const items = [
    { id: 'fitur', label: 'Fitur Utama', href: '#fitur' },
    { id: 'peran', label: 'Siswa & Guru', href: '#peran' },
    { id: 'aksesibilitas', label: 'Aksesibilitas', href: '#aksesibilitas' },
  ];

  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-brand-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={onEnter}
          className="flex items-center gap-2 rounded-lg p-1 transition-all hover:bg-brand-light"
          aria-label="Beranda Baca Ramah"
        >
          <div className="w-10 h-10 rounded-lg bg-brand text-white flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <span className="font-heading font-bold text-xl text-brand-text hidden sm:inline">Baca Ramah</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 text-base font-semibold text-brand-muted">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="hover:text-brand transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="min-h-[40px] h-10 px-4 rounded-lg border border-brand-border bg-white text-brand-text hover:bg-brand-light hover:text-brand-dark transition-colors font-heading font-semibold text-sm flex items-center justify-center">
            Masuk
          </button>
          <button
            onClick={onEnter}
            className="min-h-[44px] h-11 px-5 rounded-lg bg-brand text-white hover:bg-brand-dark transition-colors font-heading font-bold text-sm flex items-center justify-center shrink-0 hidden md:flex"
          >
            Daftar Akun
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden min-h-[44px] h-11 px-5 rounded-lg bg-brand text-white hover:bg-brand-dark transition-colors flex items-center justify-center shrink-0"
          >
            Daftar
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-1 hover:bg-brand-light rounded-lg transition-colors"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="absolute top-16 left-0 right-0 bg-white border-t border-brand-border z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="block px-4 py-3 rounded-lg font-semibold text-brand-muted hover:bg-brand-light hover:text-brand transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={onEnter}
              className="w-full min-h-[44px] py-3 rounded-lg bg-brand text-white font-heading font-bold text-sm hover:bg-brand-dark transition-colors mt-2"
            >
              Daftar Akun
            </button>
          </div>
        </div>
      )}
    </header>
  );
}