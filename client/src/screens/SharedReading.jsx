import { useCallback, useEffect, useState } from 'react';
import { Settings, X } from 'lucide-react';
import { api } from '../lib/api.js';
import { fromApiProfile } from '../lib/profileApi.js';
import { formatDate, toParagraphs } from '../lib/documentsApi.js';
import Logo from '../components/Logo.jsx';
import ReadingArticle, { getTheme } from '../components/ReadingArticle.jsx';
import SpeechBar from '../components/SpeechBar.jsx';
import { useSpeech } from '../lib/useSpeech.js';
import { ProfileControls } from '../components/dashboard/ProfileContent.jsx';

const DEFAULT_PROFILE = {
  font: 'lexend',
  fontSize: 20,
  letterSpacing: 0,
  lineHeight: 1.7,
  columnWidth: 100,
  theme: 'cream',
  lineFocus: false,
  syllableSplit: false,
  ttsSpeed: 1,
};
const STORAGE_KEY = 'bacaramah.publicProfile';
const NO_TEXT = [];

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === 'object' ? { ...DEFAULT_PROFILE, ...saved } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

// Halaman baca lewat tautan /b/:token. Tanpa login, jadi pengaturan tampilan
// disimpan di browser ini saja (bukan di akun).
export default function SharedReading({ token }) {
  const [state, setState] = useState({ status: 'loading' });
  const [profile, setProfile] = useState(loadProfile);
  const [panelOpen, setPanelOpen] = useState(false);
  const [fromAccount, setFromAccount] = useState(false);

  const load = useCallback(() => {
    let active = true;
    setState({ status: 'loading' });
    api
      .get(`/shared/${encodeURIComponent(token)}`)
      .then(({ document }) => {
        if (active) setState({ status: 'ready', doc: document, paragraphs: toParagraphs(document.content) });
      })
      .catch((err) => {
        if (!active) return;
        setState({ status: err.status === 404 ? 'notfound' : 'error', message: err.message });
      });
    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => load(), [load]);

  // Siswa yang sedang login membaca dengan profil akunnya (PRD F8). Tanpa login atau
  // tanpa profil tersimpan, dipakai pengaturan di browser ini.
  useEffect(() => {
    let active = true;
    api
      .get('/profile')
      .then((data) => {
        if (!active || !data.saved) return;
        setProfile({ ...DEFAULT_PROFILE, ...fromApiProfile(data.profile) });
        setFromAccount(true);
      })
      .catch(() => {
        // belum login atau server tidak terjangkau: tetap pakai pengaturan lokal
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    // tautan pribadi: jangan diindeks mesin pencari
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (state.status === 'ready') document.title = `${state.doc.title} - Baca Ramah`;
  }, [state]);

  useEffect(() => {
    if (fromAccount) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // penyimpanan browser bisa diblokir: pengaturan tetap jalan selama halaman terbuka
    }
  }, [profile, fromAccount]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setPanelOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [panelOpen]);

  const update = (patch) => setProfile((prev) => ({ ...prev, ...patch }));
  const reset = () => setProfile(DEFAULT_PROFILE);
  const theme = getTheme(profile);
  const speech = useSpeech(state.status === 'ready' ? state.paragraphs : NO_TEXT, profile.ttsSpeed);

  let body;
  if (state.status === 'loading') {
    body = <p role="status" className="py-24 text-center text-neutral-600">Memuat bacaan…</p>;
  } else if (state.status === 'notfound') {
    body = (
      <div role="alert" className="mx-auto max-w-md py-24 text-center">
        <h1 className="text-xl font-bold">Tautan tidak bisa dibuka</h1>
        <p className="mt-2 text-neutral-600">Tautan ini tidak ditemukan atau sudah dicabut. Minta tautan baru ke gurumu.</p>
      </div>
    );
  } else if (state.status === 'error') {
    body = (
      <div role="alert" className="mx-auto max-w-md py-24 text-center">
        <p className="text-neutral-700">{state.message}</p>
        <button onClick={load} className="mt-4 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white">Coba lagi</button>
      </div>
    );
  } else {
    body = (
      <>
        <header className="mx-auto mb-8 max-w-[720px]">
          <h1 className="text-2xl font-bold sm:text-3xl">{state.doc.title}</h1>
          <p className="mt-1 text-sm opacity-70">Dibagikan oleh {state.doc.author_name} • {formatDate(state.doc.created_at)}</p>
          <div className="text-neutral-900"><SpeechBar speech={speech} rate={profile.ttsSpeed} /></div>
        </header>
        <ReadingArticle paragraphs={state.paragraphs} profile={profile} speakingIndex={speech.activeIndex} speakingWord={speech.activeWord} />
      </>
    );
  }

  return (
    <div className="min-h-dvh transition-colors" style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-4 py-4 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-bold" aria-label="Baca Ramah, ke beranda">
          <Logo size={30} /> <span>Baca Ramah</span>
        </a>
        <button onClick={() => setPanelOpen(true)} aria-label="Atur tampilan bacaan"
          className="grid h-11 w-11 place-items-center rounded-full border border-current/20 hover:bg-black/5">
          <Settings size={20} aria-hidden="true" />
        </button>
      </div>
      <main className="mx-auto max-w-[960px] px-4 pb-24 pt-4 sm:px-6">{body}</main>

      {panelOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
          <div className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm" onClick={() => setPanelOpen(false)} aria-hidden="true" />
          <aside role="dialog" aria-modal="true" aria-labelledby="atur-title" className="relative flex h-full w-full max-w-[400px] flex-col bg-white text-neutral-900 shadow-2xl">
            <header className="flex items-center justify-between border-b border-neutral-100 p-5">
              <div>
                <h2 id="atur-title" className="font-bold">Tampilan Bacaan</h2>
                <p className="text-xs text-neutral-400">{fromAccount ? 'Memakai profil bacamu. Perubahan di sini hanya untuk halaman ini.' : 'Disimpan di browser ini'}</p>
              </div>
              <button onClick={() => setPanelOpen(false)} aria-label="Tutup" className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100">
                <X size={20} aria-hidden="true" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-5">
              <ProfileControls profile={profile} update={update} reset={reset} />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
