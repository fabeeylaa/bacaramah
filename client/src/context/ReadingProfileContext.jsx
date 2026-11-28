import { createContext, useContext, useMemo, useState } from 'react';

const DEFAULT_PROFILE = {
  font: 'lexend',
  fontSize: 18,
  letterSpacing: 0,
  lineHeight: 1.7,
  columnWidth: 70,
  theme: 'cream',
  lineFocus: false,
  syllableSplit: false,
  ttsSpeed: 1,
};

const ReadingProfileContext = createContext(null);

export function ReadingProfileProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const value = useMemo(
    () => ({
      profile,
      update: (patch) => setProfile((prev) => ({ ...prev, ...patch })),
      reset: () => setProfile(DEFAULT_PROFILE),
    }),
    [profile]
  );

  return <ReadingProfileContext.Provider value={value}>{children}</ReadingProfileContext.Provider>;
}

export function useReadingProfile() {
  const ctx = useContext(ReadingProfileContext);
  if (!ctx) throw new Error('useReadingProfile harus dipakai di dalam ReadingProfileProvider');
  return ctx;
}
