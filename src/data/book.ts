import type { AppendixInfo, BookLanguage, BookPart, Chapter, SprintWeek } from '../types/book';
import { PART_1_AND_2_CHAPTERS } from './part1_2';
import { PART_3_CHAPTERS } from './part3';
import { PART_4_AND_5_CHAPTERS, NINETY_DAY_SPRINTS } from './part4_5';
import { EN_PART_1_AND_2_CHAPTERS } from './en/part1_2';
import { EN_PART_3_CHAPTERS } from './en/part3';
import { EN_PART_4_AND_5_CHAPTERS, EN_NINETY_DAY_SPRINTS } from './en/part4_5';

export interface BookMeta {
  title: string;
  subtitle: string;
  tagline: string;
  prefaceTitle: string;
  prefaceParagraphs: string[];
  disclaimer: string;
}

export const BOOK_META: BookMeta = {
  title: 'ሥራ አስኪያጅም ባለቤትም ይሁኑ !!',
  subtitle: 'ለኢትዮጵያ የንግድና የፋይናንስ ሥርዓት የተዘጋጀ — ንግድዎን በራስዎ ትምህርት ወደ ትልቅ ደረጃ ለመምራት የሚረዳ መመሪያ',
  tagline:
    'የኮሌጅ ዲግሪ ሳያስፈልግ በመቶዎች የሚቆጠሩ ሠራተኞችን ማስተዳደር ለሚፈልጉ የኢትዮጵያ የንግድ ባለቤቶች የተዘጋጀ የተግባር ክህሎት፣ የአሠራር ሥርዓትና የፋይናንስ መመሪያ',
  prefaceTitle: 'ይህንን መጽሐፍ እንዴት መጠቀም እንደሚቻል',
  prefaceParagraphs: [
    'ይህ መጽሐፍ ለተማሪዎች ሳይሆን በሥራ ላይ ላሉ የንግድ ባለቤቶች የተዘጋጀ ነው። በሳምንት አንድ ምዕራፍ ያንብቡ። ወደ ቀጣዩ ከማለፍዎ በፊት «ይህን አሁን ያድርጉ» (Do This Now) የሚሉትን ተግባራት ያጠናቅቁ። በሦስት ወራት ውስጥ የአንድ ባለሙያ ሥራ አስኪያጅ ሥርዓቶች ይኖሩዎታል። ዲግሪ አያስፈልግም — ዲሲፕሊን እና ልምምድ ብቻ።',
    'እያንዳንዱ ምዕራፍ ተመሳሳይ ቅደም ተከተል ይከተላል፦ አንድ ዋና ሐሳብ፣ የሚያስፈልጉዎት ማዕቀፎች፣ እምነትን የሚገነቡ ጨዋነቶች እና አጭር የተግባራት ዝርዝር። ከንባቡ ይልቅ ተግባራቱ የበለጠ ዋጋ አላቸው። ያለ ተግባር የሚቀር እውቀት መዝናኛ ነው፤ ከተግባር ጋር ያለ እውቀት ግን አስተዳደር ነው።',
  ],
  disclaimer:
    'ይህ መጽሐፍ ከኢትዮጵያ የንግድ፣ የግብር፣ የፋይናንስና የአሠሪና ሠራተኛ ሥርዓት ጋር ተጣጥሞ የተዘጋጀ ተግባራዊ መመሪያ እንጂ የሕግ ወይም የኦዲት ዋስትና አይደለም። ሕጎችና መመሪያዎች በየጊዜው ሊሻሻሉ ስለሚችሉ ለንግድዎ የተለየ ሕጋዊ፣ የግብርና የፋይናንስ ምክር የተመሰከረላቸውን ባለሙያዎች ያማክሩ።',
};

