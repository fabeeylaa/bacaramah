import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { fromApiProfile, toApiProfile } from '../lib/profileApi.js';

const DEFAULT_PROFILE = {
  font: 'lexend',
  fontSize: 18,
  letterSpacing: 0, // em
  lineHeight: 1.7,
  columnWidth: 70,
  theme: 'cream',
  lineFocus: false,
  syllableSplit: false,
  ttsSpeed: 1,
};

// jeda sebelum perubahan dikirim, supaya menggeser slider tidak memicu puluhan request
const SAVE_DELAY_MS = 600;

const ReadingProfileContext = createContext(null);

export function ReadingProfileProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  // true kalau server memastikan user ini belum pernah menyimpan profil (PRD: tawarkan Kalibrasi Nyaman)
  const [isNew, setIsNew] = useState(false);
  // 'idle' | 'saving' | 'saved' | 'error'
  const [saveState, setSaveState] = useState('idle');

  const profileRef = useRef(DEFAULT_PROFILE); // nilai terbaru, untuk dikirim saat simpan pertama
  const pendingRef = useRef({}); // perubahan yang belum terkirim
  const timerRef = useRef(null);
  const runningRef = useRef(null); // promise pengiriman yang sedang jalan
  // true kalau server memastikan user ini belum pernah menyimpan profil
  const firstSaveRef = useRef(false);

  // muat profil tersimpan saat dashboard dibuka
  useEffect(() => {
    let active = true;
    api
      .get('/profile')
      .then((data) => {
        if (!active) return;
        if (data.saved) {
          const loaded = { ...DEFAULT_PROFILE, ...fromApiProfile(data.profile) };
          profileRef.current = loaded;
          setProfile(loaded);
        } else {
          // belum pernah disimpan: pakai bawaan client, dan simpan pertama
          // kali harus mengirim semua field (nilai bawaan server berbeda)
          firstSaveRef.current = true;
          setIsNew(true);
        }
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
      clearTimeout(timerRef.current);
    };
  }, []);

  // Kirim perubahan yang tertunda. Request dikirim satu per satu supaya
  // nilai lama tidak menimpa nilai baru di server. Kalau gagal, perubahan
  // disimpan lagi di antrean dan bisa dicoba ulang.
  const flush = useCallback(() => {
    clearTimeout(timerRef.current);
    if (runningRef.current) return runningRef.current;
    if (Object.keys(pendingRef.current).length === 0) return Promise.resolve();

    const run = (async () => {
      setSaveState('saving');
      try {
        while (Object.keys(pendingRef.current).length > 0) {
          const patch = pendingRef.current;
          pendingRef.current = {};
          // simpan pertama: kirim profil lengkap, bukan hanya yang diubah
          const body = firstSaveRef.current ? profileRef.current : patch;
          try {
            await api.put('/profile', toApiProfile(body));
            firstSaveRef.current = false;
          } catch {
            pendingRef.current = { ...patch, ...pendingRef.current };
            setSaveState('error');
            return;
          }
        }
        setSaveState('saved');
      } finally {
        runningRef.current = null;
      }
    })();
    runningRef.current = run;
    return run;
  }, []);

  const update = useCallback(
    (patch) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      setIsNew(false);
      profileRef.current = { ...profileRef.current, ...patch };
      pendingRef.current = { ...pendingRef.current, ...patch };
      setSaveState('saving');
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(flush, SAVE_DELAY_MS);
    },
    [flush]
  );

  const reset = useCallback(() => update(DEFAULT_PROFILE), [update]);

  const value = useMemo(
    () => ({ profile, update, reset, flush, saveState, loadError, isNew }),
    [profile, update, reset, flush, saveState, loadError, isNew]
  );

  if (!loaded) {
    return (
      <div role="status" className="grid min-h-dvh place-items-center bg-[#F6EFD9] text-neutral-600">
        Memuat profil baca…
      </div>
    );
  }

  return <ReadingProfileContext.Provider value={value}>{children}</ReadingProfileContext.Provider>;
}

export function useReadingProfile() {
  const ctx = useContext(ReadingProfileContext);
  if (!ctx) throw new Error('useReadingProfile harus dipakai di dalam ReadingProfileProvider');
  return ctx;
}
