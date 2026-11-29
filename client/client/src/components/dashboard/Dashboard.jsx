import { useState } from 'react';
import { initialDocuments } from '../../data/documents.js';
import { fromServerDocument } from '../../lib/documents.js';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import DocumentList from './DocumentList.jsx';
import ReaderPanel from './ReaderPanel.jsx';
import WidgetColumn from './WidgetColumn.jsx';
import ProfileDrawer from './ProfileDrawer.jsx';
import UploadDialog from './UploadDialog.jsx';

export default function Dashboard({ onExit }) {
  const [role, setRole] = useState('siswa');
  const [docs, setDocs] = useState(initialDocuments);
  const [selectedId, setSelectedId] = useState(initialDocuments[0].id);
  const [activeNav, setActiveNav] = useState('beranda');
  const [profileOpen, setProfileOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [mobileReader, setMobileReader] = useState(false);

  const selected = docs.find(d => d.id === selectedId) || docs[0];

  const handleNavSelect = (id) => {
    if (id === 'profil') { setProfileOpen(true); return; }
    setActiveNav(id);
  };

  const selectDoc = (id) => { setSelectedId(id); setMobileReader(true); };

  const insertDoc = (doc) => {
    setDocs(prev => [doc, ...prev]);
    setSelectedId(doc.id);
    setMobileReader(true);
  };

  // tempel teks: masih lokal, belum dikirim ke server
  const addDoc = ({ title, source, paragraphs }) => {
    insertDoc({
      id: `d${Date.now()}`,
      title,
      uploader: 'Anda',
      date: 'Hari ini',
      source,
      progress: 0,
      excerpt: paragraphs[0].slice(0, 150),
      paragraphs,
    });
  };

  // hasil POST /documents/import
  const addImportedDoc = (serverDoc) => insertDoc(fromServerDocument(serverDoc));

  const deleteDoc = (id) => {
    setDocs(prev => {
      const next = prev.filter(d => d.id !== id);
      if (selectedId === id && next.length) setSelectedId(next[0].id);
      return next;
    });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-gradient-to-br from-[#DCE7F5] via-[#F6EFD9] to-[#FDE7D7] p-3 sm:p-4 lg:h-dvh lg:overflow-hidden lg:p-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-4 lg:min-h-0">
        <Sidebar active={activeNav} onSelect={handleNavSelect} />
        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:min-h-0">
          <TopBar role={role} setRole={setRole} onUpload={()=>setUploadOpen(true)} onOpenProfile={()=>setProfileOpen(true)} onExit={onExit} />
          <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[minmax(260px,320px)_1fr] lg:min-h-0 lg:grid-cols-[320px_1fr_320px]">
            <div className={`${mobileReader ? 'hidden' : 'block'} lg:block min-h-0`}>
              <DocumentList documents={docs} selectedId={selectedId} onSelect={selectDoc} role={role} onDelete={deleteDoc} />
            </div>
            <div className={`${mobileReader ? 'block' : 'hidden'} lg:block min-h-0 ${mobileReader ? 'fixed inset-0 z-40 bg-[#F6EFD9] p-3 lg:static lg:bg-transparent lg:p-0' : ''}`}>
              <ReaderPanel doc={selected} onClose={()=>setMobileReader(false)} />
            </div>
            <div className={`${mobileReader ? 'hidden' : 'block'} md:col-span-2 lg:col-span-1 lg:block min-h-0`}>
              <WidgetColumn />
            </div>
          </div>
        </div>
      </div>
      <ProfileDrawer open={profileOpen} onClose={()=>setProfileOpen(false)} />
      <UploadDialog open={uploadOpen} onClose={()=>setUploadOpen(false)} onUpload={addDoc} onImported={addImportedDoc} />
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t border-neutral-200 bg-white/90 backdrop-blur px-2 py-2 md:hidden" aria-label="Navigasi bawah">
        <button onClick={()=>setMobileReader(false)} className="flex flex-col items-center gap-0.5 text-neutral-500 text-[10px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-neutral-100">🏠</span>Beranda</button>
        <button onClick={()=>setMobileReader(false)} className="flex flex-col items-center gap-0.5 text-neutral-500 text-[10px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-neutral-100">📄</span>Dokumen</button>
        <button onClick={()=>setProfileOpen(true)} className="flex flex-col items-center gap-0.5 text-neutral-500 text-[10px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-neutral-100">⚙️</span>Profil</button>
      </nav>
    </div>
  );
}