export const EN_BOOK_META: BookMeta = {
  title: 'Be Both Owner & Manager !!',
  subtitle: 'A Self-Taught Guide to Leading Your Own Business to Scale — International Business & Finance Edition',
  tagline:
    'Practical management skills, financial discipline, and operating systems for hands-on business owners scaling to hundreds of employees without needing a college degree.',
  prefaceTitle: 'How to Use This Book',
  prefaceParagraphs: [
    'This book is written for working business owners, not students. Read one chapter a week. Complete the "Do This Now" checklist before moving on. Within ninety days you will have installed the core systems of a seasoned operator. No formal degree is required—only discipline and consistent practice.',
    'Every chapter follows the same structure: one core idea, practical frameworks you can apply immediately, habits that build trust across shifts, and a short checklist. The action items matter more than the reading. Knowledge without execution is entertainment; knowledge paired with action is management.',
  ],
  disclaimer:
    'This workbook is a practical management guide aligned with international accounting, tax, governance, and labor principles, not formal legal or audit advice. Jurisdictional laws and standards evolve—always consult qualified local legal, tax, and certified accounting advisors for your specific business.',
};

export const COVER_IMAGE = '/src/assets/images/cover_edition_1796547188505.jpg';

export const BOOK_PARTS: BookPart[] = [
  {
    id: 'part-1',
    roman: 'ክፍል 1',
    title: 'የአስተሳሰብ ለውጥ',
    subtitle: 'ማንነት፣ ስሜታዊ ዲሲፕሊን፣ ባለ አንድ ገጽ ስትራቴጂ እና የባለቤትነት ሥነ-ልቦና',
    image: '/src/assets/images/cover_edition_1796547188505.jpg',
    imageCaption: 'ምስል 1 — ስትራቴጂና ራስን መግዛት ከድርጅታዊ ዕድገት ይቀድማሉ።',
  },
  {
    id: 'part-2',
    roman: 'ክፍል 2',
    title: 'የሰው ኃይል ሥርዓቶች',
    subtitle: 'የአመራር እርከኖች፣ በውጤት ካርድ መቅጠር፣ ውክልና፣ ተግባቦት፣ ባሕልና ሥልጠና',
    image: '/src/assets/images/part_people_plate_1796547190567.jpg',
    imageCaption: 'ምስል 2 — የክፍል ኃላፊዎችንና የቡድን መሪዎችን በግልጽ ውጤቶች ዙሪያ ማሰለፍ።',
  },
  {
    id: 'part-3',
    roman: 'ክፍል 3',
    title: 'የፋይናንስ ብቃት',
    subtitle: 'የፋይናንስ መግለጫዎች፣ ድርብ የሂሳብ አያያዝ፣ የገንዘብ ፍሰት፣ ዱቤ፣ ክምችት፣ ደመወዝና ግብሮች',
    image: '/src/assets/images/part_finance_plate_1796547189874.jpg',
    imageCaption: 'ምስል 3 — በዲሲፕሊን የተያዙ የሂሳብ መዝገቦችና ሳምንታዊ ክትትል ዕድገትን ከኪሳራ ይጠብቃሉ።',
  },
  {
    id: 'part-4',
    roman: 'ክፍል 4',
    title: 'የሥራ ማስኬጃ እና ጥራት',
    subtitle: 'የሂደት ካርታ፣ የPDCA ማሻሻያ፣ ሕጋዊ መሠረቶች እና ተመጣጣኝ ዲጂታል መሣሪያዎች',
    image: '/src/assets/images/part_operations_plate_1796547189778.jpg',
    imageCaption: 'ምስል 4 — መደበኛ የሥራ ሂደቶችና የተደራጀ የሥራ ቦታ ያለማቋረጥ ቁጥጥር ጥራትን ያሰፋሉ።',
  },
  {
    id: 'part-5',
    roman: 'ክፍል 5',
    title: 'በትልቅ ደረጃ መምራት',
    subtitle: 'ድርድር፣ የቀውስ ዝግጁነት፣ የባለቤት ዘላቂነት እና የ90 ቀናት የትግበራ መርሐ ግብር',
  },
];

