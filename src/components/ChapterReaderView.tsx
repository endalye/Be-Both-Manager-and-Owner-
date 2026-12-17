import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  List,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { getActionId, getBookData } from '../data/book';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
import type { ReadingScale, ThemeMode } from '../hooks/useBookState';
import type { BookLanguage, ContentBlock, TextSegment } from '../types/book';
import { EditorialImage } from './EditorialImage';
import { StoreStockLab } from './StoreStockLab';

interface ChapterReaderViewProps {
  language: BookLanguage;
  activeChapter: number;
  onSelectChapter: (chapterNumber: number) => void;
  readChapters: Record<number, boolean>;
  onToggleChapterRead: (chapterNumber: number) => void;
  completedActions: Record<string, boolean>;
  onToggleAction: (actionId: string) => void;
  completedToday: Record<string, boolean>;
  onToggleTodayAction: (todayId: string) => void;
  chapterNotes: Record<number, string>;
  onChapterNoteChange: (chapterNumber: number, note: string) => void;
  readingScale: ReadingScale;
  onReadingScaleChange: (scale: ReadingScale) => void;
  simpleMode: boolean;
  onToggleSimpleMode: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenAccounting: () => void;
}

function renderSegments(segments: TextSegment[]) {
  return segments.map((seg, idx) => {
    if (typeof seg === 'string') return <span key={idx}>{seg}</span>;
    if (seg.type === 'br') return <br key={idx} />;
    if (seg.type === 'strong') {
      return (
        <strong key={idx} className="font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
          {seg.text}
        </strong>
      );
    }
    return (
      <em key={idx} className="italic">
        {seg.text}
      </em>
    );
  });
}

