import { useState } from 'react';
import { FONT_OPTIONS, THEME_OPTIONS } from '../context/profileTokens.js';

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

export function getTheme(profile) {
  return THEME_OPTIONS.find((t) => t.id === profile.theme) || THEME_OPTIONS[1];
}

// Badan bacaan dengan profil baca: dipakai ReaderPanel (dashboard) dan halaman tautan publik.
export default function ReadingArticle({ paragraphs, profile, children }) {
  const [activeLine, setActiveLine] = useState(0);
  const font = FONT_OPTIONS.find((f) => f.id === profile.font) || FONT_OPTIONS[0];
  const theme = getTheme(profile);

  return (
    <article
      className="mx-auto"
      style={{
        fontFamily: font.stack,
        fontSize: `${profile.fontSize}px`,
        lineHeight: profile.lineHeight,
        letterSpacing: `${profile.letterSpacing}em`,
        maxWidth: `${profile.columnWidth}%`,
        color: theme.fg,
      }}
    >
      {paragraphs.map((para, i) => (
        <p
          key={i}
          tabIndex={0}
          onMouseEnter={() => setActiveLine(i)}
          onClick={() => setActiveLine(i)}
          className={`mb-4 cursor-pointer transition-opacity ${profile.lineFocus && activeLine !== i ? 'opacity-35' : 'opacity-100'}`}
        >
          {profile.syllableSplit ? para.split(' ').map((w, j) => <SyllableWord key={j} word={w} />) : para}
        </p>
      ))}
      {children}
    </article>
  );
}
