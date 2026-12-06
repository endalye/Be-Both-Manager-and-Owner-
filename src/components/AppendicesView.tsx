import { useEffect, useState } from 'react';
import { ArrowRight, Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { getBookData } from '../data/book';
import type { BookLanguage } from '../types/book';

interface AppendicesViewProps {
  language: BookLanguage;
  initialAppendixId?: string;
  onOpenChapter: (chapterNumber: number) => void;
}

interface DashboardRow {
  metric: string;
  target: string;
  actual: string;
  status: string;
}

interface CashWeekRow {
  week: number;
  opening: string;
  cashIn: string;
  cashOut: string;
}

interface PayrollRow {
  deadline: string;
  obligation: string;
  amount: string;
  status: string;
}

interface ScorecardRow {
  criterion: string;
  weight: number;
  poor: string;
  acceptable: string;
  excellent: string;
  score: string;
}

interface DelegationRow {
  element: string;
  description: string;
  note: string;
}

interface OnboardingRow {
  period: string;
  learn: string;
  doWork: string;
  demonstrate: string;
}

interface SupplierRow {
  criterion: string;
  weight: number;
  score: string;
}

interface RiskRow {
  id: string;
  risk: string;
  likelihood: string;
  impact: string;
  mitigation: string;
  owner: string;
}

interface ThinkingDayNotes {
  morning: string;
  midday: string;
  afternoon: string;
  evening: string;
}

interface TemplatesData {
  dashboard: DashboardRow[];
  cashWeeks: CashWeekRow[];
  monthlyChecklist: boolean[];
  payroll: PayrollRow[];
  candidateName: string;
  hiringScorecard: ScorecardRow[];
  delegationTaskTitle: string;
  delegation: DelegationRow[];
  onboardingRole: string;
  onboarding: OnboardingRow[];
  supplierName: string;
  supplierEval: SupplierRow[];
  risks: RiskRow[];
  thinkingDay: ThinkingDayNotes;
}

const STORAGE_KEYS: Record<BookLanguage, string> = {
  am: 'ownerManagerTemplates_et_v1',
  en: 'ownerManagerTemplates_en_v1',
};

const DEFAULT_TEMPLATES_AM: TemplatesData = {
  dashboard: [
    { metric: 'በእጅና በባንክ ያለ ጥሬ ገንዘብ (Cash on hand)', target: '500,000 ብር', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'የሽፋን ሳምንታት (Weeks of coverage)', target: '8+ ሳምንታት', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ገቢ ከዒላማ አንጻር (Revenue vs. target)', target: '100%', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ጠቅላላ የትርፍ ህዳግ % (Gross margin %)', target: '45%', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'የተጣራ ትርፍ % (Net profit %)', target: '15%', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ከ60 ቀናት በላይ ተሰብሳቢ (A/R > 60 days)', target: '<10%', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'የክምችት ዋጋ (Inventory value)', target: '300,000 ብር', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ደመወዝ ከገቢው % (Payroll % of revenue)', target: '25%', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ዋና አመልካች 1 (Top KPI 1)', target: '', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ዋና አመልካች 2 (Top KPI 2)', target: '', actual: '', status: 'በመጠባበቅ ላይ' },
    { metric: 'ዋና አመልካች 3 (Top KPI 3)', target: '', actual: '', status: 'በመጠባበቅ ላይ' },
  ],
  cashWeeks: Array.from({ length: 13 }, (_, idx) => ({
    week: idx + 1,
    opening: idx === 0 ? '500000' : '',
    cashIn: idx === 0 ? '300000' : idx === 1 ? '200000' : '',
    cashOut: idx === 0 ? '250000' : idx === 1 ? '450000' : '',
  })),
  monthlyChecklist: Array(12).fill(false),
  payroll: [
    { deadline: 'እስከ ቀጣዩ ወር 30 ቀን', obligation: 'የቅጥር ገቢ ግብር — ሰንጠረዥ «ሀ» (Employment Income Tax)', amount: '', status: 'የሚመጣ' },
    { deadline: 'እስከ ቀጣዩ ወር 30 ቀን', obligation: 'የግል ድርጅት ሠራተኞች ጡረታ (POESSA 7% + 11% = 18%)', amount: '', status: 'የሚመጣ' },
    { deadline: 'እስከ ቀጣዩ ወር 30 ቀን', obligation: 'ተጨማሪ እሴት ታክስ (VAT 15%)', amount: '', status: 'የሚመጣ' },
    { deadline: 'እስከ ቀጣዩ ወር 30 ቀን', obligation: 'ከክፍያ ቀንሶ የማስቀረት ግብር (Withholding Tax 3%)', amount: '', status: 'የሚመጣ' },
    { deadline: 'በየወሩ መጨረሻ', obligation: 'የሠራተኞች ደመወዝ ክፍያ (Payroll)', amount: '', status: 'የሚመጣ' },
    { deadline: 'ሐምሌ 1 – ጥቅምት 30', obligation: 'ዓመታዊ የንግድ ትርፍ ግብር ማሳወቂያ (Schedule C / ደረጃ «ሀ»)', amount: '', status: 'የሚመጣ' },
    { deadline: 'ሐምሌ 1 – ታኅሣሥ 30', obligation: 'ዓመታዊ የንግድ ፈቃድ እድሳት (MoTRI Business License)', amount: '', status: 'የሚመጣ' },
    { deadline: 'በየዓመቱ (ከሰኔ 30 በኋላ)', obligation: 'በውጭ ኦዲት የተረጋገጠ መግለጫ (AABE / IFRS Audit)', amount: '', status: 'የሚመጣ' },
  ],
  candidateName: '',
  hiringScorecard: [
    {
      criterion: 'አስተማማኝነት (Reliability)',
      weight: 25,
      poor: 'ብዙ ጊዜ የሚያረፍድ፣ የማይታመን',
      acceptable: 'በአጠቃላይ አስተማማኝ',
      excellent: 'ሁልጊዜ በሰዓቱ የሚገኝ፣ የሚታመን',
      score: '',
    },
    {
      criterion: 'የቴክኒክ ክህሎት (Technical skill)',
      weight: 25,
      poor: 'መሠረታዊ ክህሎቶች የሉትም',
      acceptable: 'መሥፈርቶችን ያሟላል',
      excellent: 'ባለሙያ፣ ከመሥፈርቱ በላይ',
      score: '',
    },
    {
      criterion: 'የቡድን ሥራ (Teamwork)',
      weight: 20,
      poor: 'አብሮ ለመሥራት አስቸጋሪ',
      acceptable: 'ከቡድን ጋር በጥሩ ሁኔታ ይሠራል',
      excellent: 'የቡድኑን አፈጻጸም ያሳድጋል',
      score: '',
    },
    {
      criterion: 'ታማኝነት (Honesty)',
      weight: 15,
      poor: 'ሸሸት የሚል፣ ግልጽ ያልሆነ',
      acceptable: 'በአጠቃላይ ታማኝ',
      excellent: 'ግልጽ፣ እውነተኛ',
      score: '',
    },
    {
      criterion: 'የመማር ፍጥነት (Learning speed)',
      weight: 15,
      poor: 'ለመማር ዘገምተኛ',
      acceptable: 'በተለመደው ፍጥነት ይማራል',
      excellent: 'በፍጥነት ይማራል፣ ይላመዳል',
      score: '',
    },
  ],
  delegationTaskTitle: '',
  delegation: [
    { element: 'ውጤት (Outcome)', description: 'መሳካት ያለበት ነገር (የሚለካ)', note: '' },
    {
      element: 'ደረጃ (Level)',
      description: '1–5 (በትክክል ትግበራ፣ ጥናት፣ ምክረ ሐሳብ፣ ወስኖ ማሳወቅ፣ በራስ መሥራት)',
      note: 'ደረጃ 4 — ወስነህ አሳውቀኝ',
    },
    { element: 'ወሰኖች (Boundaries)', description: 'ማድረግ የሌለባቸው ነገር', note: '' },
    { element: 'ክትትል (Check-in)', description: 'እድገቱ መቼና እንዴት እንደሚገመገም', note: '' },
    { element: 'ሀብቶች (Resources)', description: 'ለመርዳት ያሉ ግብዓቶች', note: '' },
  ],
  onboardingRole: '',
  onboarding: [
    {
      period: 'ቀናት 1–30',
      learn: 'ኩባንያው፣ እሴቶች፣ ደኅንነት፣ የጽሑፍ ውል (በ15 ቀን) እና የሥራ መሠረቶች',
      doWork: 'በቁጥጥር ሥር መሠረታዊ ተግባራት',
      demonstrate: 'የሥራ ድርሻውን መረዳት፣ የደኅንነት ተገዢነት',
    },
    {
      period: 'ቀናት 31–60 (የሙከራ ጊዜ)',
      learn: 'ጥልቅ የሥራ ክህሎቶች፣ የተሻጋሪ ሥልጠና መሠረቶች',
      doWork: 'በዋና ተግባራት ላይ ራሱን ችሎ መሥራት',
      demonstrate: 'የ60 የሥራ ቀናት ሕጋዊ የሙከራ ጊዜ ግምገማና ማረጋገጫ',
    },
    {
      period: 'ቀናት 61–90',
      learn: 'ሙሉ የሥራ ድርሻ፣ ችግር መፍታት',
      doWork: 'ሙሉ ኃላፊነት',
      demonstrate: 'ሙሉ ብቃት፣ ከባሕሉ ጋር መጣጣም መረጋገጡ',
    },
  ],
  supplierName: '',
  supplierEval: [
    { criterion: 'ጥራት (Quality)', weight: 30, score: '' },
    { criterion: 'ዋጋ (Price)', weight: 25, score: '' },
    { criterion: 'አስተማማኝነት (Reliability)', weight: 25, score: '' },
    { criterion: 'የክፍያ ውሎች (Terms)', weight: 10, score: '' },
    { criterion: 'ሥነ-ምግባር (Ethics)', weight: 10, score: '' },
  ],
  risks: [
    { id: 'r-1', risk: '', likelihood: '3', impact: '4', mitigation: '', owner: '' },
    { id: 'r-2', risk: '', likelihood: '2', impact: '4', mitigation: '', owner: '' },
    { id: 'r-3', risk: '', likelihood: '2', impact: '3', mitigation: '', owner: '' },
  ],
  thinkingDay: {
    morning: '',
    midday: '',
    afternoon: '',
    evening: '',
  },
};

const DEFAULT_TEMPLATES_EN: TemplatesData = {
  dashboard: [
    { metric: 'Cash on Hand (Bank + Till)', target: '$500,000', actual: '', status: 'Pending' },
    { metric: 'Weeks of Cash Coverage', target: '8+ weeks', actual: '', status: 'Pending' },
    { metric: 'Revenue vs. Target', target: '100%', actual: '', status: 'Pending' },
    { metric: 'Gross Margin %', target: '45%', actual: '', status: 'Pending' },
    { metric: 'Net Profit %', target: '15%', actual: '', status: 'Pending' },
    { metric: 'Receivables Over 60 Days (A/R > 60d)', target: '<10%', actual: '', status: 'Pending' },
    { metric: 'Inventory Value', target: '$300,000', actual: '', status: 'Pending' },
    { metric: 'Payroll % of Revenue', target: '25%', actual: '', status: 'Pending' },
    { metric: 'Top Operational KPI 1', target: '', actual: '', status: 'Pending' },
    { metric: 'Top Operational KPI 2', target: '', actual: '', status: 'Pending' },
    { metric: 'Top Operational KPI 3', target: '', actual: '', status: 'Pending' },
  ],
  cashWeeks: Array.from({ length: 13 }, (_, idx) => ({
    week: idx + 1,
    opening: idx === 0 ? '500000' : '',
    cashIn: idx === 0 ? '300000' : idx === 1 ? '200000' : '',
    cashOut: idx === 0 ? '250000' : idx === 1 ? '450000' : '',
  })),
  monthlyChecklist: Array(12).fill(false),
  payroll: [
    { deadline: 'Monthly (per local deadline)', obligation: 'Employee Income Tax Withholding (PAYE)', amount: '', status: 'Upcoming' },
    { deadline: 'Monthly (per local deadline)', obligation: 'Social Security & Employer Pension Contributions', amount: '', status: 'Upcoming' },
    { deadline: 'Monthly / Quarterly', obligation: 'Value Added Tax / GST / Sales Tax Filing', amount: '', status: 'Upcoming' },
    { deadline: 'Monthly (per payment rules)', obligation: 'Vendor / Contractor Withholding Tax', amount: '', status: 'Upcoming' },
    { deadline: 'Last working day / Bi-weekly', obligation: 'Employee Payroll Disbursement (ACH / SEPA / Wire)', amount: '', status: 'Upcoming' },
    { deadline: 'Quarterly / Fiscal Year-End', obligation: 'Corporate Income Tax & Estimated Installments', amount: '', status: 'Upcoming' },
    { deadline: 'Annually', obligation: 'Corporate Registration & Trade License Renewal', amount: '', status: 'Upcoming' },
    { deadline: 'Annually (post fiscal close)', obligation: 'External Audited Financial Statements (IFRS / GAAP)', amount: '', status: 'Upcoming' },
  ],
  candidateName: '',
  hiringScorecard: [
    {
      criterion: 'Reliability',
      weight: 25,
      poor: 'Often late, unpredictable follow-through',
      acceptable: 'Generally dependable',
      excellent: 'Always punctual, keeps every commitment',
      score: '',
    },
    {
      criterion: 'Technical Skill',
      weight: 25,
      poor: 'Lacks foundational job skills',
      acceptable: 'Meets core requirements',
      excellent: 'Master craftsperson, exceeds standards',
      score: '',
    },
    {
      criterion: 'Teamwork',
      weight: 20,
      poor: 'Difficult to coordinate with others',
      acceptable: 'Collaborates smoothly with crew',
      excellent: 'Elevates the entire team’s output',
      score: '',
    },
    {
      criterion: 'Honesty & Integrity',
      weight: 15,
      poor: 'Evasive or hides errors',
      acceptable: 'Generally transparent',
      excellent: 'Direct, truthful, owns mistakes early',
      score: '',
    },
    {
      criterion: 'Learning Speed',
      weight: 15,
      poor: 'Slow to grasp instructions',
      acceptable: 'Learns at standard pace',
      excellent: 'Quickly absorbs feedback and adapts',
      score: '',
    },
  ],
  delegationTaskTitle: '',
  delegation: [
    { element: 'Outcome', description: 'Exact measurable result required', note: '' },
    {
      element: 'Authority Level',
      description: '1–5 (Exact execution, Research, Recommend, Decide & Inform, Own autonomously)',
      note: 'Level 4 — Decide & inform me',
    },
    { element: 'Boundaries', description: 'Spend, policy, or decision limits not to cross', note: '' },
    { element: 'Check-in Rhythm', description: 'When and how progress will be reviewed', note: '' },
    { element: 'Resources', description: 'Budget, tools, people, and access provided', note: '' },
  ],
  onboardingRole: '',
  onboarding: [
    {
      period: 'Days 1–30',
      learn: 'Company mission, safety rules, written contract before Day 1, core basics',
      doWork: 'Execute core tasks under direct supervision',
      demonstrate: 'Clear role grasp and zero safety breaches',
    },
    {
      period: 'Days 31–60 (Probation)',
      learn: 'Deeper technical standards and cross-training basics',
      doWork: 'Operate independently on primary shift tasks',
      demonstrate: 'Pass formal 60/90-day probationary review',
    },
    {
      period: 'Days 61–90',
      learn: 'Full workflow ownership and root-cause troubleshooting',
      doWork: 'Full accountability for shift metrics',
      demonstrate: 'Sustained productivity and cultural alignment',
    },
  ],
  supplierName: '',
  supplierEval: [
    { criterion: 'Quality', weight: 30, score: '' },
    { criterion: 'Price', weight: 25, score: '' },
    { criterion: 'Reliability', weight: 25, score: '' },
    { criterion: 'Payment Terms', weight: 10, score: '' },
    { criterion: 'Ethics & Compliance', weight: 10, score: '' },
  ],
  risks: [
    { id: 'r-1', risk: '', likelihood: '3', impact: '4', mitigation: '', owner: '' },
    { id: 'r-2', risk: '', likelihood: '2', impact: '4', mitigation: '', owner: '' },
    { id: 'r-3', risk: '', likelihood: '2', impact: '3', mitigation: '', owner: '' },
  ],
  thinkingDay: {
    morning: '',
    midday: '',
    afternoon: '',
    evening: '',
  },
};

const MONTHLY_CHECKLIST_AM = [
  'የትርፍና ኪሳራ መግለጫውን (P&L) ከበጀትና ካለፈው ወር ጋር ገምግም',
  'የገንዘብ ፍሰት መግለጫውን (Cash flow statement) ገምግም',
  'የሀብትና ዕዳ መግለጫውን (Balance sheet) ገምግም',
  'ቁልፍ የፋይናንስ ጥምርታዎችን (ratios) አስላ',
  'ቁልፍ የአፈጻጸም አመልካቾችን (KPIs) ገምግም',
  'የተሰብሳቢ ሂሳቦች እርጅናን (A/R aging) ገምግም',
  'የሚከፈሉ ሂሳቦች መርሐ ግብርን (A/P schedule) ገምግም',
  'የክምችት (Inventory) ደረጃዎችን ገምግም',
  'የደመወዝ ወጪዎችን (Payroll costs) ገምግም',
  'የግብር ግዴታዎችን (Tax obligations) ገምግም',
  'እርምጃዎችንና ባለቤቶችን ለይ',
  'የክትትል ቀጠሮ ያዝ',
];

const MONTHLY_CHECKLIST_EN = [
  'Review P&L statement against monthly budget and prior month',
  'Review Statement of Cash Flows and closing bank balances',
  'Review Balance Sheet (assets, payables, debt, equity)',
  'Calculate key financial ratios (gross margin, current ratio, DSO)',
  'Review top operational KPIs against weekly targets',
  'Audit Accounts Receivable (A/R) aging over 30 / 60 days',
  'Review Accounts Payable (A/P) schedule and vendor terms',
  'Verify physical inventory counts and slow-moving stock',
  'Review payroll costs as % of total monthly revenue',
  'Confirm tax & statutory filings (PAYE, Social Security/Pension, VAT/GST, Withholding)',
  'Assign next-month corrective actions with named owners',
  'Lock in next month’s financial review date on the calendar',
];

function getDefaultTemplates(lang: BookLanguage): TemplatesData {
  return lang === 'en' ? DEFAULT_TEMPLATES_EN : DEFAULT_TEMPLATES_AM;
}

function loadTemplates(lang: BookLanguage): TemplatesData {
  const defaults = getDefaultTemplates(lang);
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[lang]);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
        .join(','),
    )
    .join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function numVal(str: string): number {
  const cleaned = Number(String(str).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(cleaned) ? cleaned : 0;
}

function formatMoney(n: number, language: BookLanguage): string {
  const abs = Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (language === 'en') {
    return n < 0 ? `−$${abs}` : `$${abs}`;
  }
  return n < 0 ? `−${abs} ብር` : `${abs} ብር`;
}

export function AppendicesView({
  language,
  initialAppendixId,
  onOpenChapter,
}: AppendicesViewProps) {
  const { appendices } = getBookData(language);
  const isEn = language === 'en';
  const monthlyItems = isEn ? MONTHLY_CHECKLIST_EN : MONTHLY_CHECKLIST_AM;
  const defaults = getDefaultTemplates(language);

  const [selectedId, setSelectedId] = useState<string>(initialAppendixId || 'app-a');
  const [stored, setStored] = useState<{ lang: BookLanguage; templates: TemplatesData }>(() => ({
    lang: language,
    templates: loadTemplates(language),
  }));

  useEffect(() => {
    if (initialAppendixId) setSelectedId(initialAppendixId);
  }, [initialAppendixId]);

  useEffect(() => {
    setStored({ lang: language, templates: loadTemplates(language) });
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS[stored.lang], JSON.stringify(stored.templates));
    } catch {
      // ignore storage failure
    }
  }, [stored]);

  const data = stored.lang === language ? stored.templates : loadTemplates(language);

  const setData = (updater: TemplatesData | ((prev: TemplatesData) => TemplatesData)) => {
    setStored((prev) => {
      const base = prev.lang === language ? prev.templates : loadTemplates(language);
      const next = typeof updater === 'function' ? updater(base) : updater;
      return { lang: language, templates: next };
    });
  };

  const activeInfo = appendices.find((a) => a.id === selectedId) ?? appendices[0];

  const computedCashWeeks = data.cashWeeks.reduce<
    Array<{ week: number; opening: number; cashIn: number; cashOut: number; net: number; closing: number }>
  >((acc, row, idx) => {
    const opening =
      idx === 0
        ? numVal(row.opening)
        : row.opening.trim() !== ''
          ? numVal(row.opening)
          : acc[idx - 1].closing;
    const cashIn = numVal(row.cashIn);
    const cashOut = numVal(row.cashOut);
    const net = cashIn - cashOut;
    const closing = opening + net;
    acc.push({ week: row.week, opening, cashIn, cashOut, net, closing });
    return acc;
  }, []);

  const hiringTotal = data.hiringScorecard.reduce((sum, row) => {
    const s = Number(row.score);
    return sum + (Number.isFinite(s) && s > 0 ? (s * row.weight) / 100 : 0);
  }, 0);
  const hiringRatedCount = data.hiringScorecard.filter((r) => Number(r.score) > 0).length;

  const supplierTotal = data.supplierEval.reduce((sum, row) => {
    const s = Number(row.score);
    return sum + (Number.isFinite(s) && s > 0 ? (s * row.weight) / 100 : 0);
  }, 0);
  const supplierRatedCount = data.supplierEval.filter((r) => Number(r.score) > 0).length;

  const handleResetActive = () => {
    setData((prev) => {
      switch (selectedId) {
        case 'app-a':
          return { ...prev, dashboard: defaults.dashboard };
        case 'app-b':
          return { ...prev, cashWeeks: defaults.cashWeeks };
        case 'app-c':
          return { ...prev, monthlyChecklist: defaults.monthlyChecklist };
        case 'app-d':
          return { ...prev, payroll: defaults.payroll };
        case 'app-e':
          return {
            ...prev,
            candidateName: '',
            hiringScorecard: defaults.hiringScorecard,
          };
        case 'app-f':
          return {
            ...prev,
            delegationTaskTitle: '',
            delegation: defaults.delegation,
          };
        case 'app-g':
          return {
            ...prev,
            onboardingRole: '',
            onboarding: defaults.onboarding,
          };
        case 'app-h':
          return {
            ...prev,
            supplierName: '',
            supplierEval: defaults.supplierEval,
          };
        case 'app-i':
          return { ...prev, risks: defaults.risks };
        case 'app-j':
          return { ...prev, thinkingDay: defaults.thinkingDay };
        default:
          return prev;
      }
    });
  };

  const handleExportActive = () => {
    switch (selectedId) {
      case 'app-a':
        downloadCsv('appendix-a-weekly-dashboard.csv', [
          isEn ? ['Metric', 'Target', 'Actual', 'Status'] : ['መለኪያ', 'ዒላማ', 'ተጨባጭ', 'ሁኔታ'],
          ...data.dashboard.map((r) => [r.metric, r.target, r.actual, r.status]),
        ]);
        break;
      case 'app-b':
        downloadCsv('appendix-b-13-week-cash-flow.csv', [
          isEn
            ? ['Week', 'Opening Cash', 'Cash In', 'Cash Out', 'Net Flow', 'Closing Cash']
            : ['ሳምንት', 'መክፈቻ ጥሬ ገንዘብ', 'ገቢ ጥሬ ገንዘብ', 'ወጪ ጥሬ ገንዘብ', 'የተጣራ ፍሰት', 'መዝጊያ ጥሬ ገንዘብ'],
          ...computedCashWeeks.map((w) => [
            String(w.week),
            String(w.opening),
            String(w.cashIn),
            String(w.cashOut),
            String(w.net),
            String(w.closing),
          ]),
        ]);
        break;
      case 'app-c':
        downloadCsv('appendix-c-monthly-review.csv', [
          isEn ? ['Check Item', 'Completed'] : ['ተግባር', 'ተፈጽሟል'],
          ...monthlyItems.map((item, i) => [
            item,
            data.monthlyChecklist[i] ? (isEn ? 'Yes' : 'አዎ') : (isEn ? 'No' : 'አይ'),
          ]),
        ]);
        break;
      case 'app-d':
        downloadCsv('appendix-d-payroll-calendar.csv', [
          isEn ? ['Deadline', 'Obligation', 'Amount', 'Status'] : ['ቀነ-ገደብ', 'ግዴታ', 'መጠን', 'ሁኔታ'],
          ...data.payroll.map((r) => [r.deadline, r.obligation, r.amount, r.status]),
        ]);
        break;
      case 'app-e':
        downloadCsv('appendix-e-hiring-scorecard.csv', [
          [isEn ? 'Candidate' : 'እጩ', data.candidateName || (isEn ? 'Unnamed' : 'ያልተሰየመ')],
          isEn
            ? ['Criterion', 'Weight %', 'Score (1-5)', 'Weighted Score']
            : ['መሥፈርት', 'ክብደት %', 'ነጥብ (1-5)', 'ክብደታዊ ውጤት'],
          ...data.hiringScorecard.map((r) => [
            r.criterion,
            String(r.weight),
            r.score,
            ((Number(r.score) || 0) * r.weight / 100).toFixed(2),
          ]),
          [isEn ? 'Total' : 'ድምር', '100', '', hiringTotal.toFixed(2)],
        ]);
        break;
      case 'app-f':
        downloadCsv('appendix-f-delegation-brief.csv', [
          [isEn ? 'Task' : 'ተግባር', data.delegationTaskTitle || (isEn ? 'Untitled' : 'ያልተሰየመ')],
          isEn ? ['Element', 'Description', 'Written Note'] : ['ክፍል', 'መግለጫ', 'የጽሑፍ ማስታወሻ'],
          ...data.delegation.map((r) => [r.element, r.description, r.note]),
        ]);
        break;
      case 'app-g':
        downloadCsv('appendix-g-onboarding-plan.csv', [
          [isEn ? 'Role' : 'የሥራ ድርሻ', data.onboardingRole || (isEn ? 'General Role' : 'ጠቅላላ ድርሻ')],
          isEn ? ['Period', 'Learn', 'Do', 'Demonstrate'] : ['ጊዜ', 'መማር', 'መሥራት', 'ማሳየት'],
          ...data.onboarding.map((r) => [r.period, r.learn, r.doWork, r.demonstrate]),
        ]);
        break;
      case 'app-h':
        downloadCsv('appendix-h-supplier-evaluation.csv', [
          [isEn ? 'Supplier' : 'አቅራቢ', data.supplierName || (isEn ? 'Unnamed' : 'ያልተሰየመ')],
          isEn
            ? ['Criterion', 'Weight %', 'Score (1-5)', 'Weighted Score']
            : ['መሥፈርት', 'ክብደት %', 'ነጥብ (1-5)', 'ክብደታዊ ውጤት'],
          ...data.supplierEval.map((r) => [
            r.criterion,
            String(r.weight),
            r.score,
            ((Number(r.score) || 0) * r.weight / 100).toFixed(2),
          ]),
          [isEn ? 'Total' : 'ድምር', '100%', '', supplierTotal.toFixed(2)],
        ]);
        break;
      case 'app-i':
        downloadCsv('appendix-i-risk-register.csv', [
          isEn
            ? ['Risk', 'Likelihood (1-5)', 'Impact (1-5)', 'Risk Score', 'Mitigation', 'Owner']
            : ['ሥጋት', 'የመከሰት ዕድል (1-5)', 'ተጽዕኖ (1-5)', 'የሥጋት ነጥብ', 'መቀነሻ እርምጃ', 'ባለቤት'],
          ...data.risks.map((r) => [
            r.risk,
            r.likelihood,
            r.impact,
            String((Number(r.likelihood) || 0) * (Number(r.impact) || 0)),
            r.mitigation,
            r.owner,
          ]),
        ]);
        break;
      case 'app-j':
        downloadCsv('appendix-j-thinking-day.csv', [
          isEn ? ['Session', 'Notes'] : ['ክፍለ ጊዜ', 'ማስታወሻ'],
          [isEn ? 'Morning: Reflection' : 'ጠዋት፦ ማሰላሰል', data.thinkingDay.morning],
          [isEn ? 'Midday: Vision' : 'ቀትር፦ ራዕይ', data.thinkingDay.midday],
          [isEn ? 'Afternoon: Planning' : 'ከሰዓት፦ ዕቅድ', data.thinkingDay.afternoon],
          [isEn ? 'Evening: Commit' : 'ምሽት፦ ቃል መግባት', data.thinkingDay.evening],
        ]);
        break;
    }
  };

  const dashboardStatusOptions = isEn
    ? ['Pending', 'On Track', 'Needs Attention', 'Action Required']
    : ['በመጠባበቅ ላይ', 'በትክክለኛው መስመር ላይ', 'ክትትል ያስፈልጋል', 'እርምጃ ያስፈልጋል'];

  const payrollStatusOptions = isEn
    ? ['Upcoming', 'Prepared', 'Paid & Filed']
    : ['የሚመጣ', 'ተዘጋጅቷል', 'ተከፍሏልና ቀርቧል'];

  const thinkingDaySessions = isEn
    ? [
        {
          key: 'morning' as const,
          title: 'Morning: Reflection',
          prompt: 'What went well this quarter? What slipped? What hard lesson did we pay for?',
        },
        {
          key: 'midday' as const,
          title: 'Midday: Vision',
          prompt:
            'Where does this business need to stand in 3 years? What must evolve, and what must we stop doing?',
        },
        {
          key: 'afternoon' as const,
          title: 'Afternoon: Planning',
          prompt:
            'What are the top 3 priorities next quarter? What will I delegate, measure differently, or study?',
        },
        {
          key: 'evening' as const,
          title: 'Evening: Commit',
          prompt:
            'Write the one-page quarterly plan, block calendar dates for execution, and share your commitments aloud.',
        },
      ]
    : [
        {
          key: 'morning' as const,
          title: 'ጠዋት፦ ማሰላሰል (Reflection)',
          prompt: 'በዚህ ሩብ ዓመት ምን ጥሩ ሄደ? ምን መጥፎ ሄደ? ምን ተማርኩ?',
        },
        {
          key: 'midday' as const,
          title: 'ቀትር፦ ራዕይ (Vision)',
          prompt:
            'ንግዱ በ3 ዓመት ውስጥ ወዴት እየሄደ ነው? እዚያ ለመድረስ ምን መለወጥ አለበት? ምን መቆም አለበት?',
        },
        {
          key: 'afternoon' as const,
          title: 'ከሰዓት፦ ዕቅድ (Planning)',
          prompt:
            'ለሚቀጥለው ሩብ ዓመት ዋነኞቹ 3 ቅድሚያ የሚሰጣቸው ጉዳዮች ምንድን ናቸው? ምን በተለየ መንገድ አደርጋለሁ? ምን ውክልና እሰጣለሁ? ምን እማራለሁ?',
        },
        {
          key: 'evening' as const,
          title: 'ምሽት፦ ቃል መግባት (Commit)',
          prompt:
            'ለሩብ ዓመቱ ባለ አንድ ገጽ ዕቅድ ይጻፉ። ቁልፍ ተግባራትን መርሐ ግብር ይያዙላቸው። ስለ ቃል ኪዳኖችዎ ለአንድ ሰው ይናገሩ።',
        },
      ];

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 sm:py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="no-print lg:col-span-3">
          <div className="border-b border-[#DCE1E7] pb-3 mb-3 dark:border-[#27313D]">
            <p className="text-xs font-semibold text-[#5A6775] dark:text-[#8E9BA8]">
              {isEn ? 'Appendices A–J' : 'አባሪዎች ሀ–በ (A–J)'}
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#182026] dark:text-[#E6ECF2]">
              {isEn ? 'Working Templates' : 'የሥራ ቅጾች'}
            </h2>
          </div>

          <div className="space-y-1">
            {appendices.map((app) => {
              const active = app.id === selectedId;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedId(app.id)}
                  className={`flex w-full items-baseline gap-2.5 rounded px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E9EEF7] font-semibold text-[#1E3A8A] dark:bg-[#1C2838] dark:text-[#93C5FD]'
                      : 'text-[#374151] hover:bg-[#EEF1F4] dark:text-[#B8C4D0] dark:hover:bg-[#181F27]'
                  }`}
                >
                  <span className="text-[11px] shrink-0 text-[#5A6775] dark:text-[#8E9BA8]">
                    {app.letter}.
                  </span>
                  <span className="truncate">{app.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="lg:col-span-9">
          <header className="border-b border-[#DCE1E7] pb-5 dark:border-[#27313D]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">
                {isEn
                  ? `Interactive Template · Linked to Chapter ${activeInfo.relatedChapter}`
                  : `ተግባራዊ ቅጽ · ከምዕራፍ ${activeInfo.relatedChapter} ጋር የተያያዘ`}
              </div>
              <button
                type="button"
                onClick={() => onOpenChapter(activeInfo.relatedChapter)}
                className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline dark:text-[#93C5FD] cursor-pointer"
              >
                <span>
                  {isEn
                    ? `Open Chapter ${activeInfo.relatedChapter}`
                    : `ምዕራፍ ${activeInfo.relatedChapter}ን ክፈት`}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-[#182026] sm:text-3xl dark:text-[#E6ECF2]">
              {activeInfo.title}
            </h1>
            <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9AA8B4]">
              {activeInfo.summary}
            </p>

            <div className="no-print mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportActive}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isEn ? 'Download CSV' : 'CSV አውርድ'}</span>
              </button>
              <button
                type="button"
                onClick={handleResetActive}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B5563] hover:text-[#182026] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isEn ? 'Reset Template' : 'ቅጹን ዳግም አስጀምር'}</span>
              </button>
            </div>
          </header>

          <div className="mt-6">
            {selectedId === 'app-a' ? (
              <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Metric' : 'መለኪያ (Metric)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Target' : 'ዒላማ (Target)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Actual' : 'ተጨባጭ (Actual)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Status' : 'ሁኔታ (Status)'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                    {data.dashboard.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5">
                          <input
                            type="text"
                            value={row.metric}
                            onChange={(e) => {
                              const next = [...data.dashboard];
                              next[idx] = { ...row, metric: e.target.value };
                              setData({ ...data, dashboard: next });
                            }}
                            className="w-full bg-transparent font-medium text-[#182026] focus:outline-none dark:text-[#E6ECF2]"
                          />
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            type="text"
                            value={row.target}
                            placeholder={isEn ? 'Enter target' : 'ዒላማ ያስገቡ'}
                            onChange={(e) => {
                              const next = [...data.dashboard];
                              next[idx] = { ...row, target: e.target.value };
                              setData({ ...data, dashboard: next });
                            }}
                            className="w-full bg-transparent font-mono text-xs text-[#26313C] tabular-nums focus:outline-none dark:text-[#CFD8E3]"
                          />
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            type="text"
                            value={row.actual}
                            placeholder={isEn ? 'Enter actual' : 'ተጨባጭ ያስገቡ'}
                            onChange={(e) => {
                              const next = [...data.dashboard];
                              next[idx] = { ...row, actual: e.target.value };
                              setData({ ...data, dashboard: next });
                            }}
                            className="w-full rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs tabular-nums text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                          />
                        </td>
                        <td className="px-4 py-2.5">
                          <select
                            value={row.status}
                            onChange={(e) => {
                              const next = [...data.dashboard];
                              next[idx] = { ...row, status: e.target.value };
                              setData({ ...data, dashboard: next });
                            }}
                            className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                          >
                            {dashboardStatusOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {selectedId === 'app-b' ? (
              <div className="space-y-4">
                <p className="text-xs text-[#5A6775] dark:text-[#8E9BA8]">
                  {isEn
                    ? 'Enter your opening cash for Week 1 plus projected Cash In and Cash Out for each week. Net Flow and Closing Cash update automatically.'
                    : 'ለሳምንት 1 የመክፈቻ ጥሬ ገንዘብ እንዲሁም ለእያንዳንዱ ሳምንት ገቢና ወጪ ጥሬ ገንዘብ ያስገቡ። የተጣራ ፍሰት (Net Flow) እና መዝጊያ ጥሬ ገንዘብ (Closing Cash) በራስ-ሰር ይሰላሉ።'}
                </p>
                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Week' : 'ሳምንት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Opening' : 'መክፈቻ (Opening)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Cash In' : 'ገቢ (Cash In)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Cash Out' : 'ወጪ (Cash Out)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Net Flow' : 'የተጣራ ፍሰት (Net)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Closing' : 'መዝጊያ (Closing)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.cashWeeks.map((row, idx) => {
                        const calc = computedCashWeeks[idx];
                        return (
                          <tr key={row.week}>
                            <td className="px-4 py-2 font-mono text-xs font-semibold tabular-nums">
                              {isEn ? `Week ${row.week}` : `ሳምንት ${row.week}`}
                            </td>
                            <td className="px-4 py-2">
                              {idx === 0 ? (
                                <input
                                  type="text"
                                  value={row.opening}
                                  onChange={(e) => {
                                    const next = [...data.cashWeeks];
                                    next[idx] = { ...row, opening: e.target.value };
                                    setData({ ...data, cashWeeks: next });
                                  }}
                                  className="w-28 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs tabular-nums text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                                />
                              ) : (
                                <span className="font-mono text-xs text-[#5A6775] tabular-nums dark:text-[#9AA8B4]">
                                  {formatMoney(calc.opening, language)}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2">
                              <input
                                type="text"
                                value={row.cashIn}
                                placeholder="0"
                                onChange={(e) => {
                                  const next = [...data.cashWeeks];
                                  next[idx] = { ...row, cashIn: e.target.value };
                                  setData({ ...data, cashWeeks: next });
                                }}
                                className="w-28 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs tabular-nums text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              />
                            </td>
                            <td className="px-4 py-2">
                              <input
                                type="text"
                                value={row.cashOut}
                                placeholder="0"
                                onChange={(e) => {
                                  const next = [...data.cashWeeks];
                                  next[idx] = { ...row, cashOut: e.target.value };
                                  setData({ ...data, cashWeeks: next });
                                }}
                                className="w-28 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs tabular-nums text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              />
                            </td>
                            <td
                              className={`px-4 py-2 font-mono text-xs font-medium tabular-nums ${
                                calc.net < 0
                                  ? 'text-[#991B1B] dark:text-[#FCA5A5]'
                                  : 'text-[#14532D] dark:text-[#86EFAC]'
                              }`}
                            >
                              {calc.net > 0
                                ? `+${formatMoney(calc.net, language)}`
                                : formatMoney(calc.net, language)}
                            </td>
                            <td
                              className={`px-4 py-2 font-mono text-xs font-semibold tabular-nums ${
                                calc.closing < 0
                                  ? 'text-[#991B1B] dark:text-[#FCA5A5]'
                                  : 'text-[#182026] dark:text-[#E6ECF2]'
                              }`}
                            >
                              {formatMoney(calc.closing, language)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {selectedId === 'app-c' ? (
              <div className="rounded-md border border-[#DCE1E7] bg-white p-6 dark:border-[#27313D] dark:bg-[#181F27]">
                <div className="mb-4 flex items-center justify-between border-b border-[#ECEFF3] pb-3 dark:border-[#232C36]">
                  <span className="text-sm font-semibold text-[#182026] dark:text-[#E6ECF2]">
                    {isEn ? 'Monthly Financial Review Steps' : 'ወርሃዊ የፋይናንስ ግምገማ እርምጃዎች'}
                  </span>
                  <span className="font-mono text-xs text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
                    {data.monthlyChecklist.filter(Boolean).length} / 12{' '}
                    {isEn ? 'Completed' : 'ተፈጽሟል'}
                  </span>
                </div>
                <ul className="divide-y divide-[#F1F3F5] dark:divide-[#232C36]">
                  {monthlyItems.map((item, idx) => (
                    <li key={idx} className="py-3">
                      <label className="flex cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={Boolean(data.monthlyChecklist[idx])}
                          onChange={() => {
                            const next = [...data.monthlyChecklist];
                            next[idx] = !next[idx];
                            setData({ ...data, monthlyChecklist: next });
                          }}
                          className="h-4 w-4 rounded accent-[#14532D] cursor-pointer"
                        />
                        <span
                          className={`text-sm ${
                            data.monthlyChecklist[idx]
                              ? 'line-through text-[#6B7280] dark:text-[#7A8896]'
                              : 'text-[#182026] dark:text-[#E6ECF2]'
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {selectedId === 'app-d' ? (
              <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Deadline' : 'ቀነ-ገደብ'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Obligation' : 'ግዴታ'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Amount' : 'መጠን'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                        {isEn ? 'Status' : 'ሁኔታ'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                    {data.payroll.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-mono text-xs font-semibold tabular-nums">
                          {row.deadline}
                        </td>
                        <td className="px-4 py-2.5 text-[#182026] dark:text-[#E6ECF2]">
                          {row.obligation}
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            type="text"
                            value={row.amount}
                            placeholder={isEn ? '$0.00' : '0.00 ብር'}
                            onChange={(e) => {
                              const next = [...data.payroll];
                              next[idx] = { ...row, amount: e.target.value };
                              setData({ ...data, payroll: next });
                            }}
                            className="w-32 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs tabular-nums text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                          />
                        </td>
                        <td className="px-4 py-2.5">
                          <select
                            value={row.status}
                            onChange={(e) => {
                              const next = [...data.payroll];
                              next[idx] = { ...row, status: e.target.value };
                              setData({ ...data, payroll: next });
                            }}
                            className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                          >
                            {payrollStatusOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {selectedId === 'app-e' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#DCE1E7] bg-white p-4 dark:border-[#27313D] dark:bg-[#181F27]">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="candidate-name"
                      className="text-xs font-semibold text-[#5A6775] dark:text-[#8E9BA8]"
                    >
                      {isEn ? 'Candidate' : 'እጩ'}
                    </label>
                    <input
                      id="candidate-name"
                      type="text"
                      value={data.candidateName}
                      placeholder={isEn ? 'Full name & role...' : 'ሙሉ ስምና የሥራ ድርሻ...'}
                      onChange={(e) => setData({ ...data, candidateName: e.target.value })}
                      className="border-b border-[#DCE1E7] bg-transparent px-1 py-1 text-sm text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:text-[#E6ECF2]"
                    />
                  </div>
                  <div className="font-mono text-sm font-semibold tabular-nums">
                    {isEn ? 'Weighted Score:' : 'ክብደታዊ ውጤት፦'} {hiringTotal.toFixed(2)} / 5.00{' '}
                    <span
                      className={
                        hiringRatedCount < 5
                          ? 'text-[#5A6775] dark:text-[#8E9BA8]'
                          : hiringTotal >= 3.5
                            ? 'text-[#14532D] dark:text-[#6EE7B7]'
                            : 'text-[#991B1B] dark:text-[#FCA5A5]'
                      }
                    >
                      ·{' '}
                      {hiringRatedCount < 5
                        ? isEn
                          ? 'Rate all 5 criteria'
                          : 'ሁሉንም 5 መሥፈርቶች ይመዝኑ'
                        : hiringTotal >= 3.5
                          ? isEn
                            ? 'Above 3.5 threshold (Recommend Hire)'
                            : 'ከ3.5 ገደብ በላይ (ለቅጥር ይመከራል)'
                          : isEn
                            ? 'Below 3.5 threshold (Do Not Hire)'
                            : 'ከ3.5 ገደብ በታች (አይቀጠር)'}
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Criterion' : 'መሥፈርት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Weight' : 'ክብደት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? '1 (Poor)' : '1 (ደካማ)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? '3 (Acceptable)' : '3 (ተቀባይነት ያለው)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? '5 (Excellent)' : '5 (እጅግ በጣም ጥሩ)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Score (1–5)' : 'ነጥብ (1–5)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.hiringScorecard.map((row, idx) => (
                        <tr key={row.criterion}>
                          <td className="px-4 py-2.5 font-medium text-[#182026] dark:text-[#E6ECF2]">
                            {row.criterion}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                            {row.weight}%
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#5A6775] dark:text-[#9AA8B4]">
                            {row.poor}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#5A6775] dark:text-[#9AA8B4]">
                            {row.acceptable}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#5A6775] dark:text-[#9AA8B4]">
                            {row.excellent}
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              value={row.score}
                              onChange={(e) => {
                                const next = [...data.hiringScorecard];
                                next[idx] = { ...row, score: e.target.value };
                                setData({ ...data, hiringScorecard: next });
                              }}
                              className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                            >
                              <option value="">{isEn ? 'Select' : 'ይምረጡ'}</option>
                              <option value="1">1</option>
                              <option value="2">2</option>
                              <option value="3">3</option>
                              <option value="4">4</option>
                              <option value="5">5</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs font-medium text-[#4B5563] dark:text-[#9AA8B4]">
                  {isEn
                    ? 'Threshold: Hire only if the total weighted score is 3.5 or higher.'
                    : 'ገደብ፦ ጠቅላላ ውጤቱ 3.5 ወይም ከዚያ በላይ ከሆነ ብቻ ይቅጠሩ።'}
                </p>
              </div>
            ) : null}

            {selectedId === 'app-f' ? (
              <div className="space-y-4">
                <div className="rounded-md border border-[#DCE1E7] bg-white p-4 dark:border-[#27313D] dark:bg-[#181F27]">
                  <label
                    htmlFor="delegation-title"
                    className="block text-xs font-semibold text-[#5A6775] dark:text-[#8E9BA8]"
                  >
                    {isEn ? 'Delegated Responsibility & Owner' : 'ውክልና የተሰጠው ኃላፊነትና ባለቤት'}
                  </label>
                  <input
                    id="delegation-title"
                    type="text"
                    value={data.delegationTaskTitle}
                    placeholder={
                      isEn
                        ? 'e.g., Weekly cash reconciliation — delegated to Finance Lead'
                        : 'ለምሳሌ፦ ሳምንታዊ የጥሬ ገንዘብ ማመሳከሪያ — ለፋይናንስ ኃላፊ ተወክሏል'
                    }
                    onChange={(e) => setData({ ...data, delegationTaskTitle: e.target.value })}
                    className="mt-1.5 w-full border-b border-[#DCE1E7] bg-transparent py-1 text-sm text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:text-[#E6ECF2]"
                  />
                </div>
                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Element' : 'ክፍል'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Description' : 'መግለጫ'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Written Note' : 'የጽሑፍ ማስታወሻ'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.delegation.map((row, idx) => (
                        <tr key={row.element}>
                          <td className="px-4 py-3 font-medium text-[#182026] dark:text-[#E6ECF2]">
                            {row.element}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#5A6775] dark:text-[#9AA8B4]">
                            {row.description}
                          </td>
                          <td className="px-4 py-3">
                            <textarea
                              rows={2}
                              value={row.note}
                              placeholder={isEn ? 'Write agreement...' : 'ቃል ኪዳኑን ይጻፉ...'}
                              onChange={(e) => {
                                const next = [...data.delegation];
                                next[idx] = { ...row, note: e.target.value };
                                setData({ ...data, delegation: next });
                              }}
                              className="w-full min-w-[240px] rounded border border-[#E6EAEF] bg-[#F8F9FA] p-2 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {selectedId === 'app-g' ? (
              <div className="space-y-4">
                <div className="rounded-md border border-[#DCE1E7] bg-white p-4 dark:border-[#27313D] dark:bg-[#181F27]">
                  <label
                    htmlFor="onboarding-role"
                    className="block text-xs font-semibold text-[#5A6775] dark:text-[#8E9BA8]"
                  >
                    {isEn ? 'Role & New Hire Name' : 'የሥራ ድርሻና የአዲስ ሠራተኛ ስም'}
                  </label>
                  <input
                    id="onboarding-role"
                    type="text"
                    value={data.onboardingRole}
                    placeholder={
                      isEn
                        ? 'e.g., Shift Team Lead — Production Line B'
                        : 'ለምሳሌ፦ የፈረቃ ቡድን መሪ — የምርት መስመር ለ'
                    }
                    onChange={(e) => setData({ ...data, onboardingRole: e.target.value })}
                    className="mt-1.5 w-full border-b border-[#DCE1E7] bg-transparent py-1 text-sm text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:text-[#E6ECF2]"
                  />
                </div>
                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Period' : 'ጊዜ'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Learn' : 'መማር (Learn)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Do' : 'መሥራት (Do)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Demonstrate' : 'ማሳየት (Demonstrate)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.onboarding.map((row, idx) => (
                        <tr key={row.period}>
                          <td className="px-4 py-3 font-mono text-xs font-semibold whitespace-nowrap">
                            {row.period}
                          </td>
                          <td className="px-4 py-3">
                            <textarea
                              rows={3}
                              value={row.learn}
                              onChange={(e) => {
                                const next = [...data.onboarding];
                                next[idx] = { ...row, learn: e.target.value };
                                setData({ ...data, onboarding: next });
                              }}
                              className="w-full rounded border border-[#E6EAEF] bg-[#F8F9FA] p-2 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <textarea
                              rows={3}
                              value={row.doWork}
                              onChange={(e) => {
                                const next = [...data.onboarding];
                                next[idx] = { ...row, doWork: e.target.value };
                                setData({ ...data, onboarding: next });
                              }}
                              className="w-full rounded border border-[#E6EAEF] bg-[#F8F9FA] p-2 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <textarea
                              rows={3}
                              value={row.demonstrate}
                              onChange={(e) => {
                                const next = [...data.onboarding];
                                next[idx] = { ...row, demonstrate: e.target.value };
                                setData({ ...data, onboarding: next });
                              }}
                              className="w-full rounded border border-[#E6EAEF] bg-[#F8F9FA] p-2 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {selectedId === 'app-h' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#DCE1E7] bg-white p-4 dark:border-[#27313D] dark:bg-[#181F27]">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="supplier-name"
                      className="text-xs font-semibold text-[#5A6775] dark:text-[#8E9BA8]"
                    >
                      {isEn ? 'Supplier' : 'አቅራቢ'}
                    </label>
                    <input
                      id="supplier-name"
                      type="text"
                      value={data.supplierName}
                      placeholder={isEn ? 'Supplier company name...' : 'የአቅራቢ ኩባንያ ስም...'}
                      onChange={(e) => setData({ ...data, supplierName: e.target.value })}
                      className="border-b border-[#DCE1E7] bg-transparent px-1 py-1 text-sm text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:text-[#E6ECF2]"
                    />
                  </div>
                  <div className="font-mono text-sm font-semibold tabular-nums text-[#182026] dark:text-[#E6ECF2]">
                    {isEn ? 'Total Weighted Score:' : 'ጠቅላላ ክብደታዊ ውጤት፦'}{' '}
                    {supplierRatedCount > 0 ? supplierTotal.toFixed(2) : '0.00'} / 5.00
                  </div>
                </div>

                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Criterion' : 'መሥፈርት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Weight' : 'ክብደት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Score (1–5)' : 'ነጥብ (1–5)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Weighted Score' : 'ክብደታዊ ውጤት'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.supplierEval.map((row, idx) => {
                        const weighted = ((Number(row.score) || 0) * row.weight) / 100;
                        return (
                          <tr key={row.criterion}>
                            <td className="px-4 py-2.5 font-medium text-[#182026] dark:text-[#E6ECF2]">
                              {row.criterion}
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                              {row.weight}%
                            </td>
                            <td className="px-4 py-2.5">
                              <select
                                value={row.score}
                                onChange={(e) => {
                                  const next = [...data.supplierEval];
                                  next[idx] = { ...row, score: e.target.value };
                                  setData({ ...data, supplierEval: next });
                                }}
                                className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              >
                                <option value="">{isEn ? 'Select' : 'ይምረጡ'}</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                              </select>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                              {row.score ? weighted.toFixed(2) : '—'}
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-[#F8F9FA] font-semibold dark:bg-[#181F27]">
                        <td className="px-4 py-2.5">{isEn ? 'Total' : 'ድምር'}</td>
                        <td className="px-4 py-2.5 font-mono text-xs tabular-nums">100%</td>
                        <td className="px-4 py-2.5" />
                        <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                          {supplierTotal.toFixed(2)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {selectedId === 'app-i' ? (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-md border border-[#DCE1E7] dark:border-[#27313D]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE1E7] bg-[#F1F3F5] dark:border-[#27313D] dark:bg-[#181F27]">
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Risk' : 'ሥጋት (Risk)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Likelihood (1–5)' : 'ዕድል (1–5)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Impact (1–5)' : 'ተጽዕኖ (1–5)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Risk Score' : 'የሥጋት ነጥብ'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Mitigation' : 'መቀነሻ እርምጃ'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#4B5563] dark:text-[#9AA8B4]">
                          {isEn ? 'Owner' : 'ባለቤት'}
                        </th>
                        <th className="no-print px-3 py-3" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAEF] bg-white dark:divide-[#232C36] dark:bg-[#11161C]">
                      {data.risks.map((row, idx) => {
                        const score =
                          (Number(row.likelihood) || 0) * (Number(row.impact) || 0);
                        return (
                          <tr key={row.id}>
                            <td className="px-3 py-2.5">
                              <input
                                type="text"
                                value={row.risk}
                                placeholder={isEn ? 'Describe risk...' : 'ሥጋቱን ይግለጹ...'}
                                onChange={(e) => {
                                  const next = [...data.risks];
                                  next[idx] = { ...row, risk: e.target.value };
                                  setData({ ...data, risks: next });
                                }}
                                className="w-44 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              />
                            </td>
                            <td className="px-3 py-2.5">
                              <select
                                value={row.likelihood}
                                onChange={(e) => {
                                  const next = [...data.risks];
                                  next[idx] = { ...row, likelihood: e.target.value };
                                  setData({ ...data, risks: next });
                                }}
                                className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs text-[#182026] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              >
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <option key={n} value={String(n)}>
                                    {n}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-3 py-2.5">
                              <select
                                value={row.impact}
                                onChange={(e) => {
                                  const next = [...data.risks];
                                  next[idx] = { ...row, impact: e.target.value };
                                  setData({ ...data, risks: next });
                                }}
                                className="rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 font-mono text-xs text-[#182026] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              >
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <option key={n} value={String(n)}>
                                    {n}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td
                              className={`px-3 py-2.5 font-mono text-xs font-semibold tabular-nums ${
                                score >= 15
                                  ? 'text-[#991B1B] dark:text-[#FCA5A5]'
                                  : 'text-[#182026] dark:text-[#E6ECF2]'
                              }`}
                            >
                              {score}{' '}
                              {score >= 15
                                ? isEn
                                  ? '(Critical)'
                                  : '(አሳሳቢ)'
                                : score >= 9
                                  ? isEn
                                    ? '(Elevated)'
                                    : '(ከፍ ያለ)'
                                  : ''}
                            </td>
                            <td className="px-3 py-2.5">
                              <input
                                type="text"
                                value={row.mitigation}
                                placeholder={isEn ? 'Mitigation action...' : 'የመቀነሻ እርምጃ...'}
                                onChange={(e) => {
                                  const next = [...data.risks];
                                  next[idx] = { ...row, mitigation: e.target.value };
                                  setData({ ...data, risks: next });
                                }}
                                className="w-48 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              />
                            </td>
                            <td className="px-3 py-2.5">
                              <input
                                type="text"
                                value={row.owner}
                                placeholder={isEn ? 'Owner...' : 'ባለቤት...'}
                                onChange={(e) => {
                                  const next = [...data.risks];
                                  next[idx] = { ...row, owner: e.target.value };
                                  setData({ ...data, risks: next });
                                }}
                                className="w-28 rounded border border-[#E6EAEF] bg-[#F8F9FA] px-2 py-1 text-xs text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2]"
                              />
                            </td>
                            <td className="no-print px-3 py-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    risks: data.risks.filter((r) => r.id !== row.id),
                                  })
                                }
                                aria-label={isEn ? 'Remove risk row' : 'የሥጋት መስመር አስወግድ'}
                                className="rounded p-1 text-[#6B7280] hover:bg-[#F1F3F5] hover:text-[#991B1B] dark:hover:bg-[#181F27] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      risks: [
                        ...data.risks,
                        {
                          id: `r-${Date.now()}`,
                          risk: '',
                          likelihood: '3',
                          impact: '3',
                          mitigation: '',
                          owner: '',
                        },
                      ],
                    })
                  }
                  className="no-print inline-flex items-center gap-2 rounded-md border border-[#DCE1E7] bg-white px-3.5 py-2 text-xs font-medium text-[#182026] hover:border-[#1E3A8A] dark:border-[#27313D] dark:bg-[#181F27] dark:text-[#E6ECF2] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{isEn ? 'Add Risk Row' : 'የሥጋት መስመር ጨምር'}</span>
                </button>
              </div>
            ) : null}

            {selectedId === 'app-j' ? (
              <div className="space-y-6">
                {thinkingDaySessions.map((session) => (
                  <section
                    key={session.key}
                    className="rounded-md border border-[#DCE1E7] bg-white p-5 dark:border-[#27313D] dark:bg-[#181F27]"
                  >
                    <h2 className="font-serif text-lg font-semibold text-[#182026] dark:text-[#E6ECF2]">
                      {session.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9AA8B4]">
                      {session.prompt}
                    </p>
                    <textarea
                      rows={4}
                      value={data.thinkingDay[session.key]}
                      onChange={(e) =>
                        setData({
                          ...data,
                          thinkingDay: {
                            ...data.thinkingDay,
                            [session.key]: e.target.value,
                          },
                        })
                      }
                      placeholder={isEn ? 'Record your thoughts...' : 'ሐሳቦችዎን ይመዝግቡ...'}
                      className="mt-3 w-full rounded border border-[#E6EAEF] bg-[#F8F9FA] p-3 text-sm leading-relaxed text-[#182026] focus:border-[#1E3A8A] focus:outline-none dark:border-[#27313D] dark:bg-[#11161C] dark:text-[#E6ECF2]"
                    />
                  </section>
                ))}
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
