import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { TOTAL_ACTION_COUNT, getActionId, getBookData } from '../data/book';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
import type { BookLanguage, PartId } from '../types/book';

interface ActionPlanViewProps {
  language: BookLanguage;
  completedActions: Record<string, boolean>;
  onToggleAction: (actionId: string) => void;
  onOpenChapter: (chapterNumber: number) => void;
}

const STATUS_LABELS: Record<BookLanguage, Record<'all' | 'pending' | 'completed', string>> = {
  am: {
    all: 'ሁሉም',
    pending: 'ያልተፈጸሙ',
    completed: 'የተፈጸሙ',
  },
  en: {
    all: 'All',
    pending: 'Pending',
    completed: 'Completed',
  },
};

export function ActionPlanView({
  language,
  completedActions,
  onToggleAction,
  onOpenChapter,
}: ActionPlanViewProps) {
  const [partFilter, setPartFilter] = useState<PartId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [weeklyDone, setWeeklyDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ownerManagerWeeklyOpsSales_v1');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ownerManagerWeeklyOpsSales_v1', JSON.stringify(weeklyDone));
    } catch {
      // ignore storage failure
    }
  }, [weeklyDone]);

  const { parts: bookParts, chapters: allChapters } = getBookData(language);
  const plain = PLAIN_ENGLISH_DATA[language];
  const isAm = language === 'am';
  const completedTotal = Object.values(completedActions).filter(Boolean).length;

  const filteredChapters = useMemo(() => {
    return allChapters
      .filter((ch) => (partFilter === 'all' ? true : ch.partId === partFilter))
      .map((ch) => {
        const allItems = ch.doThisNow.map((text, idx) => ({
          id: getActionId(ch.number, idx),
          index: idx + 1,
          text,
          done: Boolean(completedActions[getActionId(ch.number, idx)]),
        }));
        const doneCount = allItems.filter((item) => item.done).length;
        const totalCount = allItems.length;
        const actions = allItems.filter((item) => {
          if (statusFilter === 'pending') return !item.done;
          if (statusFilter === 'completed') return item.done;
          return true;
        });
        return { chapter: ch, actions, doneCount, totalCount };
      })
      .filter((entry) => entry.actions.length > 0);
  }, [allChapters, partFilter, statusFilter, completedActions]);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-8">
      <header className="border-b border-slate-200 pb-6 dark:border-white/[0.08]">
        <p className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
          {isAm ? 'የአፈጻጸም መዝገብ · ምዕራፍ 1–26' : 'Execution Ledger · Chapters 1–26'}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {isAm
                ? 'ዋና የ«ይህን አሁን ያድርጉ» የተግባር ዕቅድ'
                : 'Master “Do This Now” Action Plan'}
            </h1>
            <p className="mt-1.5 text-sm text-[#475569] dark:text-[#8A8F98]">
              {isAm
                ? 'ያለ ተግባር የሚቀር እውቀት መዝናኛ ነው። እያንዳንዱን የሥራ ኃላፊነት ሲፈጽሙት ምልክት ያድርጉበት።'
                : 'Knowledge without action is entertainment. Check off each leadership commitment as you install it.'}
            </p>
          </div>
          <div className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/12 px-3 py-1 font-mono text-xs font-medium text-[#059669] dark:text-[#34D399] tabular-nums">
            {completedTotal} / {TOTAL_ACTION_COUNT} {isAm ? 'ተፈጽሟል' : 'completed'}
          </div>
        </div>
      </header>

      {/* Weekly Owner Habits: Operations (Point 4) & Sales/Marketing 4 Ps (Point 5) */}
      <section className="mt-8 border-b border-slate-200 pb-8 dark:border-white/[0.08]">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {plain.weeklyActionGroupsTitle}
            </h2>
            <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
              {plain.weeklyActionGroupsSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setWeeklyDone({})}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:border-slate-300 hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98] dark:hover:border-white/[0.16] dark:hover:text-[#F7F8F8] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{plain.weeklyResetLabel}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {plain.weeklyGroups.map((group) => {
            const doneCount = group.items.filter((i) => weeklyDone[i.id]).length;
            return (
              <div
                key={group.id}
                className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#5E6AD2] bg-white p-5 dark:border-white/[0.08] dark:border-t-[#5E6AD2] dark:bg-[#141518]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA]">
                      {group.badge}
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#059669] dark:text-[#34D399] tabular-nums">
                    {doneCount}/{group.items.length}
                  </span>
                </div>

                <ul className="mt-3 space-y-2.5">
                  {group.items.map((item) => {
                    const checked = Boolean(weeklyDone[item.id]);
                    return (
                      <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setWeeklyDone((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
                              }))
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#5E6AD2] cursor-pointer"
                          />
                          <span
                            className={`text-xs leading-relaxed ${
                              checked
                                ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                                : 'text-[#0F172A] dark:text-[#F7F8F8]'
                            }`}
                          >
                            {item.text}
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

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-[8px] border border-slate-200 bg-white p-1 dark:border-white/[0.08] dark:bg-[#141518]">
          <button
            type="button"
            onClick={() => setPartFilter('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              partFilter === 'all'
                ? 'bg-[#5E6AD2] text-white'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
            }`}
          >
            {isAm ? 'ሁሉም ክፍሎች' : 'All Parts'}
          </button>
          {bookParts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPartFilter(p.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                partFilter === p.id
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
              }`}
            >
              {p.roman}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-[8px] border border-slate-200 bg-white p-1 dark:border-white/[0.08] dark:bg-[#141518]">
          {(['all', 'pending', 'completed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === status
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
              }`}
            >
              {STATUS_LABELS[language][status]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-5">
        {filteredChapters.length === 0 ? (
          <div className="rounded-[10px] border border-slate-200 bg-white p-10 text-center text-sm text-[#64748B] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98]">
            {isAm
              ? 'ከተመረጡት ማጣሪያዎች ጋር የሚዛመድ ተግባር የለም።'
              : 'No action items match the selected filters.'}
          </div>
        ) : (
          filteredChapters.map(({ chapter, actions, doneCount, totalCount }) => {
            const allDone = doneCount === totalCount && totalCount > 0;
            const inProgress = doneCount > 0 && doneCount < totalCount;
            const edgeAccent = allDone
              ? 'border-l-2 border-l-[#10B981]'
              : inProgress
                ? 'border-l-2 border-l-[#8B5CF6]'
                : 'border-l-2 border-l-[#F59E0B]';
            const badge = allDone
              ? {
                  label: isAm ? 'ተፈጽሟል' : 'Completed',
                  classes:
                    'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]',
                }
              : inProgress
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
              <section
                key={chapter.id}
                className={`rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518] ${edgeAccent}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[#64748B] dark:text-[#5C616B]">
                        {isAm ? `ምዕራፍ ${chapter.number}` : `Chapter ${chapter.number}`} ·{' '}
                        {chapter.partRoman}
                      </span>
                      <h2 className="mt-0.5 text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                        {chapter.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums ${badge.classes}`}
                    >
                      <span>{badge.label}</span>
                      <span>·</span>
                      <span>
                        {doneCount}/{totalCount}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter.number)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{isAm ? 'ምዕራፉን አንብብ' : 'Read Chapter'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <ul className="mt-3 divide-y divide-slate-200 dark:divide-white/[0.08]">
                  {actions.map((item) => (
                    <li key={item.id} className="py-2.5">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={item.done}
                          onChange={() => onToggleAction(item.id)}
                          className="mt-1 h-4 w-4 rounded accent-[#10B981] cursor-pointer shrink-0"
                        />
                        <span
                          className={`text-sm leading-relaxed ${
                            item.done
                              ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                              : 'text-[#0F172A] dark:text-[#F7F8F8]'
                          }`}
                        >
                          {item.text}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
