import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  List,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getActionId, getBookData } from '../data/book';
import type { ReadingScale, ThemeMode } from '../hooks/useBookState';
import type { BookLanguage, ContentBlock, TextSegment } from '../types/book';
import { EditorialImage } from './EditorialImage';

interface ChapterReaderViewProps {
  language: BookLanguage;
  activeChapter: number;
  onSelectChapter: (chapterNumber: number) => void;
  readChapters: Record<number, boolean>;
  onToggleChapterRead: (chapterNumber: number) => void;
  completedActions: Record<string, boolean>;
  onToggleAction: (actionId: string) => void;
  chapterNotes: Record<number, string>;
  onChapterNoteChange: (chapterNumber: number, note: string) => void;
  readingScale: ReadingScale;
  onReadingScaleChange: (scale: ReadingScale) => void;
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
        <strong key={idx} className="font-semibold text-[#182026] dark:text-[#F1F5F9]">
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

function renderBlock(block: ContentBlock, idx: number, isFirstParagraph: boolean) {
  switch (block.type) {
    case 'h3':
      return (
        <h3
          key={idx}
          className="mt-9 mb-3 font-serif text-xl font-semibold tracking-tight text-[#182026] dark:text-[#E6ECF2]"
        >
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p
          key={idx}
          className={`mb-4 leading-[1.85] text-[#26313C] dark:text-[#CFD8E3] ${
            isFirstParagraph ? 'editorial-drop-cap' : ''
          }`}
        >
          {renderSegments(block.segments)}
        </p>
      );
    case 'blockquote':
      return (
        <blockquote
          key={idx}
          className="my-8 border-y border-[#DCE1E7] py-6 text-center font-serif text-xl italic leading-relaxed text-[#182026] dark:border-[#27313D] dark:text-[#E6ECF2]"
        >
          {block.text}
        </blockquote>
      );
    case 'ul':
      return (
        <ul
          key={idx}
          className="my-4 ml-5 list-disc space-y-2 leading-[1.78] text-[#26313C] dark:text-[#CFD8E3]"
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
          className="my-4 ml-5 list-decimal space-y-2 leading-[1.78] text-[#26313C] dark:text-[#CFD8E3]"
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
          className="my-7 overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                {block.headers.map((head, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-2.5 text-xs font-semibold tracking-wide text-[#4B5563] dark:text-[#9AA8B4]"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 text-[#26313C] dark:text-[#CFD8E3] tabular-nums"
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
  chapterNotes,
  onChapterNoteChange,
  readingScale,
  onReadingScaleChange,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenAccounting,
}: ChapterReaderViewProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { parts: bookParts, chapters: allChapters } = getBookData(language);
  const isAm = language === 'am';

  const chapter =
    allChapters.find((c) => c.number === activeChapter) ?? allChapters[0];
  const part = bookParts.find((p) => p.id === chapter.partId);
  const isFirstInPart =
    allChapters.find((c) => c.partId === chapter.partId)?.number === chapter.number;

  const prevChapter = allChapters.find((c) => c.number === chapter.number - 1);
  const nextChapter = allChapters.find((c) => c.number === chapter.number + 1);
  const isRead = Boolean(readChapters[chapter.number]);

  const progressPct = Math.round((chapter.number / allChapters.length) * 100);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.number]);

  let seenFirstParagraph = false;

  const sidebarContent = (
    <div className="space-y-6">
      {bookParts.map((p) => {
        const partChapters = allChapters.filter((c) => c.partId === p.id);
        return (
          <div key={p.id}>
            <div className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-[#5A6775] dark:text-[#8E9BA8]">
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
                    className={`flex w-full items-center justify-between gap-2 rounded px-2.5 py-2 text-left text-xs transition-colors duration-150 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E9EEF7] font-semibold text-[#1E3A8A] dark:bg-[#1C2838] dark:text-[#93C5FD]'
                        : 'text-[#374151] hover:bg-[#EEF1F4] dark:text-[#B8C4D0] dark:hover:bg-[#181F27]'
                    }`}
                  >
                    <span className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#8E9BA8] tabular-nums shrink-0">
                        {String(ch.number).padStart(2, '0')}
                      </span>
                      <span className="truncate">{ch.title}</span>
                    </span>
                    {chRead ? (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#14532D] dark:text-[#6EE7B7]"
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
      <div className="no-print h-[2px] w-full bg-[#E6EAEF] dark:bg-[#232C36]">
        <div
          className="h-full bg-[#1E3A8A] dark:bg-[#93C5FD] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {mobileDrawerOpen ? (
        <div
          className="no-print fixed inset-0 z-40 flex lg:hidden bg-[#11161C]/50"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <aside
            className="h-full w-80 max-w-[85vw] overflow-y-auto border-r border-[#DCE1E7] bg-[#F8F9FA] p-4 dark:border-[#27313D] dark:bg-[#11161C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#DCE1E7] pb-3 dark:border-[#27313D]">
              <span className="font-serif text-base font-semibold text-[#182026] dark:text-[#E6ECF2]">
                {isAm ? 'ምዕራፎች' : 'Chapters'}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={isAm ? 'የምዕራፎች ዝርዝር ዝጋ' : 'Close chapter list'}
                className="flex h-8 w-8 items-center justify-center rounded text-[#5A6775] hover:bg-[#EEF1F4] dark:text-[#8E9BA8] dark:hover:bg-[#181F27]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-10 py-6 lg:grid-cols-12">
        <aside className="no-print hidden lg:block lg:col-span-3">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
            {sidebarContent}
          </div>
        </aside>

        <main className="lg:col-span-9">
          <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE1E7] pb-4 dark:border-[#27313D]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] lg:hidden dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
              >
                <List className="h-3.5 w-3.5" />
                <span>{isAm ? 'ምዕራፎች' : 'Chapters'}</span>
              </button>
              <span className="text-xs text-[#5A6775] dark:text-[#8E9BA8] tabular-nums">
                {isAm
                  ? `ምዕራፍ ${chapter.number} ከ26 · ${chapter.readTimeMinutes} ደቂቃ ንባብ`
                  : `Chapter ${chapter.number} of 26 · ${chapter.readTimeMinutes} min read`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#9AA8B4] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Search className="h-3.5 w-3.5" />
                <span>{isAm ? 'ፈልግ' : 'Search'}</span>
              </button>

              <div className="flex items-center rounded-md border border-[#DCE1E7] bg-white p-0.5 dark:border-[#27313D] dark:bg-[#181F27]">
                <button
                  type="button"
                  onClick={() => onReadingScaleChange('standard')}
                  className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    readingScale === 'standard'
                      ? 'bg-[#EEF1F4] text-[#182026] dark:bg-[#27313D] dark:text-[#E6ECF2]'
                      : 'text-[#5A6775] dark:text-[#8E9BA8]'
                  }`}
                >
                  {isAm ? 'መደበኛ' : 'Standard'}
                </button>
                <button
                  type="button"
                  onClick={() => onReadingScaleChange('relaxed')}
                  className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    readingScale === 'relaxed'
                      ? 'bg-[#EEF1F4] text-[#182026] dark:bg-[#27313D] dark:text-[#E6ECF2]'
                      : 'text-[#5A6775] dark:text-[#8E9BA8]'
                  }`}
                >
                  {isAm ? 'ትልቅ ፊደል' : 'Large Type'}
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark'
                    ? isAm
                      ? 'ወደ ብርሃን ገጽታ ቀይር'
                      : 'Switch to light mode'
                    : isAm
                      ? 'ወደ ጨለማ ገጽታ ቀይር'
                      : 'Switch to dark mode'
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE1E7] bg-white text-[#182026] hover:border-[#9AA8B4] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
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

            <header className="border-b border-[#DCE1E7] pb-6 dark:border-[#27313D]">
              <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                {chapter.partRoman} · {chapter.partTitle} ·{' '}
                {isAm ? `ምዕራፍ ${chapter.number}` : `Chapter ${chapter.number}`}
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#182026] sm:text-4xl [text-wrap:balance] dark:text-[#E6ECF2]">
                {chapter.title}
              </h1>
            </header>

            <div
              className={`mt-8 ${
                readingScale === 'relaxed' ? 'text-[17px]' : 'text-[15.5px]'
              }`}
            >
              {chapter.blocks.map((block, idx) => {
                const isFirstP = block.type === 'p' && !seenFirstParagraph;
                if (isFirstP) seenFirstParagraph = true;
                return renderBlock(block, idx, isFirstP);
              })}
            </div>

            {chapter.number === 11 ||
            chapter.number === 12 ||
            chapter.number === 13 ||
            chapter.number === 19 ? (
              <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#DCE1E7] bg-[#F1F3F5] px-5 py-4 dark:border-[#27313D] dark:bg-[#181F27]">
                <div>
                  <div className="text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                    {isAm ? 'ተግባራዊ የሂሳብ መለማመጃ' : 'Interactive Companion Lab'}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
                    {isAm
                      ? 'የሂሳብ እኩልታን፣ ዴቢት/ክሬዲትን፣ የጥሬ ገንዘብ እና የአክሩዋል ልዩነትን እና 8ቱን የሂሳብ ደረጃዎች በተግባር ይሞክሩ።'
                      : 'Practice the Accounting Equation, Debits & Credits, Cash vs. Accrual timing, and the 8-Step Accounting Cycle interactively.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAccounting}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172E6E] dark:bg-[#93C5FD] dark:text-[#11161C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isAm ? 'የሂሳብ መለማመጃውን ክፈት' : 'Open Accounting Lab'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}

            <section
              aria-label={isAm ? 'ይህን አሁን ያድርጉ የተግባር ዝርዝር' : 'Do This Now Action Checklist'}
              className="print-avoid-break mt-12 rounded-md border border-[#C6D6CC] bg-[#F1F6F3] p-6 dark:border-[#244233] dark:bg-[#16241D]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7E3DC] pb-3 dark:border-[#233E30]">
                <h2 className="font-serif text-lg font-semibold text-[#14532D] dark:text-[#86EFAC]">
                  {isAm ? 'ይህን አሁን ያድርጉ (Do This Now)' : 'Do This Now'}
                </h2>
                <span className="text-xs font-medium text-[#14532D] dark:text-[#86EFAC] tabular-nums">
                  {
                    chapter.doThisNow.filter(
                      (_, idx) => completedActions[getActionId(chapter.number, idx)],
                    ).length
                  }{' '}
                  / {chapter.doThisNow.length} {isAm ? 'ተፈጽሟል' : 'completed'}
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
                          className="mt-1 h-4 w-4 rounded border-[#86A793] accent-[#14532D] cursor-pointer shrink-0"
                        />
                        <span
                          className={`text-sm leading-relaxed transition-colors ${
                            checked
                              ? 'line-through text-[#5A7565] dark:text-[#6B9B80]'
                              : 'text-[#1B2B22] dark:text-[#DCFCE7]'
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-xs opacity-75">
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

            <section className="no-print mt-8 rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
              <label
                htmlFor={`chapter-notes-${chapter.number}`}
                className="block text-xs font-semibold tracking-wide text-[#5A6775] dark:text-[#8E9BA8]"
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
                className="mt-2.5 w-full resize-y rounded border border-[#E6EAEF] bg-[#F8F9FA] p-3 text-sm leading-relaxed text-[#182026] placeholder-[#8E9BA8] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#11161C] dark:text-[#E6ECF2] dark:focus:border-[#93C5FD]"
              />
            </section>

            <nav
              aria-label={isAm ? 'የምዕራፍ መጓጓዣ' : 'Chapter pagination'}
              className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE1E7] pt-6 dark:border-[#27313D]"
            >
              <div>
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(prevChapter.number)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#4B5563] hover:text-[#182026] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>
                      {isAm ? `ምዕራፍ ${prevChapter.number}` : `Chapter ${prevChapter.number}`}
                    </span>
                  </button>
                ) : (
                  <span className="text-xs text-[#8E9BA8]">
                    {isAm ? 'የመጽሐፉ መጀመሪያ' : 'Beginning of book'}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleChapterRead(chapter.number)}
                className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isRead
                    ? 'border-[#14532D] bg-[#14532D] text-white dark:border-[#6EE7B7] dark:bg-[#6EE7B7] dark:text-[#11161C]'
                    : 'border-[#DCE1E7] bg-white text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]'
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
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#172E6E] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE] cursor-pointer"
                  >
                    <span>
                      {isAm ? `ምዕራፍ ${nextChapter.number}` : `Chapter ${nextChapter.number}`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <span className="text-xs text-[#8E9BA8]">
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
