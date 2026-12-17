import { ArrowRight, BookOpen, Check, Circle, Clock, Compass, Moon, Search, Sun } from 'lucide-react';
import {
  COVER_IMAGE,
  TOTAL_ACTION_COUNT,
  getActionId,
  getBookData,
} from '../data/book';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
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
  const plain = PLAIN_ENGLISH_DATA[language];
  const resumeChapter = allChapters.find((c) => c.number === activeChapter) ?? allChapters[0];
  const isAm = language === 'am';

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
      {/* Workspace Utility Strip */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B] dark:text-[#8A8F98] tabular-nums">
          <span>{isAm ? '26 ምዕራፎች' : '26 Chapters'}</span>
          <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#5C616B]">·</span>
          <span>{isAm ? '5 ክፍሎች' : '5 Parts'}</span>
          <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#5C616B]">·</span>
          <span>{isAm ? '10 ተግባራዊ ቅጾች' : '10 Interactive Forms'}</span>
          <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#5C616B]">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/14 px-2 py-0.5 text-[11px] font-medium text-[#7C3AED] dark:text-[#A78BFA]">
            {isAm ? `${readCount}/26 ምዕራፎች ተነበዋል` : `${readCount}/26 Read`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/12 px-2 py-0.5 text-[11px] font-medium text-[#059669] dark:text-[#34D399]">
            {isAm
              ? `${completedActionCount}/${TOTAL_ACTION_COUNT} ተግባራት ተፈጽመዋል`
              : `${completedActionCount}/${TOTAL_ACTION_COUNT} Actions Done`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8A8F98]" />
            <span>{isAm ? 'መጽሐፉን ፈልግ' : 'Search Book'}</span>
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
            className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>{isAm ? 'ብሩህ ገጽታ' : 'Bright Mode'}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#5E6AD2]" />
                <span>{isAm ? 'ጨለማ ገጽታ' : 'Dark Mode'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12 dark:border-white/[0.08]">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#8A8F98]">
              {isAm
                ? 'የኢትዮጵያ የንግድና የፋይናንስ ሥርዓት ዕትም · የራስ-አገዝ አመራር መመሪያ'
                : 'International Business & Finance Edition · Self-Taught Leadership Guide'}
            </p>
            <h1 className="mt-3.5 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.12] [text-wrap:balance] dark:text-[#F7F8F8]">
              {meta.title}
            </h1>
            <p className="mt-4 text-lg leading-snug text-[#475569] sm:text-xl [text-wrap:balance] dark:text-[#8A8F98]">
              {meta.subtitle}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {meta.tagline}
            </p>
          </div>

          <div className="mt-9 space-y-5">
            <div className="max-w-md rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]">
              <label
                htmlFor="owner-name-input"
                className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]"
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
                className="mt-2 w-full border-b border-slate-200 bg-transparent py-1.5 text-base font-medium text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] dark:focus:border-[#5E6AD2]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectChapter(resumeChapter.number)}
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#5E6AD2] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6E79E0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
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
                className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isAm ? 'የ90 ቀን ዕቅድ ክፈት' : 'Open 90-Day Plan'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAccounting}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#8B5CF6]/30 bg-[#8B5CF6]/14 px-3.5 py-2.5 text-sm font-medium text-[#7C3AED] hover:border-[#8B5CF6]/50 dark:text-[#A78BFA] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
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
      <section className="grid grid-cols-1 gap-8 border-b border-slate-200 py-10 lg:grid-cols-12 dark:border-white/[0.08]">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {isAm ? 'መቅድም' : 'Preface'}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {meta.prefaceTitle}
          </h2>
        </div>

        <div className="max-w-2xl space-y-4 lg:col-span-8">
          <p className="text-sm leading-[1.8] text-[#475569] dark:text-[#8A8F98]">
            {meta.prefaceParagraphs[0]}
          </p>
          <p className="text-sm leading-[1.8] text-[#475569] dark:text-[#8A8F98]">
            {meta.prefaceParagraphs[1]}
          </p>
        </div>
      </section>

      {/* Owner vs. Manager Reminder + 8-Point Plain-English Dashboard */}
      <section className="border-b border-slate-200 py-10 dark:border-white/[0.08]">
        <div className="rounded-[10px] border border-slate-200 border-l-2 border-l-[#5E6AD2] bg-white p-6 dark:border-white/[0.08] dark:border-l-[#5E6AD2] dark:bg-[#141518]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#5E6AD2] dark:text-[#A78BFA]">
            <Compass className="h-3.5 w-3.5" />
            <span>{plain.ownerVsManager.kicker}</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {plain.ownerVsManager.title}
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
              <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F7F8F8]">
                {plain.ownerVsManager.ownerRole}
              </p>
            </div>
            <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
              <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F7F8F8]">
                {plain.ownerVsManager.managerRole}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-[8px] border border-[#8B5CF6]/25 bg-[#8B5CF6]/8 px-4 py-3 text-xs leading-relaxed text-[#475569] dark:text-[#C8CDD5]">
              <strong className="font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                {plain.ownerVsManager.rule}
              </strong>
            </div>
            <div className="rounded-[8px] border border-[#10B981]/25 bg-[#10B981]/8 px-4 py-3 text-xs leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#059669] dark:text-[#34D399]">
                {plain.ownerVsManager.dailyQuestionLabel}:{' '}
              </span>
              <span className="font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                {plain.ownerVsManager.dailyQuestion}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {plain.eightPillarsHeader.kicker}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {plain.eightPillarsHeader.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-[#475569] dark:text-[#8A8F98]">
              {plain.eightPillarsHeader.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plain.eightPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B] tabular-nums">
                      0{pillar.number}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2 py-0.5 text-[11px] font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                      {pillar.shortTitle}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {pillar.fullTitle}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-1.5">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5E6AD2]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-slate-200 pt-3 dark:border-white/[0.08]">
                  <p className="text-[11px] font-medium text-[#059669] dark:text-[#34D399]">
                    {pillar.ruleLine}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(pillar.linkedChapter)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
                  >
                    <span>
                      {plain.eightPillarsHeader.openChapterLabel} {pillar.linkedChapter}
                    </span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 5-Part Table of Contents */}
      <section className="py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {isAm ? 'ሙሉ ማውጫ' : 'Complete Table of Contents'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {isAm ? 'አምስት ክፍሎች፣ ሃያ ስድስት ምዕራፎች' : 'Five Parts, Twenty-Six Chapters'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAppendices()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
          >
            <span>{isAm ? 'ወደ አባሪዎች ሀ–በ ይሂዱ' : 'Jump to Appendices A–J'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-8">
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
            const partAllRead = partReadCount === chapters.length && chapters.length > 0;
            const partStarted = partReadCount > 0 || partActionsDone > 0;

            const partAccentBorder = partAllRead
              ? 'border-t-2 border-t-[#10B981]'
              : partStarted
                ? 'border-t-2 border-t-[#8B5CF6]'
                : 'border-t-2 border-t-[#F59E0B]';

            const partBadge = partAllRead
              ? {
                  label: isAm ? 'ተጠናቋል' : 'Completed',
                  classes:
                    'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]',
                }
              : partStarted
                ? {
                    label: isAm ? 'በሂደት ላይ' : 'In Progress',
                    classes:
                      'border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]',
                  }
                : {
                    label: isAm ? 'በመጠባበቅ ላይ' : 'Pending',
                    classes:
                      'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]',
                  };

            return (
              <div
                key={part.id}
                className={`rounded-[10px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#141518] ${partAccentBorder}`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4 space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                          {part.roman}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${partBadge.classes}`}
                        >
                          {partBadge.label}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
                        {part.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                        {part.subtitle}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-[#64748B] dark:text-[#5C616B] tabular-nums">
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
                    <div className="divide-y divide-slate-200 rounded-[8px] border border-slate-200 bg-[#F8FAFC] dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#0D0E11]">
                      {chapters.map((chapter) => {
                        const isRead = Boolean(readChapters[chapter.number]);
                        const isCurrent = chapter.number === activeChapter && !isRead;
                        const doneCount = chapter.doThisNow.filter(
                          (_, idx) => completedActions[getActionId(chapter.number, idx)],
                        ).length;

                        return (
                          <button
                            key={chapter.id}
                            type="button"
                            onClick={() => onSelectChapter(chapter.number)}
                            className={`group flex w-full items-center justify-between gap-4 px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer hover:bg-white dark:hover:bg-[#1C1E24] ${
                              isRead
                                ? 'border-l-2 border-l-[#10B981]'
                                : isCurrent || doneCount > 0
                                  ? 'border-l-2 border-l-[#8B5CF6]'
                                  : 'border-l-2 border-l-transparent hover:border-l-[#F59E0B]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-6 shrink-0 font-mono text-xs text-[#64748B] dark:text-[#5C616B] tabular-nums">
                                {String(chapter.number).padStart(2, '0')}
                              </span>
                              <span className="truncate text-sm font-medium text-[#0F172A] group-hover:text-[#5E6AD2] dark:text-[#F7F8F8] dark:group-hover:text-[#A78BFA] transition-colors">
                                {chapter.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 text-xs text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                              <span className="hidden sm:inline">
                                {doneCount}/{chapter.doThisNow.length}{' '}
                                {isAm ? 'ተግባራት' : 'actions'}
                              </span>
                              <span className="hidden sm:inline text-[#94A3B8] dark:text-[#5C616B]" aria-hidden="true">
                                ·
                              </span>
                              <span>
                                {chapter.readTimeMinutes} {isAm ? 'ደቂቃ' : 'min'}
                              </span>
                              {isRead ? (
                                <span
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]"
                                  aria-label={isAm ? 'ተነቧል' : 'Read'}
                                >
                                  <Check className="h-3 w-3" />
                                </span>
                              ) : isCurrent || doneCount > 0 ? (
                                <span
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]"
                                  aria-label={isAm ? 'በሂደት ላይ' : 'In Progress'}
                                >
                                  <Clock className="h-3 w-3" />
                                </span>
                              ) : (
                                <span
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24] opacity-75 group-hover:opacity-100"
                                  aria-label={isAm ? 'በመጠባበቅ ላይ' : 'Pending'}
                                >
                                  <Circle className="h-2.5 w-2.5" />
                                </span>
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
      <section className="border-t border-slate-200 py-10 dark:border-white/[0.08]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {isAm ? 'አባሪዎች ሀ–በ (Appendices A–J)' : 'Appendices A–J'}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {isAm ? 'የሥራ ቅጾችና ማረጋገጫ ዝርዝሮች' : 'Working Templates & Checklists'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAppendices()}
            className="text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
          >
            {isAm ? 'ሁሉንም ተግባራዊ ቅጾች ክፈት' : 'Open Interactive Templates'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {appendices.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenAppendices(app.id)}
              className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-4 text-left hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors duration-150 cursor-pointer"
            >
              <div>
                <div className="font-mono text-[11px] font-medium text-[#64748B] dark:text-[#5C616B]">
                  {isAm ? `አባሪ ${app.letter}` : `Appendix ${app.letter}`}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {app.shortTitle}
                </div>
              </div>
              <div className="mt-4 font-mono text-[11px] text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                {isAm ? `ምዕራፍ ${app.relatedChapter}` : `Chapter ${app.relatedChapter}`}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Disclaimer Footer */}
      <footer className="border-t border-slate-200 pt-8 text-center dark:border-white/[0.08]">
        <p className="mx-auto max-w-2xl text-xs italic leading-relaxed text-[#64748B] dark:text-[#5C616B]">
          {meta.disclaimer}
        </p>
        <p className="mt-4 text-xs font-medium tracking-[0.04em] text-[#0F172A] dark:text-[#F7F8F8]">
          by Endale Tsegaye, 2026
        </p>
      </footer>
    </div>
  );
}
