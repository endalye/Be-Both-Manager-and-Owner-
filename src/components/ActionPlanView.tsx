import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TOTAL_ACTION_COUNT, getActionId, getBookData } from '../data/book';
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

  const { parts: bookParts, chapters: allChapters } = getBookData(language);
  const isAm = language === 'am';
  const completedTotal = Object.values(completedActions).filter(Boolean).length;

  const filteredChapters = useMemo(() => {
    return allChapters
      .filter((ch) => (partFilter === 'all' ? true : ch.partId === partFilter))
      .map((ch) => {
        const actions = ch.doThisNow
          .map((text, idx) => ({
            id: getActionId(ch.number, idx),
            index: idx + 1,
            text,
            done: Boolean(completedActions[getActionId(ch.number, idx)]),
          }))
          .filter((item) => {
            if (statusFilter === 'pending') return !item.done;
            if (statusFilter === 'completed') return item.done;
            return true;
          });
        return { chapter: ch, actions };
      })
      .filter((entry) => entry.actions.length > 0);
  }, [allChapters, partFilter, statusFilter, completedActions]);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-8">
      <header className="border-b border-[#DCE1E7] pb-6 dark:border-[#27313D]">
        <p className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
          {isAm ? 'የአፈጻጸም መዝገብ · ምዕራፍ 1–26' : 'Execution Ledger · Chapters 1–26'}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {isAm
                ? 'ዋና የ«ይህን አሁን ያድርጉ» የተግባር ዕቅድ'
                : 'Master “Do This Now” Action Plan'}
            </h1>
            <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9AA8B4]">
              {isAm
                ? 'ያለ ተግባር የሚቀር እውቀት መዝናኛ ነው። እያንዳንዱን የሥራ ኃላፊነት ሲፈጽሙት ምልክት ያድርጉበት።'
                : 'Knowledge without action is entertainment. Check off each leadership commitment as you install it.'}
            </p>
          </div>
          <div className="font-mono text-sm font-medium text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
            {completedTotal} / {TOTAL_ACTION_COUNT} {isAm ? 'ተፈጽሟል' : 'completed'}
          </div>
        </div>
      </header>

      <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#DCE1E7] bg-[#F1F3F5] p-1 dark:border-[#27313D] dark:bg-[#181F27]">
          <button
            type="button"
            onClick={() => setPartFilter('all')}
            className={`rounded px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              partFilter === 'all'
                ? 'bg-white text-[#182026] shadow-xs dark:bg-[#27313D] dark:text-[#E6ECF2]'
                : 'text-[#5A6775] hover:text-[#182026] dark:text-[#8E9BA8] dark:hover:text-[#E6ECF2]'
            }`}
          >
            {isAm ? 'ሁሉም ክፍሎች' : 'All Parts'}
          </button>
          {bookParts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPartFilter(p.id)}
              className={`rounded px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                partFilter === p.id
                  ? 'bg-white text-[#182026] shadow-xs dark:bg-[#27313D] dark:text-[#E6ECF2]'
                  : 'text-[#5A6775] hover:text-[#182026] dark:text-[#8E9BA8] dark:hover:text-[#E6ECF2]'
              }`}
            >
              {p.roman}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-md border border-[#DCE1E7] bg-[#F1F3F5] p-1 dark:border-[#27313D] dark:bg-[#181F27]">
          {(['all', 'pending', 'completed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === status
                  ? 'bg-white text-[#182026] shadow-xs dark:bg-[#27313D] dark:text-[#E6ECF2]'
                  : 'text-[#5A6775] hover:text-[#182026] dark:text-[#8E9BA8] dark:hover:text-[#E6ECF2]'
              }`}
            >
              {STATUS_LABELS[language][status]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {filteredChapters.length === 0 ? (
          <div className="rounded-md border border-[#DCE1E7] bg-white p-10 text-center text-sm text-[#5A6775] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#8E9BA8]">
            {isAm
              ? 'ከተመረጡት ማጣሪያዎች ጋር የሚዛመድ ተግባር የለም።'
              : 'No action items match the selected filters.'}
          </div>
        ) : (
          filteredChapters.map(({ chapter, actions }) => (
            <section
              key={chapter.id}
              className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEFF3] pb-3 dark:border-[#232C36]">
                <div>
                  <span className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                    {isAm ? `ምዕራፍ ${chapter.number}` : `Chapter ${chapter.number}`} ·{' '}
                    {chapter.partRoman}
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#182026] dark:text-[#E6ECF2]">
                    {chapter.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.number)}
                  className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline dark:text-[#93C5FD] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{isAm ? 'ምዕራፉን አንብብ' : 'Read Chapter'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <ul className="mt-3 divide-y divide-[#F1F3F5] dark:divide-[#232C36]">
                {actions.map((item) => (
                  <li key={item.id} className="py-2.5">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.done}
                        onChange={() => onToggleAction(item.id)}
                        className="mt-1 h-4 w-4 rounded accent-[#14532D] cursor-pointer shrink-0"
                      />
                      <span
                        className={`text-sm leading-relaxed ${
                          item.done
                            ? 'line-through text-[#6B7280] dark:text-[#7A8896]'
                            : 'text-[#182026] dark:text-[#E6ECF2]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
