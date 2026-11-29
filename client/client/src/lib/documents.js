const SOURCE_LABEL = { pdf: 'PDF', docx: 'DOCX', text: 'Teks' };

// Dokumen dari server -> bentuk yang dipakai dashboard (DocumentCard, ReaderPanel).
export function fromServerDocument(d) {
  const paragraphs = String(d.content)
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
  const body = paragraphs.length ? paragraphs : [String(d.content).trim()];

  return {
    id: `srv-${d.id}`,
    serverId: d.id,
    title: d.title,
    uploader: 'Anda',
    date: new Date(d.created_at).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    source: SOURCE_LABEL[d.source] || 'Teks',
    progress: 0,
    excerpt: body[0].slice(0, 150),
    paragraphs: body,
  };
}
