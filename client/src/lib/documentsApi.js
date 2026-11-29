// Pemetaan dokumen dari API ke bentuk yang dipakai UI dashboard.
const SOURCE_LABEL = { text: 'Teks', pdf: 'PDF', docx: 'DOCX' };

export function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

// Pecah isi bacaan jadi paragraf: baris kosong dulu, kalau tidak ada pakai baris baru
// (teks hasil PDF sering hanya punya satu baris baru antar paragraf).
export function toParagraphs(content) {
  const text = (content || '').replace(/\r\n/g, '\n').trim();
  if (!text) return [];
  const byBlank = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const parts = byBlank.length > 1 ? byBlank : text.split('\n').map((p) => p.trim()).filter(Boolean);
  return parts.map((p) => p.replace(/\s*\n\s*/g, ' '));
}

// dokumen dari GET /documents (daftar, tanpa isi penuh) atau GET /documents/:id (lengkap)
export function mapDocument(d, prev = {}) {
  const full = typeof d.content === 'string';
  return {
    ...prev,
    id: d.id,
    title: d.title,
    uploader: d.owned === false ? d.author_name || 'Guru' : 'Anda',
    owned: d.owned !== false,
    date: formatDate(d.created_at),
    source: SOURCE_LABEL[d.source] || 'Teks',
    progress: prev.progress ?? 0,
    excerpt: full ? d.content.slice(0, 150) : d.preview || prev.excerpt || '',
    paragraphs: full ? toParagraphs(d.content) : prev.paragraphs,
    shareStatus: d.share_status ?? prev.shareStatus ?? 'belum',
    shareToken: d.share_token !== undefined ? d.share_token : prev.shareToken ?? null,
  };
}

export function shareUrl(token) {
  return `${window.location.origin}/b/${token}`;
}
