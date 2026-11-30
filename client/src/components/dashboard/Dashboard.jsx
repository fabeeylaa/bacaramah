import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';
import { mapDocument } from '../../lib/documentsApi.js';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import DocumentList from './DocumentList.jsx';
import ReaderPanel from './ReaderPanel.jsx';
import WidgetColumn from './WidgetColumn.jsx';
import ProfileDrawer from './ProfileDrawer.jsx';
import UploadDialog from './UploadDialog.jsx';
import HelpDialog from './HelpDialog.jsx';
import EditDialog from './EditDialog.jsx';
import { NAV_ITEMS } from '../../data/navigation.js';
import Toast from '../Toast.jsx';
import CalibrationDialog from '../CalibrationDialog.jsx';
import { useReadingProfile } from '../../context/ReadingProfileContext.jsx';
import { Sparkles } from 'lucide-react';

export default function Dashboard({ onExit }) {
  const { user } = useAuth();
  const { profile, update, isNew } = useReadingProfile();
  const role = user.role;
  const [docs, setDocs] = useState([]);
  const [listState, setListState] = useState('loading'); // loading | ready | error
  const [listError, setListError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [activeNav, setActiveNav] = useState('dokumen');
  const [helpOpen, setHelpOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [mobileReader, setMobileReader] = useState(false);
  const [calibrating, setCalibrating] = useState(false);
  const [calibrationDismissed, setCalibrationDismissed] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const onNotify = useCallback((message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const loadDocs = useCallback(async () => {
    setListState('loading');
    try {
      const { documents } = await api.get('/documents');
      setDocs(documents.map((d) => mapDocument(d)));
      setSelectedId((cur) => (documents.some((d) => d.id === cur) ? cur : documents[0]?.id ?? null));
      setListState('ready');
    } catch (err) {
      setListError(err.message);
      setListState('error');
    }
  }, []);

  useEffect(() => {
    loadDocs();
  }, [loadDocs]);

  const selected = docs.find((d) => d.id === selectedId) || null;
  const needsContent = Boolean(selected) && !selected.paragraphs && !selected.loadError;

  // daftar hanya membawa cuplikan: isi lengkap diambil saat dokumen dipilih
  useEffect(() => {
    if (!needsContent) return;
    let active = true;
    api
      .get(`/documents/${selectedId}`)
      .then(({ document }) => {
        if (active) setDocs((prev) => prev.map((d) => (d.id === selectedId ? mapDocument(document, d) : d)));
      })
      .catch((err) => {
        if (active) setDocs((prev) => prev.map((d) => (d.id === selectedId ? { ...d, loadError: err.message } : d)));
      });
    return () => {
      active = false;
    };
  }, [needsContent, selectedId]);

  const patchDoc = useCallback((id, patch) => {
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  }, []);

  const handleNavSelect = (id) => {
    setActiveNav(id);
    if (id === 'tampilan') { setProfileOpen(true); }
    else if (id === 'kalibrasi') { setCalibrating(true); }
    else if (id === 'bantuan') { setHelpOpen(true); }
    setMobileReader(false);
  };

  // menu samping memfilter daftar: Dibagikan (guru) / Dari Guru (siswa)
  const visibleDocs =
    activeNav === 'dibagikan' ? docs.filter((d) => d.shareStatus === 'aktif')
    : activeNav === 'dari-guru' ? docs.filter((d) => d.owned === false)
    : docs;
  const emptyText =
    activeNav === 'dibagikan' ? 'Belum ada bacaan dengan tautan aktif.'
    : activeNav === 'dari-guru' ? 'Belum ada bacaan dari guru. Tempel tautan dari gurumu di atas.'
    : undefined;
  const sectionLabel = NAV_ITEMS.find((i) => i.id === activeNav)?.label || 'Dokumen';

  const selectDoc = (id) => { setSelectedId(id); setMobileReader(true); };

  const insertDoc = (doc) => {
    setDocs((prev) => [doc, ...prev]);
    setSelectedId(doc.id);
    setMobileReader(true);
  };

  // tab "Tempel teks": simpan ke POST /documents
  const addDoc = async ({ title, paragraphs }) => {
    try {
      const { document } = await api.post('/documents', { title, content: paragraphs.join('\n\n') });
      insertDoc(mapDocument(document));
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  // hasil POST /documents/import (dokumen lengkap dari server)
  const addImportedDoc = (serverDoc) => insertDoc(mapDocument(serverDoc));

  const deleteDoc = async (id) => {
    try {
      await api.del(`/documents/${id}`);
    } catch (err) {
      onNotify(err.message, 'error');
      return;
    }
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== id);
      if (selectedId === id) setSelectedId(next[0]?.id ?? null);
      return next;
    });
  };

  // siswa menyimpan bacaan dari tautan guru ke daftarnya
  const saveLink = async (token) => {
    try {
      const { document, already } = await api.post(`/shared/${encodeURIComponent(token)}/save`);
      await loadDocs();
      setSelectedId(document.id);
      onNotify(already ? 'Bacaan ini sudah ada di daftarmu' : 'Bacaan disimpan ke daftarmu');
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  // guru mengubah judul dan isi bacaan: PUT /documents/:id
  const startEdit = async (id) => {
    try {
      const { document } = await api.get(`/documents/${id}`);
      setEditing({ id, title: document.title, content: document.content });
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const saveEdit = async ({ title, content }) => {
    const { document } = await api.put(`/documents/${editing.id}`, { title, content });
    setDocs((prev) => prev.map((d) => (d.id === document.id ? mapDocument(document, d) : d)));
    setEditing(null);
    onNotify('Bacaan diperbarui');
  };

  let listContent;
  if (listState === 'loading') {
    listContent = <p role="status" className="rounded-2xl bg-white p-4 text-center text-sm text-neutral-500">Memuat dokumen…</p>;
  } else if (listState === 'error') {
    listContent = (
      <div role="alert" className="rounded-2xl bg-white p-4 text-center text-sm text-neutral-600">
        <p>{listError}</p>
        <button onClick={loadDocs} className="mt-3 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white">Coba lagi</button>
      </div>
    );
  } else {
      listContent = <DocumentList documents={visibleDocs} allDocuments={docs} emptyText={emptyText} selectedId={selectedId} onSelect={selectDoc} role={role} onDelete={deleteDoc} onSaveLink={saveLink} onEdit={startEdit} />;
  }

  return (
    <div className="flex min-h-dvh flex-col bg-gradient-to-br from-[#DCE7F5] via-[#F6EFD9] to-[#FDE7D7] p-3 sm:p-4 lg:h-dvh lg:overflow-hidden lg:p-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-4 lg:min-h-0">
        <Sidebar active={activeNav} onSelect={handleNavSelect} role={role} />
        <div className="flex min-w-0 flex-1 flex-col gap-4 pt-16 sm:pt-0 lg:min-h-0">
          <TopBar role={role} name={user.name} email={user.email} section={sectionLabel} onUpload={()=>setUploadOpen(true)} onExit={onExit} />
          {role === 'siswa' && isNew && !calibrationDismissed && (
            <section aria-label="Kalibrasi Nyaman" className="flex flex-wrap items-center gap-3 rounded-3xl bg-white px-5 py-4 shadow-[0_2px_20px_rgba(31,42,40,0.06)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FFF8EE] text-[#E8981D]"><Sparkles size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-neutral-900">Cari tampilan yang paling nyaman buatmu</p>
                <p className="text-xs text-neutral-500">Pilih satu dari dua tampilan, kurang dari 8 kali. Cukup sekali, hasilnya dipakai di semua bacaan.</p>
              </div>
              <button onClick={() => setCalibrating(true)} className="min-h-11 rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white hover:bg-neutral-800">Mulai</button>
              <button onClick={() => setCalibrationDismissed(true)} className="min-h-11 rounded-full px-4 text-sm font-semibold text-neutral-500 hover:text-neutral-900">Nanti saja</button>
            </section>
          )}
          <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[minmax(260px,320px)_1fr] lg:min-h-0 lg:grid-cols-[320px_1fr_320px]">
            <div className={`${mobileReader ? 'hidden' : 'block'} lg:block min-h-0`}>
              {listContent}
            </div>
            <div className={`${mobileReader ? 'block' : 'hidden'} lg:block min-h-0 ${mobileReader ? 'fixed inset-0 z-40 bg-[#F6EFD9] p-3 lg:static lg:bg-transparent lg:p-0' : ''}`}>
              <ReaderPanel doc={selected} role={role} onClose={()=>setMobileReader(false)} onShareChange={patchDoc} onNotify={onNotify} />
            </div>
            <div className={`${mobileReader ? 'hidden' : 'block'} md:col-span-2 lg:col-span-1 lg:block min-h-0`}>
              <WidgetColumn />
            </div>
          </div>
        </div>
      </div>
      <ProfileDrawer open={profileOpen} onClose={()=>setProfileOpen(false)} />
      {editing && <EditDialog doc={editing} onSave={saveEdit} onClose={() => setEditing(null)} />}
      <HelpDialog open={helpOpen} role={role} onClose={() => setHelpOpen(false)} />
      <UploadDialog open={uploadOpen} onClose={()=>setUploadOpen(false)} onUpload={addDoc} onImported={addImportedDoc} />
      <CalibrationDialog open={calibrating} profile={profile} onApply={update} onClose={() => { setCalibrating(false); setCalibrationDismissed(true); }} />
      <Toast toast={toast} />
    </div>
  );
}
