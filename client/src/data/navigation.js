import { FileText, Share2, BookMarked, SlidersHorizontal, Sparkles, HelpCircle } from 'lucide-react';

// roles kosong = tampil untuk semua peran
export const NAV_ITEMS = [
  { id: 'dokumen', label: 'Dokumen', icon: FileText },
  { id: 'dibagikan', label: 'Dibagikan', icon: Share2, roles: ['guru'] },
  { id: 'tampilan', label: 'Tampilan', icon: SlidersHorizontal },
  { id: 'kalibrasi', label: 'Kalibrasi', icon: Sparkles, roles: ['siswa'] },
  { id: 'bantuan', label: 'Bantuan', icon: HelpCircle },
];