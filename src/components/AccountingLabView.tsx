import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ACCOUNTING_LAB_DATA } from '../data/accountingLabData';
import type { BookLanguage } from '../types/book';

interface AccountingLabViewProps {
  language: BookLanguage;
  onOpenChapter: (chapterNumber: number) => void;
  onOpenAppendix: (appendixId: string) => void;
}

interface LedgerPosting {
  id: string;
  txLabel: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  explanation: string;
}

const LAB_COMPLETE_KEY = 'ownerManagerAccountingLabComplete_v1';

export function AccountingLabView({
  language,
  onOpenChapter,
  onOpenAppendix,
}: AccountingLabViewProps) {
  const data = ACCOUNTING_LAB_DATA[language];
  const isAm = language === 'am';

  // Completion status persisted in localStorage
  const [labDone, setLabDone] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LAB_COMPLETE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LAB_COMPLETE_KEY, String(labDone));
    } catch {
      // ignore storage failure
    }
  }, [labDone]);

  // Section 02: Interactive Accounting Equation Simulator
  const [balances, setBalances] = useState({
    cash: 0,
    equipment: 0,
    receivable: 0,
    liabilities: 0,
    capital: 0,
    revenue: 0,
    expense: 0,
  });
  const [ledgerHistory, setLedgerHistory] = useState<LedgerPosting[]>([]);

  // Reset equation simulator when switching language/currency scale so amounts stay consistent
  useEffect(() => {
    setBalances({
      cash: 0,
      equipment: 0,
      receivable: 0,
      liabilities: 0,
      capital: 0,
      revenue: 0,
      expense: 0,
    });
    setLedgerHistory([]);
  }, [language]);

  const totalAssets = balances.cash + balances.equipment + balances.receivable;
  const netIncome = balances.revenue - balances.expense;
  const totalEquity = balances.capital + netIncome;
  const isBalanced = totalAssets === balances.liabilities + totalEquity;

  const formatMoney = (value: number) => {
    const absFormatted = Math.abs(value).toLocaleString();
    const prefix = value < 0 ? '−' : '';
    return data.currencyPosition === 'prefix'
      ? `${prefix}${data.currencySymbol}${absFormatted}`
      : `${prefix}${absFormatted} ${data.currencySymbol}`;
  };

  const handleApplyTx = (txId: string) => {
    const tx = data.sec2.transactions.find((item) => item.id === txId);
    if (!tx) return;
    setBalances((prev) => ({
      cash: prev.cash + tx.deltaCash,
      equipment: prev.equipment + tx.deltaEquipment,
      receivable: prev.receivable + tx.deltaReceivable,
      liabilities: prev.liabilities + tx.deltaLiabilities,
      capital: prev.capital + tx.deltaCapital,
      revenue: prev.revenue + tx.deltaRevenue,
      expense: prev.expense + tx.deltaExpense,
    }));
    setLedgerHistory((prev) => [
      {
        id: `${tx.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        txLabel: tx.label,
        debitAccount: tx.debitAccount,
        creditAccount: tx.creditAccount,
        amount: tx.amount,
        explanation: tx.explanation,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const handleResetEq = () => {
    setBalances({
      cash: 0,
      equipment: 0,
      receivable: 0,
      liabilities: 0,
      capital: 0,
      revenue: 0,
      expense: 0,
    });
    setLedgerHistory([]);
  };

  // Section 05: Cash vs Accrual chart mode & active month inspection
  const [basisView, setBasisView] = useState<'both' | 'cash' | 'accrual'>('both');
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(9); // Index 9 = Dec / 10th month in series

  // Section 06: 8-Step Accounting Cycle Accordion
  const [openSteps, setOpenSteps] = useState<Record<number, boolean>>({
    1: true,
    5: true,
  });

  const toggleStep = (stepNumber: number) => {
    setOpenSteps((prev) => ({ ...prev, [stepNumber]: !prev[stepNumber] }));
  };

  const expandAllSteps = () => {
    const next: Record<number, boolean> = {};
    data.sec6.steps.forEach((s) => {
      next[s.number] = true;
    });
    setOpenSteps(next);
  };

  const collapseAllSteps = () => {
    setOpenSteps({});
  };

  // Section 08: 5-Question Interactive Self-Check Quiz
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const quizScore = useMemo(() => {
    return data.sec8.questions.reduce((score, q) => {
      return selectedAnswers[q.id] === q.correctIndex ? score + 1 : score;
    }, 0);
  }, [data.sec8.questions, selectedAnswers]);

  const answeredCount = Object.keys(selectedAnswers).length;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Header */}
      <header className="border-b border-[#DCE1E7] pb-8 dark:border-[#27313D]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {data.unitLabel} · {data.unitOverviewLabel}
          </p>

          <button
            type="button"
            onClick={() => setLabDone((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              labDone
                ? 'border-[#14532D] bg-[#14532D] text-white dark:border-[#6EE7B7] dark:bg-[#6EE7B7] dark:text-[#11161C]'
                : 'border-[#DCE1E7] bg-white text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>{labDone ? data.completedLabel : data.markCompleteLabel}</span>
          </button>
        </div>

        <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold tracking-tight text-[#182026] sm:text-4xl [text-wrap:balance] dark:text-[#E6ECF2]">
          {data.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
          {data.subtitle}
        </p>

        {/* Section Jump Strip */}
        <nav
          aria-label={isAm ? 'የክፍል ማውጫ' : 'Lab section navigation'}
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {data.navSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#26313C] hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#CFD8E3] dark:hover:border-[#93C5FD] dark:hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-mono text-[11px] text-[#5A6775] dark:text-[#8E9BA8]">
                {sec.num}
              </span>
              <span>{sec.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Section 01: Definition & Sibling Branches */}
      <section id="sec-def" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec1.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {data.sec1.title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.8] text-[#26313C] dark:text-[#CFD8E3]">
              {data.sec1.definitionLead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6775] dark:text-[#9AA8B4]">
              {data.sec1.definitionNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec1.siblingsTitle}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.sec1.siblings.map((item) => (
                <div
                  key={item.title}
                  className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]"
                >
                  <h3 className="font-serif text-base font-semibold text-[#182026] dark:text-[#E6ECF2]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Accounting Equation Simulator */}
      <section id="sec-eq" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec2.kicker}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {data.sec2.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
              {data.sec2.intro}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold ${
                isBalanced
                  ? 'border-[#C6D6CC] bg-[#F1F6F3] text-[#14532D] dark:border-[#244233] dark:bg-[#16241D] dark:text-[#86EFAC]'
                  : 'border-[#F5C2C7] bg-[#FDF2F2] text-[#991B1B] dark:border-[#4C1D24] dark:bg-[#2A1518] dark:text-[#FCA5A5]'
              }`}
            >
              {isBalanced ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <XCircle className="h-3.5 w-3.5" />
              )}
              <span>{isBalanced ? data.sec2.balancedLabel : data.sec2.outOfBalanceLabel}</span>
            </div>

            <button
              type="button"
              onClick={handleResetEq}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{data.sec2.resetLabel}</span>
            </button>
          </div>
        </div>

        {/* Live Equation Readout */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
            <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec2.assetsLabel}
            </div>
            <div className="mt-1 font-serif text-3xl font-semibold text-[#1E3A8A] dark:text-[#93C5FD] tabular-nums">
              {formatMoney(totalAssets)}
            </div>
            <div className="mt-3 space-y-1 border-t border-[#E6EAEF] pt-3 text-xs text-[#4B5563] dark:border-[#232C36] dark:text-[#9AA8B4] tabular-nums">
              <div className="flex justify-between">
                <span>{data.sec2.cashLabel}</span>
                <span>{formatMoney(balances.cash)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.equipmentLabel}</span>
                <span>{formatMoney(balances.equipment)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.receivableLabel}</span>
                <span>{formatMoney(balances.receivable)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
            <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
              = {data.sec2.liabilitiesLabel}
            </div>
            <div className="mt-1 font-serif text-3xl font-semibold text-[#182026] dark:text-[#E6ECF2] tabular-nums">
              {formatMoney(balances.liabilities)}
            </div>
            <div className="mt-3 border-t border-[#E6EAEF] pt-3 text-xs text-[#5A6775] dark:border-[#232C36] dark:text-[#9AA8B4]">
              {isAm
                ? 'ለባንኮች ወይም ለአቅራቢዎች የሚከፈል ዕዳ (Outsider Claims)'
                : 'External claims owed to lenders and suppliers'}
            </div>
          </div>

          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
            <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
              + {data.sec2.equityLabel}
            </div>
            <div className="mt-1 font-serif text-3xl font-semibold text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
              {formatMoney(totalEquity)}
            </div>
            <div className="mt-3 space-y-1 border-t border-[#E6EAEF] pt-3 text-xs text-[#4B5563] dark:border-[#232C36] dark:text-[#9AA8B4] tabular-nums">
              <div className="flex justify-between">
                <span>{data.sec2.capitalLabel}</span>
                <span>{formatMoney(balances.capital)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.netIncomeLabel}</span>
                <span>{formatMoney(netIncome)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Controls + Live Ledger */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec2.txPrompt}
            </div>
            {data.sec2.transactions.map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => handleApplyTx(tx.id)}
                className="flex w-full items-center justify-between gap-3 rounded-md border border-[#DCE1E7] bg-white px-4 py-3 text-left text-sm font-medium text-[#182026] hover:border-[#1E3A8A] hover:bg-[#F8FAFC] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] dark:hover:border-[#93C5FD] dark:hover:bg-[#1D2630] transition-colors cursor-pointer"
              >
                <span>{tx.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5A6775] dark:text-[#8E9BA8]" />
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
              <div className="mb-3 flex items-center justify-between border-b border-[#E6EAEF] pb-2.5 dark:border-[#232C36]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5A6775] dark:text-[#8E9BA8]">
                  {data.sec2.ledgerTitle}
                </h3>
                <span className="font-mono text-xs text-[#5A6775] dark:text-[#8E9BA8] tabular-nums">
                  {ledgerHistory.length}
                </span>
              </div>

              {ledgerHistory.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#5A6775] dark:text-[#8E9BA8]">
                  {data.sec2.ledgerEmpty}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] text-[#5A6775] dark:border-[#27313D] dark:text-[#8E9BA8]">
                        <th className="py-2 pr-3 font-semibold">{data.sec2.accountCol}</th>
                        <th className="py-2 px-3 text-right font-semibold">{data.sec2.debitCol}</th>
                        <th className="py-2 pl-3 text-right font-semibold">{data.sec2.creditCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF1F4] dark:divide-[#232C36]">
                      {ledgerHistory.map((entry) => (
                        <tr key={entry.id}>
                          <td colSpan={3} className="py-2.5">
                            <div className="grid grid-cols-12 items-baseline gap-2">
                              <div className="col-span-6 font-medium text-[#182026] dark:text-[#E6ECF2]">
                                {entry.debitAccount}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#1E3A8A] dark:text-[#93C5FD] tabular-nums">
                                {formatMoney(entry.amount)}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#8E9BA8]">—</div>
                            </div>
                            <div className="mt-1 grid grid-cols-12 items-baseline gap-2">
                              <div className="col-span-6 pl-4 text-[#4B5563] dark:text-[#B8C4D0]">
                                {entry.creditAccount}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#8E9BA8]">—</div>
                              <div className="col-span-3 text-right font-mono text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
                                {formatMoney(entry.amount)}
                              </div>
                            </div>
                            <p className="mt-1.5 text-[11px] text-[#5A6775] dark:text-[#8E9BA8]">
                              {entry.explanation}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Debits & Credits + 6 Account Types */}
      <section id="sec-dc" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {data.sec3.kicker}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
            {data.sec3.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
            {data.sec3.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
            <h3 className="font-serif text-lg font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
              {data.sec3.debitTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#26313C] dark:text-[#CFD8E3]">
              {data.sec3.debitDesc}
            </p>
          </div>
          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]">
            <h3 className="font-serif text-lg font-semibold text-[#14532D] dark:text-[#6EE7B7]">
              {data.sec3.creditTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#26313C] dark:text-[#CFD8E3]">
              {data.sec3.creditDesc}
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-md border border-[#DCE1E7] bg-white dark:border-[#27313D] dark:bg-[#181F27]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#141A21]">
                {data.sec3.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAEF] dark:divide-[#232C36]">
              {data.sec3.rows.map((row) => (
                <tr key={row.type}>
                  <td className="px-4 py-3 font-medium text-[#182026] dark:text-[#E6ECF2]">
                    {row.type}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#1E3A8A] dark:text-[#93C5FD]">
                    {row.normalBalance}
                  </td>
                  <td className="px-4 py-3 text-[#26313C] dark:text-[#CFD8E3]">
                    {row.increasesWith}
                  </td>
                  <td className="px-4 py-3 text-[#5A6775] dark:text-[#9AA8B4]">
                    {row.decreasesWith}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4B5563] dark:text-[#9AA8B4]">
                    {row.statement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#5A6775] dark:text-[#9AA8B4]">
          {data.sec3.tempNote}
        </p>
      </section>

      {/* Section 04: Standards */}
      <section id="sec-std" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {data.sec4.kicker}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
            {data.sec4.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
            {data.sec4.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.sec4.cards.map((card) => (
            <div
              key={card.code}
              className="rounded-md border border-[#DCE1E7] bg-white p-6 dark:border-[#27313D] dark:bg-[#181F27]"
            >
              <div className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                {card.code}
              </div>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
                {card.title}
              </h3>
              <p className="mt-1 text-xs text-[#5A6775] dark:text-[#8E9BA8]">{card.subtitle}</p>
              <ul className="mt-4 ml-4 list-disc space-y-2 text-sm leading-relaxed text-[#26313C] dark:text-[#CFD8E3]">
                {card.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 05: Cash vs Accrual Interactive Bar Chart */}
      <section id="sec-ca" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec5.kicker}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {data.sec5.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
              {data.sec5.intro}
            </p>
          </div>

          <div
            role="group"
            aria-label={isAm ? 'የእይታ ምርጫ' : 'Chart comparison mode'}
            className="inline-flex items-center rounded-md border border-[#DCE1E7] bg-white p-0.5 dark:border-[#27313D] dark:bg-[#181F27] shrink-0"
          >
            {(
              [
                { id: 'both', label: data.sec5.viewAllLabel },
                { id: 'cash', label: data.sec5.viewCashLabel },
                { id: 'accrual', label: data.sec5.viewAccrualLabel },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setBasisView(btn.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  basisView === btn.id
                    ? 'bg-[#1E3A8A] text-white dark:bg-[#93C5FD] dark:text-[#11161C]'
                    : 'text-[#4B5563] hover:text-[#182026] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-[#DCE1E7] bg-[#F1F3F5] px-4 py-3 text-sm text-[#182026] dark:border-[#27313D] dark:bg-[#141A21] dark:text-[#E6ECF2]">
          {data.sec5.caseBanner}
        </div>

        {/* Month Bars */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-md border border-[#DCE1E7] bg-white p-5 lg:col-span-9 dark:border-[#27313D] dark:bg-[#181F27]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-4">
                {(basisView === 'both' || basisView === 'cash') && (
                  <span className="inline-flex items-center gap-2 font-medium text-[#182026] dark:text-[#E6ECF2]">
                    <span className="inline-block h-3 w-3 rounded-sm bg-[#B45309] dark:bg-[#FBBF24]" />
                    <span>{data.sec5.cashTitle}</span>
                  </span>
                )}
                {(basisView === 'both' || basisView === 'accrual') && (
                  <span className="inline-flex items-center gap-2 font-medium text-[#182026] dark:text-[#E6ECF2]">
                    <span className="inline-block h-3 w-3 rounded-sm bg-[#1E3A8A] dark:bg-[#93C5FD]" />
                    <span>{data.sec5.accrualTitle}</span>
                  </span>
                )}
              </div>
              <span className="text-[#5A6775] dark:text-[#8E9BA8]">
                {isAm ? 'ዝርዝሩን ለማየት ወሩን ይጫኑ' : 'Click any month to inspect'}
              </span>
            </div>

            <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] items-end gap-1.5 h-56 pt-4 border-b border-[#DCE1E7] pb-2 dark:border-[#27313D]">
              {data.sec5.months.map((month, idx) => {
                const cashVal = data.sec5.cashSeries[idx];
                const accrualVal = data.sec5.accrualSeries[idx];
                const cashPct = Math.round((cashVal / data.sec5.subscriptionTotal) * 100);
                // Scale accrual visually clearly (e.g. ~22% min visible height when nonzero so monthly slices read well vs 100% cash spike)
                const accrualPct =
                  accrualVal > 0
                    ? Math.max(14, Math.round((accrualVal / data.sec5.subscriptionTotal) * 100 * 1.6))
                    : 0;
                const isSelected = selectedMonthIdx === idx;

                return (
                  <button
                    key={`${month}-${idx}`}
                    type="button"
                    onClick={() => setSelectedMonthIdx(idx)}
                    className={`group flex h-full flex-col items-center justify-end gap-1 rounded px-0.5 py-1 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#EEF1F4] dark:bg-[#232C36]' : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1D2630]'
                    }`}
                  >
                    <div className="flex h-40 w-full items-end justify-center gap-0.5">
                      {(basisView === 'both' || basisView === 'cash') && (
                        <div
                          className="w-2.5 sm:w-3 rounded-t-sm bg-[#B45309] dark:bg-[#FBBF24] transition-all"
                          style={{ height: `${cashPct}%` }}
                          title={`${month}: ${formatMoney(cashVal)}`}
                        />
                      )}
                      {(basisView === 'both' || basisView === 'accrual') && (
                        <div
                          className="w-2.5 sm:w-3 rounded-t-sm bg-[#1E3A8A] dark:bg-[#93C5FD] transition-all"
                          style={{ height: `${accrualPct}%` }}
                          title={`${month}: ${formatMoney(accrualVal)}`}
                        />
                      )}
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected
                          ? 'text-[#1E3A8A] font-semibold dark:text-[#93C5FD]'
                          : 'text-[#5A6775] dark:text-[#8E9BA8]'
                      }`}
                    >
                      {month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[#DCE1E7] bg-white p-5 lg:col-span-3 dark:border-[#27313D] dark:bg-[#181F27]">
            <div>
              <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                {isAm ? 'የተመረጠው ወር' : 'Selected Month'}
              </div>
              <div className="mt-1 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
                {data.sec5.months[selectedMonthIdx]} (#{selectedMonthIdx + 1})
              </div>

              <dl className="mt-4 space-y-3 border-t border-[#E6EAEF] pt-4 text-xs dark:border-[#232C36] tabular-nums">
                <div className="flex items-center justify-between">
                  <dt className="text-[#5A6775] dark:text-[#9AA8B4]">
                    {isAm ? 'የጥሬ ገንዘብ ገቢ' : 'Cash Basis Revenue'}
                  </dt>
                  <dd className="font-mono font-semibold text-[#B45309] dark:text-[#FBBF24]">
                    {formatMoney(data.sec5.cashSeries[selectedMonthIdx])}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#5A6775] dark:text-[#9AA8B4]">
                    {isAm ? 'የአክሩዋል ገቢ' : 'Accrual Revenue'}
                  </dt>
                  <dd className="font-mono font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                    {formatMoney(data.sec5.accrualSeries[selectedMonthIdx])}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-4 border-t border-[#E6EAEF] pt-3 text-xs leading-relaxed text-[#5A6775] dark:border-[#232C36] dark:text-[#8E9BA8]">
              {data.sec5.yearEndNote}
            </p>
          </div>
        </div>
      </section>

      {/* Section 06: 8-Step Accounting Cycle */}
      <section id="sec-cyc" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec6.kicker}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {data.sec6.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
              {data.sec6.intro}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAllSteps}
              className="rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
            >
              {data.sec6.expandAllLabel}
            </button>
            <button
              type="button"
              onClick={collapseAllSteps}
              className="rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#5A6775] hover:text-[#182026] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#9AA8B4] cursor-pointer"
            >
              {data.sec6.collapseAllLabel}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {data.sec6.steps.map((step) => {
            const isOpen = Boolean(openSteps[step.number]);
            return (
              <div
                key={step.number}
                className="rounded-md border border-[#DCE1E7] bg-white dark:border-[#27313D] dark:bg-[#181F27]"
              >
                <button
                  type="button"
                  onClick={() => toggleStep(step.number)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD] tabular-nums shrink-0">
                      0{step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-semibold text-[#182026] dark:text-[#E6ECF2]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5A6775] dark:text-[#9AA8B4]">
                        {step.summary}
                      </p>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#5A6775]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#5A6775]" />
                  )}
                </button>

                {isOpen ? (
                  <div className="border-t border-[#E6EAEF] px-5 py-4 dark:border-[#232C36]">
                    <p className="text-sm leading-relaxed text-[#26313C] dark:text-[#CFD8E3]">
                      {step.detail}
                    </p>

                    {/* Journal Rows */}
                    {step.journalRows ? (
                      <div className="mt-4 overflow-x-auto rounded border border-[#E6EAEF] bg-[#F8F9FA] p-3 dark:border-[#232C36] dark:bg-[#11161C]">
                        <table className="w-full text-left text-xs tabular-nums">
                          <thead>
                            <tr className="border-b border-[#DCE1E7] text-[#5A6775] dark:border-[#27313D] dark:text-[#8E9BA8]">
                              <th className="pb-1.5 font-semibold">{data.sec2.accountCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.debitCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.creditCol}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {step.journalRows.map((row, idx) => (
                              <tr key={idx}>
                                <td className="py-1.5 whitespace-pre font-medium text-[#182026] dark:text-[#E6ECF2]">
                                  {row.account}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#1E3A8A] dark:text-[#93C5FD]">
                                  {row.debit !== undefined ? formatMoney(row.debit) : '—'}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#14532D] dark:text-[#6EE7B7]">
                                  {row.credit !== undefined ? formatMoney(row.credit) : '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}

                    {/* T-Accounts */}
                    {step.tAccounts ? (
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {step.tAccounts.map((tAcc) => (
                          <div
                            key={tAcc.title}
                            className="rounded border border-[#E6EAEF] bg-[#F8F9FA] p-3 dark:border-[#232C36] dark:bg-[#11161C]"
                          >
                            <div className="border-b-2 border-[#182026] pb-1.5 text-center text-xs font-semibold text-[#182026] dark:border-[#E6ECF2] dark:text-[#E6ECF2]">
                              {tAcc.title}
                            </div>
                            <div className="grid grid-cols-2 divide-x divide-[#182026] pt-2 text-xs dark:divide-[#E6ECF2] tabular-nums">
                              <div className="pr-2 space-y-1">
                                <div className="text-[10px] font-semibold uppercase text-[#5A6775]">
                                  {data.sec2.debitCol}
                                </div>
                                {tAcc.debits.length === 0 ? (
                                  <div className="text-[#8E9BA8]">—</div>
                                ) : (
                                  tAcc.debits.map((d, i) => (
                                    <div key={i} className="flex justify-between gap-1">
                                      <span className="truncate text-[#5A6775] dark:text-[#9AA8B4]">
                                        {d.label}
                                      </span>
                                      <span className="font-mono font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                                        {formatMoney(d.amount)}
                                      </span>
                                    </div>
                                  ))
                                )}
                              </div>
                              <div className="pl-2 space-y-1">
                                <div className="text-[10px] font-semibold uppercase text-[#5A6775]">
                                  {data.sec2.creditCol}
                                </div>
                                {tAcc.credits.length === 0 ? (
                                  <div className="text-[#8E9BA8]">—</div>
                                ) : (
                                  tAcc.credits.map((c, i) => (
                                    <div key={i} className="flex justify-between gap-1">
                                      <span className="truncate text-[#5A6775] dark:text-[#9AA8B4]">
                                        {c.label}
                                      </span>
                                      <span className="font-mono font-medium text-[#14532D] dark:text-[#6EE7B7]">
                                        {formatMoney(c.amount)}
                                      </span>
                                    </div>
                                  ))
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {/* Trial Balance */}
                    {step.trialBalance ? (
                      <div className="mt-4 overflow-x-auto rounded border border-[#E6EAEF] bg-[#F8F9FA] p-3 dark:border-[#232C36] dark:bg-[#11161C]">
                        <div className="mb-2 text-xs font-semibold text-[#182026] dark:text-[#E6ECF2]">
                          {step.trialBalance.title}
                        </div>
                        <table className="w-full text-left text-xs tabular-nums">
                          <thead>
                            <tr className="border-b border-[#DCE1E7] text-[#5A6775] dark:border-[#27313D] dark:text-[#8E9BA8]">
                              <th className="pb-1.5 font-semibold">{data.sec2.accountCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.debitCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.creditCol}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E6EAEF] dark:divide-[#232C36]">
                            {step.trialBalance.rows.map((r) => (
                              <tr key={r.account}>
                                <td className="py-1.5 text-[#182026] dark:text-[#E6ECF2]">
                                  {r.account}
                                </td>
                                <td className="py-1.5 text-right font-mono">
                                  {r.debit !== undefined ? formatMoney(r.debit) : '—'}
                                </td>
                                <td className="py-1.5 text-right font-mono">
                                  {r.credit !== undefined ? formatMoney(r.credit) : '—'}
                                </td>
                              </tr>
                            ))}
                            <tr className="border-t-2 border-[#182026] font-semibold dark:border-[#E6ECF2]">
                              <td className="pt-2">{isAm ? 'ጠቅላላ (Totals)' : 'Totals'}</td>
                              <td className="pt-2 text-right font-mono text-[#1E3A8A] dark:text-[#93C5FD]">
                                {formatMoney(step.trialBalance.totalDebit)}
                              </td>
                              <td className="pt-2 text-right font-mono text-[#14532D] dark:text-[#6EE7B7]">
                                {formatMoney(step.trialBalance.totalCredit)}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 07: The Three Financial Statements */}
      <section id="sec-stm" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {data.sec7.kicker}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
            {data.sec7.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
            {data.sec7.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.sec7.statements.map((st) => (
            <div
              key={st.title}
              className="flex flex-col justify-between rounded-md border border-[#DCE1E7] bg-white p-6 dark:border-[#27313D] dark:bg-[#181F27]"
            >
              <div>
                <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                  {st.timeframe}
                </div>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
                  {st.title}
                </h3>
                <div className="mt-3 rounded bg-[#F1F3F5] px-3 py-2 font-mono text-xs text-[#1E3A8A] dark:bg-[#141A21] dark:text-[#93C5FD]">
                  {st.formula}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#26313C] dark:text-[#CFD8E3]">
                  {st.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenChapter(st.relatedChapter)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] hover:underline dark:text-[#93C5FD] cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{st.relatedChapterLabel}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 08: Self-Check Quiz */}
      <section id="sec-quiz" className="scroll-mt-24 border-b border-[#DCE1E7] py-12 dark:border-[#27313D]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
              {data.sec8.kicker}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {data.sec8.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
              {data.sec8.intro}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs font-semibold text-[#182026] dark:text-[#E6ECF2] tabular-nums">
              {data.sec8.scoreLabel}: {quizScore}/{data.sec8.questions.length}
              {answeredCount > 0 ? ` (${answeredCount}/${data.sec8.questions.length})` : ''}
            </span>
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1E7] bg-white px-3 py-1.5 text-xs font-medium text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{data.sec8.resetQuizLabel}</span>
            </button>
          </div>
        </div>

        <div className="space-y-5">
          {data.sec8.questions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]"
              >
                <div className="font-serif text-base font-semibold text-[#182026] dark:text-[#E6ECF2]">
                  {qIdx + 1}. {q.question}
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isThisChoice = chosen === oIdx;
                    const isRightOption = oIdx === q.correctIndex;
                    let optionStyle =
                      'border-[#DCE1E7] bg-[#F8F9FA] text-[#26313C] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#11161C] dark:text-[#CFD8E3]';
                    if (isAnswered) {
                      if (isRightOption) {
                        optionStyle =
                          'border-[#14532D] bg-[#F1F6F3] text-[#14532D] font-semibold dark:border-[#6EE7B7] dark:bg-[#16241D] dark:text-[#86EFAC]';
                      } else if (isThisChoice) {
                        optionStyle =
                          'border-[#991B1B] bg-[#FDF2F2] text-[#991B1B] dark:border-[#F87171] dark:bg-[#2A1518] dark:text-[#FCA5A5]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [q.id]: oIdx,
                          }))
                        }
                        className={`rounded border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer ${optionStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered ? (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded border px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-[#C6D6CC] bg-[#F1F6F3] text-[#14532D] dark:border-[#244233] dark:bg-[#16241D] dark:text-[#86EFAC]'
                        : 'border-[#F5C2C7] bg-[#FDF2F2] text-[#991B1B] dark:border-[#4C1D24] dark:bg-[#2A1518] dark:text-[#FCA5A5]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Book Integration Crosswalk */}
      <section className="pt-10">
        <div className="mb-5">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5A6775] dark:text-[#8E9BA8]">
            {data.crosswalk.kicker}
          </p>
          <h2 className="mt-1 font-serif text-xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
            {data.crosswalk.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.crosswalk.items.map((item) => (
            <button
              key={item.chapterNumber}
              type="button"
              onClick={() => onOpenChapter(item.chapterNumber)}
              className="flex flex-col justify-between rounded-md border border-[#DCE1E7] bg-white p-5 text-left hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:hover:border-[#93C5FD] transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-serif text-base font-semibold text-[#182026] dark:text-[#E6ECF2]">
                  {item.chapterTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563] dark:text-[#9AA8B4]">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                <span>{isAm ? 'ምዕራፉን ክፈት' : 'Open Chapter'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenAppendix('app-a')}
            className="rounded-md border border-[#DCE1E7] bg-white px-4 py-2 text-xs font-semibold text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
          >
            {data.crosswalk.openAppendixA}
          </button>
          <button
            type="button"
            onClick={() => onOpenAppendix('app-b')}
            className="rounded-md border border-[#DCE1E7] bg-white px-4 py-2 text-xs font-semibold text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
          >
            {data.crosswalk.openAppendixB}
          </button>
        </div>
      </section>
    </div>
  );
}
