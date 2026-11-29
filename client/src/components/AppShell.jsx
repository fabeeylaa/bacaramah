import { ReadingProfileProvider, useReadingProfile } from '../context/ReadingProfileContext.jsx';
import Dashboard from './dashboard/Dashboard.jsx';

// Saat keluar, kirim dulu perubahan profil yang belum tersimpan.
// Setelah logout cookie sudah hilang, jadi request susulan akan ditolak.
function Shell({ onExit }) {
  const { flush } = useReadingProfile();
  const exit = async () => {
    await flush();
    onExit();
  };
  return <Dashboard onExit={exit} />;
}

export default function AppShell({ onExit }) {
  return (
    <ReadingProfileProvider>
      <Shell onExit={onExit} />
    </ReadingProfileProvider>
  );
}
