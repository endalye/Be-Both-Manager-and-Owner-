import { useEffect, useState } from 'react';
import { AccountingLabView } from './components/AccountingLabView';
import { ActionPlanView } from './components/ActionPlanView';
import { AppendicesView } from './components/AppendicesView';
import { ChapterReaderView } from './components/ChapterReaderView';
import { OverviewView } from './components/OverviewView';
import { RoadmapView } from './components/RoadmapView';
import { SearchModal } from './components/SearchModal';
import { TopBar } from './components/TopBar';
import { useBookState } from './hooks/useBookState';
import type { AppView } from './types/book';

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [selectedAppendixId, setSelectedAppendixId] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    ownerName,
    setOwnerName,
    readChapters,
    completedActions,
    completedToday,
    chapterNotes,
    activeChapter,
    setActiveChapter,
    readingScale,
    setReadingScale,
    simpleMode,
    toggleSimpleMode,
    toggleChapterRead,
    toggleAction,
    toggleTodayAction,
    setChapterNote,
    readCount,
    completedActionCount,
  } = useBookState();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isInput && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleOpenChapter = (chapterNumber: number) => {
    setActiveChapter(chapterNumber);
    setView('chapters');
  };

  const handleOpenAppendices = (appendixId?: string) => {
    if (appendixId) setSelectedAppendixId(appendixId);
    setView('appendices');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#08090A] dark:text-[#F7F8F8] transition-colors duration-200">
      <TopBar
        currentView={view}
        onNavigate={setView}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {view === 'overview' ? (
        <OverviewView
          language={language}
          ownerName={ownerName}
          onOwnerNameChange={setOwnerName}
          activeChapter={activeChapter}
          readChapters={readChapters}
          completedActions={completedActions}
          readCount={readCount}
          completedActionCount={completedActionCount}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          onSelectChapter={handleOpenChapter}
          onOpenAppendices={handleOpenAppendices}
          onOpenRoadmap={() => setView('roadmap')}
          onOpenAccounting={() => setView('accounting')}
        />
      ) : null}

      {view === 'chapters' ? (
        <ChapterReaderView
          language={language}
          activeChapter={activeChapter}
          onSelectChapter={setActiveChapter}
          readChapters={readChapters}
          onToggleChapterRead={toggleChapterRead}
          completedActions={completedActions}
          onToggleAction={toggleAction}
          completedToday={completedToday}
          onToggleTodayAction={toggleTodayAction}
          chapterNotes={chapterNotes}
          onChapterNoteChange={setChapterNote}
          readingScale={readingScale}
          onReadingScaleChange={setReadingScale}
          simpleMode={simpleMode}
          onToggleSimpleMode={toggleSimpleMode}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenAccounting={() => setView('accounting')}
        />
      ) : null}

      {view === 'accounting' ? (
        <AccountingLabView
          language={language}
          onOpenChapter={handleOpenChapter}
          onOpenAppendix={(appId) => handleOpenAppendices(appId)}
        />
      ) : null}

      {view === 'actions' ? (
        <ActionPlanView
          language={language}
          completedActions={completedActions}
          onToggleAction={toggleAction}
          onOpenChapter={handleOpenChapter}
        />
      ) : null}

      {view === 'appendices' ? (
        <AppendicesView
          language={language}
          initialAppendixId={selectedAppendixId}
          onOpenChapter={handleOpenChapter}
        />
      ) : null}

      {view === 'roadmap' ? (
        <RoadmapView
          language={language}
          readChapters={readChapters}
          completedActions={completedActions}
          onOpenChapter={handleOpenChapter}
          onOpenActions={() => setView('actions')}
        />
      ) : null}

      <SearchModal
        language={language}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={handleOpenChapter}
        onSelectAppendix={(appId) => handleOpenAppendices(appId)}
      />
    </div>
  );
}