export const EN_BOOK_PARTS: BookPart[] = [
  {
    id: 'part-1',
    roman: 'Part I',
    title: 'The Mindset Shift',
    subtitle: 'Identity, emotional discipline, one-page strategy, and ownership psychology',
    image: '/src/assets/images/cover_edition_1796547188505.jpg',
    imageCaption: 'Plate 1 — Strategy and self-mastery precede organizational scale.',
  },
  {
    id: 'part-2',
    roman: 'Part II',
    title: 'People Systems',
    subtitle: 'Management layers, hiring scorecards, delegation, communication, culture, and training',
    image: '/src/assets/images/part_people_plate_1796547190567.jpg',
    imageCaption: 'Plate 2 — Aligning department heads and frontline supervisors around clear outcomes.',
  },
  {
    id: 'part-3',
    roman: 'Part III',
    title: 'Financial Mastery',
    subtitle: 'Financial statements, double-entry accounting, cash flow, credit, stock, payroll, and corporate taxes',
    image: '/src/assets/images/part_finance_plate_1796547189874.jpg',
    imageCaption: 'Plate 3 — Disciplined books and weekly cash visibility protect growth from insolvency.',
  },
  {
    id: 'part-4',
    roman: 'Part IV',
    title: 'Operations & Quality',
    subtitle: 'Process mapping, PDCA improvement, legal foundations, and practical digital tools',
    image: '/src/assets/images/part_operations_plate_1796547189778.jpg',
    imageCaption: 'Plate 4 — Standard operating procedures and structured workspaces scale quality reliably.',
  },
  {
    id: 'part-5',
    roman: 'Part V',
    title: 'Leading at Scale',
    subtitle: 'Negotiation, crisis readiness, owner longevity, and the 90-day rollout plan',
  },
];

export const ALL_CHAPTERS: Chapter[] = [
  ...PART_1_AND_2_CHAPTERS,
  ...PART_3_CHAPTERS,
  ...PART_4_AND_5_CHAPTERS,
].sort((a, b) => a.number - b.number);

export const EN_ALL_CHAPTERS: Chapter[] = [
  ...EN_PART_1_AND_2_CHAPTERS,
  ...EN_PART_3_CHAPTERS,
  ...EN_PART_4_AND_5_CHAPTERS,
].sort((a, b) => a.number - b.number);

