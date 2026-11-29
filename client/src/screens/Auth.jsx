import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, X } from 'lucide-react';
import owl from '../assets/owl-reading.svg';
import barChart from '../assets/bar-chart.svg';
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
  const [showPass, setShowPass] = useState(false);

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

  const inputStyle =
    'w-full min-h-14 rounded-xl border border-[#E4E4E2] bg-[#F4F4F4] px-4 text-base text-[#1F2A28] outline-none transition placeholder:text-[#9A9890] focus:border-[#F5A623]';

  return (
    <main className="min-h-screen bg-[#EFEFEF] p-4">
      <div className="relative mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-[1500px] flex-col overflow-hidden rounded-[36px] border border-black/5 bg-[#F7F6F3] px-6 py-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] md:px-10">

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E3C6]">
              <span
                className="text-2xl font-black text-[#14284B]"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                R
              </span>
            </div>
            <span className="text-xl font-black text-[#14284B] md:text-2xl">Baca Ramah</span>
          </div>
          <button
            type="button"
            onClick={onBack}
            aria-label="Tutup"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0ECE1] text-[#55524A] hover:bg-[#E8E2D4]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-1 items-center justify-center py-8">
          {/* Main Card Container that wraps everything including side illustrations */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="flex w-full max-w-[900px] items-center justify-center gap-8 rounded-[48px] border border-black/10 p-8 shadow-[0_16px_48px_rgba(0,0,0,0.12)] md:p-12"
            style={{ backgroundImage: 'linear-gradient(to bottom, #FFFFFF, #F3EFE4)' }}
          >
            
            {/* Left Owl - Now part of the card flow */}
            <img 
              src={owl} 
              alt="" 
              className="hidden w-[200px] shrink-0 self-end xl:block" 
            />

            {/* Login/Register Card */}
            <div className="w-full max-w-[480px]">
              <h1 className="text-3xl font-black tracking-tight text-[#14284B] md:text-4xl">
                Lets Start Learning
              </h1>
              <p className="mt-3 text-[#55524A]">
                Please {isRegister ? 'sign up' : 'login'} to continue your literacy journey.
              </p>

              <form onSubmit={submit} noValidate className="mt-8 space-y-5">
                {isRegister && (
                  <div>
                    <label htmlFor="auth-name" className="mb-2 block text-sm font-bold text-[#14284B]">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nama lengkap"
                      value={form.name}
                      onChange={set('name')}
                      className={inputStyle}
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="mb-2 block text-sm font-bold text-[#14284B]">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={set('email')}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="auth-password" className="mb-2 block text-sm font-bold text-[#14284B]">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPass ? 'text' : 'password'}
                      autoComplete={isRegister ? 'new-password' : 'current-password'}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={set('password')}
                      className={`${inputStyle} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      aria-label={showPass ? 'Sembunyikan password' : 'Lihat password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7E7C73] hover:text-[#14284B]"
                    >
                      {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {isRegister && <p className="mt-1 text-xs text-[#7E7C73]">Minimal 8 karakter.</p>}
                </div>

                {isRegister && (
                  <fieldset>
                    <legend className="mb-2 text-sm font-bold text-[#14284B]">Daftar sebagai</legend>
                    <div className="grid grid-cols-2 gap-3">
                      {ROLES.map((r) => (
                        <label
                          key={r.id}
                          className={`flex cursor-pointer flex-col rounded-xl border-2 p-3 transition-all ${
                            form.role === r.id ? 'border-[#F5A623] bg-[#FFF8EE]' : 'border-[#E4E4E2] bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="role"
                              value={r.id}
                              checked={form.role === r.id}
                              onChange={set('role')}
                              className="h-4 w-4 accent-[#F5A623]"
                            />
                            <span className="text-sm font-bold text-[#14284B]">{r.name}</span>
                          </div>
                          <span className="mt-1 text-xs text-[#55524A]">{r.desc}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex min-h-14 w-full items-center justify-center rounded-xl bg-[#F5A623] text-base font-bold text-white shadow-sm transition hover:bg-[#e0941f] disabled:opacity-60"
                >
                  {submitting ? 'Memproses…' : isRegister ? 'Sign Up' : 'Login'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#7E7C73]">
                {isRegister ? 'Already have an account? ' : "Don't have an account? "}
                <button
                  type="button"
                  onClick={() => switchMode(isRegister ? 'masuk' : 'daftar')}
                  className="font-bold text-[#F5A623] hover:text-[#e0941f]"
                >
                  {isRegister ? 'Login' : 'Sign Up'}
                </button>
              </p>
            </div>

            {/* Right Chart - Now part of the card flow */}
            <img 
              src={barChart} 
              alt="" 
              className="hidden w-[160px] shrink-0 self-end xl:block" 
            />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
