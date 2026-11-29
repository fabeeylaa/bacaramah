import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen, Menu, X } from '../Icons.jsx';

const links = [
  { label: 'Fitur Utama', href: '#fitur' },
  { label: 'Siswa & Guru', href: '#peran' },
  { label: 'Aksesibilitas', href: '#aksesibilitas' },
];

export function Navbar1({ onEnter = () => {} }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <header className="sticky top-6 z-50 px-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 rounded-full bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-brand-light"
          aria-label="Beranda Baca Ramah"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white">
            <BookOpen className="h-6 w-6" />
          </span>
          <span className="hidden font-heading text-xl font-bold text-brand-text sm:inline">
            Baca Ramah
          </span>
        </button>

        <nav className="hidden items-center gap-8 text-base font-semibold text-brand-muted lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brand">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => onEnter('masuk')} className="hidden h-10 min-h-[40px] items-center justify-center rounded-lg border border-brand-border bg-white px-4 font-heading text-sm font-semibold text-brand-text transition-colors hover:bg-brand-light hover:text-brand-dark sm:flex">
            Masuk
          </button>
          <button
            onClick={() => onEnter('daftar')}
            className="hidden h-11 min-h-[44px] items-center justify-center rounded-lg bg-brand px-5 font-heading text-sm font-bold text-white transition-colors hover:bg-brand-dark md:flex"
          >
            Daftar Akun
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-brand-text transition-colors hover:bg-brand-light lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-brand-border bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 font-semibold text-brand-muted transition-colors hover:bg-brand-light hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => onEnter('daftar')}
                className="mt-2 h-11 w-full rounded-lg bg-brand font-heading text-sm font-bold text-white transition-colors hover:bg-brand-dark"
              >
                Daftar Akun
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
