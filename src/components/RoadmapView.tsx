import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { getActionId, getBookData } from '../data/book';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
import type { BookLanguage } from '../types/book';

interface RoadmapViewProps {
  language: BookLanguage;
  readChapters: Record<number, boolean>;
  completedActions: Record<string, boolean>;
  onOpenChapter: (chapterNumber: number) => void;
  onOpenActions: () => void;
}

export function RoadmapView({
  language,
  readChapters,
  completedActions,
  onOpenChapter,
  onOpenActions,
}: RoadmapViewProps) {
  const { chapters: allChapters, sprints } = getBookData(language);
  const plain = PLAIN_ENGLISH_DATA[language];
  const isAm = language === 'am';

  const [goalChecks, setGoalChecks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ownerManagerThreeStepGoals_v1');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ownerManagerThreeStepGoals_v1', JSON.stringify(goalChecks));
    } catch {
      // ignore storage errors
    }
  }, [goalChecks]);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-8">
      <header className="border-b border-slate-200 pb-6 dark:border-white/[0.08]">
        <p className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
          {isAm ? 'ምዕራፍ 26 · የትግበራ መርሐ ግብር' : 'Chapter 26 · Implementation Curriculum'}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {isAm ? 'የ90 ቀናት የጥናትና ትግበራ መርሐ ግብር' : '90-Day Study & Implementation Roadmap'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#475569] dark:text-[#8A8F98]">
              {isAm
                ? 'በዘጠና ቀናት ውስጥ እያንዳንዱን ዋና የአስተሳሰብ፣ የድርጅት፣ የሰው ኃይል፣ የፋይናንስ እና የሥራ ማስኬጃ ሥርዓት ለመዘርጋት የተነደፉ ስድስት ባለ ሁለት ሳምንት ምዕራፎች።'
                : 'Six two-week sprints designed to install every core mindset, organizational, people, financial, and operational system across ninety days.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenActions}
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#5E6AD2] px-4 py-2 text-xs font-medium text-white hover:bg-[#6E79E0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isAm ? 'ዋና የተግባር ዕቅድ ክፈት' : 'Open Master Action Plan'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* 3 Simple 30-Day Goal Cards Covering All 8 Points */}
      <section className="mt-8 border-b border-slate-200 pb-8 dark:border-white/[0.08]">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
            {plain.ninetyDayGoalsTitle}
          </h2>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
            {plain.ninetyDayGoalsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {plain.threeStepGoals.map((card, cIdx) => {
            const doneCount = card.checklist.filter(
              (_, i) => goalChecks[`${card.id}-${i}`],
            ).length;
            const topColor =
              cIdx === 0
                ? 'border-t-[#F59E0B]'
                : cIdx === 1
                  ? 'border-t-[#8B5CF6]'
                  : 'border-t-[#10B981]';
            return (
              <div
                key={card.id}
                className={`flex flex-col justify-between rounded-[10px] border border-slate-200 border-t-2 ${topColor} bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#5E6AD2] dark:text-[#A78BFA]">
                      {card.periodLabel}
                    </span>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                      {doneCount}/{card.checklist.length}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                    {card.subtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {card.pillarTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#8A8F98]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-3 dark:border-white/[0.08]">
                  {card.checklist.map((step, i) => {
                    const key = `${card.id}-${i}`;
                    const checked = Boolean(goalChecks[key]);
                    return (
                      <li key={key}>
                        <label className="flex cursor-pointer items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setGoalChecks((prev) => ({
                                ...prev,
                                [key]: !prev[key],
                              }))
                            }
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded accent-[#10B981] cursor-pointer"
                          />
                          <span
                            className={`text-xs leading-relaxed ${
                              checked
                                ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                                : 'text-[#334155] dark:text-[#C8CDD5]'
                            }`}
                          >
                            {step}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-8 space-y-5">
        {sprints.map((sprint, idx) => {
          const sprintChapters = allChapters.filter((ch) =>
            sprint.chapterNumbers.includes(ch.number),
          );
          const chaptersDone = sprintChapters.filter((ch) => readChapters[ch.number]).length;
          const totalActions = sprintChapters.reduce(
            (sum, ch) => sum + ch.doThisNow.length,
            0,
          );
          const doneActions = sprintChapters.reduce(
            (sum, ch) =>
              sum +
              ch.doThisNow.filter((_, i) => completedActions[getActionId(ch.number, i)])
                .length,
            0,
          );

          const isComplete =
            chaptersDone === sprintChapters.length &&
            doneActions === totalActions &&
            sprintChapters.length > 0;
          const isStarted = chaptersDone > 0 || doneActions > 0;

          const topAccent = isComplete
            ? 'border-t-2 border-t-[#10B981]'
            : isStarted
              ? 'border-t-2 border-t-[#8B5CF6]'
              : 'border-t-2 border-t-[#F59E0B]';

          const statusPill = isComplete
            ? {
                label: isAm ? 'ተጠናቋል' : 'Completed',
                classes:
                  'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]',
              }
            : isStarted
              ? {
                  label: isAm ? 'በሂደት ላይ' : 'In Progress',
                  classes:
                    'border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]',
                }
              : {
                  label: isAm ? 'በመጠባበቅ ላይ' : 'Backlog',
                  classes:
                    'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]',
                };

          return (
            <section
              key={sprint.id}
              className={`rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518] ${topAccent}`}
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                      <span className="font-mono text-[#0F172A] dark:text-[#F7F8F8]">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sprint.weeksLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {chaptersDone}/{sprintChapters.length}{' '}
                        {isAm ? 'ምዕራፎች' : 'chapters'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {doneActions}/{totalActions} {isAm ? 'ተግባራት' : 'actions'}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusPill.classes}`}
                    >
                      {statusPill.label}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
                    {sprint.focus}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                    {sprint.summary}
                  </p>

                  <div className="mt-4 space-y-1.5">
                    {sprintChapters.map((ch) => {
                      const isRead = Boolean(readChapters[ch.number]);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onOpenChapter(ch.number)}
                          className={`flex w-full items-center justify-between gap-2 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-left text-xs hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0D0E11] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors cursor-pointer ${
                            isRead ? 'border-l-2 border-l-[#10B981]' : ''
                          }`}
                        >
                          <span className="truncate font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                            {isAm ? `ምዕራፍ ${ch.number}፦` : `Ch. ${ch.number}:`} {ch.title}
                          </span>
                          {isRead ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#34D399]" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-[#5C616B]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7 border-t border-slate-200 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-white/[0.08]">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
                    {isAm ? 'ዋና የሚፈጸሙ ውጤቶች' : 'Core Deliverables'}
                  </h3>
                  <ol className="mt-3 space-y-2.5">
                    {sprint.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-baseline gap-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]"
                      >
                        <span className="font-mono text-xs text-[#64748B] dark:text-[#5C616B] tabular-nums shrink-0">
                          {i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Free Resources Reference */}
      <section className="mt-10 rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]">
        <h2 className="text-lg font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
          {isAm
            ? 'የሚመከሩ የራስ-ትምህርት መጻሕፍትና መሣሪያዎች (ምዕራፍ 26.2)'
            : 'Recommended Self-Study Books & Practical Tools (Section 26.2)'}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {isAm ? 'መጻሕፍት' : 'Books'}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#334155] dark:text-[#C8CDD5]">
              <li><em>The E-Myth Revisited</em> — Michael Gerber</li>
              <li><em>The Great CEO Within</em> — Matt Mochary</li>
              <li><em>Financial Intelligence</em> — Berman &amp; Knight</li>
              <li><em>The Lean Startup</em> — Eric Ries</li>
              <li><em>Good to Great</em> — Jim Collins</li>
              <li><em>Work Rules!</em> — Laszlo Bock</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {isAm ? 'የኢትዮጵያ ተቋማትና ነጻ ኮርሶች' : 'Online (Free)'}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#334155] dark:text-[#C8CDD5]">
              <li>
                {isAm
                  ? 'የኢትዮጵያ ንግድና ዘርፍ ማኅበራት ምክር ቤት (ECCSA)'
                  : 'YouTube: Lectures from Harvard Business School, Stanford, MIT'}
              </li>
              <li>
                {isAm
                  ? 'የኢትዮጵያ ኢንተርፕራይዝ ልማት (EED) እና DBE SME ሥልጠናዎች'
                  : 'Coursera: Financial Accounting (Wharton), Operations Management (Penn)'}
              </li>
              <li>
                {isAm
                  ? 'የAABE የIFRS መመሪያዎችና የገቢዎች ሚኒስቴር (MOR)'
                  : 'Khan Academy: Accounting and finance basics'}
              </li>
              <li>
                {isAm
                  ? 'ዩቲዩብ (YouTube)፦ የሃርቫርድ፣ ስታንፎርድና MIT ገለጻዎች'
                  : 'SBA.gov: Business planning, loans, disaster assistance (US)'}
              </li>
              <li>
                {isAm
                  ? 'ኮርሴራ (Coursera) እና ካን አካዳሚ (Khan Academy)'
                  : 'Local chambers of commerce & industry associations'}
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {isAm ? 'ተግባራዊ ሶፍትዌሮች' : 'Software (Free / Affordable)'}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#334155] dark:text-[#C8CDD5]">
              <li>
                {isAm
                  ? 'Peachtree / Sage 50 እና QuickBooks — የሂሳብ አያያዝ'
                  : 'Wave — Free accounting software for small businesses'}
              </li>
              <li>
                {isAm
                  ? 'Wave / Zoho Books — ተመጣጣኝ የደመና ሂሳብ አያያዝ'
                  : 'Zoho Books — Affordable cloud accounting'}
              </li>
              <li>
                {isAm
                  ? 'Trello / Asana — የተግባርና ፕሮጀክት ሰሌዳዎች'
                  : 'Trello / Asana — Project management'}
              </li>
              <li>
                {isAm
                  ? 'Telegram / Google Workspace — ተግባቦትና ሰነዶች'
                  : 'Google Workspace — Email, docs, spreadsheets'}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
