import { ExternalLink } from 'lucide-react';
import owlMascot from '../assets/owl-mascot.svg';

export default function Footer() {
  return (
    <footer className="relative border-t border-brand-border bg-brand-surface pt-12 pb-12 overflow-hidden">
      {/* Background orange fade — left half only */}
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#F8C87F]/35 via-[#F8C87F]/10 to-transparent pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-[200px_1fr] gap-12 items-center mb-10">
          {/* Owl Mascot — left, peeking */}
          <div className="hidden md:flex items-center justify-start relative">
            <img
              src={owlMascot}
              alt=""
              aria-hidden="true"
              className="h-36 w-auto translate-y-4 drop-shadow-sm"
            />
          </div>

          {/* Links — right side, well-spaced from top footer line */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-2">
            <div>
              <h4 className="font-heading font-bold text-brand-text mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm text-brand-subtle">
                <li><a href="#fitur" className="hover:text-brand transition-colors">Fitur Utama</a></li>
                <li><a href="#peran" className="hover:text-brand transition-colors">Siswa & Guru</a></li>
                <li><a href="#aksesibilitas" className="hover:text-brand transition-colors">Aksesibilitas</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-brand-text mb-4">Informasi</h4>
              <ul className="space-y-2 text-sm text-brand-subtle">
                <li>
                  <a
                    href="https://github.com/fabeeylaa/bacaramah"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kode Sumber (buka di tab baru)"
                    className="flex items-center gap-1 hover:text-brand transition-colors"
                  >
                    Kode Sumber <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-brand-text mb-4">Baca</h4>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-sm text-brand-subtle hover:text-brand transition-colors text-left"
              >
                Kembali ke atas
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-border pt-6 text-center md:text-left text-xs text-brand-subtle">
          © 2026 Baca Ramah. Mendukung literasi inklusif di Indonesia.
        </div>
      </div>
    </footer>
  );
}