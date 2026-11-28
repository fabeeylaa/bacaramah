import { useState, useRef } from 'react';
import LenisProvider from './components/LenisProvider.jsx';
import Landing from './components/Landing.jsx';
import AppShell from './components/AppShell.jsx';
import Login from './screens/Login.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [stage, setStage] = useState('landing');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = (message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const onLogin = () => {
    setStage('app');
    notify('Selamat datang di Baca Ramah.');
  };

  const onLogout = () => {
    setStage('landing');
    notify('Anda telah keluar.');
  };

  if (stage === 'landing') {
    return (
      <LenisProvider>
        <Landing onEnter={onLogin} />
      </LenisProvider>
    );
  }

  if (stage === 'login') {
    return <Login onEnter={onLogin} />;
  }

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <AppShell onExit={onLogout} />
      <Toast toast={toast} />
    </div>
  );
}