import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const SUPPORTED =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

// Chrome memotong ucapan yang terlalu panjang, jadi teks dipecah per kalimat
const MAX_CHUNK = 220;
const VOICE_KEY = 'bacaramah.ttsVoice';

function hardSplit(text) {
  const out = [];
  let buf = '';
  for (const word of text.split(/\s+/)) {
    if (buf && (buf + ' ' + word).length > MAX_CHUNK) {
      out.push(buf);
      buf = word;
    } else {
      buf = buf ? `${buf} ${word}` : word;
    }
  }
  if (buf) out.push(buf);
  return out;
}

// Pecah paragraf jadi potongan pendek. Tiap potongan ingat paragraf asalnya (p)
// dan posisi awalnya di paragraf itu (start), untuk menyorot kata yang sedang dibaca.
export function splitChunks(paragraphs) {
  const chunks = [];
  paragraphs.forEach((para, p) => {
    const sentences = para.match(/[^.!?…]+[.!?…]*\s*/g) || [para];
    let cursor = 0;
    let buf = '';
    const push = (text) => {
      const t = text.trim();
      if (!t) return;
      let start = para.indexOf(t, cursor);
      if (start === -1) start = cursor;
      chunks.push({ p, text: t, start });
      cursor = start + t.length;
    };
    const flush = () => {
      push(buf);
      buf = '';
    };
    for (const s of sentences) {
      if (s.length > MAX_CHUNK) {
        flush();
        hardSplit(s.trim()).forEach(push);
        continue;
      }
      if (buf && (buf + s).length > MAX_CHUNK) flush();
      buf += s;
    }
    flush();
  });
  return chunks;
}

function readSavedVoice() {
  try {
    return localStorage.getItem(VOICE_KEY) || '';
  } catch {
    return '';
  }
}

// Baca bacaan dengan suara browser (Web Speech API). Jeda = berhenti di potongan itu,
// lanjut = ulang potongan itu dari awal (lebih andal daripada pause() bawaan browser).
export function useSpeech(paragraphs, rate) {
  const [status, setStatus] = useState('idle'); // idle | playing | paused
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeWord, setActiveWord] = useState(null); // { p, start, end } kalau browser mengirim batas kata
  const [error, setError] = useState('');
  const [voices, setVoices] = useState([]);
  const [voiceURI, setVoiceURIState] = useState(readSavedVoice);

  const chunks = useMemo(() => splitChunks(paragraphs), [paragraphs]);
  const chunksRef = useRef(chunks);
  const posRef = useRef(0);
  const runRef = useRef(0);
  const rateRef = useRef(rate);
  const voiceRef = useRef(null);
  const statusRef = useRef('idle');

  chunksRef.current = chunks;
  rateRef.current = rate;
  statusRef.current = status;

  useEffect(() => {
    if (!SUPPORTED) return undefined;
    const synth = window.speechSynthesis;
    const load = () => setVoices(synth.getVoices());
    load();
    synth.addEventListener?.('voiceschanged', load);
    return () => synth.removeEventListener?.('voiceschanged', load);
  }, []);

  const idVoices = useMemo(() => voices.filter((v) => v.lang?.toLowerCase().startsWith('id')), [voices]);
  voiceRef.current = idVoices.find((v) => v.voiceURI === voiceURI) || idVoices[0] || null;

  const halt = useCallback(() => {
    runRef.current += 1;
    if (SUPPORTED) window.speechSynthesis.cancel();
  }, []);

  const speakFrom = useCallback((start) => {
    if (!SUPPORTED) return;
    const synth = window.speechSynthesis;
    const list = chunksRef.current;
    if (list.length === 0) return;
    halt();
    const run = runRef.current;
    setError('');
    setStatus('playing');

    const next = (i) => {
      if (run !== runRef.current) return;
      if (i >= list.length) {
        posRef.current = 0;
        setStatus('idle');
        setActiveIndex(null);
        setActiveWord(null);
        return;
      }
      posRef.current = i;
      setActiveIndex(list[i].p);
      setActiveWord(null);
      const u = new SpeechSynthesisUtterance(list[i].text);
      u.lang = 'id-ID';
      u.rate = rateRef.current;
      if (voiceRef.current) u.voice = voiceRef.current;
      // sorot kata (Chrome, Edge, Safari); browser tanpa event ini tetap menyorot paragraf
      u.onboundary = (e) => {
        if (run !== runRef.current) return;
        if (e.name && e.name !== 'word') return;
        const text = list[i].text;
        let len = e.charLength;
        if (!len) len = (text.slice(e.charIndex).match(/^\S+/) || [''])[0].length;
        if (!len) return;
        const start = list[i].start + e.charIndex;
        setActiveWord({ p: list[i].p, start, end: start + len });
      };
      u.onend = () => next(i + 1);
      u.onerror = (e) => {
        if (run !== runRef.current) return;
        if (e.error === 'canceled' || e.error === 'interrupted') return;
        runRef.current += 1;
        setStatus('idle');
        setActiveIndex(null);
        setActiveWord(null);
        setError('Suara tidak bisa diputar di browser ini. Coba browser lain atau pasang suara Indonesia.');
      };
      synth.speak(u);
    };
    next(start);
  }, [halt]);

  const play = useCallback(
    (fromParagraph = 0) => {
      const idx = chunksRef.current.findIndex((c) => c.p >= fromParagraph);
      speakFrom(idx === -1 ? 0 : idx);
    },
    [speakFrom]
  );

  const pause = useCallback(() => {
    halt();
    setActiveWord(null);
    setStatus('paused');
  }, [halt]);

  const resume = useCallback(() => speakFrom(posRef.current), [speakFrom]);

  const stop = useCallback(() => {
    halt();
    posRef.current = 0;
    setStatus('idle');
    setActiveIndex(null);
    setActiveWord(null);
  }, [halt]);

  // dokumen berganti atau komponen dilepas: hentikan suara
  useEffect(() => {
    stop();
    return () => {
      runRef.current += 1;
      if (SUPPORTED) window.speechSynthesis.cancel();
    };
  }, [paragraphs, stop]);

  // kecepatan diubah saat sedang bicara: ulang potongan ini dengan kecepatan baru
  useEffect(() => {
    if (statusRef.current !== 'playing') return undefined;
    const t = setTimeout(() => speakFrom(posRef.current), 300);
    return () => clearTimeout(t);
  }, [rate, speakFrom]);

  const setVoiceURI = useCallback(
    (uri) => {
      setVoiceURIState(uri);
      try {
        localStorage.setItem(VOICE_KEY, uri);
      } catch {
        // penyimpanan browser diblokir: pilihan suara hanya berlaku di halaman ini
      }
    },
    []
  );

  // ganti suara saat sedang bicara: lanjut dengan suara baru
  useEffect(() => {
    if (statusRef.current === 'playing') speakFrom(posRef.current);
  }, [voiceURI, speakFrom]);

  return {
    supported: SUPPORTED,
    status,
    activeIndex,
    activeWord,
    error,
    hasText: chunks.length > 0,
    voices: idVoices,
    anyVoices: voices.length > 0,
    voiceURI: voiceRef.current?.voiceURI || '',
    setVoiceURI,
    play,
    pause,
    resume,
    stop,
  };
}
