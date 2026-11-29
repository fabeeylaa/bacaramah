import { useState } from 'react';
import { motion } from 'motion/react';

const heroThemes = [
  { id: 'white', label: 'Putih', bg: '#FFFFFF', fg: '#1F2933', border: '#E6DFD0' },
  { id: 'sepia', label: 'Krem', bg: '#FBF7EF', fg: '#433422', border: '#E6DFD0' },
  { id: 'yellow', label: 'Kuning', bg: '#FFF6D6', fg: '#433422', border: '#E6DFD0' },
  { id: 'gray', label: 'Abu-abu', bg: '#E8E8E8', fg: '#1F2933', border: '#C9C9C9' },
  { id: 'dark', label: 'Gelap', bg: '#1F2933', fg: '#E3F1EC', border: '#3E4C59' },
];

const title = 'Membaca lebih nyaman untuk setiap mata';

const container = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.05, staggerDirection: 1, duration: 0.45 },
  },
};

const word = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const sizeLabels = { sm: 'Kecil', md: 'Sedang', lg: 'Besar' };

export default function Hero({ onEnter }) {
  const [theme, setTheme] = useState(heroThemes[0]);
  const [dyslexic, setDyslexic] = useState(false);
  const [size, setSize] = useState('md');
  const [lineFocus, setLineFocus] = useState(true);
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-lg' };

  const words = title.split(' ');

  const resetSettings = () => {
    setTheme(heroThemes[0]);
    setDyslexic(false);
    setSize('md');
    setLineFocus(true);
  };

  return (
    <section className="relative pt-20 pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left: Text */}
        <div className="text-left">
          <motion.h1
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-text mb-6 leading-[1.1]"
          >
            {words.map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block">
                {w}{' '}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg text-brand-muted mb-10 leading-relaxed max-w-lg"
          >
            Platform pembaca teks inklusif yang menyesuaikan ukuran huruf, spasi, warna latar, hingga fokus baris sesuai kebutuhan kenyamanan Anda.
          </motion.p>
          <div className="flex gap-4">
            <button
              onClick={() => onEnter('daftar')}
              className="px-8 py-4 rounded-full bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition-all shadow-lg"
            >
              Mulai Membaca
            </button>
            <a
              href="#fitur"
              className="px-8 py-4 rounded-full border border-neutral-200 bg-white text-neutral-800 font-medium hover:bg-neutral-50 transition-colors"
            >
              Pelajari Fitur
            </a>
          </div>
        </div>

        {/* Right: Live Preview */}
        <div className="w-full max-w-lg mx-auto lg:ml-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl border border-brand-border shadow-xl overflow-hidden transition-all duration-300"
            style={{ background: theme.bg, borderColor: theme.border }}
          >
            <div className="px-4 py-3 border-b border-brand-border/30 flex items-center justify-between text-[10px] font-bold text-brand uppercase tracking-widest">
              <span>Pratinjau Baca</span>
              <div className="flex gap-1" role="group" aria-label="Ukuran teks">
                {['sm', 'md', 'lg'].map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-label={`Ukuran teks ${sizeLabels[s]}`}
                    aria-pressed={size === s}
                    className={`w-6 h-6 rounded hover:bg-brand-light ${size === s ? 'bg-brand text-white' : 'text-brand border border-brand-border/40'}`}
                  >
                    A
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`p-6 transition-colors text-left ${dyslexic ? 'font-dyslexic' : 'font-sans'} ${sizes[size]}`}
              style={{ color: theme.fg, lineHeight: 1.7, maxWidth: '65ch', margin: '0 auto' }}
            >
              <p className="mb-4">Ekosistem laut menyimpan ribuan spesies yang saling bergantung.</p>
              {lineFocus ? (
                <p className="bg-brand/10 border-l-2 border-brand pl-3 -ml-3 rounded-r mb-4">Memahami keseimbangan antara pemangsa dan mangsa adalah kunci.</p>
              ) : (
                <p className="mb-4">Memahami keseimbangan antara pemangsa dan mangsa adalah kunci.</p>
              )}
              <p>Mari jaga kelestariannya demi masa depan anak cucu kita bersama.</p>
            </div>

            <div className="px-4 py-3 border-t border-brand-border/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2" role="group" aria-label="Pilihan warna latar">
                {heroThemes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t)}
                    aria-label={`Tema ${t.label || t.id}`}
                    aria-pressed={theme.id === t.id}
                    className={`w-6 h-6 rounded-full border transition-all ${theme.id === t.id ? 'border-brand-dark scale-110 ring-2 ring-brand' : 'border-brand-border'}`}
                    style={{ background: t.bg }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLineFocus(!lineFocus)}
                  aria-pressed={lineFocus}
                  aria-label="Fokus baris"
                  className={`text-[10px] font-bold px-2 py-1 rounded ${lineFocus ? 'bg-brand text-white' : 'bg-brand-light text-brand'}`}
                >
                  Fokus
                </button>
                <button
                  onClick={() => setDyslexic(!dyslexic)}
                  aria-pressed={dyslexic}
                  aria-label="Font disleksia"
                  className={`text-[10px] font-bold px-2 py-1 rounded ${dyslexic ? 'bg-brand text-white' : 'bg-brand-light text-brand'}`}
                >
                  Disleksia
                </button>
                <button
                  onClick={resetSettings}
                  aria-label="Reset pengaturan"
                  className="text-[10px] font-bold px-2 py-1 rounded bg-white text-brand border border-brand-border hover:bg-brand-light"
                >
                  Reset
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
