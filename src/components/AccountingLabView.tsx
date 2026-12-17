import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Wallet,
  XCircle,
} from 'lucide-react';
import { ACCOUNTING_LAB_DATA } from '../data/accountingLabData';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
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
  const plain = PLAIN_ENGLISH_DATA[language];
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

  // Point 2: Daily Cash-Flow Check & Money Rules Checklist
  const [dailyCashIn, setDailyCashIn] = useState<string>('');
  const [dailyCashOut, setDailyCashOut] = useState<string>('');
  const [moneyRulesDone, setMoneyRulesDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ownerManagerMoneyRules_v1');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ownerManagerMoneyRules_v1', JSON.stringify(moneyRulesDone));
    } catch {
      // ignore storage failure
    }
  }, [moneyRulesDone]);

  const parsedDailyIn = parseFloat(dailyCashIn);
  const parsedDailyOut = parseFloat(dailyCashOut);
  const hasDailyCashInputs =
    dailyCashIn.trim() !== '' &&
    dailyCashOut.trim() !== '' &&
    !Number.isNaN(parsedDailyIn) &&
    !Number.isNaN(parsedDailyOut);
  const dailyNetCashFlow = hasDailyCashInputs ? parsedDailyIn - parsedDailyOut : null;

  // Section 00: The Owner's Financial Lab (3 Survival Calculators)
  const [salesInput, setSalesInput] = useState<string>('');
  const [cogsInput, setCogsInput] = useState<string>('');
  const [fixedCostsInput, setFixedCostsInput] = useState<string>('');
  const [unitPriceInput, setUnitPriceInput] = useState<string>('');
  const [unitVarCostInput, setUnitVarCostInput] = useState<string>('');
  const [cashInBankInput, setCashInBankInput] = useState<string>('');
  const [monthlyBurnInput, setMonthlyBurnInput] = useState<string>('');

  const handleLoadOwnerExamples = () => {
    const lab = data.ownerLab;
    setSalesInput(lab.grossMargin.salesPlaceholder);
    setCogsInput(lab.grossMargin.cogsPlaceholder);
    setFixedCostsInput(lab.breakEven.fixedPlaceholder);
    setUnitPriceInput(lab.breakEven.pricePlaceholder);
    setUnitVarCostInput(lab.breakEven.varCostPlaceholder);
    setCashInBankInput(lab.cashRunway.cashPlaceholder);
    setMonthlyBurnInput(lab.cashRunway.burnPlaceholder);
  };

  const handleResetOwnerLab = () => {
    setSalesInput('');
    setCogsInput('');
    setFixedCostsInput('');
    setUnitPriceInput('');
    setUnitVarCostInput('');
    setCashInBankInput('');
    setMonthlyBurnInput('');
  };

  const grossMarginResult = useMemo(() => {
    const sales = parseFloat(salesInput);
    const cogs = parseFloat(cogsInput);
    if (
      salesInput.trim() === '' ||
      cogsInput.trim() === '' ||
      Number.isNaN(sales) ||
      Number.isNaN(cogs) ||
      sales <= 0 ||
      cogs < 0
    ) {
      return null;
    }
    const margin = ((sales - cogs) / sales) * 100;
    const status = margin >= 50 ? 'healthy' : margin >= 20 ? 'okay' : 'danger';
    return { margin, status } as const;
  }, [salesInput, cogsInput]);

  const breakEvenResult = useMemo(() => {
    const fixed = parseFloat(fixedCostsInput);
    const price = parseFloat(unitPriceInput);
    const varCost = parseFloat(unitVarCostInput);
    if (
      fixedCostsInput.trim() === '' ||
      unitPriceInput.trim() === '' ||
      unitVarCostInput.trim() === '' ||
      Number.isNaN(fixed) ||
      Number.isNaN(price) ||
      Number.isNaN(varCost) ||
      fixed <= 0 ||
      price < 0 ||
      varCost < 0
    ) {
      return { state: 'empty' as const };
    }
    const marginPerUnit = price - varCost;
    if (marginPerUnit <= 0) {
      return { state: 'invalid' as const };
    }
    const units = Math.ceil(fixed / marginPerUnit);
    return { state: 'valid' as const, units };
  }, [fixedCostsInput, unitPriceInput, unitVarCostInput]);

  const cashRunwayResult = useMemo(() => {
    const cash = parseFloat(cashInBankInput);
    const burn = parseFloat(monthlyBurnInput);
    if (monthlyBurnInput.trim() !== '' && !Number.isNaN(burn) && burn === 0) {
      if (cashInBankInput.trim() === '' || (!Number.isNaN(cash) && cash >= 0)) {
        return { state: 'infinite' as const };
      }
    }
    if (
      cashInBankInput.trim() === '' ||
      monthlyBurnInput.trim() === '' ||
      Number.isNaN(cash) ||
      Number.isNaN(burn) ||
      cash <= 0 ||
      burn <= 0
    ) {
      return { state: 'empty' as const };
    }
    const months = cash / burn;
    const status: 'safe' | 'warning' | 'emergency' =
      months > 6 ? 'safe' : months > 3 ? 'warning' : 'emergency';
    return { state: 'valid' as const, months, status };
  }, [cashInBankInput, monthlyBurnInput]);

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
      <header className="border-b border-slate-200 pb-8 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {data.unitLabel} · {data.unitOverviewLabel}
          </p>

          <button
            type="button"
            onClick={() => setLabDone((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              labDone
                ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>{labDone ? data.completedLabel : data.markCompleteLabel}</span>
          </button>
        </div>

        <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl [text-wrap:balance] dark:text-[#F7F8F8]">
          {data.title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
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
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:border-slate-300 hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98] dark:hover:border-white/[0.16] dark:hover:text-[#F7F8F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-mono text-[11px] text-[#64748B] dark:text-[#5C616B]">
                {sec.num}
              </span>
              <span>{sec.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Point 2 · Money & Finance Plain-English Check */}
      <section className="border-b border-slate-200 py-10 dark:border-white/[0.08]">
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#059669] dark:text-[#34D399]">
            <Wallet className="h-3.5 w-3.5" />
            <span>{plain.accountingMoneyLab.kicker}</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {plain.accountingMoneyLab.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569] dark:text-[#8A8F98]">
            {plain.accountingMoneyLab.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-[10px] border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-white/[0.08] dark:bg-[#141518]">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {plain.accountingMoneyLab.dailyCheckTitle}
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="daily-cash-in"
                  className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                >
                  {plain.accountingMoneyLab.cashInLabel}
                </label>
                <input
                  id="daily-cash-in"
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={dailyCashIn}
                  onChange={(e) => setDailyCashIn(e.target.value)}
                  placeholder={isAm ? '25000' : '2500'}
                  className="w-full rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8] tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="daily-cash-out"
                  className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                >
                  {plain.accountingMoneyLab.cashOutLabel}
                </label>
                <input
                  id="daily-cash-out"
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={dailyCashOut}
                  onChange={(e) => setDailyCashOut(e.target.value)}
                  placeholder={isAm ? '18000' : '1800'}
                  className="w-full rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8] tabular-nums"
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
              <span className="text-xs font-medium text-[#475569] dark:text-[#8A8F98]">
                {plain.accountingMoneyLab.netFlowLabel}:
              </span>
              <span
                className={`font-mono text-lg font-semibold tabular-nums ${
                  dailyNetCashFlow === null
                    ? 'text-[#64748B] dark:text-[#8A8F98]'
                    : dailyNetCashFlow >= 0
                      ? 'text-[#059669] dark:text-[#34D399]'
                      : 'text-[#DC2626] dark:text-[#F87171]'
                }`}
              >
                {dailyNetCashFlow === null ? '--' : formatMoney(dailyNetCashFlow)}
              </span>
            </div>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-white/[0.08]">
              <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#7C3AED] dark:text-[#A78BFA]">
                {plain.accountingMoneyLab.revenueVsProfitTitle}
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                {plain.accountingMoneyLab.revenueVsProfitBullets.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8B5CF6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-white/[0.08] dark:bg-[#141518]">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {plain.accountingMoneyLab.rulesTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {plain.accountingMoneyLab.rulesChecklist.map((rule) => {
                const checked = Boolean(moneyRulesDone[rule.id]);
                return (
                  <li key={rule.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setMoneyRulesDone((prev) => ({
                            ...prev,
                            [rule.id]: !prev[rule.id],
                          }))
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#10B981] cursor-pointer"
                      />
                      <span
                        className={`text-sm leading-relaxed ${
                          checked
                            ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                            : 'text-[#0F172A] dark:text-[#F7F8F8]'
                        }`}
                      >
                        {rule.text}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 00: The Owner's Financial Lab (Jargon Buster + 3 Survival Calculators) */}
      <section
        id="sec-owner-lab"
        className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.ownerLab.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.ownerLab.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.ownerLab.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadOwnerExamples}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 px-3 py-1.5 text-xs font-medium text-[#5E6AD2] hover:bg-[#5E6AD2]/15 dark:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isAm ? 'ምሳሌ ቁጥሮች ሙላ' : 'Load Example'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetOwnerLab}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{data.ownerLab.resetLabel}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Speak Like an Owner (Jargon Buster) */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]">
              <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                <BookOpen className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]" />
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {data.ownerLab.jargonTitle}
                </h3>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                {data.ownerLab.jargonItems.map((item) => (
                  <div key={item.term} className="py-3.5 first:pt-1 last:pb-0">
                    <div className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                      {item.term}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                      {item.def}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Your 3 Survival Calculators */}
          <div className="lg:col-span-7">
            <div className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]">
              <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                <Calculator className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {data.ownerLab.calculatorsTitle}
                </h3>
              </div>

              <div className="space-y-4">
                {/* Calculator 1: Gross Margin */}
                <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                      {data.ownerLab.grossMargin.title}
                    </h4>
                  </div>

                  <div className="mt-2.5 rounded-[6px] border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#059669] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#34D399]">
                    {data.ownerLab.grossMargin.formula}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-gm-sales"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.grossMargin.salesLabel}
                      </label>
                      <input
                        id="owner-gm-sales"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={salesInput}
                        onChange={(e) => setSalesInput(e.target.value)}
                        placeholder={data.ownerLab.grossMargin.salesPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-gm-cogs"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.grossMargin.cogsLabel}
                      </label>
                      <input
                        id="owner-gm-cogs"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={cogsInput}
                        onChange={(e) => setCogsInput(e.target.value)}
                        placeholder={data.ownerLab.grossMargin.cogsPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-3 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#141518]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
                          {data.ownerLab.grossMargin.resultLabel}:
                        </span>
                        <span className="font-mono text-xl font-semibold text-[#5E6AD2] dark:text-[#A78BFA] tabular-nums">
                          {grossMarginResult ? `${grossMarginResult.margin.toFixed(1)}%` : '--%'}
                        </span>
                      </div>
                      {grossMarginResult && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            grossMarginResult.status === 'healthy'
                              ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                              : grossMarginResult.status === 'okay'
                                ? 'border-[#8B5CF6]/30 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]'
                                : 'border-[#EF4444]/30 bg-[#EF4444]/12 text-[#DC2626] dark:text-[#F87171]'
                          }`}
                        >
                          {data.ownerLab.grossMargin.badges[grossMarginResult.status]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
                      {grossMarginResult
                        ? grossMarginResult.status === 'healthy'
                          ? data.ownerLab.grossMargin.messages.healthy.replace(
                              '{{kept}}',
                              grossMarginResult.margin.toFixed(0),
                            )
                          : data.ownerLab.grossMargin.messages[grossMarginResult.status]
                        : data.ownerLab.grossMargin.promptText}
                    </p>
                  </div>
                </div>

                {/* Calculator 2: Break-Even Point */}
                <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {data.ownerLab.breakEven.title}
                  </h4>

                  <div className="mt-2.5 rounded-[6px] border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#059669] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#34D399]">
                    {data.ownerLab.breakEven.formula}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="owner-be-fixed"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.breakEven.fixedLabel}
                      </label>
                      <input
                        id="owner-be-fixed"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={fixedCostsInput}
                        onChange={(e) => setFixedCostsInput(e.target.value)}
                        placeholder={data.ownerLab.breakEven.fixedPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-be-price"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.breakEven.priceLabel}
                      </label>
                      <input
                        id="owner-be-price"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={unitPriceInput}
                        onChange={(e) => setUnitPriceInput(e.target.value)}
                        placeholder={data.ownerLab.breakEven.pricePlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-be-var"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.breakEven.varCostLabel}
                      </label>
                      <input
                        id="owner-be-var"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={unitVarCostInput}
                        onChange={(e) => setUnitVarCostInput(e.target.value)}
                        placeholder={data.ownerLab.breakEven.varCostPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-3 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#141518]">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
                        {data.ownerLab.breakEven.resultLabel}:
                      </span>
                      <span className="font-mono text-xl font-semibold text-[#5E6AD2] dark:text-[#A78BFA] tabular-nums">
                        {breakEvenResult.state === 'valid'
                          ? `${breakEvenResult.units.toLocaleString()} ${data.ownerLab.breakEven.unitsLabel}`
                          : `-- ${data.ownerLab.breakEven.unitsLabel}`}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        breakEvenResult.state === 'invalid'
                          ? 'text-[#DC2626] dark:text-[#F87171]'
                          : 'text-[#475569] dark:text-[#8A8F98]'
                      }`}
                    >
                      {breakEvenResult.state === 'valid'
                        ? data.ownerLab.breakEven.noteText.replace(
                            '{{units}}',
                            breakEvenResult.units.toLocaleString(),
                          )
                        : breakEvenResult.state === 'invalid'
                          ? data.ownerLab.breakEven.invalidMarginText
                          : data.ownerLab.breakEven.promptText}
                    </p>
                  </div>
                </div>

                {/* Calculator 3: Cash Runway */}
                <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {data.ownerLab.cashRunway.title}
                  </h4>

                  <div className="mt-2.5 rounded-[6px] border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-[#059669] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#34D399]">
                    {data.ownerLab.cashRunway.formula}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-cr-cash"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.cashRunway.cashLabel}
                      </label>
                      <input
                        id="owner-cr-cash"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={cashInBankInput}
                        onChange={(e) => setCashInBankInput(e.target.value)}
                        placeholder={data.ownerLab.cashRunway.cashPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-cr-burn"
                        className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
                      >
                        {data.ownerLab.cashRunway.burnLabel}
                      </label>
                      <input
                        id="owner-cr-burn"
                        type="number"
                        min="0"
                        inputMode="decimal"
                        value={monthlyBurnInput}
                        onChange={(e) => setMonthlyBurnInput(e.target.value)}
                        placeholder={data.ownerLab.cashRunway.burnPlaceholder}
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-3 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#141518]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
                          {data.ownerLab.cashRunway.resultLabel}:
                        </span>
                        <span className="font-mono text-xl font-semibold text-[#5E6AD2] dark:text-[#A78BFA] tabular-nums">
                          {cashRunwayResult.state === 'infinite'
                            ? '∞'
                            : cashRunwayResult.state === 'valid'
                              ? `${cashRunwayResult.months.toFixed(1)} ${data.ownerLab.cashRunway.monthsSuffix}`
                              : `-- ${data.ownerLab.cashRunway.monthsSuffix}`}
                        </span>
                      </div>
                      {cashRunwayResult.state === 'infinite' && (
                        <span className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
                          {data.ownerLab.cashRunway.badges.profitable}
                        </span>
                      )}
                      {cashRunwayResult.state === 'valid' && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            cashRunwayResult.status === 'safe'
                              ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                              : cashRunwayResult.status === 'warning'
                                ? 'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]'
                                : 'border-[#EF4444]/30 bg-[#EF4444]/12 text-[#DC2626] dark:text-[#F87171]'
                          }`}
                        >
                          {data.ownerLab.cashRunway.badges[cashRunwayResult.status]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
                      {cashRunwayResult.state === 'infinite'
                        ? data.ownerLab.cashRunway.messages.profitable
                        : cashRunwayResult.state === 'valid'
                          ? data.ownerLab.cashRunway.messages[cashRunwayResult.status]
                          : data.ownerLab.cashRunway.promptText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Definition & Sibling Branches */}
      <section id="sec-def" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec1.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.sec1.title}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#334155] dark:text-[#C8CDD5]">
              {data.sec1.definitionLead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.sec1.definitionNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec1.siblingsTitle}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.sec1.siblings.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518]"
                >
                  <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Accounting Equation Simulator */}
      <section id="sec-eq" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec2.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.sec2.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.sec2.intro}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
                isBalanced
                  ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                  : 'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]'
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
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{data.sec2.resetLabel}</span>
            </button>
          </div>
        </div>

        {/* Live Equation Readout */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#8B5CF6] bg-white p-5 dark:border-white/[0.08] dark:border-t-[#8B5CF6] dark:bg-[#141518]">
            <div className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
              {data.sec2.assetsLabel}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold text-[#7C3AED] dark:text-[#A78BFA] tabular-nums">
              {formatMoney(totalAssets)}
            </div>
            <div className="mt-3 space-y-1 border-t border-slate-200 pt-3 text-xs text-[#475569] dark:border-white/[0.08] dark:text-[#8A8F98] tabular-nums">
              <div className="flex justify-between">
                <span>{data.sec2.cashLabel}</span>
                <span className="font-mono">{formatMoney(balances.cash)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.equipmentLabel}</span>
                <span className="font-mono">{formatMoney(balances.equipment)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.receivableLabel}</span>
                <span className="font-mono">{formatMoney(balances.receivable)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#F59E0B] bg-white p-5 dark:border-white/[0.08] dark:border-t-[#F59E0B] dark:bg-[#141518]">
            <div className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
              = {data.sec2.liabilitiesLabel}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold text-[#D97706] dark:text-[#FBBF24] tabular-nums">
              {formatMoney(balances.liabilities)}
            </div>
            <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#8A8F98]">
              {isAm
                ? 'ለባንኮች ወይም ለአቅራቢዎች የሚከፈል ዕዳ (Outsider Claims)'
                : 'External claims owed to lenders and suppliers'}
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#10B981] bg-white p-5 dark:border-white/[0.08] dark:border-t-[#10B981] dark:bg-[#141518]">
            <div className="text-xs font-medium text-[#64748B] dark:text-[#8A8F98]">
              + {data.sec2.equityLabel}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold text-[#059669] dark:text-[#34D399] tabular-nums">
              {formatMoney(totalEquity)}
            </div>
            <div className="mt-3 space-y-1 border-t border-slate-200 pt-3 text-xs text-[#475569] dark:border-white/[0.08] dark:text-[#8A8F98] tabular-nums">
              <div className="flex justify-between">
                <span>{data.sec2.capitalLabel}</span>
                <span className="font-mono">{formatMoney(balances.capital)}</span>
              </div>
              <div className="flex justify-between">
                <span>{data.sec2.netIncomeLabel}</span>
                <span className="font-mono">{formatMoney(netIncome)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Controls + Live Ledger */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec2.txPrompt}
            </div>
            {data.sec2.transactions.map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => handleApplyTx(tx.id)}
                className="flex w-full items-center justify-between gap-3 rounded-[10px] border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors cursor-pointer"
              >
                <span>{tx.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5E6AD2] dark:text-[#A78BFA]" />
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518]">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2.5 dark:border-white/[0.08]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#5C616B]">
                  {data.sec2.ledgerTitle}
                </h3>
                <span className="font-mono text-xs text-[#64748B] dark:text-[#8A8F98] tabular-nums">
                  {ledgerHistory.length}
                </span>
              </div>

              {ledgerHistory.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#64748B] dark:text-[#5C616B]">
                  {data.sec2.ledgerEmpty}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[#64748B] dark:border-white/[0.08] dark:text-[#8A8F98]">
                        <th className="py-2 pr-3 font-semibold">{data.sec2.accountCol}</th>
                        <th className="py-2 px-3 text-right font-semibold">{data.sec2.debitCol}</th>
                        <th className="py-2 pl-3 text-right font-semibold">{data.sec2.creditCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {ledgerHistory.map((entry) => (
                        <tr key={entry.id}>
                          <td colSpan={3} className="py-2.5">
                            <div className="grid grid-cols-12 items-baseline gap-2">
                              <div className="col-span-6 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                                {entry.debitAccount}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#7C3AED] dark:text-[#A78BFA] tabular-nums">
                                {formatMoney(entry.amount)}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#64748B] dark:text-[#5C616B]">—</div>
                            </div>
                            <div className="mt-1 grid grid-cols-12 items-baseline gap-2">
                              <div className="col-span-6 pl-4 text-[#475569] dark:text-[#8A8F98]">
                                {entry.creditAccount}
                              </div>
                              <div className="col-span-3 text-right font-mono text-[#64748B] dark:text-[#5C616B]">—</div>
                              <div className="col-span-3 text-right font-mono text-[#059669] dark:text-[#34D399] tabular-nums">
                                {formatMoney(entry.amount)}
                              </div>
                            </div>
                            <p className="mt-1.5 text-[11px] text-[#64748B] dark:text-[#5C616B]">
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
      <section id="sec-dc" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {data.sec3.kicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {data.sec3.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
            {data.sec3.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-[10px] border border-slate-200 border-l-2 border-l-[#8B5CF6] bg-white p-5 dark:border-white/[0.08] dark:border-l-[#8B5CF6] dark:bg-[#141518]">
            <h3 className="text-base font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              {data.sec3.debitTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
              {data.sec3.debitDesc}
            </p>
          </div>
          <div className="rounded-[10px] border border-slate-200 border-l-2 border-l-[#10B981] bg-white p-5 dark:border-white/[0.08] dark:border-l-[#10B981] dark:bg-[#141518]">
            <h3 className="text-base font-semibold text-[#059669] dark:text-[#34D399]">
              {data.sec3.creditTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
              {data.sec3.creditDesc}
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                {data.sec3.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
              {data.sec3.rows.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50 dark:hover:bg-[#1C1E24]">
                  <td className="px-4 py-3 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                    {row.type}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                    {row.normalBalance}
                  </td>
                  <td className="px-4 py-3 text-[#334155] dark:text-[#C8CDD5]">
                    {row.increasesWith}
                  </td>
                  <td className="px-4 py-3 text-[#64748B] dark:text-[#8A8F98]">
                    {row.decreasesWith}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569] dark:text-[#8A8F98]">
                    {row.statement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#64748B] dark:text-[#8A8F98]">
          {data.sec3.tempNote}
        </p>
      </section>

      {/* Section 04: Standards */}
      <section id="sec-std" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {data.sec4.kicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {data.sec4.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
            {data.sec4.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.sec4.cards.map((card) => (
            <div
              key={card.code}
              className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]"
            >
              <div className="font-mono text-xs font-semibold text-[#5E6AD2] dark:text-[#A78BFA]">
                {card.code}
              </div>
              <h3 className="mt-1 text-lg font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                {card.title}
              </h3>
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#5C616B]">{card.subtitle}</p>
              <ul className="mt-4 ml-4 list-disc space-y-2 text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
                {card.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 05: Cash vs Accrual Interactive Bar Chart */}
      <section id="sec-ca" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec5.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.sec5.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.sec5.intro}
            </p>
          </div>

          <div
            role="group"
            aria-label={isAm ? 'የእይታ ምርጫ' : 'Chart comparison mode'}
            className="inline-flex items-center rounded-[8px] border border-slate-200 bg-white p-0.5 dark:border-white/[0.08] dark:bg-[#141518] shrink-0"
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  basisView === btn.id
                    ? 'bg-[#5E6AD2] text-white'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[10px] border border-slate-200 border-l-2 border-l-[#F59E0B] bg-white px-4 py-3 text-sm text-[#0F172A] dark:border-white/[0.08] dark:border-l-[#F59E0B] dark:bg-[#141518] dark:text-[#F7F8F8]">
          {data.sec5.caseBanner}
        </div>

        {/* Month Bars */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[10px] border border-slate-200 bg-white p-5 lg:col-span-9 dark:border-white/[0.08] dark:bg-[#141518]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-4">
                {(basisView === 'both' || basisView === 'cash') && (
                  <span className="inline-flex items-center gap-2 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                    <span className="inline-block h-3 w-3 rounded-sm bg-[#F59E0B]" />
                    <span>{data.sec5.cashTitle}</span>
                  </span>
                )}
                {(basisView === 'both' || basisView === 'accrual') && (
                  <span className="inline-flex items-center gap-2 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                    <span className="inline-block h-3 w-3 rounded-sm bg-[#8B5CF6]" />
                    <span>{data.sec5.accrualTitle}</span>
                  </span>
                )}
              </div>
              <span className="text-[#64748B] dark:text-[#5C616B]">
                {isAm ? 'ዝርዝሩን ለማየት ወሩን ይጫኑ' : 'Click any month to inspect'}
              </span>
            </div>

            <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] items-end gap-1.5 h-56 pt-4 border-b border-slate-200 pb-2 dark:border-white/[0.08]">
              {data.sec5.months.map((month, idx) => {
                const cashVal = data.sec5.cashSeries[idx];
                const accrualVal = data.sec5.accrualSeries[idx];
                const cashPct = Math.round((cashVal / data.sec5.subscriptionTotal) * 100);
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
                    className={`group flex h-full flex-col items-center justify-end gap-1 rounded-md px-0.5 py-1 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-100 dark:bg-[#1C1E24]'
                        : 'hover:bg-slate-50 dark:hover:bg-[#1C1E24]/60'
                    }`}
                  >
                    <div className="flex h-40 w-full items-end justify-center gap-0.5">
                      {(basisView === 'both' || basisView === 'cash') && (
                        <div
                          className="w-2.5 sm:w-3 rounded-t-sm bg-[#F59E0B] transition-all"
                          style={{ height: `${cashPct}%` }}
                          title={`${month}: ${formatMoney(cashVal)}`}
                        />
                      )}
                      {(basisView === 'both' || basisView === 'accrual') && (
                        <div
                          className="w-2.5 sm:w-3 rounded-t-sm bg-[#8B5CF6] transition-all"
                          style={{ height: `${accrualPct}%` }}
                          title={`${month}: ${formatMoney(accrualVal)}`}
                        />
                      )}
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected
                          ? 'font-semibold text-[#5E6AD2] dark:text-[#A78BFA]'
                          : 'text-[#64748B] dark:text-[#8A8F98]'
                      }`}
                    >
                      {month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-5 lg:col-span-3 dark:border-white/[0.08] dark:bg-[#141518]">
            <div>
              <div className="text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                {isAm ? 'የተመረጠው ወር' : 'Selected Month'}
              </div>
              <div className="mt-1 text-xl font-semibold text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
                {data.sec5.months[selectedMonthIdx]} (#{selectedMonthIdx + 1})
              </div>

              <dl className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-xs dark:border-white/[0.08] tabular-nums">
                <div className="flex items-center justify-between">
                  <dt className="text-[#475569] dark:text-[#8A8F98]">
                    {isAm ? 'የጥሬ ገንዘብ ገቢ' : 'Cash Basis Revenue'}
                  </dt>
                  <dd className="font-mono font-semibold text-[#D97706] dark:text-[#FBBF24]">
                    {formatMoney(data.sec5.cashSeries[selectedMonthIdx])}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#475569] dark:text-[#8A8F98]">
                    {isAm ? 'የአክሩዋል ገቢ' : 'Accrual Revenue'}
                  </dt>
                  <dd className="font-mono font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                    {formatMoney(data.sec5.accrualSeries[selectedMonthIdx])}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-[#64748B] dark:border-white/[0.08] dark:text-[#5C616B]">
              {data.sec5.yearEndNote}
            </p>
          </div>
        </div>
      </section>

      {/* Section 06: 8-Step Accounting Cycle */}
      <section id="sec-cyc" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec6.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.sec6.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.sec6.intro}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAllSteps}
              className="rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
            >
              {data.sec6.expandAllLabel}
            </button>
            <button
              type="button"
              onClick={collapseAllSteps}
              className="rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8] cursor-pointer transition-colors"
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
                className={`rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518] ${
                  isOpen ? 'border-l-2 border-l-[#8B5CF6]' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleStep(step.number)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-[#1C1E24] rounded-[10px] transition-colors"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#5E6AD2] dark:text-[#A78BFA] tabular-nums shrink-0">
                      0{step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#8A8F98]">
                        {step.summary}
                      </p>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#64748B] dark:text-[#8A8F98]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#64748B] dark:text-[#8A8F98]" />
                  )}
                </button>

                {isOpen ? (
                  <div className="border-t border-slate-200 px-5 py-4 dark:border-white/[0.08]">
                    <p className="text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
                      {step.detail}
                    </p>

                    {/* Journal Rows */}
                    {step.journalRows ? (
                      <div className="mt-4 overflow-x-auto rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-3 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                        <table className="w-full text-left text-xs tabular-nums">
                          <thead>
                            <tr className="border-b border-slate-200 text-[#64748B] dark:border-white/[0.08] dark:text-[#8A8F98]">
                              <th className="pb-1.5 font-semibold">{data.sec2.accountCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.debitCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.creditCol}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {step.journalRows.map((row, idx) => (
                              <tr key={idx}>
                                <td className="py-1.5 whitespace-pre font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                                  {row.account}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#7C3AED] dark:text-[#A78BFA]">
                                  {row.debit !== undefined ? formatMoney(row.debit) : '—'}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#059669] dark:text-[#34D399]">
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
                            className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-3 dark:border-white/[0.08] dark:bg-[#0D0E11]"
                          >
                            <div className="border-b border-slate-300 pb-1.5 text-center text-xs font-semibold text-[#0F172A] dark:border-white/[0.16] dark:text-[#F7F8F8]">
                              {tAcc.title}
                            </div>
                            <div className="grid grid-cols-2 divide-x divide-slate-300 pt-2 text-xs dark:divide-white/[0.16] tabular-nums">
                              <div className="pr-2 space-y-1">
                                <div className="text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#5C616B]">
                                  {data.sec2.debitCol}
                                </div>
                                {tAcc.debits.length === 0 ? (
                                  <div className="text-[#64748B] dark:text-[#5C616B]">—</div>
                                ) : (
                                  tAcc.debits.map((d, i) => (
                                    <div key={i} className="flex justify-between gap-1">
                                      <span className="truncate text-[#64748B] dark:text-[#8A8F98]">
                                        {d.label}
                                      </span>
                                      <span className="font-mono font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                                        {formatMoney(d.amount)}
                                      </span>
                                    </div>
                                  ))
                                )}
                              </div>
                              <div className="pl-2 space-y-1">
                                <div className="text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#5C616B]">
                                  {data.sec2.creditCol}
                                </div>
                                {tAcc.credits.length === 0 ? (
                                  <div className="text-[#64748B] dark:text-[#5C616B]">—</div>
                                ) : (
                                  tAcc.credits.map((c, i) => (
                                    <div key={i} className="flex justify-between gap-1">
                                      <span className="truncate text-[#64748B] dark:text-[#8A8F98]">
                                        {c.label}
                                      </span>
                                      <span className="font-mono font-medium text-[#059669] dark:text-[#34D399]">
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
                      <div className="mt-4 overflow-x-auto rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-3 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                        <div className="mb-2 text-xs font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                          {step.trialBalance.title}
                        </div>
                        <table className="w-full text-left text-xs tabular-nums">
                          <thead>
                            <tr className="border-b border-slate-200 text-[#64748B] dark:border-white/[0.08] dark:text-[#8A8F98]">
                              <th className="pb-1.5 font-semibold">{data.sec2.accountCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.debitCol}</th>
                              <th className="pb-1.5 text-right font-semibold">{data.sec2.creditCol}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                            {step.trialBalance.rows.map((r) => (
                              <tr key={r.account}>
                                <td className="py-1.5 text-[#0F172A] dark:text-[#F7F8F8]">
                                  {r.account}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#334155] dark:text-[#C8CDD5]">
                                  {r.debit !== undefined ? formatMoney(r.debit) : '—'}
                                </td>
                                <td className="py-1.5 text-right font-mono text-[#334155] dark:text-[#C8CDD5]">
                                  {r.credit !== undefined ? formatMoney(r.credit) : '—'}
                                </td>
                              </tr>
                            ))}
                            <tr className="border-t-2 border-slate-300 font-semibold dark:border-white/[0.16]">
                              <td className="pt-2 text-[#0F172A] dark:text-[#F7F8F8]">
                                {isAm ? 'ጠቅላላ (Totals)' : 'Totals'}
                              </td>
                              <td className="pt-2 text-right font-mono text-[#7C3AED] dark:text-[#A78BFA]">
                                {formatMoney(step.trialBalance.totalDebit)}
                              </td>
                              <td className="pt-2 text-right font-mono text-[#059669] dark:text-[#34D399]">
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
      <section id="sec-stm" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {data.sec7.kicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {data.sec7.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
            {data.sec7.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.sec7.statements.map((st) => (
            <div
              key={st.title}
              className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]"
            >
              <div>
                <div className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                  {st.timeframe}
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {st.title}
                </h3>
                <div className="mt-3 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-xs text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#A78BFA]">
                  {st.formula}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
                  {st.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenChapter(st.relatedChapter)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{st.relatedChapterLabel}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 08: Self-Check Quiz */}
      <section id="sec-quiz" className="scroll-mt-24 border-b border-slate-200 py-12 dark:border-white/[0.08]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
              {data.sec8.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
              {data.sec8.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
              {data.sec8.intro}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center rounded-full border border-[#8B5CF6]/32 bg-[#8B5CF6]/14 px-3 py-1 font-mono text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA] tabular-nums">
              {data.sec8.scoreLabel}: {quizScore}/{data.sec8.questions.length}
              {answeredCount > 0 ? ` (${answeredCount}/${data.sec8.questions.length})` : ''}
            </span>
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{data.sec8.resetQuizLabel}</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {data.sec8.questions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141518] ${
                  isAnswered
                    ? isCorrect
                      ? 'border-l-2 border-l-[#10B981]'
                      : 'border-l-2 border-l-[#F59E0B]'
                    : ''
                }`}
              >
                <div className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {qIdx + 1}. {q.question}
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isThisChoice = chosen === oIdx;
                    const isRightOption = oIdx === q.correctIndex;
                    let optionStyle =
                      'border-slate-200 bg-[#F8FAFC] text-[#334155] hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#C8CDD5] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24]';
                    if (isAnswered) {
                      if (isRightOption) {
                        optionStyle =
                          'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] font-semibold dark:text-[#34D399]';
                      } else if (isThisChoice) {
                        optionStyle =
                          'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]';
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
                        className={`rounded-[8px] border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer ${optionStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered ? (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-[8px] border px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                        : 'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]'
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
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#64748B] dark:text-[#5C616B]">
            {data.crosswalk.kicker}
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
            {data.crosswalk.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {data.crosswalk.items.map((item) => (
            <button
              key={item.chapterNumber}
              type="button"
              onClick={() => onOpenChapter(item.chapterNumber)}
              className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-5 text-left hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {item.chapterTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] dark:text-[#A78BFA]">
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
            className="rounded-[8px] border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
          >
            {data.crosswalk.openAppendixA}
          </button>
          <button
            type="button"
            onClick={() => onOpenAppendix('app-b')}
            className="rounded-[8px] border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
          >
            {data.crosswalk.openAppendixB}
          </button>
        </div>
      </section>
    </div>
  );
}
