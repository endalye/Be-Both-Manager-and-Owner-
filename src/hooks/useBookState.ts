import { useCallback, useEffect, useState } from 'react';
import type { BookLanguage } from '../types/book';

export type ThemeMode = 'light' | 'dark';
export type ReadingScale = 'standard' | 'relaxed';

interface StoredProgress {
  ownerName: string;
  readChapters: Record<number, boolean>;
  completedActions: Record<string, boolean>;
  completedToday: Record<string, boolean>;
  chapterNotes: Record<number, string>;
  activeChapter: number;
  readingScale: ReadingScale;
  simpleMode: boolean;
}

const PROGRESS_KEY = 'ownerManagerWorkbook_v1';
const THEME_KEY = 'ownerManagerTheme';
const LANGUAGE_KEY = 'ownerManagerLanguage';

const DEFAULT_PROGRESS: StoredProgress = {
  ownerName: '',
  readChapters: {},
  completedActions: {},
  completedToday: {},
  chapterNotes: {},
  activeChapter: 1,
  readingScale: 'standard',
  simpleMode: false,
};

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useBookState() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [language, setLanguageState] = useState<BookLanguage>(() => {
    try {
      return localStorage.getItem(LANGUAGE_KEY) === 'en' ? 'en' : 'am';
    } catch {
      return 'am';
    }
  });

  const [progress, setProgress] = useState<StoredProgress>(loadProgress);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'am'
        ? 'ሥራ አስኪያጅም ባለቤትም ይሁኑ !! · ንግድዎን ወደ ትልቅ ደረጃ ለመምራት የተዘጋጀ የራስ አገዝ መመሪያ'
        : 'Be Both Owner & Manager !! · A Self-Taught Guide to Leading Your Own Business to Scale';
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLanguage = useCallback((lang: BookLanguage) => {
    setLanguageState(lang);
  }, []);

  const setOwnerName = useCallback((ownerName: string) => {
    setProgress((prev) => ({ ...prev, ownerName }));
  }, []);

  const setActiveChapter = useCallback((activeChapter: number) => {
    setProgress((prev) => ({ ...prev, activeChapter }));
  }, []);

  const setReadingScale = useCallback((readingScale: ReadingScale) => {
    setProgress((prev) => ({ ...prev, readingScale }));
  }, []);

  const toggleSimpleMode = useCallback(() => {
    setProgress((prev) => ({ ...prev, simpleMode: !prev.simpleMode }));
  }, []);

  const toggleChapterRead = useCallback((chapterNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      readChapters: {
        ...prev.readChapters,
        [chapterNumber]: !prev.readChapters[chapterNumber],
      },
    }));
  }, []);

  const markChapterRead = useCallback((chapterNumber: number, isRead: boolean) => {
    setProgress((prev) => ({
      ...prev,
      readChapters: {
        ...prev.readChapters,
        [chapterNumber]: isRead,
      },
    }));
  }, []);

  const toggleAction = useCallback((actionId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedActions: {
        ...prev.completedActions,
        [actionId]: !prev.completedActions[actionId],
      },
    }));
  }, []);

  const toggleTodayAction = useCallback((todayId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedToday: {
        ...prev.completedToday,
        [todayId]: !prev.completedToday[todayId],
      },
    }));
  }, []);

  const setChapterNote = useCallback((chapterNumber: number, note: string) => {
    setProgress((prev) => ({
      ...prev,
      chapterNotes: {
        ...prev.chapterNotes,
        [chapterNumber]: note,
      },
    }));
  }, []);

  const readCount = Object.values(progress.readChapters).filter(Boolean).length;
  const completedActionCount = Object.values(progress.completedActions).filter(Boolean).length;

  return {
    theme,
    toggleTheme,
    language,
    setLanguage,
    ownerName: progress.ownerName,
    setOwnerName,
    readChapters: progress.readChapters,
    completedActions: progress.completedActions,
    completedToday: progress.completedToday,
    chapterNotes: progress.chapterNotes,
    activeChapter: progress.activeChapter,
    setActiveChapter,
    readingScale: progress.readingScale,
    setReadingScale,
    simpleMode: progress.simpleMode,
    toggleSimpleMode,
    toggleChapterRead,
    markChapterRead,
    toggleAction,
    toggleTodayAction,
    setChapterNote,
    readCount,
    completedActionCount,
  };
}
