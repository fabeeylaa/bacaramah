import { useState } from 'react';
import { Paperclip } from 'lucide-react';
import { useReadingProfile } from '../../context/ReadingProfileContext.jsx';
import { FONT_OPTIONS, THEME_OPTIONS } from '../../context/profileTokens.js';

function SyllableWord({ word }) {
  const parts = word.match(/[^aeiouAEIOU]*[aeiouAEIOU]+|[^aeiouAEIOU]+$/g) || [word];
  return (
    <span className="inline-block">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className="mx-[1px] text-neutral-300" aria-hidden="true">·</span>}
        </span>
      ))}
    </span>
  );
}

export default function ReaderPanel({ doc, onClose }) {
  const { profile } = useReadingProfile();
  const [activeLine, setActiveLine] = useState(0);
  const font = FONT_OPTIONS.find(f => f.id === profile.font) || FONT_OPTIONS[0];
  const theme = THEME_OPTIONS.find(t => t.id === profile.theme) || THEME_OPTIONS[1];

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_2px_20px_rgba(31,42,40,0.06)]">
      <div className="flex justify-between items-center border-b border-neutral-100 p-5 shrink-0">
        <div>
          <button onClick={onClose} className="mb-2 lg:hidden text-neutral-500 font-semibold text-sm">&larr; Kembali</button>
          <h1 className="font-bold text-xl text-neutral-900">{doc.title}</h1>
          <p className="text-sm text-neutral-500">{doc.uploader} • {doc.date}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8" style={{ backgroundColor: theme.bg }}>
        <article className="mx-auto" style={{ fontFamily: font.stack, fontSize: `${profile.fontSize}px`, lineHeight: profile.lineHeight, letterSpacing: `${profile.letterSpacing}em`, maxWidth: `${profile.columnWidth}%`, color: theme.fg }}>
          {doc.paragraphs.map((para, i) => (
            <p key={i} tabIndex={0}
              onMouseEnter={() => setActiveLine(i)}
              onClick={() => setActiveLine(i)}
              className={`mb-4 cursor-pointer transition-opacity ${profile.lineFocus && activeLine !== i ? 'opacity-35' : 'opacity-100'}`}>
              {profile.syllableSplit ? para.split(' ').map((w, j) => <SyllableWord key={j} word={w} />) : para}
            </p>
          ))}
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-500">
            <Paperclip size={14} /> Dokumen Pendukung
          </div>
        </article>
      </div>
    </section>
  );
}