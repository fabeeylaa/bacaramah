import { Paperclip } from 'lucide-react';
import { useReadingProfile } from '../../context/ReadingProfileContext.jsx';
import ReadingArticle, { getTheme } from '../ReadingArticle.jsx';
import ShareControl from './ShareControl.jsx';
import SpeechBar from '../SpeechBar.jsx';
import { useSpeech } from '../../lib/useSpeech.js';

const NO_TEXT = [];

export default function ReaderPanel({ doc, role, onClose, onShareChange, onNotify }) {
  const { profile } = useReadingProfile();
  const theme = getTheme(profile);
  const speech = useSpeech(doc?.paragraphs ?? NO_TEXT, profile.ttsSpeed);

  if (!doc) {
    return (
      <section className="grid h-full place-items-center rounded-3xl bg-white p-8 text-center text-sm text-neutral-500 shadow-[0_2px_20px_rgba(31,42,40,0.06)]">
        Pilih dokumen di daftar untuk mulai membaca.
      </section>
    );
  }

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_2px_20px_rgba(31,42,40,0.06)]">
      <div className="shrink-0 border-b border-neutral-100 p-5">
        <button onClick={onClose} className="mb-2 lg:hidden text-neutral-500 font-semibold text-sm">&larr; Kembali</button>
        <h1 className="font-bold text-xl text-neutral-900">{doc.title}</h1>
        <p className="text-sm text-neutral-500">{doc.uploader} • {doc.date}</p>
        {role === 'guru' && (
          <ShareControl doc={doc} onChange={onShareChange} onNotify={onNotify} />
        )}
        {doc.paragraphs && <SpeechBar speech={speech} rate={profile.ttsSpeed} />}
      </div>

      <div className="flex-1 overflow-y-auto p-8" style={{ backgroundColor: theme.bg }}>
        {doc.loadError ? (
          <p role="alert" className="text-center text-sm text-neutral-600">{doc.loadError}</p>
        ) : !doc.paragraphs ? (
          <p role="status" className="text-center text-sm text-neutral-500">Memuat bacaan…</p>
        ) : (
          <ReadingArticle paragraphs={doc.paragraphs} profile={profile} speakingIndex={speech.activeIndex} speakingWord={speech.activeWord}>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-500">
              <Paperclip size={14} /> Dokumen Pendukung
            </div>
          </ReadingArticle>
        )}
      </div>
    </section>
  );
}
