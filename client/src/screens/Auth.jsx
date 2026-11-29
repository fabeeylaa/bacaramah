import { useState } from 'react';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ROLES = [
  { id: 'siswa', name: 'Siswa', desc: 'Membaca dengan tampilan yang nyaman' },
  { id: 'guru', name: 'Guru', desc: 'Mengelola dan membagikan materi' },
];

export default function Auth({ initialMode = 'masuk', onBack, onSuccess }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'siswa' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === 'daftar';
  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const switchMode = (next) => {
    setMode(next);
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegister && !form.name.trim()) return setError('Nama wajib diisi.');
    if (!form.email.trim()) return setError('Email wajib diisi.');
    if (!form.password) return setError('Kata sandi wajib diisi.');
    if (isRegister && form.password.length < 8) return setError('Kata sandi minimal 8 karakter.');

    setSubmitting(true);
    try {
      const user = isRegister
        ? await register(form)
        : await login(form.email.trim(), form.password);
      onSuccess?.(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const input =
    'w-full min-h-12 rounded-2xl border border-neutral-200 bg-white px-4 text-base text-neutral-800 outline-none focus:border-neutral-900';

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-[#DCE7F5] via-[#F6EFD9] to-[#FDE7D7] p-4">
      <div className="w-full max-w-[440px] rounded-3xl bg-white p-6 shadow-[0_2px_20px_rgba(31,42,40,0.08)] sm:p-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 min-h-11 text-sm font-semibold text-neutral-500 hover:text-neutral-900"
        >
          &larr; Kembali
        </button>

        <div className="mb-6 flex items-center gap-3">
          <Logo size={44} />
          <div>
            <h1 className="text-2xl font-black text-neutral-900">
              {isRegister ? 'Buat akun' : 'Masuk'}
            </h1>
            <p className="text-sm text-neutral-500">Baca Ramah</p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-neutral-100 p-1">
          {[
            { id: 'masuk', label: 'Masuk' },
            { id: 'daftar', label: 'Daftar' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={mode === tab.id}
              onClick={() => switchMode(tab.id)}
              className={`min-h-11 rounded-xl text-sm font-semibold transition-colors ${
                mode === tab.id ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} noValidate className="space-y-4">
          {isRegister && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block text-sm font-semibold text-neutral-700">
                Nama
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={set('name')}
                className={input}
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-sm font-semibold text-neutral-700">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={set('email')}
              className={input}
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1 block text-sm font-semibold text-neutral-700">
              Kata sandi
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              value={form.password}
              onChange={set('password')}
              aria-describedby={isRegister ? 'auth-password-hint' : undefined}
              className={input}
            />
            {isRegister && (
              <p id="auth-password-hint" className="mt-1 text-xs text-neutral-500">
                Minimal 8 karakter.
              </p>
            )}
          </div>

          {isRegister && (
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-neutral-700">Daftar sebagai</legend>
              <div className="grid gap-2">
                {ROLES.map((r) => (
                  <label
                    key={r.id}
                    className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 ${
                      form.role === r.id ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r.id}
                      checked={form.role === r.id}
                      onChange={set('role')}
                      className="h-4 w-4 accent-neutral-900"
                    />
                    <span>
                      <span className="block text-sm font-bold text-neutral-900">{r.name}</span>
                      <span className="block text-xs text-neutral-500">{r.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {error && (
            <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-12 w-full items-center justify-center rounded-full bg-neutral-900 text-base font-semibold text-white hover:bg-neutral-800 disabled:opacity-60"
          >
            {submitting ? 'Memproses…' : isRegister ? 'Daftar' : 'Masuk'}
          </button>
        </form>
      </div>
    </main>
  );
}