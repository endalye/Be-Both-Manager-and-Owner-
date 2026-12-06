import { ArrowRight, BookOpen, Check, Moon, Search, Sun } from 'lucide-react';
import {
  COVER_IMAGE,
  TOTAL_ACTION_COUNT,
  getActionId,
  getBookData,
} from '../data/book';
import type { ThemeMode } from '../hooks/useBookState';
import type { BookLanguage } from '../types/book';
import { EditorialImage } from './EditorialImage';

interface OverviewViewProps {
  language: BookLanguage;
  ownerName: string;
  onOwnerNameChange: (name: string) => void;
  activeChapter: number;
  readChapters: Record<number, boolean>;
  completedActions: Record<string, boolean>;
  readCount: number;
  completedActionCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onSelectChapter: (chapterNumber: number) => void;
  onOpenAppendices: (appendixId?: string) => void;
  onOpenRoadmap: () => void;
  onOpenAccounting: () => void;
}

export function OverviewView({
  language,
  ownerName,
  onOwnerNameChange,
  activeChapter,
  readChapters,
  completedActions,
  readCount,
  completedActionCount,
  theme,
  onToggleTheme,
  onOpenSearch,
  onSelectChapter,
  onOpenAppendices,
  onOpenRoadmap,
  onOpenAccounting,
}: OverviewViewProps) {
  const { meta, parts, chapters: allChapters, appendices } = getBookData(language);
  const resumeChapter = allChapters.find((c) => c.number === activeChapter) ?? allChapters[0];
  const isAm = language === 'am';

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Workspace Utility Strip */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE1E7] pb-4 dark:border-[#27313D]">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#5A6775] dark:text-[#9AA8B4] tabular-nums">
          <span>{isAm ? '26 ምዕራፎች' : '26 Chapters'}</span>
          <span aria-hidden="true">·</span>
          <span>{isAm ? '5 ክፍሎች' : '5 Parts'}</span>
          <span aria-hidden="true">·</span>
          <span>{isAm ? '10 ተግባራዊ ቅጾች' : '10 Interactive Forms'}</span>
          <span aria-hidden="true">·</span>
          <span>{isAm ? `${readCount}/26 ምዕራፎች ተነበዋል` : `${readCount}/26 Read`}</span>
          <span aria-hidden="true">·</span>
          <span>
            {isAm
              ? `${completedActionCount}/${TOTAL_ACTION_COUNT} ተግባራት ተፈጽመዋል`
              : `${completedActionCount}/${TOTAL_ACTION_COUNT} Actions Done`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#9AA8B4] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] dark:hover:border-[#4B5866] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{isAm ? 'መጽሐፉን ፈልግ' : 'Search Book'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? isAm
                  ? 'ወደ ብርሃን ገጽታ ቀይር'
                  : 'Switch to Light Paper theme'
                : isAm
                  ? 'ወደ ጨለማ ገጽታ ቀይር'
                  : 'Switch to Dark Ink theme'
            }
            className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#9AA8B4] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] dark:hover:border-[#4B5866] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span>{isAm ? 'ብርሃን ወረቀት' : 'Light Paper'}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>{isAm ? 'ጨለማ ቀለም' : 'Dark Ink'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editorial Cover Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-10 border-b border-[#DCE1E7] pb-14 lg:grid-cols-12 dark:border-[#27313D]">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#5A6775] dark:text-[#8E9BA8]">
              {isAm
                ? 'የኢትዮጵያ የንግድና የፋይናንስ ሥርዓት ዕትም · የራስ-አገዝ አመራር መመሪያ'
                : 'International Business & Finance Edition · Self-Taught Leadership Guide'}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#182026] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15] [text-wrap:balance] dark:text-[#E6ECF2]">
              {meta.title}
            </h1>
            <p className="mt-4 font-serif text-xl leading-snug text-[#2D3B48] sm:text-2xl [text-wrap:balance] dark:text-[#CBD5E1]">
              {meta.subtitle}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
              {meta.tagline}
            </p>
          </div>

          <div className="mt-10 space-y-6">
            <div className="max-w-md border-t border-[#DCE1E7] pt-5 dark:border-[#27313D]">
              <label
                htmlFor="owner-name-input"
                className="block text-xs font-medium tracking-[0.04em] text-[#5A6775] dark:text-[#8E9BA8]"
              >
                {isAm
                  ? 'የባለቤት-ሥራ አስኪያጅ ቅጂ · የተዘጋጀው በ'
                  : 'Owner-Manager Workbook Edition · Prepared For'}
              </label>
              <input
                id="owner-name-input"
                type="text"
                value={ownerName}
                onChange={(e) => onOwnerNameChange(e.target.value)}
                placeholder={
                  isAm
                    ? 'ስምዎን ወይም የኩባንያዎን ስም ያስገቡ...'
                    : 'Enter your name or company name...'
                }
                className="mt-2 w-full border-b border-[#B8C2CC] bg-transparent py-1.5 font-serif text-lg text-[#182026] placeholder-[#9AA8B4] focus:border-[#1E3A8A] focus:outline-none dark:border-[#394654] dark:text-[#E6ECF2] dark:focus:border-[#93C5FD]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectChapter(resumeChapter.number)}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#172E6E] dark:bg-[#93C5FD] dark:text-[#11161C] dark:hover:bg-[#BFDBFE] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {isAm
                    ? readCount > 0 || activeChapter > 1
                      ? `ምዕራፍ ${resumeChapter.number}ን ቀጥል`
                      : 'ምዕራፍ 1ን ጀምር'
                    : readCount > 0 || activeChapter > 1
                      ? `Continue Chapter ${resumeChapter.number}`
                      : 'Start Chapter 1'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenRoadmap}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-4 py-3 text-sm font-medium text-[#182026] hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] dark:hover:border-[#93C5FD] dark:hover:text-[#93C5FD] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isAm ? 'የ90 ቀን ዕቅድ ክፈት' : 'Open 90-Day Plan'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAccounting}
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#1E3A8A] underline underline-offset-4 hover:text-[#172E6E] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isAm ? 'የሂሳብ አያያዝ መለማመጃ' : 'Financial Accounting Lab'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={COVER_IMAGE}
            alt={
              isAm
                ? 'በድንጋይ ጠረጴዛ ላይ የተቀመጠ የአመራር መጽሐፍ ከናስ ማካፈያና ከብዕር ጋር'
                : 'Editorial leadership hardcover book resting on stone desk beside brass compass and pen'
            }
            caption={
              isAm
                ? 'የቅጂ ምስል — ሥርዓቶች፣ የፋይናንስ ግልጽነትና የረጋ አመራር የንግድ ሥራን ወደ ትልቅ ደረጃ ያሳድጋሉ።'
                : 'Edition plate — Systems, financial clarity, and calm leadership turn craft businesses into enduring enterprises.'
            }
            aspectClassName="aspect-[3/4] lg:h-full lg:aspect-auto min-h-[340px]"
            className="h-full flex flex-col"
          />
        </div>
      </section>

      {/* Preface */}
      <section className="grid grid-cols-1 gap-8 border-b border-[#DCE1E7] py-12 lg:grid-cols-12 dark:border-[#27313D]">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {isAm ? 'መቅድም' : 'Preface'}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
            {meta.prefaceTitle}
          </h2>
        </div>

        <div className="max-w-2xl space-y-4 lg:col-span-8">
          <p className="editorial-drop-cap text-base leading-[1.85] text-[#2D3B48] dark:text-[#CBD5E1]">
            {meta.prefaceParagraphs[0]}
          </p>
          <p className="text-base leading-[1.85] text-[#2D3B48] dark:text-[#CBD5E1]">
            {meta.prefaceParagraphs[1]}
          </p>
        </div>
      </section>

      {/* Complete 5-Part Table of Contents */}
      <section className="py-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {isAm ? 'ሙሉ ማውጫ' : 'Complete Table of Contents'}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {isAm ? 'አምስት ክፍሎች፣ ሃያ ስድስት ምዕራፎች' : 'Five Parts, Twenty-Six Chapters'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAppendices()}
            className="text-sm font-medium text-[#1E3A8A] underline underline-offset-4 hover:text-[#172E6E] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE] cursor-pointer"
          >
            {isAm ? 'ወደ አባሪዎች ሀ–በ ይሂዱ' : 'Jump to Appendices A–J'}
          </button>
        </div>

        <div className="space-y-12">
          {parts.map((part) => {
            const chapters = allChapters.filter((ch) => ch.partId === part.id);
            const partActionsTotal = chapters.reduce((sum, ch) => sum + ch.doThisNow.length, 0);
            const partActionsDone = chapters.reduce(
              (sum, ch) =>
                sum +
                ch.doThisNow.filter((_, idx) => completedActions[getActionId(ch.number, idx)])
                  .length,
              0,
            );
            const partReadCount = chapters.filter((ch) => readChapters[ch.number]).length;

            return (
              <div
                key={part.id}
                className="border-t border-[#DCE1E7] pt-8 dark:border-[#27313D]"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4 space-y-4">
                    <div>
                      <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                        {part.roman}
                      </div>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
                        {part.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
                        {part.subtitle}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-[#5A6775] dark:text-[#8E9BA8] tabular-nums">
                        <span>
                          {partReadCount}/{chapters.length} {isAm ? 'ተነቧል' : 'read'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {partActionsDone}/{partActionsTotal} {isAm ? 'ተግባራት' : 'actions'}
                        </span>
                      </div>
                    </div>

                    {part.image && part.id !== 'part-1' ? (
                      <EditorialImage
                        src={part.image}
                        alt={`${part.roman}: ${part.title}`}
                        caption={part.imageCaption}
                        aspectClassName="aspect-video"
                      />
                    ) : null}
                  </div>

                  <div className="lg:col-span-8">
                    <div className="divide-y divide-[#E6EAEF] border-y border-[#E6EAEF] dark:divide-[#232C36] dark:border-[#232C36]">
                      {chapters.map((chapter) => {
                        const isRead = Boolean(readChapters[chapter.number]);
                        const doneCount = chapter.doThisNow.filter(
                          (_, idx) => completedActions[getActionId(chapter.number, idx)],
                        ).length;

                        return (
                          <button
                            key={chapter.id}
                            type="button"
                            onClick={() => onSelectChapter(chapter.number)}
                            className="group flex w-full items-center justify-between gap-4 py-3.5 px-2 text-left hover:bg-[#F1F3F5] dark:hover:bg-[#181F27] transition-colors duration-150 cursor-pointer"
                          >
                            <div className="flex items-baseline gap-4 min-w-0">
                              <span className="w-7 shrink-0 font-mono text-xs text-[#5A6775] dark:text-[#8E9BA8] tabular-nums">
                                {String(chapter.number).padStart(2, '0')}
                              </span>
                              <span className="font-serif text-base font-medium text-[#182026] group-hover:text-[#1E3A8A] dark:text-[#E6ECF2] dark:group-hover:text-[#93C5FD] transition-colors">
                                {chapter.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 text-xs text-[#5A6775] dark:text-[#8E9BA8] tabular-nums">
                              <span className="hidden sm:inline">
                                {doneCount}/{chapter.doThisNow.length}{' '}
                                {isAm ? 'ተግባራት' : 'actions'}
                              </span>
                              <span className="hidden sm:inline" aria-hidden="true">
                                ·
                              </span>
                              <span>
                                {chapter.readTimeMinutes} {isAm ? 'ደቂቃ' : 'min'}
                              </span>
                              {isRead ? (
                                <Check
                                  className="h-4 w-4 text-[#14532D] dark:text-[#6EE7B7]"
                                  aria-label={isAm ? 'ተነቧል' : 'Read'}
                                />
                              ) : (
                                <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Appendices Directory */}
      <section className="border-t border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
              {isAm ? 'አባሪዎች ሀ–በ (Appendices A–J)' : 'Appendices A–J'}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {isAm ? 'የሥራ ቅጾችና ማረጋገጫ ዝርዝሮች' : 'Working Templates & Checklists'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAppendices()}
            className="text-sm font-medium text-[#1E3A8A] underline underline-offset-4 dark:text-[#93C5FD] cursor-pointer"
          >
            {isAm ? 'ሁሉንም ተግባራዊ ቅጾች ክፈት' : 'Open Interactive Templates'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {appendices.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenAppendices(app.id)}
              className="flex flex-col justify-between rounded-md border border-[#DCE1E7] bg-white p-4 text-left hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:hover:border-[#93C5FD] transition-colors duration-150 cursor-pointer"
            >
              <div>
                <div className="text-xs text-[#5A6775] dark:text-[#8E9BA8]">
                  {isAm ? `አባሪ ${app.letter}` : `Appendix ${app.letter}`}
                </div>
                <div className="mt-1.5 font-serif text-base font-medium text-[#182026] dark:text-[#E6ECF2]">
                  {app.shortTitle}
                </div>
              </div>
              <div className="mt-4 text-xs text-[#5A6775] dark:text-[#8E9BA8]">
                {isAm ? `ምዕራፍ ${app.relatedChapter}` : `Chapter ${app.relatedChapter}`}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Disclaimer Footer */}
      <footer className="border-t border-[#DCE1E7] pt-8 text-center dark:border-[#27313D]">
        <p className="mx-auto max-w-2xl font-serif text-xs italic leading-relaxed text-[#5A6775] dark:text-[#8E9BA8]">
          {meta.disclaimer}
        </p>
        <p className="mt-4 font-sans text-xs font-medium tracking-[0.04em] text-[#182026] dark:text-[#E6ECF2]">
          by Endale Tsegaye, 2026
        </p>
      </footer>
    </div>
  );
}