export const APPENDICES: AppendixInfo[] = [
  {
    id: 'app-a',
    letter: 'ሀ',
    title: 'አባሪ ሀ (Appendix A)፦ ባለ አንድ ገጽ ሳምንታዊ የቁጥጥር ሰሌዳ (Weekly Dashboard)',
    shortTitle: 'ሳምንታዊ ሰሌዳ',
    summary: 'በእጅ ያለ ጥሬ ገንዘብን፣ የሽፋን ሳምንታትን፣ የትርፍ ህዳጎችን፣ የተሰብሳቢ ሂሳቦች እርጅናን፣ የደመወዝ ጥምርታንና 3 ቁልፍ አመልካቾችን (KPIs) ይከታተሉ።',
    relatedChapter: 19,
  },
  {
    id: 'app-b',
    letter: 'ለ',
    title: 'አባሪ ለ (Appendix B)፦ የ13 ሳምንታት የጥሬ ገንዘብ ፍሰት ትንበያ ቅጽ (Cash Flow Forecast)',
    shortTitle: 'የ13 ሳምንታት ፍሰት',
    summary: 'ራስ-ሰር የተጣራ ፍሰት እና የመዝጊያ ቀሪ ሂሳብ ስሌት ያለው ተከታታይ የ13 ሳምንታት የጥሬ ገንዘብ ራዳር።',
    relatedChapter: 13,
  },
  {
    id: 'app-c',
    letter: 'ሐ',
    title: 'አባሪ ሐ (Appendix C)፦ ወርሃዊ የፋይናንስ ግምገማ ማረጋገጫ ዝርዝር (Monthly Review)',
    shortTitle: 'ወርሃዊ ግምገማ',
    summary: 'በትርፍና ኪሳራ (P&L)፣ በገንዘብ ፍሰት፣ በሀብትና ዕዳ (Balance Sheet)፣ በግብርና በባለቤቶች ላይ ያተኮሩ 12 የግዴታ የግምገማ እርምጃዎች።',
    relatedChapter: 19,
  },
  {
    id: 'app-d',
    letter: 'መ',
    title: 'አባሪ መ (Appendix D)፦ የኢትዮጵያ የደመወዝ እና የግብር መርሐ ግብር ቅጽ (Payroll Calendar)',
    shortTitle: 'የደመወዝና ግብር መርሐ ግብር',
    summary: 'የቅጥር ገቢ ግብር (ሰንጠረዥ «ሀ»)፣ ጡረታ (7% + 11%)፣ 15% VAT፣ 3% ዊዝሆልዲንግ፣ የትርፍ ግብር (ሰንጠረዥ «ሐ») እና የንግድ ፈቃድ እድሳት ቀነ-ገደቦችን ይከታተሉ።',
    relatedChapter: 16,
  },
  {
    id: 'app-e',
    letter: 'ሠ',
    title: 'አባሪ ሠ (Appendix E)፦ የቅጥር ውጤት መመዘኛ ካርድ (Hiring Scorecard)',
    shortTitle: 'የቅጥር መመዘኛ',
    summary: 'ከ1–5 ነጥብ የሚመዘን እና ከ3.5 የመቀበያ ገደብ አንጻር ራስ-ሰር ስሌት የሚሠራ የእጩ መመዘኛ ቅጽ።',
    relatedChapter: 6,
  },
  {
    id: 'app-f',
    letter: 'ረ',
    title: 'አባሪ ረ (Appendix F)፦ የውክልና ውይይት ቅጽ (Delegation Template)',
    shortTitle: 'የውክልና መመሪያ',
    summary: 'ውጤቱን፣ የሥልጣን ደረጃውን (1–5)፣ ወሰኖችን፣ የክትትል ጊዜውንና ሀብቶችን የሚሸፍን ባለ አምስት ክፍል የጽሑፍ የውክልና ሰነድ።',
    relatedChapter: 7,
  },
  {
    id: 'app-g',
    letter: 'ሰ',
    title: 'አባሪ ሰ (Appendix G)፦ የ30/60/90 ቀናት የሥራ ማስጀመሪያ ዕቅድ (Onboarding Plan)',
    shortTitle: 'የ30/60/90 ዕቅድ',
    summary: 'ከ60 የሥራ ቀናት ሕጋዊ የሙከራ ጊዜ ጋር የተጣጣሙ የቀናት 1–30፣ 31–60 እና 61–90 የመማር፣ የመሥራትና የማሳየት ምዕራፎች።',
    relatedChapter: 6,
  },
  {
    id: 'app-h',
    letter: 'ሸ',
    title: 'አባሪ ሸ (Appendix H)፦ የአቅራቢዎች ግምገማ ቅጽ (Supplier Evaluation)',
    shortTitle: 'የአቅራቢ ግምገማ',
    summary: 'በጥራት (30%)፣ በዋጋ (25%)፣ በአስተማማኝነት (25%)፣ በውሎች (10%) እና በሥነ-ምግባር (10%) ላይ የተመሠረተ ክብደት ያለው የአቅራቢ ምዘና።',
    relatedChapter: 15,
  },
  {
    id: 'app-i',
    letter: 'ቀ',
    title: 'አባሪ ቀ (Appendix I)፦ የሥጋት መዝገብ ቅጽ (Risk Register)',
    shortTitle: 'የሥጋት መዝገብ',
    summary: 'የንግድ ሥጋቶችን በመከሰት ዕድል (Likelihood) × ተጽዕኖ (Impact) ከተመደቡ መቀነሻ እርምጃዎችና ባለቤቶች ጋር ያስሉ።',
    relatedChapter: 24,
  },
  {
    id: 'app-j',
    letter: 'በ',
    title: 'አባሪ በ (Appendix J)፦ የሩብ ዓመት የማሰቢያ ቀን አጀንዳ (Thinking Day Agenda)',
    shortTitle: 'የማሰቢያ ቀን አጀንዳ',
    summary: 'ለሩብ ዓመት ስትራቴጂካዊ ማሰላሰያ የሚሆኑ የጠዋት፣ የቀትር፣ የከሰዓትና የምሽት መመሪያ ጥያቄዎች።',
    relatedChapter: 4,
  },
];

