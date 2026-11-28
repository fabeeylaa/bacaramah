import Logo from '../components/Logo.jsx';

export default function Login({ onEnter }) {
  // Simplified for reading app context
  const readingRoles = [
    { id: 'siswa', name: 'Siswa', desc: 'Mulai belajar dan membaca', icon: 'book' },
    { id: 'guru', name: 'Guru', desc: 'Kelola materi dan kelas', icon: 'users' },
  ];

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-brand-surface px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(32px,env(safe-area-inset-top))]">
      <div className="relative mb-6 overflow-hidden rounded-[24px] bg-brand-light p-6 border-2 border-brand-border">
        <div className="relative z-10">
          <Logo size={56} />
          <h1 className="mt-4 text-3xl font-black text-brand-text leading-tight">Baca Ramah</h1>
          <p className="mt-1 text-lg font-bold text-brand-text opacity-90">Platform Literasi Inklusif</p>
          <p className="mt-4 max-w-[280px] text-sm font-medium text-brand-subtle">
            Masuk untuk mengakses perpustakaan dan materi belajar Anda.
          </p>
        </div>
        {/* Abstract shape */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-bl-full"></div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-black text-brand-text">Masuk sebagai</h2>
        <div className="grid gap-3">
          {readingRoles.map((role) => (
            <button
              key={role.id}
              className="flex items-center gap-4 p-4 rounded-2xl border-2 border-brand-border bg-white hover:bg-brand-light transition-all active:scale-[0.98] text-left"
              onClick={onEnter}
            >
              <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center font-bold">
                {role.id === 'siswa' ? 'S' : 'G'}
              </div>
              <div className="min-w-0 flex-1">
                <span className="block font-black text-brand-text">{role.name}</span>
                <span className="block text-xs font-bold text-brand-muted">{role.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-auto pt-8 text-center text-xs font-bold text-brand-muted opacity-60">
        © 2024 Baca Ramah • Literasi untuk Semua
      </p>
    </main>
  );
}
