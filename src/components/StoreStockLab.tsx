import { useEffect, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Lightbulb,
  Package,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { BookLanguage } from '../types/book';

interface StoreStockLabProps {
  language: BookLanguage;
}

const STORE_CHECKLIST_KEY = 'ownerManagerStoreChecklist_v1';

interface StoreLabCopy {
  kicker: string;
  title: string;
  intro: string;
  goldenRuleLabel: string;
  goldenRuleText: string;
  rulesHeading: string;
  rules: { label: string; desc: string }[];
  fifoHeading: string;
  fifoParagraphs: string[];
  calcHeading: string;
  calcIntro: string;
  dailySalesLabel: string;
  dailySalesPlaceholder: string;
  leadTimeLabel: string;
  leadTimePlaceholder: string;
  safetyStockLabel: string;
  safetyStockPlaceholder: string;
  calcButton: string;
  calcError: string;
  calcResultTop: string;
  calcResultBottom: string;
  calcFormulaNote: string;
  checklistHeading: string;
  checklistIntro: string;
  checklistDoneLabel: string;
  checklistItems: { id: string; shift: string; text: string }[];
  quizHeading: string;
  quizQuestion: string;
  quizOptions: { id: 'a' | 'b' | 'c'; text: string; isCorrect: boolean }[];
  quizCorrectFeedback: string;
  quizWrongFeedback: string;
  quizResetLabel: string;
}

const STORE_LAB_COPY: Record<BookLanguage, StoreLabCopy> = {
  en: {
    kicker: 'Interactive Store & Stock Lab',
    title: 'Controlling Your Store & Stock',
    intro:
      'As an owner-manager, you wear two hats: you own the business (you want cash and profit), and you manage operations (you count the boxes and keep shelves stocked without tying up cash).',
    goldenRuleLabel: 'The Golden Rule of Stock',
    goldenRuleText:
      'Stock is just money sitting on a shelf. If it sits too long, you cannot pay your bills. Your goal is to buy it, sell it, and turn it back into cash as fast as possible.',
    rulesHeading: '1. The 3 Rules of Stock Control',
    rules: [
      {
        label: 'Count It',
        desc: 'You cannot manage what you do not measure. Count your inventory every week.',
      },
      {
        label: 'Track It',
        desc: 'Know what goes out (sales) and what comes in (deliveries).',
      },
      {
        label: 'Protect It',
        desc: 'Keep stock safe from theft, damage, and expiration.',
      },
    ],
    fifoHeading: '2. FIFO: First-In, First-Out',
    fifoParagraphs: [
      'Imagine you have a fridge full of milk. If you buy new milk and put it in front of the old milk, the old milk expires and you lose money.',
      'FIFO means you always sell the oldest stock first. Place newest items at the back of the shelf and bring older items to the front.',
    ],
    calcHeading: '3. Reorder Point Calculator',
    calcIntro:
      'If you sell 10 sneakers a day and delivery takes 3 days, waiting until stock hits zero costs 3 days of sales. Calculate your exact reorder trigger below:',
    dailySalesLabel: 'Average Daily Sales (Units)',
    dailySalesPlaceholder: 'e.g. 5',
    leadTimeLabel: 'Delivery Time (Days)',
    leadTimePlaceholder: 'e.g. 3',
    safetyStockLabel: 'Safety Stock (Extra units just in case)',
    safetyStockPlaceholder: 'e.g. 5',
    calcButton: 'Calculate My Reorder Point',
    calcError: 'Enter positive numbers for Average Daily Sales and Delivery Time.',
    calcResultTop: 'When your stock reaches:',
    calcResultBottom: "units left on the shelf, it's time to order more!",
    calcFormulaNote: 'Formula: (Daily Sales × Delivery Days) + Safety Stock',
    checklistHeading: '4. Daily Store Manager Checklist',
    checklistIntro:
      'Run these checks before opening and before closing each day:',
    checklistDoneLabel: 'completed',
    checklistItems: [
      {
        id: 'm1',
        shift: 'Morning',
        text: 'Count the cash in the register (the float) to confirm it matches your starting float.',
      },
      {
        id: 'm2',
        shift: 'Morning',
        text: 'Walk the aisles. Are the shelves neat, rotated (FIFO), and is the storefront clean?',
      },
      {
        id: 'm3',
        shift: 'Morning',
        text: 'Check your top-selling "Hot Items." Do any need to be reordered today?',
      },
      {
        id: 'e1',
        shift: 'Evening',
        text: 'Re-count the cash drawer and log the day’s total sales.',
      },
      {
        id: 'e2',
        shift: 'Evening',
        text: 'Lock the doors, shut down equipment, and secure high-value stock.',
      },
    ],
    quizHeading: '5. Quick Quiz: Are You a Stock Boss?',
    quizQuestion:
      'You have 50 shirts on the shelf and just received a new shipment of 50 identical shirts. Where do the new shirts go?',
    quizOptions: [
      {
        id: 'a',
        text: 'A) Right at the front of the shelf so customers see the new shipment first.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'B) At the back, while the older shirts stay in the front.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'C) In the storage room until the front shelf is completely empty.',
        isCorrect: false,
      },
    ],
    quizCorrectFeedback:
      'Correct! This is FIFO (First-In, First-Out). You always sell the oldest stock first so it does not expire, fade, or go out of style.',
    quizWrongFeedback:
      'Not quite. Remember FIFO (First-In, First-Out): sell the older stock at the front before the newly arrived stock.',
    quizResetLabel: 'Try Again',
  },
  am: {
    kicker: 'ተግባራዊ የመደብር እና የክምችት ቁጥጥር መለማመጃ',
    title: 'መደብርን እና ክምችትን በጥብቅ መቆጣጠር',
    intro:
      'እንደ ባለቤት-ሥራ አስኪያጅ ሁለት ኮፍያ ያደርጋሉ፦ የንግዱ ባለቤት ነዎት (ትርፍ እና ጥሬ ገንዘብ ይፈልጋሉ)፤ እንዲሁም ሥራ አስኪያጅ ነዎት (ሳጥኖችን መቁጠር እና መደርደሪያውን ሳያባክኑ መሙላት አለብዎት)።',
    goldenRuleLabel: 'የክምችት ወርቃማ ሕግ',
    goldenRuleText:
      'ክምችት በመደርደሪያ ላይ የተቀመጠ ጥሬ ገንዘብ ነው። ለረጅም ጊዜ ከተቀመጠ ወጪዎችዎን መክፈል አይችሉም። ግብዎ ዕቃውን ገዝቶ፣ ሸጦ እና በተቻለ ፍጥነት ወደ ጥሬ ገንዘብ መመለስ ነው።',
    rulesHeading: '1. ሦስቱ የክምችት ቁጥጥር ሕጎች',
    rules: [
      {
        label: 'ቁጠር (Count It)',
        desc: 'ያልለኩትን ነገር ማስተዳደር አይችሉም። ክምችትዎን በየሳምንቱ ይቁጠሩ።',
      },
      {
        label: 'ተከታተል (Track It)',
        desc: 'ምን ያህል እንደወጣ (ሽያጭ) እና ምን ያህል እንደገባ (አቅርቦት) በመዝገብ ይወቁ።',
      },
      {
        label: 'ጠብቅ (Protect It)',
        desc: 'ክምችትዎን ከስርቆት፣ ከብልሽት እና ጊዜው ከማለፉ (expiration) ይከላከሉ።',
      },
    ],
    fifoHeading: '2. FIFO፦ መጀመሪያ የገባ መጀመሪያ ይወጣል',
    fifoParagraphs: [
      'ወተት የሞላበት ማቀዝቀዣ እንዳለዎት ያስቡ። አዲስ የገዙትን ወተት ከአሮጌው ወተት ፊት ለፊት ካስቀመጡት አሮጌው ይበላሽና ገንዘብ ይከስራሉ።',
      'FIFO ማለት ሁልጊዜ መጀመሪያ የቆየውን ክምችት መሸጥ ነው። አዲስ የገቡ ዕቃዎችን ከኋላ ያስቀምጡና የቆዩትን ወደ ፊት ያምጡ።',
    ],
    calcHeading: '3. የዳግም ማዘዣ ነጥብ ማስያ (Reorder Point Calculator)',
    calcIntro:
      'በቀን 10 ጥንድ ጫማ የሚሸጡ ከሆነና አቅራቢው ለማድረስ 3 ቀን የሚወስድበት ከሆነ ክምችቱ ዜሮ እስኪሆን ከጠበቁ የ3 ቀን ሽያጭ ያጣሉ። ትክክለኛውን የማዘዣ ነጥብ ከታች ያስሉ፦',
    dailySalesLabel: 'አማካይ የዕለት ሽያጭ (ብዛት / Units)',
    dailySalesPlaceholder: 'ለምሳሌ 5',
    leadTimeLabel: 'የማድረሻ ጊዜ (ቀናት)',
    leadTimePlaceholder: 'ለምሳሌ 3',
    safetyStockLabel: 'የመጠባበቂያ ክምችት (Safety Stock)',
    safetyStockPlaceholder: 'ለምሳሌ 5',
    calcButton: 'ዳግም ማዘዣ ነጥቤን አስላ',
    calcError: 'እባክዎ ለዕለታዊ ሽያጭ እና ለማድረሻ ቀናት ከዜሮ የሚበልጡ ቁጥሮችን ያስገቡ።',
    calcResultTop: 'ክምችትዎ የሚከተለው ደረጃ ሲደርስ፦',
    calcResultBottom: 'ፍሬዎች መደርደሪያ ላይ ሲቀሩ አዲስ ትዕዛዝ የሚሰጡበት ጊዜ ነው!',
    calcFormulaNote: 'ቀመር፦ (ዕለታዊ ሽያጭ × የማድረሻ ቀናት) + የመጠባበቂያ ክምችት',
    checklistHeading: '4. ዕለታዊ የመደብር ሥራ አስኪያጅ ማረጋገጫ ዝርዝር',
    checklistIntro: 'ሱቁን ከመክፈትዎ በፊት እና ከመዝጋትዎ በፊት እነዚህን ያረጋግጡ፦',
    checklistDoneLabel: 'ተፈጽሟል',
    checklistItems: [
      {
        id: 'm1',
        shift: 'ጠዋት',
        text: 'በካዝና/መመዝገቢያ ውስጥ ያለውን የመነሻ ገንዘብ (Float) ከተመዘገበው ጋር መመሳሰሉን ይቁጠሩ።',
      },
      {
        id: 'm2',
        shift: 'ጠዋት',
        text: 'መደርደሪያዎቹን ይዞሩ፦ ዕቃዎቹ የተስተካከሉና በFIFO የተደረደሩ መሆናቸውን፣ የሱቁ ፊት ንጹሕ መሆኑን ያረጋግጡ።',
      },
      {
        id: 'm3',
        shift: 'ጠዋት',
        text: 'በፍጥነት የሚሸጡ ዋና ዕቃዎችን (Hot Items) ይፈትሹ፤ ዛሬ መታዘዝ ያለበት አለ?',
      },
      {
        id: 'e1',
        shift: 'ማታ',
        text: 'የካዝናውን ገንዘብ እንደገና ይቁጠሩና የዕለቱን አጠቃላይ ሽያጭ ይመዝግቡ።',
      },
      {
        id: 'e2',
        shift: 'ማታ',
        text: 'በሮችን ይቆልፉ፣ መብራቶችንና ማሽኖችን ያጥፉ፣ ከፍተኛ ዋጋ ያላቸውን ዕቃዎች በጥንቃቄ ያስቀምጡ።',
      },
    ],
    quizHeading: '5. ፈጣን ፈተና፦ የክምችት አመራርዎን ይፈትሹ',
    quizQuestion:
      'መደርደሪያ ላይ 50 ሸሚዞች አሉዎት፤ አሁን ደግሞ 50 ተመሳሳይ አዲስ ሸሚዞች ገቡ። አዲሶቹ ሸሚዞች የት መቀመጥ አለባቸው?',
    quizOptions: [
      {
        id: 'a',
        text: 'ሀ) ደንበኞች አዲሱን እንዲያዩት ልክ ከፊት ለፊት ይቀመጣሉ።',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'ለ) ከኋላ ይቀመጣሉ፤ የቆዩት ሸሚዞች ግን ከፊት ይቆያሉ።',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'ሐ) የፊቱ መደርደሪያ ሙሉ በሙሉ ባዶ እስኪሆን መጋዘን ውስጥ ይቆያሉ።',
        isCorrect: false,
      },
    ],
    quizCorrectFeedback:
      'ትክክል! ይህ FIFO (መጀመሪያ የገባ መጀመሪያ ይወጣል) ነው። የቆየው ዕቃ ሳይበላሽ ወይም ፋሽኑ ሳያልፍ ሁልጊዜ መጀመሪያ መሸጥ አለበት።',
    quizWrongFeedback:
      'ትክክል አይደለም። FIFOን ያስታውሱ (መጀመሪያ የገባ መጀመሪያ ይወጣል)፦ ከአዲሱ በፊት ከፊት ያለውን የቆየ ክምችት መሸጥ አለብዎት።',
    quizResetLabel: 'እንደገና ሞክር',
  },
};

