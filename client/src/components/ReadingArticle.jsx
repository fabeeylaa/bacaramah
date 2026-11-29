import { Fragment, useEffect, useRef, useState } from 'react';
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

// Satu paragraf per kata, dengan kata yang sedang dibaca suara disorot.
function renderWords(para, word, syllable) {
  let offset = 0;
  return para.split(' ').map((w, j) => {
    const start = offset;
    const end = offset + w.length;
    offset = end + 1;
    const hit = word && word.start < end && word.end > start;
    const inner = syllable ? <SyllableWord word={w} /> : w;
    return (
      <Fragment key={j}>
        {hit ? <mark className="rounded px-0.5" style={{ backgroundColor: 'rgba(232,152,29,0.55)', color: 'inherit' }}>{inner}</mark> : inner}{' '}
      </Fragment>
    );
  });
}

export function getTheme(profile) {
  return THEME_OPTIONS.find((t) => t.id === profile.theme) || THEME_OPTIONS[1];
}

// Badan bacaan dengan profil baca: dipakai ReaderPanel (dashboard) dan halaman tautan publik.
export default function ReadingArticle({ paragraphs, profile, speakingIndex = null, speakingWord = null, children }) {
  const [activeLine, setActiveLine] = useState(0);
  const speakingRef = useRef(null);
  const articleRef = useRef(null);

  // PRD F5: panah atas/bawah memindahkan sorotan baris
  const onKeyDown = (e, i) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const to = Math.min(paragraphs.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1)));
    setActiveLine(to);
    articleRef.current?.querySelectorAll('p')[to]?.focus();
  };

  // ikuti paragraf yang sedang dibaca suara
  useEffect(() => {
    if (speakingIndex === null) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    speakingRef.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }, [speakingIndex]);

  const font = FONT_OPTIONS.find((f) => f.id === profile.font) || FONT_OPTIONS[0];
  const theme = getTheme(profile);

  return (
    <article
      ref={articleRef}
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
          ref={i === speakingIndex ? speakingRef : null}
          tabIndex={0}
          onKeyDown={(e) => onKeyDown(e, i)}
          onFocus={() => setActiveLine(i)}
          onMouseEnter={() => setActiveLine(i)}
          onClick={() => setActiveLine(i)}
          style={i === speakingIndex ? { backgroundColor: 'rgba(232,152,29,0.22)', borderRadius: '0.5rem', boxShadow: '0 0 0 6px rgba(232,152,29,0.22)' } : undefined}
          className={`mb-4 cursor-pointer transition-opacity ${profile.lineFocus && (speakingIndex ?? activeLine) !== i ? 'opacity-35' : 'opacity-100'}`}
        >
          {speakingWord && speakingWord.p === i
            ? renderWords(para, speakingWord, profile.syllableSplit)
            : profile.syllableSplit
              ? para.split(' ').map((w, j) => <Fragment key={j}><SyllableWord word={w} />{' '}</Fragment>)
              : para}
        </p>
      ))}
      {children}
    </article>
  );
}
