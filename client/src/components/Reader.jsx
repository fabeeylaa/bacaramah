import { useState } from 'react';

const themes = [
  { id: 'white', bg: '#FFFFFF', fg: '#1F2933', accent: '#E8981D' },
  { id: 'sepia', bg: '#FBF7EF', fg: '#433422', accent: '#E8981D' },
  { id: 'dark', bg: '#131313', fg: '#F6EADA', accent: '#E8981D' },
  { id: 'neon', bg: '#1B1B1B', fg: '#00FF00', accent: '#00FF00' },
  { id: 'purple', bg: '#2D1B36', fg: '#F2D7FF', accent: '#C8A2C8' },
];

export default function Reader() {
  const [fontSize, setFontSize] = useState(20);
  const [themeId, setThemeId] = useState('dark');
  const theme = themes.find((t) => t.id === themeId) || themes[2];

  return (
    <div className="flex h-[calc(100dvh-64px)] bg-[#0B0B0B] text-[#F6EADA] overflow-hidden">
      {/* Sidebar Nav (Kiri) */}
      <aside className="w-64 border-r border-amber-500/20 p-6 flex flex-col gap-8">
        <h2 className="font-heading font-black text-xl">Baca Ramah</h2>
        <nav className="space-y-4">
          <p className="text-xs uppercase tracking-widest text-dark-muted font-bold">Menu</p>
          {['Beranda', 'Perpustakaan', 'Sampah'].map(item => (
            <button key={item} className="block text-sm font-bold opacity-70 hover:opacity-100">{item}</button>
          ))}
        </nav>
      </aside>

      {/* Editor (Tengah) */}
      <main className="flex-1 overflow-y-auto p-12">
        <div className="max-w-3xl mx-auto dark-card p-12 rounded-2xl border-2" style={{ backgroundColor: theme.bg, color: theme.fg }}>
          <h1 className="text-4xl font-black mb-6">The New Beginning..</h1>
          <div className="prose prose-invert max-w-none text-lg leading-relaxed space-y-6">
            <p>A quick frog hopped across the damp grass, leaving tiny prints in the morning dew...</p>
            <p>The frog paused near a shallow puddle, its reflection trembling with each ripple...</p>
          </div>
        </div>
      </main>

      {/* Control Panel (Kanan) */}
      <aside className="w-80 border-l border-amber-500/20 p-6 space-y-8">
        <div>
          <h3 className="font-bold mb-4">Theme Style</h3>
          <div className="flex gap-2">
            {themes.map(t => (
              <button key={t.id} onClick={() => setThemeId(t.id)} className={`w-8 h-8 rounded-full border-2 ${themeId === t.id ? 'border-amber-500' : 'border-transparent'}`} style={{ backgroundColor: t.bg }} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Text Editor</h3>
          <div className="bg-[#131313] p-4 rounded-xl border border-amber-500/20 space-y-4">
            <div className="flex justify-between items-center text-sm font-bold">
              <span>Size</span>
              <input type="range" min="14" max="32" value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="accent-amber-500" />
            </div>
            <div className="flex gap-2">
              {['B', 'I', 'U'].map(btn => (
                <button key={btn} className="flex-1 py-2 bg-[#0B0B0B] rounded-lg font-bold border border-amber-500/20">{btn}</button>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}