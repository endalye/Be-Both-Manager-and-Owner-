import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Download,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Wrench,
} from 'lucide-react';
import { getBookData } from '../data/book';
import { PLAIN_ENGLISH_DATA } from '../data/plainEnglishData';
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

export interface TemplatesData {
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
  en: 'ownerManagerTemplates_en_v2',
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
    { metric: 'Cash on hand', target: '$50,000', actual: '', status: 'Pending' },
    { metric: 'Weeks of coverage', target: '8+', actual: '', status: 'Pending' },
    { metric: 'Revenue vs. target', target: '100%', actual: '', status: 'Pending' },
    { metric: 'Gross margin %', target: '45%', actual: '', status: 'Pending' },
    { metric: 'Net profit %', target: '15%', actual: '', status: 'Pending' },
    { metric: 'A/R over 60 days', target: '<10%', actual: '', status: 'Pending' },
    { metric: 'Inventory value', target: '$30,000', actual: '', status: 'Pending' },
    { metric: 'Payroll % of revenue', target: '25%', actual: '', status: 'Pending' },
    { metric: 'Top KPI 1', target: '', actual: '', status: 'Pending' },
    { metric: 'Top KPI 2', target: '', actual: '', status: 'Pending' },
    { metric: 'Top KPI 3', target: '', actual: '', status: 'Pending' },
  ],
  cashWeeks: Array.from({ length: 13 }, (_, idx) => ({
    week: idx + 1,
    opening: idx === 0 ? '50000' : '',
    cashIn: idx === 0 ? '30000' : idx === 1 ? '20000' : '',
    cashOut: idx === 0 ? '25000' : idx === 1 ? '45000' : '',
  })),
  monthlyChecklist: Array(12).fill(false),
  payroll: [
    { deadline: '7th', obligation: 'PAYE remittance', amount: '', status: 'Upcoming' },
    { deadline: '7th', obligation: 'Social security', amount: '', status: 'Upcoming' },
    { deadline: '15th', obligation: 'VAT remittance', amount: '', status: 'Upcoming' },
    { deadline: '15th', obligation: 'Pension contributions', amount: '', status: 'Upcoming' },
    { deadline: '30th', obligation: 'Payroll', amount: '', status: 'Upcoming' },
    { deadline: 'Quarterly', obligation: 'Corporate tax estimate', amount: '', status: 'Upcoming' },
    { deadline: 'Annual', obligation: 'Business license renewal', amount: '', status: 'Upcoming' },
    { deadline: 'Annual', obligation: 'Tax return', amount: '', status: 'Upcoming' },
  ],
  candidateName: '',
  hiringScorecard: [
    {
      criterion: 'Reliability',
      weight: 25,
      poor: 'Often late, unreliable',
      acceptable: 'Generally reliable',
      excellent: 'Always on time, dependable',
      score: '',
    },
    {
      criterion: 'Technical skill',
      weight: 25,
      poor: 'Lacks basic skills',
      acceptable: 'Meets requirements',
      excellent: 'Expert, exceeds requirements',
      score: '',
    },
    {
      criterion: 'Teamwork',
      weight: 20,
      poor: 'Difficult to work with',
      acceptable: 'Works well in team',
      excellent: 'Enhances team performance',
      score: '',
    },
    {
      criterion: 'Honesty',
      weight: 15,
      poor: 'Evasive, unclear',
      acceptable: 'Generally honest',
      excellent: 'Transparent, truthful',
      score: '',
    },
    {
      criterion: 'Learning speed',
      weight: 15,
      poor: 'Slow to learn',
      acceptable: 'Learns at normal pace',
      excellent: 'Learns rapidly, adapts',
      score: '',
    },
  ],
  delegationTaskTitle: '',
  delegation: [
    { element: 'Outcome', description: 'What must be achieved (measurable)', note: '' },
    {
      element: 'Level',
      description: '1–5 (do exactly, research, recommend, decide & inform, act independently)',
      note: 'Level 4 — decide & inform',
    },
    { element: 'Boundaries', description: 'What they must not do', note: '' },
    { element: 'Check-in', description: 'When and how progress will be reviewed', note: '' },
    { element: 'Resources', description: 'What is available to help', note: '' },
  ],
  onboardingRole: '',
  onboarding: [
    {
      period: 'Days 1–30',
      learn: 'Company, values, safety, job basics',
      doWork: 'Basic tasks under supervision',
      demonstrate: 'Understanding of role, safety compliance',
    },
    {
      period: 'Days 31–60',
      learn: 'Deeper job skills, cross-training basics',
      doWork: 'Independent work on core tasks',
      demonstrate: 'Meeting quality and speed standards',
    },
    {
      period: 'Days 61–90',
      learn: 'Full role, problem-solving',
      doWork: 'Full responsibility',
      demonstrate: 'Full competence, cultural fit confirmed',
    },
  ],
  supplierName: '',
  supplierEval: [
    { criterion: 'Quality', weight: 30, score: '' },
    { criterion: 'Price', weight: 25, score: '' },
    { criterion: 'Reliability', weight: 25, score: '' },
    { criterion: 'Terms', weight: 10, score: '' },
    { criterion: 'Ethics', weight: 10, score: '' },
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

export const MONTHLY_CHECKLIST_AM = [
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

export const MONTHLY_CHECKLIST_EN = [
  'Review P&L vs. budget and prior month',
  'Review cash flow statement',
  'Review balance sheet',
  'Calculate key ratios',
  'Review KPIs',
  'Review A/R aging',
  'Review A/P schedule',
  'Review inventory levels',
  'Review payroll costs',
  'Review tax obligations',
  'Identify actions and owners',
  'Schedule follow-up',
];

function getDefaultTemplates(lang: BookLanguage): TemplatesData {
  return lang === 'en' ? DEFAULT_TEMPLATES_EN : DEFAULT_TEMPLATES_AM;
}

export function loadTemplates(lang: BookLanguage): TemplatesData {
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
  const plain = PLAIN_ENGLISH_DATA[language];
  const isEn = language === 'en';
  const monthlyItems = isEn ? MONTHLY_CHECKLIST_EN : MONTHLY_CHECKLIST_AM;
  const defaults = getDefaultTemplates(language);

  const [selectedId, setSelectedId] = useState<string>(initialAppendixId || 'app-a');
  const [legalToolsDone, setLegalToolsDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ownerManagerLegalToolsChecks_v1');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [stored, setStored] = useState<{ lang: BookLanguage; templates: TemplatesData }>(() => ({
    lang: language,
    templates: loadTemplates(language),
  }));

  useEffect(() => {
    try {
      localStorage.setItem('ownerManagerLegalToolsChecks_v1', JSON.stringify(legalToolsDone));
    } catch {
      // ignore storage errors
    }
  }, [legalToolsDone]);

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
          prompt: 'What went well this quarter? What went poorly? What did I learn?',
        },
        {
          key: 'midday' as const,
          title: 'Midday: Vision',
          prompt:
            'Where is the business going in 3 years? What must change to get there? What must stop?',
        },
        {
          key: 'afternoon' as const,
          title: 'Afternoon: Planning',
          prompt:
            'What are the top 3 priorities for next quarter? What will I do differently? What will I delegate? What will I learn?',
        },
        {
          key: 'evening' as const,
          title: 'Evening: Commit',
          prompt:
            'Write one-page plan for the quarter. Schedule key actions. Tell someone about your commitments.',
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
        <aside className="lg:col-span-3">
          <div className="rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
            <div className="border-b border-slate-200 pb-3 mb-3 dark:border-white/[0.08]">
              <p className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                {isEn ? 'Appendices A–J' : 'አባሪዎች ሀ–በ (A–J)'}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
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
                    className={`flex w-full items-baseline gap-2.5 rounded-[8px] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border border-[#8B5CF6]/32 bg-[#8B5CF6]/14 font-semibold text-[#7C3AED] dark:text-[#A78BFA]'
                        : 'border border-transparent text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:bg-[#141518] dark:hover:text-[#F7F8F8]'
                    }`}
                  >
                    <span className="font-mono text-[11px] shrink-0 text-[#64748B] dark:text-[#5C616B]">
                      {app.letter}.
                    </span>
                    <span className="truncate">{app.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-200 pt-3 space-y-1 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => setSelectedId('legal-tools')}
                className={`flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  selectedId === 'legal-tools'
                    ? 'border border-[#10B981]/35 bg-[#10B981]/12 font-semibold text-[#059669] dark:text-[#34D399]'
                    : 'border border-transparent text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:bg-[#141518] dark:hover:text-[#F7F8F8]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{plain.appendicesExtras.tabLegalToolsLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedId('glossary')}
                className={`flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  selectedId === 'glossary'
                    ? 'border border-[#5E6AD2]/35 bg-[#5E6AD2]/12 font-semibold text-[#5E6AD2] dark:text-[#A78BFA]'
                    : 'border border-transparent text-[#475569] hover:bg-slate-50 hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:bg-[#141518] dark:hover:text-[#F7F8F8]'
                }`}
              >
                <BookOpenCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{plain.appendicesExtras.tabGlossaryLabel}</span>
              </button>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-9">
          {/* Quick Mode Switcher Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (selectedId === 'legal-tools' || selectedId === 'glossary') {
                  setSelectedId('app-a');
                }
              }}
              className={`rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedId !== 'legal-tools' && selectedId !== 'glossary'
                  ? 'border-[#5E6AD2] bg-[#5E6AD2] text-white'
                  : 'border-slate-200 bg-white text-[#475569] hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98]'
              }`}
            >
              {plain.appendicesExtras.tabTemplatesLabel}
            </button>
            <button
              type="button"
              onClick={() => setSelectedId('legal-tools')}
              className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedId === 'legal-tools'
                  ? 'border-[#10B981] bg-[#10B981] text-white'
                  : 'border-slate-200 bg-white text-[#475569] hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{plain.appendicesExtras.tabLegalToolsLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedId('glossary')}
              className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedId === 'glossary'
                  ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                  : 'border-slate-200 bg-white text-[#475569] hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98]'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              <span>{plain.appendicesExtras.tabGlossaryLabel}</span>
            </button>
          </div>

          {selectedId === 'legal-tools' ? (
            <div className="space-y-6">
              <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#10B981] bg-white p-6 dark:border-white/[0.08] dark:border-t-[#10B981] dark:bg-[#141518]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#059669] dark:text-[#34D399]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{plain.appendicesExtras.legalTitle}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#475569] dark:text-[#8A8F98]">
                      {plain.appendicesExtras.legalSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(21)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
                  >
                    <span>{isEn ? 'Open Chapter 21' : 'ምዕራፍ 21ን ክፈት'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {plain.appendicesExtras.legalChecklist.map((item) => {
                    const checked = Boolean(legalToolsDone[item.id]);
                    return (
                      <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setLegalToolsDone((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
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
                            {item.text}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-xs font-medium text-[#D97706] dark:text-[#FBBF24]">
                  {plain.appendicesExtras.legalRule}
                </p>
              </div>

              <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#5E6AD2] bg-white p-6 dark:border-white/[0.08] dark:border-t-[#5E6AD2] dark:bg-[#141518]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#5E6AD2] dark:text-[#A78BFA]">
                      <Wrench className="h-3.5 w-3.5" />
                      <span>{plain.appendicesExtras.toolsTitle}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#475569] dark:text-[#8A8F98]">
                      {plain.appendicesExtras.toolsSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(22)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
                  >
                    <span>{isEn ? 'Open Chapter 22' : 'ምዕራፍ 22ን ክፈት'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {plain.appendicesExtras.toolsChecklist.map((item) => {
                    const checked = Boolean(legalToolsDone[item.id]);
                    return (
                      <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setLegalToolsDone((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
                              }))
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#5E6AD2] cursor-pointer"
                          />
                          <span
                            className={`text-sm leading-relaxed ${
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
                <p className="mt-4 text-xs font-medium text-[#059669] dark:text-[#34D399]">
                  {plain.appendicesExtras.toolsRule}
                </p>
              </div>
            </div>
          ) : selectedId === 'glossary' ? (
            <div className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]">
              <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
                  {plain.appendicesExtras.glossaryTitle}
                </h1>
                <p className="mt-1.5 text-sm text-[#475569] dark:text-[#8A8F98]">
                  {plain.appendicesExtras.glossarySubtitle}
                </p>
              </div>

              <div className="mt-4 divide-y divide-slate-200 dark:divide-white/[0.08]">
                {plain.appendicesExtras.glossary.map((entry) => (
                  <div key={entry.term} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                    <div className="font-mono text-sm font-semibold text-[#7C3AED] sm:col-span-4 dark:text-[#A78BFA]">
                      {entry.term}
                    </div>
                    <div className="text-sm leading-relaxed text-[#334155] sm:col-span-8 dark:text-[#C8CDD5]">
                      {entry.plainDefinition}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
          <header className="border-b border-slate-200 pb-5 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs font-medium text-[#64748B] dark:text-[#5C616B]">
                {isEn
                  ? `Interactive Template · Linked to Chapter ${activeInfo.relatedChapter}`
                  : `ተግባራዊ ቅጽ · ከምዕራፍ ${activeInfo.relatedChapter} ጋር የተያያዘ`}
              </div>
              <button
                type="button"
                onClick={() => onOpenChapter(activeInfo.relatedChapter)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E6AD2] hover:text-[#6E79E0] dark:text-[#A78BFA] cursor-pointer"
              >
                <span>
                  {isEn
                    ? `Open Chapter ${activeInfo.relatedChapter}`
                    : `ምዕራፍ ${activeInfo.relatedChapter}ን ክፈት`}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F7F8F8]">
              {activeInfo.title}
            </h1>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#8A8F98]">
              {activeInfo.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportActive}
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#5E6AD2] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#6E79E0] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isEn ? 'Download CSV' : 'CSV አውርድ'}</span>
              </button>
              <button
                type="button"
                onClick={handleResetActive}
                className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] hover:border-slate-300 hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#8A8F98] dark:hover:border-white/[0.16] dark:hover:text-[#F7F8F8] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isEn ? 'Reset Template' : 'ቅጹን ዳግም አስጀምር'}</span>
              </button>
            </div>
          </header>

          <div className="mt-6">
            {selectedId === 'app-a' ? (
              <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Metric' : 'መለኪያ (Metric)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Target' : 'ዒላማ (Target)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Actual' : 'ተጨባጭ (Actual)'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Status' : 'ሁኔታ (Status)'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                    {data.dashboard.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-[#1C1E24]/50">
                        <td className="px-4 py-2.5">
                          <input
                            type="text"
                            value={row.metric}
                            onChange={(e) => {
                              const next = [...data.dashboard];
                              next[idx] = { ...row, metric: e.target.value };
                              setData({ ...data, dashboard: next });
                            }}
                            className="w-full bg-transparent font-medium text-[#0F172A] focus:outline-none dark:text-[#F7F8F8]"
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
                            className="w-full bg-transparent font-mono text-xs text-[#334155] tabular-nums focus:outline-none dark:text-[#C8CDD5]"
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
                            className="w-full rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                            className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                <p className="text-xs text-[#64748B] dark:text-[#8A8F98]">
                  {isEn
                    ? 'Enter your opening cash for Week 1 plus projected Cash In and Cash Out for each week. Net Flow and Closing Cash update automatically.'
                    : 'ለሳምንት 1 የመክፈቻ ጥሬ ገንዘብ እንዲሁም ለእያንዳንዱ ሳምንት ገቢና ወጪ ጥሬ ገንዘብ ያስገቡ። የተጣራ ፍሰት (Net Flow) እና መዝጊያ ጥሬ ገንዘብ (Closing Cash) በራስ-ሰር ይሰላሉ።'}
                </p>
                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Week' : 'ሳምንት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Opening' : 'መክፈቻ (Opening)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Cash In' : 'ገቢ (Cash In)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Cash Out' : 'ወጪ (Cash Out)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Net Flow' : 'የተጣራ ፍሰት (Net)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Closing' : 'መዝጊያ (Closing)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {data.cashWeeks.map((row, idx) => {
                        const calc = computedCashWeeks[idx];
                        return (
                          <tr key={row.week} className="hover:bg-slate-50/70 dark:hover:bg-[#1C1E24]/50">
                            <td className="px-4 py-2 font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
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
                                  className="w-28 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
                                />
                              ) : (
                                <span className="font-mono text-xs text-[#64748B] tabular-nums dark:text-[#8A8F98]">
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
                                className="w-28 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                                className="w-28 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
                              />
                            </td>
                            <td
                              className={`px-4 py-2 font-mono text-xs font-medium tabular-nums ${
                                calc.net < 0
                                  ? 'text-[#D97706] dark:text-[#FBBF24]'
                                  : 'text-[#059669] dark:text-[#34D399]'
                              }`}
                            >
                              {calc.net > 0
                                ? `+${formatMoney(calc.net, language)}`
                                : formatMoney(calc.net, language)}
                            </td>
                            <td
                              className={`px-4 py-2 font-mono text-xs font-semibold tabular-nums ${
                                calc.closing < 0
                                  ? 'text-[#D97706] dark:text-[#FBBF24]'
                                  : 'text-[#0F172A] dark:text-[#F7F8F8]'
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
              <div className="rounded-[10px] border border-slate-200 border-t-2 border-t-[#10B981] bg-white p-6 dark:border-white/[0.08] dark:border-t-[#10B981] dark:bg-[#141518]">
                <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                  <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                    {isEn ? 'Monthly Financial Review Steps' : 'ወርሃዊ የፋይናንስ ግምገማ እርምጃዎች'}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/12 px-2.5 py-0.5 font-mono text-xs font-medium text-[#059669] dark:text-[#34D399] tabular-nums">
                    {data.monthlyChecklist.filter(Boolean).length} / 12{' '}
                    {isEn ? 'Completed' : 'ተፈጽሟል'}
                  </span>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-white/[0.08]">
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
                          className="h-4 w-4 rounded accent-[#10B981] cursor-pointer"
                        />
                        <span
                          className={`text-sm ${
                            data.monthlyChecklist[idx]
                              ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                              : 'text-[#0F172A] dark:text-[#F7F8F8]'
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
              <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Deadline' : 'ቀነ-ገደብ'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Obligation' : 'ግዴታ'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Amount' : 'መጠን'}
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                        {isEn ? 'Status' : 'ሁኔታ'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                    {data.payroll.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-[#1C1E24]/50">
                        <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
                          {row.deadline}
                        </td>
                        <td className="px-4 py-2.5 text-[#0F172A] dark:text-[#F7F8F8]">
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
                            className="w-32 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs tabular-nums text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                            className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="candidate-name"
                      className="text-xs font-semibold text-[#64748B] dark:text-[#8A8F98]"
                    >
                      {isEn ? 'Candidate' : 'እጩ'}
                    </label>
                    <input
                      id="candidate-name"
                      type="text"
                      value={data.candidateName}
                      placeholder={isEn ? 'Full name & role...' : 'ሙሉ ስምና የሥራ ድርሻ...'}
                      onChange={(e) => setData({ ...data, candidateName: e.target.value })}
                      className="border-b border-slate-200 bg-transparent px-1 py-1 text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:text-[#F7F8F8]"
                    />
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
                    {isEn ? 'Weighted Score:' : 'ክብደታዊ ውጤት፦'} {hiringTotal.toFixed(2)} / 5.00{' '}
                    <span
                      className={
                        hiringRatedCount < 5
                          ? 'text-[#64748B] dark:text-[#8A8F98]'
                          : hiringTotal >= 3.5
                            ? 'text-[#059669] dark:text-[#34D399]'
                            : 'text-[#D97706] dark:text-[#FBBF24]'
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

                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Criterion' : 'መሥፈርት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Weight' : 'ክብደት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? '1 (Poor)' : '1 (ደካማ)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? '3 (Acceptable)' : '3 (ተቀባይነት ያለው)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? '5 (Excellent)' : '5 (እጅግ በጣም ጥሩ)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Score (1–5)' : 'ነጥብ (1–5)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {data.hiringScorecard.map((row, idx) => (
                        <tr key={row.criterion} className="hover:bg-slate-50/70 dark:hover:bg-[#1C1E24]/50">
                          <td className="px-4 py-2.5 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                            {row.criterion}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#334155] dark:text-[#C8CDD5] tabular-nums">
                            {row.weight}%
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#64748B] dark:text-[#8A8F98]">
                            {row.poor}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#64748B] dark:text-[#8A8F98]">
                            {row.acceptable}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#64748B] dark:text-[#8A8F98]">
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
                              className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                <p className="text-xs font-medium text-[#475569] dark:text-[#8A8F98]">
                  {isEn
                    ? 'Threshold: Hire only if the total weighted score is 3.5 or higher.'
                    : 'ገደብ፦ ጠቅላላ ውጤቱ 3.5 ወይም ከዚያ በላይ ከሆነ ብቻ ይቅጠሩ።'}
                </p>
              </div>
            ) : null}

            {selectedId === 'app-f' ? (
              <div className="space-y-4">
                <div className="rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]">
                  <label
                    htmlFor="delegation-title"
                    className="block text-xs font-semibold text-[#64748B] dark:text-[#8A8F98]"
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
                    className="mt-1.5 w-full border-b border-slate-200 bg-transparent py-1 text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:text-[#F7F8F8]"
                  />
                </div>
                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Element' : 'ክፍል'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Description' : 'መግለጫ'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Written Note' : 'የጽሑፍ ማስታወሻ'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {data.delegation.map((row, idx) => (
                        <tr key={row.element}>
                          <td className="px-4 py-3 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                            {row.element}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#64748B] dark:text-[#8A8F98]">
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
                              className="w-full min-w-[240px] rounded-[6px] border border-slate-200 bg-[#F8FAFC] p-2 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                <div className="rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]">
                  <label
                    htmlFor="onboarding-role"
                    className="block text-xs font-semibold text-[#64748B] dark:text-[#8A8F98]"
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
                    className="mt-1.5 w-full border-b border-slate-200 bg-transparent py-1 text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:text-[#F7F8F8]"
                  />
                </div>
                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Period' : 'ጊዜ'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Learn' : 'መማር (Learn)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Do' : 'መሥራት (Do)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Demonstrate' : 'ማሳየት (Demonstrate)'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {data.onboarding.map((row, idx) => (
                        <tr key={row.period}>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F7F8F8] whitespace-nowrap">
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
                              className="w-full rounded-[6px] border border-slate-200 bg-[#F8FAFC] p-2 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                              className="w-full rounded-[6px] border border-slate-200 bg-[#F8FAFC] p-2 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                              className="w-full rounded-[6px] border border-slate-200 bg-[#F8FAFC] p-2 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#141518]">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="supplier-name"
                      className="text-xs font-semibold text-[#64748B] dark:text-[#8A8F98]"
                    >
                      {isEn ? 'Supplier' : 'አቅራቢ'}
                    </label>
                    <input
                      id="supplier-name"
                      type="text"
                      value={data.supplierName}
                      placeholder={isEn ? 'Supplier company name...' : 'የአቅራቢ ኩባንያ ስም...'}
                      onChange={(e) => setData({ ...data, supplierName: e.target.value })}
                      className="border-b border-slate-200 bg-transparent px-1 py-1 text-sm text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:text-[#F7F8F8]"
                    />
                  </div>
                  <div className="font-mono text-sm font-semibold tabular-nums text-[#0F172A] dark:text-[#F7F8F8]">
                    {isEn ? 'Total Weighted Score:' : 'ጠቅላላ ክብደታዊ ውጤት፦'}{' '}
                    {supplierRatedCount > 0 ? supplierTotal.toFixed(2) : '0.00'} / 5.00
                  </div>
                </div>

                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Criterion' : 'መሥፈርት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Weight' : 'ክብደት'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Score (1–5)' : 'ነጥብ (1–5)'}
                        </th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Weighted Score' : 'ክብደታዊ ውጤት'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                      {data.supplierEval.map((row, idx) => {
                        const weighted = ((Number(row.score) || 0) * row.weight) / 100;
                        return (
                          <tr key={row.criterion}>
                            <td className="px-4 py-2.5 font-medium text-[#0F172A] dark:text-[#F7F8F8]">
                              {row.criterion}
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs text-[#334155] dark:text-[#C8CDD5] tabular-nums">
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
                                className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
                              >
                                <option value="">{isEn ? 'Select' : 'ይምረጡ'}</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                              </select>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
                              {row.score ? weighted.toFixed(2) : '—'}
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-slate-50 font-semibold dark:bg-[#1C1E24]">
                        <td className="px-4 py-2.5 text-[#0F172A] dark:text-[#F7F8F8]">
                          {isEn ? 'Total' : 'ድምር'}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-xs text-[#0F172A] dark:text-[#F7F8F8] tabular-nums">
                          100%
                        </td>
                        <td className="px-4 py-2.5" />
                        <td className="px-4 py-2.5 font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] tabular-nums">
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
                <div className="overflow-x-auto rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#141518]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1C1E24]">
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Risk' : 'ሥጋት (Risk)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Likelihood (1–5)' : 'ዕድል (1–5)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Impact (1–5)' : 'ተጽዕኖ (1–5)'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Risk Score' : 'የሥጋት ነጥብ'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Mitigation' : 'መቀነሻ እርምጃ'}
                        </th>
                        <th className="px-3 py-3 text-xs font-semibold text-[#475569] dark:text-[#8A8F98]">
                          {isEn ? 'Owner' : 'ባለቤት'}
                        </th>
                        <th className="px-3 py-3" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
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
                                className="w-44 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                                className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#0F172A] dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                                className="rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#0F172A] dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                                  ? 'text-[#D97706] dark:text-[#FBBF24]'
                                  : score >= 9
                                    ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                                    : 'text-[#059669] dark:text-[#34D399]'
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
                                className="w-48 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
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
                                className="w-28 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
                              />
                            </td>
                            <td className="px-3 py-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    risks: data.risks.filter((r) => r.id !== row.id),
                                  })
                                }
                                aria-label={isEn ? 'Remove risk row' : 'የሥጋት መስመር አስወግድ'}
                                className="rounded-[6px] p-1 text-[#64748B] hover:bg-slate-100 hover:text-[#D97706] dark:text-[#8A8F98] dark:hover:bg-[#1C1E24] dark:hover:text-[#FBBF24] cursor-pointer"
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
                  className="inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] cursor-pointer transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{isEn ? 'Add Risk Row' : 'የሥጋት መስመር ጨምር'}</span>
                </button>
              </div>
            ) : null}

            {selectedId === 'app-j' ? (
              <div className="space-y-5">
                {thinkingDaySessions.map((session) => (
                  <section
                    key={session.key}
                    className="rounded-[10px] border border-slate-200 border-l-2 border-l-[#8B5CF6] bg-white p-5 dark:border-white/[0.08] dark:border-l-[#8B5CF6] dark:bg-[#141518]"
                  >
                    <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                      {session.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#475569] dark:text-[#8A8F98]">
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
                      className="mt-3 w-full rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#0F172A] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#0D0E11] dark:text-[#F7F8F8]"
                    />
                  </section>
                ))}
              </div>
            ) : null}
          </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