function renderBlock(block: ContentBlock, idx: number) {
  switch (block.type) {
    case 'h3':
      return (
        <h3
          key={idx}
          className="mt-8 mb-3 text-lg font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]"
        >
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p
          key={idx}
          className="mb-4 leading-[1.8] text-[#334155] dark:text-[#C8CDD5]"
        >
          {renderSegments(block.segments)}
        </p>
      );
    case 'blockquote':
      return (
        <blockquote
          key={idx}
          className="my-7 rounded-[10px] border border-slate-200 border-l-2 border-l-[#8B5CF6] bg-white px-5 py-4 text-base italic leading-relaxed text-[#0F172A] dark:border-white/[0.08] dark:border-l-[#8B5CF6] dark:bg-[#141518] dark:text-[#F7F8F8]"
        >
          {block.text}
        </blockquote>
      );
    case 'ul':
      return (
        <ul
          key={idx}
          className="my-4 ml-5 list-disc space-y-2 leading-[1.75] text-[#334155] dark:text-[#C8CDD5]"
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              {renderSegments(item)}
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol
          key={idx}
          className="my-4 ml-5 list-decimal space-y-2 leading-[1.75] text-[#334155] dark:text-[#C8CDD5]"
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              {renderSegments(item)}
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div
          key={idx}
          className="my-7 overflow-x-auto rounded-[10px] border border-slate-200 dark:border-white/[0.08]"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                {block.headers.map((head, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-2.5 text-xs font-semibold tracking-wide text-[#475569] dark:text-[#8A8F98]"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-white/[0.08] dark:bg-[#141518]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-[#1C1E24]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 text-[#334155] dark:text-[#C8CDD5] tabular-nums"
                    >
                      {renderSegments(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ChapterReaderView({
  language,
  activeChapter,
  onSelectChapter,
  readChapters,
  onToggleChapterRead,
  completedActions,
  onToggleAction,
  completedToday,
  onToggleTodayAction,
  chapterNotes,
  onChapterNoteChange,
  readingScale,
  onReadingScaleChange,
  simpleMode,
  onToggleSimpleMode,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenAccounting,
}: ChapterReaderViewProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [doTodayOpen, setDoTodayOpen] = useState(false);
  const { parts: bookParts, chapters: allChapters } = getBookData(language);
  const plain = PLAIN_ENGLISH_DATA[language];
  const isAm = language === 'am';

  const chapter =
    allChapters.find((c) => c.number === activeChapter) ?? allChapters[0];
  const plainGuide = plain.chapterGuides[chapter.number];
  const todayDoneCount = plainGuide
    ? plainGuide.doToday.filter((_, idx) => completedToday[`today-ch-${chapter.number}-${idx}`]).length
    : 0;
  const part = bookParts.find((p) => p.id === chapter.partId);
  const isFirstInPart =
    allChapters.find((c) => c.partId === chapter.partId)?.number === chapter.number;

  const prevChapter = allChapters.find((c) => c.number === chapter.number - 1);
  const nextChapter = allChapters.find((c) => c.number === chapter.number + 1);
  const isRead = Boolean(readChapters[chapter.number]);

  const progressPct = Math.round((chapter.number / allChapters.length) * 100);
  const chapterActionsDone = chapter.doThisNow.filter(
    (_, idx) => completedActions[getActionId(chapter.number, idx)],
  ).length;
  const allActionsDone =
    chapter.doThisNow.length > 0 && chapterActionsDone === chapter.doThisNow.length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.number]);

  const sidebarContent = (
    <div className="space-y-5">
      {bookParts.map((p) => {
        const partChapters = allChapters.filter((c) => c.partId === p.id);
        return (
          <div key={p.id}>
            <div className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-[#64748B] dark:text-[#5C616B]">
              {p.roman} · {p.title}
            </div>
            <div className="space-y-0.5">
              {partChapters.map((ch) => {
                const isCurrent = ch.number === chapter.number;
                const chRead = Boolean(readChapters[ch.number]);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.number);
                      setMobileDrawerOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-xs transition-colors duration-150 cursor-pointer ${
                      isCurrent
                        ? 'border border-[#8B5CF6]/32 bg-[#8B5CF6]/14 font-semibold text-[#7C3AED] dark:text-[#A78BFA]'
                        : 'border border-transparent text-[#475569] hover:bg-white hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:bg-[#141518] dark:hover:text-[#F7F8F8]'
                    }`}
                  >
                    <span className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-[#64748B] dark:text-[#5C616B] tabular-nums shrink-0">
                        {String(ch.number).padStart(2, '0')}
                      </span>
                      <span className="truncate">{ch.title}</span>
                    </span>
                    {chRead ? (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#34D399]"
                        aria-label={isAm ? 'ተነቧል' : 'Read'}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
      <div className="h-[2px] w-full bg-slate-200 dark:bg-white/[0.08]">
        <div
          className="h-full bg-[#5E6AD2] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {mobileDrawerOpen ? (
        <div
          className="fixed inset-0 z-40 flex lg:hidden bg-black/60"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <aside
            className="h-full w-80 max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                {isAm ? 'ምዕራፎች' : 'Chapters'}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={isAm ? 'የምዕራፎች ዝርዝር ዝጋ' : 'Close chapter list'}
                className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#64748B] hover:bg-slate-200/60 dark:text-[#8A8F98] dark:hover:bg-[#1C1E24]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-10 py-6 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-[10px] border border-slate-200 bg-white p-3 dark:border-white/[0.08] dark:bg-[#0D0E11]">
            {sidebarContent}
          </div>
        </aside>

        <main className="lg:col-span-9">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] lg:hidden dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] cursor-pointer"
              >
                <List className="h-3.5 w-3.5" />
                <span>{isAm ? 'ምዕራፎች' : 'Chapters'}</span>
              </button>
              <span className="text-xs text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                {isAm
                  ? `ምዕራፍ ${chapter.number} ከ26 · ${chapter.readTimeMinutes} ደቂቃ ንባብ`
                  : `Chapter ${chapter.number} of 26 · ${chapter.readTimeMinutes} min read`}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  isRead
                    ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                    : 'border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]'
                }`}
              >
                {isRead
                  ? isAm
                    ? 'ተነቧል'
                    : 'Completed'
                  : isAm
                    ? 'በንባብ ላይ'
                    : 'Active'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Search className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8A8F98]" />
                <span>{isAm ? 'ፈልግ' : 'Search'}</span>
              </button>

              <div className="flex items-center rounded-[8px] border border-slate-200 bg-white p-0.5 dark:border-white/[0.08] dark:bg-[#141518]">
                <button
                  type="button"
                  onClick={() => onReadingScaleChange('standard')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    readingScale === 'standard'
                      ? 'bg-[#5E6AD2] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
                  }`}
                >
                  {isAm ? 'መደበኛ' : 'Standard'}
                </button>
                <button
                  type="button"
                  onClick={() => onReadingScaleChange('relaxed')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    readingScale === 'relaxed'
                      ? 'bg-[#5E6AD2] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
                  }`}
                >
                  {isAm ? 'ትልቅ ፊደል' : 'Large Type'}
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleSimpleMode}
                aria-pressed={simpleMode}
                className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  simpleMode
                    ? 'border-[#10B981]/40 bg-[#10B981]/14 text-[#059669] dark:text-[#34D399]'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-slate-300 hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98] dark:hover:border-white/[0.16] dark:hover:text-[#F7F8F8]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{plain.chapterUi.simpleModeLabel}</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark'
                    ? isAm
                      ? 'ወደ ብሩህ ገጽታ ቀይር'
                      : 'Switch to Bright Mode'
                    : isAm
                      ? 'ወደ ጨለማ ገጽታ ቀይር'
                      : 'Switch to Dark Mode'
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-slate-200 bg-white text-[#0F172A] hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#5E6AD2]" />
                )}
              </button>
            </div>
          </div>

          <article className="mx-auto max-w-2xl pb-16">
            {isFirstInPart && part?.image && part.id !== 'part-1' ? (
              <EditorialImage
                src={part.image}
                alt={`${part.roman}: ${part.title}`}
                caption={part.imageCaption}
                aspectClassName="aspect-video"
                className="mb-8"
              />
            ) : null}

            <header className="border-b border-slate-200 pb-6 dark:border-white/[0.08]">
              <div className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                {chapter.partRoman} · {chapter.partTitle} ·{' '}
                {isAm ? `ምዕራፍ ${chapter.number}` : `Chapter ${chapter.number}`}
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl [text-wrap:balance] dark:text-[#F7F8F8]">
                {chapter.title}
              </h1>
            </header>

            {/* Plain-English Summary Box (Top of Every Chapter) */}
            {plainGuide ? (
              <section
                aria-label={plain.chapterUi.summaryTitle}
                className="mt-6 rounded-[10px] border border-slate-200 border-l-2 border-l-[#10B981] bg-white p-5 dark:border-white/[0.08] dark:border-l-[#10B981] dark:bg-[#141518]"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#059669] dark:text-[#34D399]">
                  <BookMarked className="h-3.5 w-3.5" />
                  <span>{plain.chapterUi.summaryTitle}</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {plainGuide.summary.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 leading-relaxed text-[#0F172A] dark:text-[#F7F8F8] ${
                        readingScale === 'relaxed' ? 'text-[16px]' : 'text-sm'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {simpleMode ? (
                  <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#8A8F98]">
                    {plain.chapterUi.simpleModeActiveHint}
                  </p>
                ) : null}
              </section>
            ) : null}

            <div
              className={`mt-8 ${
                readingScale === 'relaxed' ? 'text-[17px]' : 'text-[15.5px]'
              }`}
            >
              {chapter.blocks
                .filter((block) => (simpleMode ? block.type !== 'p' : true))
                .map((block, idx) => renderBlock(block, idx))}
            </div>

            {chapter.number === 11 ||
            chapter.number === 12 ||
            chapter.number === 13 ||
            chapter.number === 19 ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-slate-200 border-l-2 border-l-[#8B5CF6] bg-white px-5 py-4 dark:border-white/[0.08] dark:border-l-[#8B5CF6] dark:bg-[#141518]">
                <div>
                  <div className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                    {isAm ? 'ተግባራዊ የሂሳብ መለማመጃ' : 'Interactive Companion Lab'}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                    {isAm
                      ? 'የሂሳብ እኩልታን፣ ዴቢት/ክሬዲትን፣ የጥሬ ገንዘብ እና የአክሩዋል ልዩነትን እና 8ቱን የሂሳብ ደረጃዎች በተግባር ይሞክሩ።'
                      : 'Practice the Accounting Equation, Debits & Credits, Cash vs. Accrual timing, and the 8-Step Accounting Cycle interactively.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAccounting}
                  className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#5E6AD2] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#6E79E0] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <span>{isAm ? 'የሂሳብ መለማመጃውን ክፈት' : 'Open Accounting Lab'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}

            {chapter.number === 15 ? <StoreStockLab language={language} /> : null}

            {/* Do This Today Toggle Button & 3-Checkbox Panel (Bottom of Every Chapter) */}
            {plainGuide ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setDoTodayOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-3 rounded-[10px] border border-[#5E6AD2]/35 bg-[#5E6AD2]/10 px-4 py-3 text-left text-xs font-semibold text-[#5E6AD2] hover:bg-[#5E6AD2]/15 dark:text-[#A78BFA] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 shrink-0" />
                    <span>
                      {doTodayOpen || todayDoneCount > 0
                        ? plain.chapterUi.doTodayButtonOpen
                        : plain.chapterUi.doTodayButtonClosed}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span>{todayDoneCount}/3</span>
                    {doTodayOpen || todayDoneCount > 0 ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {doTodayOpen || todayDoneCount > 0 ? (
                  <section
                    aria-label={plain.chapterUi.doTodayTitle}
                    className="mt-3 rounded-[10px] border border-slate-200 border-t-2 border-t-[#5E6AD2] bg-white p-5 dark:border-white/[0.08] dark:border-t-[#5E6AD2] dark:bg-[#141518]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                        {plain.chapterUi.doTodayTitle}
                      </h3>
                      <span className="text-xs text-[#64748B] dark:text-[#8A8F98]">
                        {plain.chapterUi.doTodayHint}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-2.5">
                      {plainGuide.doToday.map((item, idx) => {
                        const todayId = `today-ch-${chapter.number}-${idx}`;
                        const checked = Boolean(completedToday[todayId]);
                        return (
                          <li key={todayId}>
                            <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleTodayAction(todayId)}
                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#5E6AD2] cursor-pointer"
                              />
                              <span
                                className={`leading-relaxed ${
                                  readingScale === 'relaxed' ? 'text-[15.5px]' : 'text-sm'
                                } ${
                                  checked
                                    ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                                    : 'text-[#0F172A] dark:text-[#F7F8F8]'
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ) : null}
              </div>
            ) : null}

            <section
              aria-label={isAm ? 'ይህን አሁን ያድርጉ የተግባር ዝርዝር' : 'Do This Now Action Checklist'}
              className={`mt-10 rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518] ${
                allActionsDone
                  ? 'border-t-2 border-t-[#10B981]'
                  : chapterActionsDone > 0
                    ? 'border-t-2 border-t-[#8B5CF6]'
                    : 'border-t-2 border-t-[#F59E0B]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {isAm ? 'ይህን አሁን ያድርጉ (Do This Now)' : 'Do This Now'}
                </h2>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tabular-nums ${
                    allActionsDone
                      ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                      : chapterActionsDone > 0
                        ? 'border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]'
                        : 'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]'
                  }`}
                >
                  {chapterActionsDone} / {chapter.doThisNow.length}{' '}
                  {isAm ? 'ተፈጽሟል' : 'completed'}
                </span>
              </div>

              <ol className="mt-4 space-y-3">
                {chapter.doThisNow.map((action, idx) => {
                  const actionId = getActionId(chapter.number, idx);
                  const checked = Boolean(completedActions[actionId]);
                  return (
                    <li key={actionId}>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleAction(actionId)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#10B981] cursor-pointer shrink-0"
                        />
                        <span
                          className={`text-sm leading-relaxed transition-colors ${
                            checked
                              ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                              : 'text-[#0F172A] dark:text-[#F7F8F8]'
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-xs text-[#64748B] dark:text-[#5C616B]">
                            {idx + 1}.
                          </span>
                          {action}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="mt-6 rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518]">
              <label
                htmlFor={`chapter-notes-${chapter.number}`}
                className="block text-xs font-medium tracking-wide text-[#64748B] dark:text-[#8A8F98]"
              >
                {isAm
                  ? `የእርስዎ የሥራ ማስታወሻ · ምዕራፍ ${chapter.number}`
                  : `Your Field Notes · Chapter ${chapter.number}`}
              </label>
              <textarea
                id={`chapter-notes-${chapter.number}`}
                rows={3}
                value={chapterNotes[chapter.number] ?? ''}
                onChange={(e) => onChapterNoteChange(chapter.number, e.target.value)}
                placeholder={
                  isAm
                    ? 'ምልከታዎችን፣ ውክልና የሚሰጧቸውን ኃላፊዎች ወይም ቃል የገቡባቸውን ቀናት እዚህ ይጻፉ...'
                    : 'Jot down observations, delegation owners, or commitment dates here...'
                }
                className="mt-2.5 w-full resize-y rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] dark:focus:border-[#5E6AD2]"
              />
            </section>

            <nav
              aria-label={isAm ? 'የምዕራፍ መጓጓዣ' : 'Chapter pagination'}
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/[0.08]"
            >
              <div>
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(prevChapter.number)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>
                      {isAm ? `ምዕራፍ ${prevChapter.number}` : `Chapter ${prevChapter.number}`}
                    </span>
                  </button>
                ) : (
                  <span className="text-xs text-[#64748B] dark:text-[#5C616B]">
                    {isAm ? 'የመጽሐፉ መጀመሪያ' : 'Beginning of book'}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleChapterRead(chapter.number)}
                className={`inline-flex items-center gap-2 rounded-[8px] border px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isRead
                    ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                    : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                <span>
                  {isRead
                    ? isAm
                      ? 'ምዕራፉ ተጠናቋል'
                      : 'Chapter Completed'
                    : isAm
                      ? 'ተነቧል ብለህ ምልክት አድርግ'
                      : 'Mark as Read'}
                </span>
              </button>

              <div>
                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(nextChapter.number)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
                  >
                    <span>
                      {isAm ? `ምዕራፍ ${nextChapter.number}` : `Chapter ${nextChapter.number}`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <span className="text-xs text-[#64748B] dark:text-[#5C616B]">
                    {isAm ? 'የምዕራፎች መጨረሻ' : 'End of chapters'}
                  </span>
                )}
              </div>
            </nav>
          </article>
        </main>
      </div>
    </div>
  );
}
