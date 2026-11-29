import { useState, useRef } from 'react';
import LenisProvider from './components/LenisProvider.jsx';
import Landing from './components/Landing.jsx';
import AppShell from './components/AppShell.jsx';
import Auth from './screens/Auth.jsx';
import Toast from './components/Toast.jsx';
import { useAuth } from './context/AuthContext.jsx';

export default function App() {
  const { user, loading, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('masuk');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = (message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  // dipanggil dari landing: 'masuk' buka tab Masuk, selain itu buka tab Daftar
  const openAuth = (mode) => {
    setAuthMode(mode === 'masuk' ? 'masuk' : 'daftar');
    setShowAuth(true);
  };

  const onAuthSuccess = (u) => {
    setShowAuth(false);
    notify(`Selamat datang, ${u.name}.`);
  };

  const onLogout = async () => {
    await logout();
    setShowAuth(false);
    notify('Anda telah keluar.');
  };

  let content;
  if (loading) {
    content = (
      <div role="status" className="grid min-h-dvh place-items-center bg-[#F6EFD9] text-neutral-600">
        Memuat…
      </div>
    );
  } else if (!user) {
    content = showAuth ? (
      <Auth initialMode={authMode} onBack={() => setShowAuth(false)} onSuccess={onAuthSuccess} />
    ) : (
      <LenisProvider>
        <Landing onEnter={openAuth} />
      </LenisProvider>
    );
  } else {
    content = (
      <div className="min-h-dvh overflow-x-hidden">
        <AppShell onExit={onLogout} />
      </div>
    );
  }

  return (
    <>
      {content}
      <Toast toast={toast} />
    </>
  );
}