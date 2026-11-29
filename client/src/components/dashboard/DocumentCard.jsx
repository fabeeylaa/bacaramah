import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react';

const sourceStyles = {
  PDF: 'bg-[#FDE7D7] text-[#9A4A1E]',
  DOCX: 'bg-[#E3ECF6] text-[#234F85]',
  Teks: 'bg-[#E7F4EA] text-[#1F6B45]',
};

const shareBadge = {
  aktif: { label: 'Tautan aktif', cls: 'bg-[#E7F4EA] text-[#1F6B45]' },
  dicabut: { label: 'Tautan dicabut', cls: 'bg-[#FBE9DD] text-[#A33B0A]' },
};

export default function DocumentCard({ doc, selected, onSelect, role, onEdit, onDelete }) {
  return (
    <div className={`group relative rounded-2xl border p-4 transition-all duration-200 ease-out flex-grow ${
      selected
        ? 'border-[#E8981D] bg-[#FFF8EE] shadow-[0_4px_12px_rgba(232,152,29,0.1)]'
        : 'border-transparent bg-white shadow-[0_2px_8px_rgba(31,42,40,0.04)] hover:bg-neutral-50'
    }`}>
      <button onClick={onSelect} aria-pressed={selected} aria-label={`Buka dokumen ${doc.title}`} className="block w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${sourceStyles[doc.source] || sourceStyles.Teks}`}>{doc.source}</span>
              <span className="text-[11px] text-neutral-400">{doc.date}</span>
              {role === 'guru' && shareBadge[doc.shareStatus] && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${shareBadge[doc.shareStatus].cls}`}>{shareBadge[doc.shareStatus].label}</span>
              )}
            </div>
            <h3 className="mt-2 truncate font-bold text-sm text-neutral-900">{doc.title}</h3>
            <p className="text-[11px] text-neutral-400">{doc.uploader}</p>
          </div>
          <ArrowUpRight size={16} className="shrink-0 text-neutral-300 group-hover:text-neutral-600" aria-hidden="true" />
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-500">{doc.excerpt}</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
            <div className="h-full rounded-full bg-[#E8981D]" style={{ width: `${doc.progress}%` }} />
          </div>
          <span className="text-[10px] font-semibold text-neutral-400">{doc.progress}%</span>
        </div>
      </button>
            {(role === 'guru' || doc.owned === false) && (
        <div className="absolute right-2 top-2 hidden gap-1 group-hover:flex">
          {role === 'guru' && doc.owned !== false && (
            <button onClick={onEdit} aria-label={`Edit ${doc.title}`} className="grid h-9 w-9 place-items-center rounded-full bg-white text-neutral-500 shadow-sm hover:text-neutral-900"><Pencil size={14} /></button>
          )}
          <button onClick={onDelete} aria-label={doc.owned === false ? `Hapus ${doc.title} dari daftar` : `Hapus ${doc.title}`} className="grid h-9 w-9 place-items-center rounded-full bg-white text-neutral-500 shadow-sm hover:text-red-600"><Trash2 size={14} /></button>
        </div>
      )}
    </div>
  );
}