export const EN_APPENDICES: AppendixInfo[] = [
  {
    id: 'app-a',
    letter: 'A',
    title: 'Appendix A: One-Page Weekly Control Dashboard',
    shortTitle: 'Weekly Dashboard',
    summary: 'Track cash on hand, weeks of coverage, margins, A/R aging, payroll ratio, and your top 3 operational KPIs.',
    relatedChapter: 19,
  },
  {
    id: 'app-b',
    letter: 'B',
    title: 'Appendix B: 13-Week Rolling Cash Flow Forecast',
    shortTitle: '13-Week Cash Flow',
    summary: 'Rolling 13-week cash radar with automated net flow and closing balance calculation.',
    relatedChapter: 13,
  },
  {
    id: 'app-c',
    letter: 'C',
    title: 'Appendix C: Monthly Financial Review Checklist',
    shortTitle: 'Monthly Review',
    summary: 'Twelve mandatory monthly checks covering P&L, cash flow, balance sheet, taxes, and action owners.',
    relatedChapter: 19,
  },
  {
    id: 'app-d',
    letter: 'D',
    title: 'Appendix D: International Payroll & Tax Compliance Calendar',
    shortTitle: 'Payroll & Tax Calendar',
    summary: 'Track payroll withholdings, social security/pension contributions, VAT/GST/sales tax, corporate profit tax, and annual license/audit deadlines.',
    relatedChapter: 16,
  },
  {
    id: 'app-e',
    letter: 'E',
    title: 'Appendix E: Weighted Hiring Scorecard',
    shortTitle: 'Hiring Scorecard',
    summary: 'Score candidates 1–5 across five core criteria with automated weighting against the 3.5 hiring threshold.',
    relatedChapter: 6,
  },
  {
    id: 'app-f',
    letter: 'F',
    title: 'Appendix F: Five-Part Delegation Brief',
    shortTitle: 'Delegation Brief',
    summary: 'Written handoff covering measurable outcome, authority level (1–5), boundaries, check-in cadence, and resources.',
    relatedChapter: 7,
  },
  {
    id: 'app-g',
    letter: 'G',
    title: 'Appendix G: 30/60/90-Day Onboarding Plan',
    shortTitle: '30/60/90 Onboarding',
    summary: 'Structured Learn, Do, and Demonstrate milestones aligned with formal 30/60/90-day onboarding and probationary reviews.',
    relatedChapter: 6,
  },
  {
    id: 'app-h',
    letter: 'H',
    title: 'Appendix H: Weighted Supplier Evaluation',
    shortTitle: 'Supplier Evaluation',
    summary: 'Score vendors across Quality (30%), Price (25%), Reliability (25%), Terms (10%), and Ethics (10%).',
    relatedChapter: 15,
  },
  {
    id: 'app-i',
    letter: 'I',
    title: 'Appendix I: Business Risk Register',
    shortTitle: 'Risk Register',
    summary: 'Score enterprise risks by Likelihood × Impact alongside mitigation steps and accountable owners.',
    relatedChapter: 24,
  },
  {
    id: 'app-j',
    letter: 'J',
    title: 'Appendix J: Quarterly Thinking Day Agenda',
    shortTitle: 'Thinking Day Agenda',
    summary: 'Structured morning, midday, afternoon, and evening prompts for quarterly strategic reflection.',
    relatedChapter: 4,
  },
];

export { NINETY_DAY_SPRINTS };

export function getBookData(lang: BookLanguage): {
  meta: BookMeta;
  parts: BookPart[];
  chapters: Chapter[];
  appendices: AppendixInfo[];
  sprints: SprintWeek[];
} {
  if (lang === 'en') {
    return {
      meta: EN_BOOK_META,
      parts: EN_BOOK_PARTS,
      chapters: EN_ALL_CHAPTERS,
      appendices: EN_APPENDICES,
      sprints: EN_NINETY_DAY_SPRINTS,
    };
  }
  return {
    meta: BOOK_META,
    parts: BOOK_PARTS,
    chapters: ALL_CHAPTERS,
    appendices: APPENDICES,
    sprints: NINETY_DAY_SPRINTS,
  };
}

export function getActionId(chapterNumber: number, index: number): string {
  return `ch-${chapterNumber}-act-${index}`;
}

export const TOTAL_ACTION_COUNT = ALL_CHAPTERS.reduce(
  (acc, ch) => acc + ch.doThisNow.length,
  0,
);
