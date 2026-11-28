const now = '2026-11-27T08:00:00+07:00';

export const COMMUNITIES = [
  { id: 'c1', name: 'Komunitas Peduli Bandung', location: 'Bandung', contact: 'peduli.bandung@example.id' },
  { id: 'c2', name: 'Komunitas Sejahtera Depok', location: 'Depok', contact: 'sejahtera.depok@example.id' },
  { id: 'c3', name: 'Komunitas Bantu Bogor', location: 'Bogor', contact: 'bantu.bogor@example.id' },
  { id: 'c4', name: 'Komunitas Peduli Jakarta', location: 'Jakarta Selatan', contact: 'peduli.jakarta@example.id' },
];

export const CATEGORIES = ['Selimut', 'Beras', 'Obat umum', 'Pakaian layak', 'Perlengkapan sekolah'];
export const UNITS = ['unit', 'lembar', 'paket', 'kotak', 'kantong', 'set'];
export const LOCATIONS = ['Semua lokasi', 'Bandung', 'Depok', 'Bogor', 'Cimahi', 'Bekasi', 'Jakarta Selatan', 'Jakarta Timur', 'Sumedang'];

export const DONORS = [
  { id: 'd1', name: 'Andi Wijaya', role: 'Donatur' },
  { id: 'd2', name: 'Siti Nurhaliza', role: 'Donatur' },
  { id: 'd3', name: 'Budi Santoso', role: 'Donatur' },
];

export const VOLUNTEERS = [
  { id: 'v1', name: 'Rizky Maulana', role: 'Relawan' },
  { id: 'v2', name: 'Dewi Anggraini', role: 'Relawan' },
  { id: 'v3', name: 'Fajar Nugroho', role: 'Relawan' },
];

export const ROLES = [
  { id: 'Komunitas', name: 'Komunitas', desc: 'Ajukan kebutuhan komunitas', icon: 'box' },
  { id: 'Koordinator', name: 'Koordinator', desc: 'Kelola verifikasi dan distribusi', icon: 'list' },
  { id: 'Donatur', name: 'Donatur', desc: 'Tawarkan barang dan bantuan', icon: 'person' },
  { id: 'Relawan', name: 'Relawan', desc: 'Jalankan tugas distribusi', icon: 'truck' },
];

function history(id, at, actor, event, detail = '') {
  return { id, at, actor, event, detail };
}

function request(id, data) {
  return {
    id,
    communityId: 'c1',
    community: 'Komunitas Peduli Bandung',
    location: 'Bandung',
    category: 'Selimut',
    need: 1,
    unit: 'unit',
    note: '',
    status: 'Terbuka',
    urgency: 'Medium',
    contact: 'peduli.bandung@example.id',
    createdAt: now,
    updatedAt: now,
    history: [history(`${id}-h1`, now, 'Komunitas', 'Diajukan', 'Request dibuat'), history(`${id}-h2`, now, 'Koordinator', 'Terverifikasi', 'Request disetujui'), history(`${id}-h3`, now, 'Koordinator', 'Terbuka', 'Request dibuka untuk donatur')],
    ...data,
  };
}

export const initialRequests = [
  request('r1', {
    communityId: 'c1', community: 'Komunitas Peduli Bandung', location: 'Bandung', category: 'Selimut', need: 40, unit: 'lembar', note: 'Selimut untuk pengungsi dingin.', urgency: 'High', contact: COMMUNITIES[0].contact,
  }),
  request('r2', {
    communityId: 'c2', community: 'Komunitas Sejahtera Depok', location: 'Depok', category: 'Beras', need: 100, unit: 'kantong', note: 'Beras untuk keluarga yang kehilangan pekerjaan.', urgency: 'High', contact: COMMUNITIES[1].contact,
  }),
  request('r3', {
    communityId: 'c3', community: 'Komunitas Bantu Bogor', location: 'Bogor', category: 'Obat umum', need: 30, unit: 'kotak', note: 'Obat umum untuk posko kesehatan.', urgency: 'Medium', contact: COMMUNITIES[2].contact,
  }),
  request('r4', {
    communityId: 'c4', community: 'Komunitas Peduli Jakarta', location: 'Jakarta Selatan', category: 'Pakaian layak', need: 60, unit: 'paket', note: 'Pakaian layak pakai untuk anak dan dewasa.', urgency: 'Medium', contact: COMMUNITIES[3].contact,
  }),
  request('r5', {
    communityId: 'c1', community: 'Komunitas Peduli Bandung', location: 'Cimahi', category: 'Perlengkapan sekolah', need: 50, unit: 'set', note: 'Perlengkapan sekolah untuk belajar dari rumah.', urgency: 'Low', contact: COMMUNITIES[0].contact,
  }),
  request('r6', {
    communityId: 'c2', community: 'Komunitas Sejahtera Depok', location: 'Bekasi', category: 'Selimut', need: 25, unit: 'lembar', note: 'Selimut untuk warga lanjut usia.', urgency: 'Medium', contact: COMMUNITIES[1].contact,
  }),
  request('r7', {
    communityId: 'c3', community: 'Komunitas Bantu Bogor', location: 'Jakarta Timur', category: 'Beras', need: 80, unit: 'kantong', note: 'Beras untuk dapur umum.', urgency: 'High', contact: COMMUNITIES[2].contact,
  }),
  request('r8', {
    communityId: 'c4', community: 'Komunitas Peduli Jakarta', location: 'Sumedang', category: 'Obat umum', need: 20, unit: 'kotak', note: 'Obat umum untuk puskesmas keliling.', urgency: 'Low', contact: COMMUNITIES[3].contact,
  }),
  request('r9', {
    communityId: 'c1', community: 'Komunitas Peduli Bandung', location: 'Bandung', category: 'Selimut', need: 10, unit: 'lembar', note: 'Request contoh untuk verifikasi.', status: 'Diajukan', urgency: 'Medium', contact: COMMUNITIES[0].contact, history: [history('r9-h1', now, 'Komunitas', 'Diajukan', 'Request dibuat')],
  }),
  request('r10', {
    communityId: 'c2', community: 'Komunitas Sejahtera Depok', location: 'Depok', category: 'Pakaian layak', need: 15, unit: 'paket', note: 'Request contoh untuk verifikasi.', status: 'Diajukan', urgency: 'Low', contact: COMMUNITIES[1].contact, history: [history('r10-h1', now, 'Komunitas', 'Diajukan', 'Request dibuat')],
  }),
];

export const initialOffers = [
  {
    id: 'o1', requestId: 'r1', donorId: 'd1', donorName: 'Andi Wijaya', quantity: 25, note: 'Selimut bersih dan kering.', status: 'Dialokasikan', createdAt: now,
  },
  {
    id: 'o2', requestId: 'r2', donorId: 'd2', donorName: 'Siti Nurhaliza', quantity: 30, note: 'Beras kemasan 5 kg.', status: 'Menunggu', createdAt: now,
  },
  {
    id: 'o3', requestId: 'r3', donorId: 'd3', donorName: 'Budi Santoso', quantity: 10, note: 'Obat umum lengkap.', status: 'Menunggu', createdAt: now,
  },
];

export const initialAllocations = [
  {
    id: 'a1', requestId: 'r1', offerId: 'o1', quantity: 25, volunteerId: 'v1', volunteerName: 'Rizky Maulana', status: 'Diambil', createdAt: now, updatedAt: now,
  },
];

export function withScenarioRequests(requests) {
  return requests.map((item) => (item.id === 'r1' ? { ...item, status: 'Sebagian teralokasi' } : item));
}
