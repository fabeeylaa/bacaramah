export const TABS = {
  Komunitas: [
    { id: 'Beranda', label: 'Beranda', icon: 'home' },
    { id: 'Request Saya', label: 'Request', icon: 'list' },
    { id: 'Buat Request', label: 'Buat', icon: 'plus' },
    { id: 'Riwayat', label: 'Riwayat', icon: 'clock' },
  ],
  Koordinator: [
    { id: 'Dashboard', label: 'Dashboard', icon: 'home' },
    { id: 'Verifikasi', label: 'Verifikasi', icon: 'check' },
    { id: 'Penawaran', label: 'Penawaran', icon: 'box' },
    { id: 'Distribusi', label: 'Distribusi', icon: 'truck' },
  ],
  Donatur: [
    { id: 'Beranda', label: 'Beranda', icon: 'home' },
    { id: 'Cari', label: 'Cari', icon: 'filter' },
    { id: 'Penawaran Saya', label: 'Tawaran', icon: 'box' },
    { id: 'Riwayat', label: 'Riwayat', icon: 'clock' },
  ],
  Relawan: [
    { id: 'Tugas', label: 'Tugas', icon: 'truck' },
    { id: 'Riwayat', label: 'Riwayat', icon: 'clock' },
    { id: 'Profil', label: 'Profil', icon: 'person' },
    { id: 'Panduan', label: 'Panduan', icon: 'help' },
  ],
};

export const DEFAULT_SCREEN = {
  Komunitas: 'Beranda',
  Koordinator: 'Dashboard',
  Donatur: 'Beranda',
  Relawan: 'Tugas',
};