export function StoreStockLab({ language }: StoreStockLabProps) {
  const copy = STORE_LAB_COPY[language];

  // Reorder Point Calculator State
  const [dailySalesInput, setDailySalesInput] = useState<string>('');
  const [leadTimeInput, setLeadTimeInput] = useState<string>('');
  const [safetyStockInput, setSafetyStockInput] = useState<string>('5');
  const [calcSubmitted, setCalcSubmitted] = useState<boolean>(false);
  const [calcError, setCalcError] = useState<boolean>(false);

  const dailySales = parseFloat(dailySalesInput);
  const leadTime = parseFloat(leadTimeInput);
  const safetyStock = parseFloat(safetyStockInput) || 0;

  const isValidInputs =
    !Number.isNaN(dailySales) &&
    dailySales > 0 &&
    !Number.isNaN(leadTime) &&
    leadTime > 0 &&
    safetyStock >= 0;

  const reorderPoint = isValidInputs ? Math.ceil(dailySales * leadTime + safetyStock) : null;

  const handleCalculateReorder = (e: React.FormEvent) => {
    e.preventDefault();
    setCalcSubmitted(true);
    setCalcError(!isValidInputs);
  };

  // Daily Store Manager Checklist State (persisted in localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORE_CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORE_CHECKLIST_KEY, JSON.stringify(checkedItems));
    } catch {
      // ignore storage errors
    }
  }, [checkedItems]);

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checklistDoneCount = copy.checklistItems.filter((item) => checkedItems[item.id]).length;

  // Quick Quiz State
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | null>(null);
  const selectedQuizChoice = copy.quizOptions.find((o) => o.id === selectedOption);

  return (
    <section
      aria-label={copy.title}
      className="mt-10 rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141518]"
    >
      <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#7C3AED] dark:text-[#A78BFA]">
          <Package className="h-3.5 w-3.5" />
          <span>{copy.kicker}</span>
        </div>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F7F8F8]">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#8A8F98]">
          {copy.intro}
        </p>
      </div>

      {/* Golden Rule Callout */}
      <div className="mt-5 rounded-[8px] border border-slate-200 border-l-2 border-l-[#8B5CF6] bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:border-l-[#8B5CF6] dark:bg-[#0D0E11]">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]" />
          <p className="text-sm leading-relaxed text-[#334155] dark:text-[#C8CDD5]">
            <strong className="font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {copy.goldenRuleLabel}:{' '}
            </strong>
            {copy.goldenRuleText}
          </p>
        </div>
      </div>

      {/* 3 Rules + FIFO */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
          <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
            {copy.rulesHeading}
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
            {copy.rules.map((rule) => (
              <li key={rule.label}>
                <strong className="font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                  {rule.label}:{' '}
                </strong>
                {rule.desc}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0D0E11]">
          <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
            {copy.fifoHeading}
          </h3>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
            {copy.fifoParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Reorder Point Calculator */}
      <div className="mt-6 rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 shrink-0 text-[#5E6AD2] dark:text-[#A78BFA]" />
          <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
            {copy.calcHeading}
          </h3>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
          {copy.calcIntro}
        </p>

        <form onSubmit={handleCalculateReorder} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="store-daily-sales"
                className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
              >
                {copy.dailySalesLabel}
              </label>
              <input
                id="store-daily-sales"
                type="number"
                min="1"
                inputMode="decimal"
                value={dailySalesInput}
                onChange={(e) => {
                  setDailySalesInput(e.target.value);
                  if (calcError) setCalcError(false);
                }}
                placeholder={copy.dailySalesPlaceholder}
                className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="store-lead-time"
                className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
              >
                {copy.leadTimeLabel}
              </label>
              <input
                id="store-lead-time"
                type="number"
                min="1"
                inputMode="decimal"
                value={leadTimeInput}
                onChange={(e) => {
                  setLeadTimeInput(e.target.value);
                  if (calcError) setCalcError(false);
                }}
                placeholder={copy.leadTimePlaceholder}
                className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="store-safety-stock"
                className="mb-1 block text-xs font-medium text-[#475569] dark:text-[#8A8F98]"
              >
                {copy.safetyStockLabel}
              </label>
              <input
                id="store-safety-stock"
                type="number"
                min="0"
                inputMode="decimal"
                value={safetyStockInput}
                onChange={(e) => setSafetyStockInput(e.target.value)}
                placeholder={copy.safetyStockPlaceholder}
                className="w-full rounded-[8px] border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#5E6AD2] focus:outline-none dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:placeholder-[#5C616B] tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#64748B] dark:text-[#8A8F98]">
              {copy.calcFormulaNote}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-[8px] bg-[#5E6AD2] px-4 py-2 text-xs font-medium text-white hover:bg-[#6E79E0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.calcButton}
            </button>
          </div>
        </form>

        {calcSubmitted && calcError ? (
          <div className="mt-3 flex items-center gap-2 rounded-[8px] border border-[#EF4444]/30 bg-[#EF4444]/10 px-3.5 py-2.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>{copy.calcError}</span>
          </div>
        ) : null}

        {reorderPoint !== null && (calcSubmitted || (dailySalesInput !== '' && leadTimeInput !== '')) ? (
          <div className="mt-4 rounded-[8px] border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-center">
            <p className="text-xs font-medium text-[#334155] dark:text-[#C8CDD5]">
              {copy.calcResultTop}
            </p>
            <div className="mt-1 font-mono text-3xl font-semibold text-[#059669] dark:text-[#34D399] tabular-nums">
              {reorderPoint.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
              {copy.calcResultBottom}
            </p>
          </div>
        ) : null}
      </div>

      {/* Daily Store Manager Checklist */}
      <div className="mt-6 rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {copy.checklistHeading}
            </h3>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums ${
              checklistDoneCount === copy.checklistItems.length
                ? 'border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                : checklistDoneCount > 0
                  ? 'border-[#8B5CF6]/32 bg-[#8B5CF6]/14 text-[#7C3AED] dark:text-[#A78BFA]'
                  : 'border-[#F59E0B]/30 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FBBF24]'
            }`}
          >
            {checklistDoneCount} / {copy.checklistItems.length} {copy.checklistDoneLabel}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#475569] dark:text-[#8A8F98]">
          {copy.checklistIntro}
        </p>

        <ul className="mt-3.5 space-y-2">
          {copy.checklistItems.map((item) => {
            const isChecked = Boolean(checkedItems[item.id]);
            return (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2.5 transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#141518] dark:hover:border-white/[0.16]">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#5E6AD2] cursor-pointer"
                  />
                  <span
                    className={`text-xs leading-relaxed ${
                      isChecked
                        ? 'line-through text-[#64748B] dark:text-[#5C616B]'
                        : 'text-[#0F172A] dark:text-[#F7F8F8]'
                    }`}
                  >
                    <strong className="font-semibold text-[#5E6AD2] dark:text-[#A78BFA]">
                      {item.shift}:{' '}
                    </strong>
                    {item.text}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Quick Quiz: Stock Boss */}
      <div className="mt-6 rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-5 dark:border-white/[0.08] dark:bg-[#0D0E11]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 shrink-0 text-[#5E6AD2] dark:text-[#A78BFA]" />
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
              {copy.quizHeading}
            </h3>
          </div>
          {selectedOption !== null && (
            <button
              type="button"
              onClick={() => setSelectedOption(null)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{copy.quizResetLabel}</span>
            </button>
          )}
        </div>

        <p className="mt-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F7F8F8]">
          {copy.quizQuestion}
        </p>

        <div className="mt-3 space-y-2">
          {copy.quizOptions.map((opt) => {
            const isPicked = selectedOption === opt.id;
            const answered = selectedOption !== null;
            let stateClasses =
              'border-slate-200 bg-white text-[#334155] hover:border-[#5E6AD2] dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#C8CDD5] dark:hover:border-[#8B5CF6]';
            if (answered) {
              if (opt.isCorrect) {
                stateClasses =
                  'border-[#10B981]/50 bg-[#10B981]/12 text-[#059669] dark:text-[#34D399] font-medium';
              } else if (isPicked) {
                stateClasses =
                  'border-[#EF4444]/50 bg-[#EF4444]/12 text-[#DC2626] dark:text-[#F87171]';
              } else {
                stateClasses =
                  'border-slate-200 bg-white/60 text-[#64748B] opacity-70 dark:border-white/[0.06] dark:bg-[#141518]/60 dark:text-[#5C616B]';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={answered}
                onClick={() => setSelectedOption(opt.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-[8px] border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                } ${stateClasses}`}
              >
                <span>{opt.text}</span>
                {answered && opt.isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
                ) : null}
                {answered && isPicked && !opt.isCorrect ? (
                  <XCircle className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#F87171]" />
                ) : null}
              </button>
            );
          })}
        </div>

        {selectedQuizChoice && (
          <div
            className={`mt-3 rounded-[8px] border px-3.5 py-2.5 text-xs font-medium ${
              selectedQuizChoice.isCorrect
                ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#059669] dark:text-[#34D399]'
                : 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#DC2626] dark:text-[#F87171]'
            }`}
          >
            {selectedQuizChoice.isCorrect
              ? copy.quizCorrectFeedback
              : copy.quizWrongFeedback}
          </div>
        )}
      </div>
    </section>
  );
}
