import { useState } from 'react';

const themes = [
  { id: 'white', label: 'Putih', bg: '#FFFFFF', fg: '#1F2933', border: '#E6DFD0', surface: '#FBF7EF', accent: '#1B6B5C' },
  { id: 'sepia', label: 'Krem', bg: '#FBF7EF', fg: '#433422', border: '#E6DFD0', surface: '#F3E9D2', accent: '#9A5B32' },
  { id: 'dark', label: 'Gelap', bg: '#1F2933', fg: '#E3F1EC', border: '#3E4C59', surface: '#2C3A47', accent: '#1B6B5C' },
  { id: 'gray', label: 'Abu-abu', bg: '#E8E8E8', fg: '#1F2933', border: '#C9C9C9', surface: '#D5D5D5', accent: '#1B6B5C' },
  { id: 'yellow', label: 'Kuning', bg: '#FFF6D6', fg: '#433422', border: '#E6DFD0', surface: '#F5EBC0', accent: '#B8860B' },
];

export default function Reader() {
  const [fontSize, setFontSize] = useState(20);
  const [lineHeight] = useState(1.8);
  const [columnWidth, setColumnWidth] = useState(70);
  const [themeId, setThemeId] = useState('white');
  const [fontFamily, setFontFamily] = useState('sans');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [lineFocus, setLineFocus] = useState(true);
  const [syllableSplit, setSyllableSplit] = useState(false);

  const theme = themes.find((t) => t.id === themeId) || themes[0];

  return (
    <div className="flex flex-col h-screen bg-brand-surface">
      <header className="h-14 border-b border-brand-border flex items-center justify-between px-4 shrink-0 bg-white">
        <div className="flex items-center gap-3">
          <button aria-label="Kembali" className="p-2 hover:bg-brand-light rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <div className="flex flex-col leading-none">
            <h1 className="text-sm font-bold truncate max-w-[200px] sm:max-w-md">Bahan Bacaan Inklusif.pdf</h1>
            <span className="text-[10px] text-brand-subtle font-medium uppercase tracking-wider">Halaman 1 dari 12</span>
          </div>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-border bg-white text-xs font-bold hover:bg-brand-light transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
          <span className="hidden sm:inline">Pengaturan</span>
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-12 scroll-smooth">
          <article
            className={`mx-auto border transition-all duration-300 ${fontFamily === 'dyslexic' ? 'font-dyslexic' : 'font-sans'}`}
            style={{
              maxWidth: `${columnWidth}%`,
              fontSize: `${fontSize}px`,
              lineHeight: lineHeight,
              backgroundColor: theme.bg,
              color: theme.fg,
              borderColor: theme.border,
            }}
          >
            <h2 className="font-heading font-black text-3xl mb-8 leading-tight" style={{ color: theme.fg }}>Memahami Disleksia dalam Literasi Digital</h2>

            <p className="mb-6">{`Disleksia bukanlah sebuah hambatan untuk meraih kesuksesan, melainkan cara otak bekerja dengan cara yang berbeda. Di era digital ini, teknologi hadir untuk menjembatani celah tersebut.`}</p>

            <div className="p-6 my-8 rounded-xl border-2 transition-colors" style={{ borderColor: theme.accent + '40', backgroundColor: theme.accent + '12' }}>
              <p className="italic font-medium" style={{ color: theme.fg }}>"Setiap individu berhak mendapatkan akses informasi yang setara, tanpa terkecuali."</p>
            </div>

            <p className="mb-6">{`Fitur-fitur seperti penyesuaian font, skema warna kontras tinggi, dan pelacak baris (line focus) terbukti secara signifikan menurunkan tingkat kelelahan mata saat membaca teks panjang.`}</p>

            <p className="mb-6">{`Selain itu, membagi kata menjadi suku kata (syllable splitting) dapat membantu pembaca pemula atau mereka dengan literasi rendah untuk memproses informasi dalam potongan yang lebih kecil dan mudah dikelola.`}</p>
          </article>
        </main>

        {isSidebarOpen && (
          <aside className="absolute right-4 top-4 bottom-4 w-80 bg-white rounded-2xl border border-brand-border shadow-lg z-20 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-brand-border flex items-center justify-between">
              <span className="font-heading font-bold text-sm">Profil Membaca</span>
              <button onClick={() => setIsSidebarOpen(false)} className="p-1 hover:bg-brand-surface rounded-md" aria-label="Tutup pengaturan">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-subtle">Jenis Huruf</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFontFamily('sans')}
                    className={`p-2 text-xs font-bold rounded-lg border transition-all ${fontFamily === 'sans' ? 'border-brand bg-brand-light text-brand' : 'border-brand-border hover:bg-brand-surface'}`}
                  >
                    Standar
                  </button>
                  <button
                    onClick={() => setFontFamily('dyslexic')}
                    className={`p-2 text-xs font-bold rounded-lg border transition-all ${fontFamily === 'dyslexic' ? 'border-brand bg-brand-light text-brand' : 'border-brand-border hover:bg-brand-surface'} font-dyslexic`}
                  >
                    Dyslexic
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-subtle">Ukuran Huruf</label>
                    <span className="text-xs font-bold text-brand">{fontSize}px</span>
                  </div>
                  <input type="range" min="14" max="40" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="w-full accent-brand" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-subtle">Lebar Kolom</label>
                    <span className="text-xs font-bold text-brand">{columnWidth}%</span>
                  </div>
                  <input type="range" min="30" max="100" value={columnWidth} onChange={(e) => setColumnWidth(parseInt(e.target.value))} className="w-full accent-brand" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-subtle">Tema Warna</label>
                <div className="flex items-center justify-between gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setThemeId(t.id)}
                      aria-label={`Tema ${t.label}`}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${themeId === t.id ? 'border-brand scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: t.bg }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-brand-border">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">Fokus Baris</span>
                    <span className="text-[10px] text-brand-subtle">Sorot baris yang sedang dibaca</span>
                  </div>
                  <input type="checkbox" className="w-5 h-5 accent-brand" checked={lineFocus} onChange={(e) => setLineFocus(e.target.checked)} />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">Suku Kata</span>
                    <span className="text-[10px] text-brand-subtle">Pisahkan suku kata untuk kemudahan baca</span>
                  </div>
                  <input type="checkbox" className="w-5 h-5 accent-brand" checked={syllableSplit} onChange={(e) => setSyllableSplit(e.target.checked)} />
                </label>
              </div>
            </div>

            <div className="p-4 bg-brand-surface border-t">
              <button className="w-full py-2.5 bg-brand text-white rounded-lg text-xs font-bold hover:bg-brand-dark transition-colors shadow-sm">
                Simpan Profil Saya
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
