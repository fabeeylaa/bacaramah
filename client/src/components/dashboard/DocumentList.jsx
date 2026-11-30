import { Search } from 'lucide-react';
import { useState } from 'react';
import DocumentCard from './DocumentCard.jsx';
import PasteLinkBox from './PasteLinkBox.jsx'; 

export default function DocumentList({ documents, selectedId, onSelect, role, onDelete, onSaveLink, onEdit, allDocuments = documents, emptyText }) {
  const [query, setQuery] = useState('');
  const filtered = documents.filter(d => d.title.toLowerCase().includes(query.toLowerCase()));
  
  return (
    <section aria-label="Daftar dokumen" className="flex flex-col gap-3 min-h-0 h-full">
      {role === 'guru' && (
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-white p-3 shadow-sm"><p className="text-xs text-neutral-400">Total Dokumen</p><p className="font-bold">{allDocuments.length}</p></div>
          <div className="rounded-2xl bg-white p-3 shadow-sm"><p className="text-xs text-neutral-400">Tautan aktif</p><p className="font-bold">{allDocuments.filter(d => d.shareStatus === 'aktif').length}</p></div>
        </div>
      )}
      {/* TAMBAHAN 2: kolom tempel tautan, hanya untuk siswa */}
      {role === 'siswa' && (
        <PasteLinkBox onSubmit={onSaveLink} />
      )}
      <div className="relative">
        <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
        <input type="search" placeholder="Cari dokumen..." aria-label="Cari dokumen" 
          className="w-full rounded-full bg-white py-3 pl-10 pr-4 text-sm text-neutral-700 shadow-sm outline-none placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-900" 
          value={query} onChange={(e)=>setQuery(e.target.value)} />
      </div>
      <div className="flex flex-col gap-3 overflow-y-auto pr-1 flex-1">
        {documents.length === 0 && (
          <p className="rounded-2xl bg-white p-4 text-center text-sm text-neutral-500">
            {emptyText || (role === 'guru' ? 'Belum ada dokumen. Klik “Unggah Dokumen” untuk menambah.' : 'Belum ada bacaan. Tempel tautan dari gurumu di atas.')}
          </p>
        )}
        {documents.length > 0 && filtered.length === 0 && (
          <p className="p-4 text-center text-sm text-neutral-500">Tidak ada dokumen yang cocok.</p>
        )}
        {filtered.map(doc => <DocumentCard key={doc.id} doc={doc} selected={selectedId===doc.id} onSelect={()=>onSelect(doc.id)} role={role} onEdit={()=>onEdit(doc.id)} onDelete={()=>onDelete(doc.id)} />)}
      </div>
    </section>
  );
}