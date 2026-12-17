import type { BookLanguage } from '../types/book';

export interface PillarNote {
  id: string;
  number: number;
  shortTitle: string;
  fullTitle: string;
  ruleLine: string;
  bullets: string[];
  linkedChapter: number;
}

export interface ChapterPlainGuide {
  summary: string[];
  doToday: string[];
}

export interface SimpleGoalCard {
  id: string;
  periodLabel: string;
  title: string;
  subtitle: string;
  pillarTags: string[];
  checklist: string[];
}

export interface WeeklyTaskGroup {
  id: string;
  title: string;
  badge: string;
  items: { id: string; text: string }[];
}

export interface GlossaryEntry {
  term: string;
  plainDefinition: string;
}

export interface PlainLanguageBundle {
  ownerVsManager: {
    kicker: string;
    title: string;
    ownerRole: string;
    managerRole: string;
    rule: string;
    dailyQuestionLabel: string;
    dailyQuestion: string;
  };
  eightPillarsHeader: {
    kicker: string;
    title: string;
    subtitle: string;
    openChapterLabel: string;
  };
  eightPillars: PillarNote[];
  chapterUi: {
    simpleModeLabel: string;
    simpleModeActiveHint: string;
    summaryTitle: string;
    doTodayButtonOpen: string;
    doTodayButtonClosed: string;
    doTodayTitle: string;
    doTodayHint: string;
  };
  chapterGuides: Record<number, ChapterPlainGuide>;
  accountingMoneyLab: {
    kicker: string;
    title: string;
    subtitle: string;
    dailyCheckTitle: string;
    cashInLabel: string;
    cashOutLabel: string;
    netFlowLabel: string;
    revenueVsProfitTitle: string;
    revenueVsProfitBullets: string[];
    rulesTitle: string;
    rulesChecklist: { id: string; text: string }[];
  };
  weeklyActionGroupsTitle: string;
  weeklyActionGroupsSubtitle: string;
  weeklyResetLabel: string;
  weeklyGroups: WeeklyTaskGroup[];
  ninetyDayGoalsTitle: string;
  ninetyDayGoalsSubtitle: string;
  threeStepGoals: SimpleGoalCard[];
  appendicesExtras: {
    tabTemplatesLabel: string;
    tabLegalToolsLabel: string;
    tabGlossaryLabel: string;
    legalTitle: string;
    legalSubtitle: string;
    legalRule: string;
    legalChecklist: { id: string; text: string }[];
    toolsTitle: string;
    toolsSubtitle: string;
    toolsRule: string;
    toolsChecklist: { id: string; text: string }[];
    glossaryTitle: string;
    glossarySubtitle: string;
    glossary: GlossaryEntry[];
  };
}

export const PLAIN_ENGLISH_DATA: Record<BookLanguage, PlainLanguageBundle> = {
  en: {
    ownerVsManager: {
      kicker: 'Plain-English Quick Guide · The 8 Essentials',
      title: 'Owner vs. Manager: Wear Both Hats Well',
      ownerRole: 'Owner = puts money at risk, keeps profit, decides why the business exists.',
      managerRole: 'Manager = gets results through people and systems, not by doing everything alone.',
      rule: 'Stop saying "I’ll do it faster myself." Teach someone else once, save time forever.',
      dailyQuestionLabel: 'Daily Check',
      dailyQuestion: 'Ask: "Am I working IN the business or ON the business today?"',
    },
    eightPillarsHeader: {
      kicker: '8-Point Owner Dashboard',
      title: 'The 8 Building Blocks in Plain English',
      subtitle: 'Short, 6th-grade level rules covering every part of running a growing business. Click any card to inspect the key habits or jump straight to its chapter.',
      openChapterLabel: 'Open Chapter',
    },
    eightPillars: [
      {
        id: 'mindset',
        number: 1,
        shortTitle: 'Mindset',
        fullTitle: '1. Mindset Shift: Owner vs. Manager',
        ruleLine: 'Rule: Teach someone else once, save time forever.',
        bullets: [
          'Owner puts money at risk and keeps the profit.',
          'Manager builds people and systems instead of doing every task alone.',
          'Ask daily: "Am I working in the business or on the business?"',
        ],
        linkedChapter: 1,
      },
      {
        id: 'money',
        number: 2,
        shortTitle: 'Money',
        fullTitle: '2. Money & Finance (The Fuel)',
        ruleLine: 'Rule: Separate business money and personal money in two accounts.',
        bullets: [
          'Cash flow = money in minus money out. Check it every day.',
          'Revenue is all sales. Profit is what stays after paying every bill.',
          'Save part of every good month for slow months, taxes, and repairs.',
          'Keep every receipt and write down every sale the same day.',
        ],
        linkedChapter: 13,
      },
      {
        id: 'people',
        number: 3,
        shortTitle: 'People',
        fullTitle: '3. People & Team Management',
        ruleLine: 'Rule: Hire slow, fire fast. Pick reliable people who want to learn.',
        bullets: [
          'Write down a clear list of what each person owns.',
          'Train in 3 steps: "I show you → We do it together → You do it alone."',
          'Delegate repeat jobs first. Check in weekly—do not hover.',
          'Speak clearly: one goal, one message, zero confusion.',
        ],
        linkedChapter: 6,
      },
      {
        id: 'operations',
        number: 4,
        shortTitle: 'Operations',
        fullTitle: '4. Operations (How Work Gets Done)',
        ruleLine: 'Rule: A new worker should follow your checklist without guessing.',
        bullets: [
          'SOP: A simple step-by-step checklist for doing a job right every time.',
          'Inventory: Know what you have, what sells, and when to reorder.',
          'Quality check: Use a 3–5 item check before work leaves your hands.',
        ],
        linkedChapter: 15,
      },
      {
        id: 'marketing',
        number: 5,
        shortTitle: 'Marketing',
        fullTitle: '5. Marketing & Sales (Customers)',
        ruleLine: 'Rule: It is cheaper to keep a happy customer than find a new one.',
        bullets: [
          'Know your customer: who buys, what they want, and why they pick you.',
          'Use the 4 Ps: Product, Price, Place, and Promotion.',
          'Promote simply: word of mouth, WhatsApp, flyers, signs, great service.',
        ],
        linkedChapter: 23,
      },
      {
        id: 'legal',
        number: 6,
        shortTitle: 'Legal',
        fullTitle: '6. Legal & Compliance (Stay Safe)',
        ruleLine: 'Rule: When unsure, ask an accountant or business office before signing.',
        bullets: [
          'Register your business and keep every required license current.',
          'Track income tax, sales/VAT tax, and payroll taxes from day one.',
          'Put big deals in writing and carry basic equipment or shop insurance.',
        ],
        linkedChapter: 21,
      },
      {
        id: 'strategy',
        number: 7,
        shortTitle: 'Strategy',
        fullTitle: '7. Strategy & Planning',
        ruleLine: 'Rule: If it is not written down and measured, it is just a wish.',
        bullets: [
          'Write a one-page plan: what you sell, who buys, cost, and profit.',
          'Set clear targets like "Sell 50 units this month" or "Cut waste 10%."',
          'Review monthly: what worked, what failed, and what changes next month.',
        ],
        linkedChapter: 3,
      },
      {
        id: 'tools',
        number: 8,
        shortTitle: 'Tools',
        fullTitle: '8. Tools & Support',
        ruleLine: 'Rule: You do not need to know everything—just know who to ask.',
        bullets: [
          'Start simple: one notebook or spreadsheet for cash, sales, and buyers.',
          'Find a mentor who has run a business before.',
          'Join a local business group and get bookkeeping/tax help early.',
        ],
        linkedChapter: 22,
      },
    ],
    chapterUi: {
      simpleModeLabel: 'Simple Mode',
      simpleModeActiveHint: 'Showing plain summary, headings, bullet lists, and checklists.',
      summaryTitle: 'Plain-English Summary',
      doTodayButtonOpen: 'Hide "Do This Today"',
      doTodayButtonClosed: 'Do This Today (3 Quick Checks)',
      doTodayTitle: 'Do This Today',
      doTodayHint: 'Three tiny steps you can finish before today ends.',
    },
    chapterGuides: {
      1: {
        summary: [
          'You cannot grow if you keep doing every task yourself.',
          'An owner takes the risk and sets direction; a manager runs people and systems.',
          'Stop saying "I will do it faster myself." Teach someone once to save time forever.',
        ],
        doToday: [
          'Write down 3 tasks you did today that another team member could learn.',
          'Ask yourself right now: "Am I working IN the business or ON the business?"',
          'Pick one small daily task and show someone else how to do it.',
        ],
      },
      2: {
        summary: [
          'Calm leaders build calm teams; panic spreads faster than bad news.',
          'Never make big money or firing decisions while angry or rushed.',
          'Protect your sleep, health, and focus so your judgment stays sharp.',
        ],
        doToday: [
          'Wait 24 hours before replying to one frustrating message or issue.',
          'Take a 15-minute quiet walk without your phone to clear your head.',
          'Notice one moment where staying calm helped your team solve a problem.',
        ],
      },
      3: {
        summary: [
          'A long strategy book sits on a shelf; a one-page plan guides your week.',
          'State clearly what you sell, who buys it, what it costs, and how you make profit.',
          'If a goal is not written down and measured, it is just a wish.',
        ],
        doToday: [
          'Write your one-sentence goal for sales this month on a single sheet of paper.',
          'Write down your top 2 customer types and why they buy from you.',
          'Check one number that shows if this week is ahead or behind target.',
        ],
      },
      4: {
        summary: [
          'The buck stops with you—blaming staff or the economy fixes nothing.',
          'Profit is your reward for carrying real risk when bills come due.',
          'Review what worked and what failed every month without hiding from bad news.',
        ],
        doToday: [
          'List one problem you blamed on outside events and write one step you can fix.',
          'Put a 2-hour calendar block this quarter just for quiet business planning.',
          'Thank one employee who took ownership of a problem this week.',
        ],
      },
      5: {
        summary: [
          'One person cannot supervise 50 people directly—you need team leaders.',
          'Give each department head one clear result they own.',
          'Build simple boxes on an org chart so every worker knows who to ask.',
        ],
        doToday: [
          'Draw a quick box chart showing who reports to whom in your business.',
          'Check if any worker takes orders from two bosses—fix one clear line.',
          'Write one main outcome for each manager or lead person.',
        ],
      },
      6: {
        summary: [
          'Hire slow and fire fast: pick reliable people who want to learn.',
          'Give every role a simple list of what they must deliver.',
          'Put warnings in writing and let toxic behavior go quickly.',
        ],
        doToday: [
          'Write 5 simple things a great hire needs for your next open role.',
          'Write down the 3 things a new worker must learn in week one.',
          'Put any open staff warning or agreement clearly in writing today.',
        ],
      },
      7: {
        summary: [
          'Delegation fails when you dump tasks without clear instructions.',
          'Delegate repeat jobs first, explain the goal, and set a weekly check-in.',
          'Do not hover over workers—check results, not every mouse click.',
        ],
        doToday: [
          'Pick one repeat job and write down the exact final result you expect.',
          'Set a 10-minute weekly check-in time instead of interrupting daily.',
          'Give one worker permission to make small choices up to a clear limit.',
        ],
      },
      8: {
        summary: [
          'Short, clear communication beats long speeches: one goal, one message.',
          'Run fast 10-minute weekly check-ins instead of messy hallway talks.',
          'Always ask staff to repeat back the plan in their own words.',
        ],
        doToday: [
          'Write a short 3-bullet update of this week’s top priorities for your team.',
          'Hold one 10-minute morning huddle with clear goals for the day.',
          'Put today’s most important verbal instruction in writing (SMS/chat/note).',
        ],
      },
      9: {
        summary: [
          'Culture is what happens when you are not in the room.',
          'Pay fairly on time, treat people with respect, and praise good work publicly.',
          'It costs far less to keep a good worker than train a stranger.',
        ],
        doToday: [
          'Thank one reliable worker specifically for a job well done today.',
          'Ask one quiet team member what slows them down at work.',
          'Fix one small annoyance in your shop or workplace before closing.',
        ],
      },
      10: {
        summary: [
          'Train with 3 easy steps: I show you → We do it together → You do it alone.',
          'Cross-train two people on every key task so one sick day never stops work.',
          'Good training pays for itself through fewer errors and less waste.',
        ],
        doToday: [
          'Use the 3-step training rule on one job with a staff member today.',
          'List your top 3 critical tasks and check who can cover if someone is away.',
          'Spend 15 minutes teaching a worker why a rule matters, not just how.',
        ],
      },
      11: {
        summary: [
          'Revenue is all the money coming in; profit is what is left after paying bills.',
          'Never treat money in the cash drawer as personal spending money.',
          'Keep business cash and personal cash in two separate accounts.',
        ],
        doToday: [
          'Verify your business cash and personal cash are in completely separate accounts.',
          'Write down yesterday’s total sales and estimate how much is real profit.',
          'Keep every paper receipt from today in one envelope or folder.',
        ],
      },
      12: {
        summary: [
          'Double-entry bookkeeping checks every dollar twice so errors get caught.',
          'Assets are what you own; Liabilities are debts; Equity is what belongs to you.',
          'You do not need to be a CPA—just check your reports monthly.',
        ],
        doToday: [
          'Write down your 3 biggest business assets (cash, stock, equipment) today.',
          'List every loan or supplier bill you currently owe.',
          'Make sure every sale and expense today gets written in one ledger or app.',
        ],
      },
      13: {
        summary: [
          'Cash flow = money in minus money out. Check it every single day.',
          'A business can show profit on paper and still go broke without cash in the bank.',
          'Save part of every good month for slow months, taxes, and surprise repairs.',
        ],
        doToday: [
          'Check today’s starting bank cash, cash in, cash out, and ending cash.',
          'Move a small percentage of today’s profit into a separate rainy-day reserve.',
          'List all cash bills due in the next 14 days so nothing surprises you.',
        ],
      },
      14: {
        summary: [
          'Unpaid customer credit is an interest-free loan you give away.',
          'Set clear payment terms up front and follow up the day an invoice is late.',
          'Do not keep selling on credit to customers who have not paid old bills.',
        ],
        doToday: [
          'List the top 3 customers who owe you money right now.',
          'Send a polite reminder message to the oldest overdue invoice today.',
          'Write a clear 1-line rule for who gets credit and for how many days.',
        ],
      },
      15: {
        summary: [
          'Stock sitting on shelves is cash you cannot use to pay bills.',
          'Use FIFO (First-In, First-Out): sell older goods before newer ones.',
          'Know your Reorder Point so hot items never run out.',
        ],
        doToday: [
          'Walk your shelf or storeroom and move older stock to the front (FIFO).',
          'Pick your top 3 best-selling items and calculate their Reorder Points.',
          'Spot one slow item that has sat too long and plan a discount to turn it into cash.',
        ],
      },
      16: {
        summary: [
          'Pay people the exact right amount on the exact promised day—every time.',
          'Separate gross pay, deductions, and employer tax liabilities cleanly.',
          'Late payroll destroys team trust faster than almost any other mistake.',
        ],
        doToday: [
          'Check the next payday on your calendar and verify cash is set aside.',
          'Confirm every worker’s time/attendance record is complete for this week.',
          'Verify payroll taxes and pension filings are scheduled before the deadline.',
        ],
      },
      17: {
        summary: [
          'Cash leaks fast when anyone can dip into the drawer without receipts.',
          'Keep petty cash small, locked, and matched to written vouchers.',
          'Check your bank account balance against your records every week.',
        ],
        doToday: [
          'Count the petty cash box and verify every dollar out has a receipt.',
          'Open your bank app and match today’s bank balance against your sales log.',
          'Confirm only trusted, assigned people have keys or payment approvals.',
        ],
      },
      18: {
        summary: [
          'Tax money collected from customers is not yours—set it aside immediately.',
          'Keep clean receipts and invoices from day one so audits never scare you.',
          'Ask a qualified accountant before signing tax forms you do not understand.',
        ],
        doToday: [
          'Put VAT/sales tax money into a separate tax bucket so it is never spent.',
          'Mark every tax filing deadline for this month on your phone calendar.',
          'Check that every purchase receipt today shows a valid tax invoice/ID.',
        ],
      },
      19: {
        summary: [
          'Read 3 simple numbers every month: Sales, Profit, and Cash in Bank.',
          'Compare this month against last month and your target—spot drops early.',
          'If you wait until year-end to check numbers, small leaks become disasters.',
        ],
        doToday: [
          'Look at your monthly sales vs. target for this month so far.',
          'Check your three biggest expenses this month and ask where waste hides.',
          'Book a 30-minute review slot on the 1st of next month to read your numbers.',
        ],
      },
      20: {
        summary: [
          'Write simple SOPs (step-by-step checklists) so work is done right every time.',
          'Use a 3–5 item quality check before any product or service reaches a customer.',
          'Goal: a brand-new employee can follow your checklist without guessing.',
        ],
        doToday: [
          'Write one 5-step checklist for a task your team repeats every day.',
          'Create a 3-point quality check before orders leave your shop.',
          'Watch one job get done today and remove one wasted step.',
        ],
      },
      21: {
        summary: [
          'Keep business registration, local permits, and licenses current.',
          'Put major supplier, lease, and partner deals in writing—even simple ones.',
          'Get basic insurance for your shop or equipment; ask a lawyer/accountant first.',
        ],
        doToday: [
          'Check the expiry date on your main business license and write it on a calendar.',
          'Put one informal handshake agreement into a simple signed 1-page note.',
          'Confirm your shop/equipment insurance policy is active and easy to find.',
        ],
      },
      22: {
        summary: [
          'Use simple tools first: a notebook or spreadsheet for cash, sales, and buyers.',
          'Add cheap, easy software only when it saves real hours every week.',
          'Back up your records and customer list so a lost phone never hurts you.',
        ],
        doToday: [
          'Set up one clean notebook or spreadsheet tab for daily cash in and out.',
          'Save your customer phone numbers and sales list in a backed-up sheet.',
          'Drop one messy paper habit by using one clear template instead.',
        ],
      },
      23: {
        summary: [
          'Know your customer: who buys, what they need, and why they choose you.',
          'Use the 4 Ps: Product, Price, Place, and Promotion—and great service.',
          'In deals, compare 2+ suppliers and protect long-term happy relationships.',
        ],
        doToday: [
          'Ask 2 happy customers why they chose you and what else they wish you sold.',
          'Send a helpful message or follow-up on WhatsApp/social to 5 past buyers.',
          'Compare prices from a second supplier before placing your next big order.',
        ],
      },
      24: {
        summary: [
          'Prepare for problems before they hit: cash reserves, backup suppliers, and locks.',
          'When crisis strikes, protect people first, cash second, and reputation third.',
          'Never hide from bad news—face the facts early while options still exist.',
        ],
        doToday: [
          'Identify the #1 risk that could stop your business for a week and list 1 backup.',
          'Make sure you have a second backup supplier phone number saved.',
          'Verify your emergency cash reserve goal is written down.',
        ],
      },
      25: {
        summary: [
          'A burned-out owner makes expensive mistakes; build rest into your week.',
          'Find a mentor who has run a business before and learn from their scars.',
          'You do not need to know everything—you need to know who to ask.',
        ],
        doToday: [
          'Schedule one full evening or day off this week with zero work messages.',
          'Message one experienced business owner or mentor to ask for a 20-minute coffee.',
          'Pick one small time-waster to drop or delegate starting tomorrow.',
        ],
      },
      26: {
        summary: [
          'Change takes 90 days of steady action, not one weekend of reading.',
          'Days 1–30 fix money & mindset; 31–60 fix people & ops; 61–90 fix sales, legal & tools.',
          'Keep your weekly habits small, measured, and written down.',
        ],
        doToday: [
          'Pick Day 1–30’s #1 goal and write it where you see it every morning.',
          'Book 15 minutes every Sunday to check off your weekly Action Plan.',
          'Share your 90-day goal with one trusted friend or mentor to stay accountable.',
        ],
      },
    },
    accountingMoneyLab: {
      kicker: 'Point 2 · Money & Finance (The Fuel)',
      title: 'Money Essentials: Daily Cash Check & Core Rules',
      subtitle:
        'You do not need an accounting degree. Check your cash daily, keep business money separate, and protect profit.',
      dailyCheckTitle: 'Daily Cash-Flow Check (Money In − Money Out)',
      cashInLabel: 'Cash In Today ($)',
      cashOutLabel: 'Cash Out Today ($)',
      netFlowLabel: 'Today’s Cash Flow',
      revenueVsProfitTitle: 'Revenue vs. Profit (Never Mix Them Up)',
      revenueVsProfitBullets: [
        'Revenue = all the money coming in from sales before paying any bills.',
        'Profit = what is actually left after paying ingredients, rent, staff, and taxes.',
        'Simple habit: Keep every receipt and write down every sale the same day.',
      ],
      rulesTitle: 'Daily & Monthly Money Rules Checklist',
      rulesChecklist: [
        { id: 'm-cashflow', text: 'Check Cash Flow today (money in minus money out).' },
        { id: 'm-separate', text: 'Rule 1: Keep business money and personal money in separate accounts.' },
        { id: 'm-rainyday', text: 'Rule 2: Save part of every good month for slow months, taxes, and repairs.' },
        { id: 'm-receipts', text: 'Keep every receipt and log every sale before closing today.' },
      ],
    },
    weeklyActionGroupsTitle: 'Weekly Owner Habits: Operations & Marketing',
    weeklyActionGroupsSubtitle: 'Point 4 (How Work Gets Done) & Point 5 (Getting Customers) — repeat these simple checks every week.',
    weeklyResetLabel: 'Reset Weekly Checks',
    weeklyGroups: [
      {
        id: 'ops-weekly',
        title: 'Point 4 · Operations Weekly Tasks',
        badge: 'SOPs & Inventory',
        items: [
          { id: 'wk-sop', text: 'Update or check 1 simple SOP checklist so any worker can do the job without guessing.' },
          { id: 'wk-inv', text: 'Count fast-selling stock, move old items forward (FIFO), and reorder before running out.' },
          { id: 'wk-qc', text: 'Run a 3–5 point Quality Check before goods or services go to customers.' },
        ],
      },
      {
        id: 'sales-weekly',
        title: 'Point 5 · Marketing & Sales Weekly Tasks (4 Ps)',
        badge: 'Product · Price · Place · Promotion',
        items: [
          { id: 'wk-cust', text: 'Know your customer: ask 3 buyers what they liked and why they chose you.' },
          { id: 'wk-4ps', text: 'Review your 4 Ps (Product quality, fair Price, clean Place/shop, active Promotion).' },
          { id: 'wk-promo', text: 'Send 1 simple promotion (word of mouth, WhatsApp/social post, flyer, or clean sign) & thank repeat buyers.' },
        ],
      },
    ],
    ninetyDayGoalsTitle: 'The 3-Step 90-Day Plan (Covering All 8 Points)',
    ninetyDayGoalsSubtitle: 'Keep it simple: focus on one big theme every 30 days instead of trying to fix everything at once.',
    threeStepGoals: [
      {
        id: 'd1-30',
        periodLabel: 'Days 1–30',
        title: 'Fix Money & Mindset',
        subtitle: 'Points 1, 2 & 7: Stop doing everything yourself, separate cash, and write a 1-page plan.',
        pillarTags: ['Mindset', 'Money', 'Strategy'],
        checklist: [
          'Ask daily: working IN vs. ON the business.',
          'Open separate business & personal bank accounts + track daily cash flow.',
          'Write a 1-page plan with monthly sales & waste-cutting targets.',
        ],
      },
      {
        id: 'd31-60',
        periodLabel: 'Days 31–60',
        title: 'Fix People & Operations',
        subtitle: 'Points 3 & 4: Hire slow, train in 3 steps, delegate repeat tasks, and install SOPs & stock counts.',
        pillarTags: ['People', 'Operations'],
        checklist: [
          'Give every worker a written list of what they own.',
          'Train with "I show you → We do it together → You do it alone" + weekly check-ins.',
          'Write simple SOPs, weekly inventory counts, and a 3–5 point quality check.',
        ],
      },
      {
        id: 'd61-90',
        periodLabel: 'Days 61–90',
        title: 'Fix Sales, Legal & Tools',
        subtitle: 'Points 5, 6 & 8: Grow repeat buyers, protect the business legally, and connect with mentors.',
        pillarTags: ['Marketing', 'Legal', 'Tools'],
        checklist: [
          'Use the 4 Ps & simple weekly WhatsApp/word-of-mouth promotion.',
          'Verify business licenses, tax records, written contracts, and basic insurance.',
          'Find a mentor, join a business group, and get early bookkeeping/tax support.',
        ],
      },
    ],
    appendicesExtras: {
      tabTemplatesLabel: 'Working Templates (A–J)',
      tabLegalToolsLabel: 'Legal & Tools Checklists',
      tabGlossaryLabel: 'Plain-English Glossary',
      legalTitle: 'Point 6 · Legal & Compliance Checklist',
      legalSubtitle: 'Simple steps to stay out of trouble from day one.',
      legalRule: 'Rule: When unsure, ask an accountant or local business office before you sign.',
      legalChecklist: [
        { id: 'leg-reg', text: 'Register your business officially and list every permit or license you need.' },
        { id: 'leg-tax', text: 'Set up records for income tax, sales/VAT tax, and employee taxes from day one.' },
        { id: 'leg-con', text: 'Put big supplier, landlord, and partner deals in writing—even simple ones.' },
        { id: 'leg-ins', text: 'Get basic insurance for key equipment, your shop, or customer liability.' },
        { id: 'leg-ask', text: 'Ask a qualified accountant or lawyer before signing any lease or tax paper.' },
      ],
      toolsTitle: 'Point 8 · Tools & Support Starter List',
      toolsSubtitle: 'Keep tools cheap and simple—focus on people who have walked this path.',
      toolsRule: 'Rule: You do not need to know everything—you need to know who to ask.',
      toolsChecklist: [
        { id: 'tls-sheet', text: 'Use one simple notebook or spreadsheet for daily cash, sales, and customer list.' },
        { id: 'tls-mentor', text: 'Find one mentor who has run a real business before and ask honest questions.' },
        { id: 'tls-group', text: 'Join a local chamber, business association, or take free community training.' },
        { id: 'tls-cpa', text: 'Hire part-time bookkeeping or tax help early if it saves hours and costly mistakes.' },
      ],
      glossaryTitle: 'Plain-English Business Glossary',
      glossarySubtitle: 'Seven words every owner-manager should know in one simple sentence each.',
      glossary: [
        { term: 'Cash Flow', plainDefinition: 'Money coming in minus money going out today—the cash actually sitting in your bank.' },
        { term: 'Profit', plainDefinition: 'The real money left in your pocket after paying for goods, rent, staff, and all bills.' },
        { term: 'Revenue', plainDefinition: 'All the money your business collects from sales before you pay any bills (the top line).' },
        { term: 'SOP', plainDefinition: 'A simple step-by-step checklist showing how to do a task the right way every time.' },
        { term: '4 Ps', plainDefinition: 'The four basics of selling: Product (what), Price (how much), Place (where), and Promotion (how buyers hear).' },
        { term: 'Delegation', plainDefinition: 'Handing a repeat task and clear goal to someone else, then checking results weekly instead of doing it yourself.' },
        { term: 'Compliance', plainDefinition: 'Following the business rules on licenses, taxes, payroll, and written contracts so you stay out of trouble.' },
      ],
    },
  },
  am: {
    ownerVsManager: {
      kicker: 'ቀላል ማጠቃለያ · 8ቱ የንግድ መሠረቶች',
      title: 'ባለቤት እና ሥራ አስኪያጅ፦ ሁለቱንም ሚና በብቃት መጫወት',
      ownerRole: 'ባለቤት = ገንዘብ አደጋ ላይ ይጥላል፣ ትርፍ ይወስዳል፣ ንግዱ ለምን እንደተቋቋመ ይወስናል።',
      managerRole: 'ሥራ አስኪያጅ = ሁሉንም ሥራ ብቻውን ከመሥራት ይልቅ በሰዎች እና በሥርዓቶች ውጤት ያመጣል።',
      rule: 'ሕግ፦ «ራሴ ብሠራው ይፈጥናል» ማለትን አቁም። ለአንድ ሰው አንዴ አስተምር — ለዘላለም ጊዜ አትርፍ።',
      dailyQuestionLabel: 'ዕለታዊ ጥያቄ',
      dailyQuestion: 'በየቀኑ ጠይቅ፦ «ዛሬ የምሠራው በንግዱ ውስጥ ነው ወይስ ንግዱን ለማሳደግ በላይ ላይ ነው?»',
    },
    eightPillarsHeader: {
      kicker: 'ባለ 8 ነጥብ የባለቤት ዳሽቦርድ',
      title: '8ቱ የንግድ መሠረቶች በቀላል ቋንቋ',
      subtitle: 'ንግድዎን በቀላሉ ለመምራት የሚረዱ 8 አጫጭር እና ግልጽ ሕጎች። ዝርዝሩን ለማየት ወይም ወደ ምዕራፉ ለመሄድ ማንኛውንም ካርድ ይጫኑ።',
      openChapterLabel: 'ምዕራፉን ክፈት',
    },
    eightPillars: [
      {
        id: 'mindset',
        number: 1,
        shortTitle: 'አስተሳሰብ',
        fullTitle: '1. የአስተሳሰብ ለውጥ፦ ባለቤት እና ሥራ አስኪያጅ',
        ruleLine: 'ሕግ፦ አንዴ ለሰው አስተምርና ለዘላለም ጊዜህን አድን።',
        bullets: [
          'ባለቤት ገንዘብ አደጋ ላይ ይጥላል፣ ትርፍን ይይዛል፣ ዓላማውን ይመራል።',
          'ሥራ አስኪያጅ ሁሉንም ብቻውን ሳይሠራ በሰዎች እና በሥርዓቶች ውጤት ያመጣል።',
          'በየቀኑ ጠይቅ፦ «በንግዱ ውስጥ እየሠራሁ ነው ወይስ ንግዱን እያሳደግሁ?»',
        ],
        linkedChapter: 1,
      },
      {
        id: 'money',
        number: 2,
        shortTitle: 'ገንዘብ',
        fullTitle: '2. ገንዘብ እና ፋይናንስ (የንግዱ ነዳጅ)',
        ruleLine: 'ሕግ 1፦ የንግዱን ገንዘብና የግል ገንዘብህን በተለያዩ የባንክ ሂሳቦች ለይ።',
        bullets: [
          'የገንዘብ ፍሰት (Cash Flow) = የገባው ገንዘብ ሲቀነስ የወጣው ገንዘብ። በየቀኑ ፈትሽ።',
          'ጠቅላላ ሽያጭ (Revenue) ገቢው ሁሉ ነው፤ ትርፍ (Profit) ግን ወጪ ከተከፈለ በኋላ የሚቀረው ነው።',
          'ከእያንዳንዱ ጥሩ ወር የተወሰነ ገንዘብ ለቀዝቃዛ ወራት፣ ለግብር እና ለጥገና አስቀምጥ።',
          'እያንዳንዱን ደረሰኝ ያዝ፤ እያንዳንዱን ሽያጭ በዕለቱ መዝግብ።',
        ],
        linkedChapter: 13,
      },
      {
        id: 'people',
        number: 3,
        shortTitle: 'ሰዎች',
        fullTitle: '3. የሰው ኃይል እና ቡድን አመራር',
        ruleLine: 'ሕግ፦ ቀስ ብለህ ቅጠር፤ የማይስማማ ከሆነ በፍጥነትና በክብር አሰናብት።',
        bullets: [
          'እያንዳንዱ ሠራተኛ የሚጠበቅበትን ውጤት በጽሑፍ ስጠው።',
          'በ3 ደረጃ አሠልጥን፦ «እኔ አሳይሃለሁ → አብረን እንሠራለን → ብቻህን ትሠራለህ።»',
          'ተደጋጋሚ ሥራዎችን አውክል፤ በሳምንት አንዴ ተከታተል እንጂ ከላይ አትቁም።',
          'በግልጽ ተናገር፦ አንድ ዓላማ፣ አንድ መልእክት፣ ግራ መጋባት የለም።',
        ],
        linkedChapter: 6,
      },
      {
        id: 'operations',
        number: 4,
        shortTitle: 'አሠራር',
        fullTitle: '4. የሥራ ማስኬጃ (ሥራው እንዴት እንደሚሠራ)',
        ruleLine: 'ሕግ፦ አዲስ ሠራተኛ ሳይጠራጠር የሚከተለው ግልጽ የሥራ ዝርዝር ይኑርህ።',
        bullets: [
          'SOP፦ አንድን ሥራ ሁልጊዜ በትክክል ለመሥራት የሚያገለግል ቀላል ዝርዝር።',
          'ክምችት (Inventory)፦ ምን እንዳለህ፣ ምን እንደሚሸጥ እና መቼ እንደምታዝ እወቅ።',
          'የጥራት ፍተሻ፦ ዕቃ ለደንበኛ ከመድረሱ በፊት ባለ 3–5 ነጥብ ፍተሻ አድርግ።',
        ],
        linkedChapter: 15,
      },
      {
        id: 'marketing',
        number: 5,
        shortTitle: 'ሽያጭ',
        fullTitle: '5. ግብይት እና ሽያጭ (ደንበኞችን ማግኘት)',
        ruleLine: 'ሕግ፦ አዲስ ደንበኛ ከማፈላለግ ደስተኛ የነባር ደንበኛን መጠበቅ ይቀላል።',
        bullets: [
          'ደንበኛህን እወቅ፦ ማን ይገዛል፣ ምን ይፈልጋል፣ ለምን አንተን ይመርጣል።',
          '4 Ps፦ ምርት (Product)፣ ዋጋ (Price)፣ ቦታ (Place)፣ ማስታወቂያ (Promotion)።',
          'ቀላል ማስታወቂያ፦ በሰዎች ጥቆማ፣ በቴሌግራም/ዋትስአፕ፣ በማስታወቂያ ወረቀትና በጥሩ አገልግሎት።',
        ],
        linkedChapter: 23,
      },
      {
        id: 'legal',
        number: 6,
        shortTitle: 'ሕግ',
        fullTitle: '6. ሕግ እና ተገዢነት (ከችግር መጠበቅ)',
        ruleLine: 'ሕግ፦ እርግጠኛ ካልሆንክ ከመፈረምህ በፊት የሂሳብ ባለሙያ ወይም የሕግ አማካሪ ጠይቅ።',
        bullets: [
          'ንግድህን አስመዝግብና የሚያስፈልጉህን የንግድ ፈቃዶች በየዓመቱ አድስ።',
          'ከመጀመሪያው ቀን ጀምሮ የገቢ ግብር፣ VAT/TOT እና የሠራተኛ ግብር መዛግብት ያዝ።',
          'ትላልቅ ስምምነቶችን በጽሑፍ አድርግ፤ ለንብረትና ለሱቅህ መሠረታዊ ኢንሹራንስ ያዝ።',
        ],
        linkedChapter: 21,
      },
      {
        id: 'strategy',
        number: 7,
        shortTitle: 'ስትራቴጂ',
        fullTitle: '7. ስትራቴጂ እና ዕቅድ',
        ruleLine: 'ሕግ፦ በጽሑፍ ካልተጻፈና ካልተለካ ምኞት እንጂ ዕቅድ አይደለም።',
        bullets: [
          'ባለ አንድ ገጽ ዕቅድ ጻፍ፦ ምን ትሸጣለህ፣ ማን ይገዛል፣ ወጪህና ትርፍህ ስንት ነው።',
          'ግልጽ ዒላማ አውጣ፦ ለምሳሌ «በዚህ ወር 50 ዕቃ መሸጥ» ወይም «ብክነትን በ10% መቀነስ»።',
          'በየወሩ ገምግም፦ ምን ሠራ? ምን አልሠራም? በሚቀጥለው ወር ምን ይቀየራል?',
        ],
        linkedChapter: 3,
      },
      {
        id: 'tools',
        number: 8,
        shortTitle: 'መሣሪያዎች',
        fullTitle: '8. መሣሪያዎች እና ድጋፍ',
        ruleLine: 'ሕግ፦ ሁሉንም ነገር ማወቅ አይጠበቅብህም — ማንን መጠየቅ እንዳለብህ ማወቅ ይበቃል።',
        bullets: [
          'በቀላሉ ጀምር፦ ለጥሬ ገንዘብ፣ ለሽያጭና ለደንበኞች አንድ ደብተር ወይም ኤክሴል ይበቃል።',
          'ቀድሞ ንግድ የመራ አማካሪ (Mentor) አግኝ።',
          'የአካባቢ የንግድ ማኅበራትን ተቀላቀል ወይም ነጻ ሥልጠናዎችን ውሰድ።',
        ],
        linkedChapter: 22,
      },
    ],
    chapterUi: {
      simpleModeLabel: 'ቀላል ዕይታ',
      simpleModeActiveHint: 'ቀላል ማጠቃለያ፣ ርዕሶች፣ ነጥቦች እና የተግባር ዝርዝሮች ብቻ ይታያሉ።',
      summaryTitle: 'ቀላል ማጠቃለያ (Plain Summary)',
      doTodayButtonOpen: '«ዛሬ አድርግ»ን ደብቅ',
      doTodayButtonClosed: 'ዛሬ አድርግ (3 ፈጣን ተግባራት)',
      doTodayTitle: 'ዛሬ አድርግ (Do This Today)',
      doTodayHint: 'ዛሬ ሥራ ከመውጣትዎ በፊት መጨረስ የሚችሉት 3 ቀላል እርምጃዎች።',
    },
    chapterGuides: {
      1: {
        summary: [
          'ሁሉንም ሥራ ራስዎ እየሠሩ ንግድዎን ማሳደግ አይችሉም።',
          'ባለቤት ገንዘብ አደጋ ላይ ይጥላል፤ ሥራ አስኪያጅ ደግሞ በሰዎችና በሥርዓት ይመራል።',
          '«ራሴ ብሠራው ይፈጥናል» ማለትን ያቁሙ፤ አንድ ጊዜ አስተምረው ጊዜዎን ያድኑ።',
        ],
        doToday: [
          'ዛሬ ከሠሯቸው ሥራዎች ውስጥ ሌላ ሠራተኛ ሊማራቸው የሚችሉ 3 ሥራዎችን ይጻፉ።',
          'ራስዎን አሁን ይጠይቁ፦ «ዛሬ በንግዱ ውስጥ ነው ወይስ ንግዱን ለማሳደግ የምሠራው?»',
          'አንድ ቀላል የዕለት ተግባር መርጠው ለአንድ ሠራተኛ አሳይተው ይስጡ።',
        ],
      },
      2: {
        summary: [
          'የተረጋጋ መሪ የተረጋጋ ቡድን ይገነባል፤ ድንጋጤ ከመጥፎ ዜና በላይ ይዛመታል።',
          'በንዴት ወይም በችኮላ ውስጥ ሆነው ትልቅ የገንዘብ ወይም የስንብት ውሳኔ አይወስኑ።',
          'ውሳኔዎ ትክክል እንዲሆን እንቅልፍዎን፣ ጤናዎን እና ትኩረትዎን ይጠብቁ።',
        ],
        doToday: [
          'ለአንድ የሚያናድድ መልእክት ወይም ችግር ከመመለስዎ በፊት 24 ሰዓት ይጠብቁ።',
          'አእምሮዎን ለማጥራት ያለ ስልክ ለ15 ደቂቃ የእግር ጉዞ ያድርጉ።',
          'ተረጋግተው ስለቆዩ ብቻ በተፈታ ጉዳይ ላይ ዛሬ ልብ ይበሉ።',
        ],
      },
      3: {
        summary: [
          'ረጅም የንግድ ዕቅድ መደርደሪያ ላይ ይቀመጣል፤ ባለ አንድ ገጽ ዕቅድ ግን ሳምንቱን ይመራል።',
          'ምን እንደሚሸጡ፣ ማን እንደሚገዛ፣ ወጪውንና ትርፉን በግልጽ ይጻፉ።',
          'በጽሑፍ ያልተጻፈና ያልተለካ ግብ ምኞት ብቻ ነው።',
        ],
        doToday: [
          'የዚህ ወር የሽያጭ ዒላማዎን በአንድ ዐረፍተ ነገር በአንድ ወረቀት ላይ ይጻፉ።',
          'ዋነኞቹን 2 የደንበኛ ዓይነቶችዎንና ለምን ከእርስዎ እንደሚገዙ ይጻፉ።',
          'ይህ ሳምንት ከዒላማ ፊት ወይም ኋላ መሆኑን የሚያሳይ አንድ ቁጥር ያረጋግጡ።',
        ],
      },
      4: {
        summary: [
          'ሁሉም ኃላፊነት እርስዎ ላይ ያርፋል — ሠራተኛን ወይም ገበያውን መውቀስ መፍትሔ አይሆንም።',
          'ትርፍ ክፍያዎች ሲመጡ ኃላፊነቱን በመውሰድዎ የሚያገኙት ዋጋ ነው።',
          'በየወሩ ምን እንደሠራና ምን እንዳልሠራ መጥፎውን ሳይደብቁ ይገምግሙ።',
        ],
        doToday: [
          'ውጫዊ ሁኔታዎችን የወቀሱበትን አንድ ችግር ይጻፉና እርስዎ ማስተካከል የሚችሉትን 1 እርምጃ ይውሰዱ።',
          'በዚህ ሩብ ዓመት ውስጥ ለጸጥታ ዕቅድ 2 ሰዓት በቀን መቁጠሪያዎ ይያዙ።',
          'በዚህ ሳምንት ችግሩን በራሱ ኃላፊነት ለፈታ አንድ ሠራተኛ ምስጋና ይስጡ።',
        ],
      },
      5: {
        summary: [
          'አንድ ሰው 50 ሠራተኞችን በቀጥታ መቆጣጠር አይችልም — የቡድን መሪዎች ያስፈልጋሉ።',
          'ለእያንዳንዱ የክፍል ኃላፊ አንድ ግልጽ የሚጠየቅበት ውጤት ይስጡ።',
          'እያንዳንዱ ሠራተኛ ማንን መጠየቅ እንዳለበት እንዲያውቅ ቀላል መዋቅር ይሥሩ።',
        ],
        doToday: [
          'በንግድዎ ውስጥ ማን ለማን ተጠሪ እንደሆነ የሚያሳይ ቀላል ሳጥናዊ ሥዕል ይሳሉ።',
          'ከሁለት አለቆች ትዕዛዝ የሚቀበል ሠራተኛ ካለ አንድ ግልጽ መስመር ያድርጉ።',
          'ለእያንዳንዱ ኃላፊ አንድ ዋና የሥራ ውጤት ይጻፉ።',
        ],
      },
      6: {
        summary: [
          'ቀስ ብለው ይቅጠሩ፣ በፍጥነትና በሕግ ያሰናብቱ — ለመማር ፈቃደኛ ታማኝ ሰዎችን ይምረጡ።',
          'ለእያንዳንዱ ሠራተኛ በጽሑፍ ውል ውስጥ የሚጠበቅበትን ውጤት በግልጽ ያስቀምጡ።',
          'ማስጠንቀቂያዎችን በጽሑፍ ይያዙ፤ መርዛማ ባሕርይን ለረጅም ጊዜ አይታገሡ።',
        ],
        doToday: [
          'ለቀጣዩ ክፍት የሥራ ቦታዎ ጥሩ ሠራተኛ ሊኖረው የሚገባ 5 ቀላል ነጥቦችን ይጻፉ።',
          'አዲስ ሠራተኛ በመጀመሪያው ሳምንት መማር ያለበትን 3 ነገሮች ይጻፉ።',
          'ማንኛውንም የሠራተኛ ማስጠንቀቂያ ወይም ስምምነት ዛሬ በጽሑፍ ያስቀምጡ።',
        ],
      },
      7: {
        summary: [
          'ግልጽ መመሪያ ሳይሰጡ ሥራ መጣል ውክልናን ያበላሻል።',
          'መጀመሪያ ተደጋጋሚ ሥራዎችን አውክለው ዓላማውን ይግለጹና ሳምንታዊ ክትትል ያድርጉ።',
          'ሠራተኞች ላይ አይቁሙ — እያንዳንዱን እርምጃ ሳይሆን ውጤቱን ይፈትሹ።',
        ],
        doToday: [
          'አንድ ተደጋጋሚ ሥራ መርጠው የሚፈለገውን የመጨረሻ ውጤት በአጭሩ ይጻፉ።',
          'በየቀኑ ከማቋረጥ ይልቅ የ10 ደቂቃ ሳምንታዊ መገናኛ ሰዓት ይወስኑ።',
          'ለአንድ ሠራተኛ እስከተወሰነ ገደብ ድረስ ትናንሽ ውሳኔዎችን በራሱ እንዲወስን ፈቃድ ይስጡ።',
        ],
      },
      8: {
        summary: [
          'አጭርና ግልጽ ንግግር ከረጅም ንግግር ይበልጣል፦ አንድ ዓላማ፣ አንድ መልእክት።',
          'በኮሪደር ከመነጋገር ይልቅ ፈጣን የ10 ደቂቃ ሳምንታዊ ስብሰባዎችን ያድርጉ።',
          'ሠራተኞች የተነገራቸውን ዕቅድ በራሳቸው ቃል እንዲደግሙት ሁልጊዜ ይጠይቁ።',
        ],
        doToday: [
          'የዚህ ሳምንት ዋነኞቹን 3 ቅድሚያዎች በአጭሩ ጽፈው ለቡድንዎ ያካፍሉ።',
          'ዛሬ ጠዋት የዕለቱን ግልጽ ግቦች የሚያሳይ የ10 ደቂቃ ስብሰባ ያድርጉ።',
          'ዛሬ የሰጡትን ዋና የቃል ትዕዛዝ በጽሑፍ (Telegram/SMS/ማስታወሻ) ይላኩ።',
        ],
      },
      9: {
        summary: [
          'ባሕል ማለት እርስዎ በክፍሉ ውስጥ በማይኖሩበት ጊዜ የሚፈጸመው ነገር ነው።',
          'ተገቢ ደመወዝ በሰዓቱ ይክፈሉ፣ ሰዎችን ያክብሩ፣ ጥሩ ሥራንም በይፋ ያመስግኑ።',
          'ጥሩ ሠራተኛን መጠበቅ አዲስ ሰው ከማሠልጠን በእጅጉ ይቀላል።',
        ],
        doToday: [
          'ዛሬ ጥሩ ሥራ የሠራን አንድ ታማኝ ሠራተኛ በስም ጠቅሰው ያመስግኑ።',
          'አንድ ዝምተኛ ሠራተኛ በሥራ ላይ ምን እንደሚያዘገየው በትህትና ይጠይቁ።',
          'ዛሬ ከመዝጋትዎ በፊት በሥራ ቦታው ላይ ያለን አንድ ትንሽ አስቸጋሪ ነገር ያስተካክሉ።',
        ],
      },
      10: {
        summary: [
          'በ3 ቀላል ደረጃዎች ያሠልጥኑ፦ እኔ አሳይሃለሁ → አብረን እንሠራለን → ብቻህን ትሠራለህ።',
          'በእያንዳንዱ ቁልፍ ሥራ ላይ ሁለት ሰው ያሠልጥኑ — አንድ ሰው ቢታመም ሥራ አይቆምም።',
          'ጥሩ ሥልጠና ስህተትንና ብክነትን በመቀነስ ራሱን ይከፍላል።',
        ],
        doToday: [
          'ዛሬ ከአንድ ሠራተኛ ጋር በአንድ ሥራ ላይ ባለ 3ቱን ደረጃ ሥልጠና ይጠቀሙ።',
          '3ቱን ዋና ወሳኝ ሥራዎች ይዘርዝሩና አንድ ሰው ቢቀር ማን እንደሚሸፍን ያረጋግጡ።',
          'ለ15 ደቂቃ ለአንድ ሠራተኛ አንድ ሕግ ለምን አስፈላጊ እንደሆነ ያስረዱ።',
        ],
      },
      11: {
        summary: [
          'ጠቅላላ ሽያጭ (Revenue) ወደ ሱቅ የገባው ሁሉ ነው፤ ትርፍ ግን ወጪ ከተከፈለ በኋላ የሚቀረው ነው።',
          'በካዝና ውስጥ ያለውን ገንዘብ እንደ ግል የኪስ ገንዘብ በፍጹም አይጠቀሙ።',
          'የንግዱን ገንዘብና የግል ገንዘብዎን በሁለት የተለያዩ የባንክ ሂሳቦች ያስቀምጡ።',
        ],
        doToday: [
          'የንግዱ ገንዘብና የግል ገንዘብዎ በተለያዩ የባንክ ሂሳቦች መሆናቸውን ያረጋግጡ።',
          'የትናንቱን ጠቅላላ ሽያጭ ይጻፉና ከዚያ ውስጥ እውነተኛው ትርፍ ስንት እንደሆነ ይገምቱ።',
          'ዛሬ የወጡትን እያንዳንዱን የወረቀት ደረሰኝ በአንድ አቃፊ ውስጥ ያስቀምጡ።',
        ],
      },
      12: {
        summary: [
          'ድርብ የሂሳብ አያያዝ (Double-Entry) ስህተቶች እንዲያዙ እያንዳንዱን ብር ሁለት ጊዜ ይፈትሻል።',
          'ሀብት (Assets) ያለዎት ነው፤ ዕዳ (Liabilities) የሚከፍሉት ነው፤ ካፒታል (Equity) የራስዎ ድርሻ ነው።',
          'የሂሳብ ባለሙያ መሆን አይጠበቅብዎትም — ሪፖርቶችን በየወሩ መፈተሽ ብቻ ይበቃል።',
        ],
        doToday: [
          'ዛሬ 3ቱን ትላልቅ የንግድ ሀብቶችዎን (ጥሬ ገንዘብ፣ ክምችት፣ መሣሪያ) ይጻፉ።',
          'በአሁኑ ጊዜ ያለብዎትን ማንኛውንም የባንክ ብድር ወይም የአቅራቢ ዕዳ ይዘርዝሩ።',
          'ዛሬ የተደረገ እያንዳንዱ ሽያጭና ወጪ በአንድ ደብተር ወይም ሲስተም መመዝገቡን ያረጋግጡ።',
        ],
      },
      13: {
        summary: [
          'የገንዘብ ፍሰት (Cash Flow) = የገባ ገንዘብ ሲቀነስ የወጣ ገንዘብ። በየቀኑ ይፈትሹት።',
          'አንድ ንግድ በወረቀት ላይ ትርፋማ ሆኖ ባንክ ውስጥ ገንዘብ ከሌለው ሊዘጋ ይችላል።',
          'ከእያንዳንዱ ጥሩ ወር የተወሰነ ገንዘብ ለቀዝቃዛ ወራት፣ ለግብርና ለጥገና ያስቀምጡ።',
        ],
        doToday: [
          'የዛሬውን የመነሻ ባንክ ገንዘብ፣ የገባውን፣ የወጣውንና የመጨረሻውን ቀሪ ያረጋግጡ።',
          'ከዛሬው ትርፍ ትንሽ በመቶኛ ወደ መጠባበቂያ (Rainy-day) ሂሳብ ያዛውሩ።',
          'ድንገተኛ ችግር እንዳይፈጠር በሚቀጥሉት 14 ቀናት የሚከፈሉ ወጪዎችን ሁሉ ይዘርዝሩ።',
        ],
      },
      14: {
        summary: [
          'ያልተከፈለ የደንበኛ ዱቤ ያለ ወለድ የሚሰጡት ብድር ነው።',
          'የክፍያ ቀነ-ገደብን አስቀድመው ይንገሩና የክፍያ ቀን ሲያልፍ ወዲያውኑ ይጠይቁ።',
          'የቆየ ዕዳቸውን ላልከፈሉ ደንበኞች በዱቤ መሸጥዎን አይቀጥሉ።',
        ],
        doToday: [
          'በአሁኑ ጊዜ ገንዘብ የሚፈልጉባቸውን ዋነኞቹን 3 ደንበኞች ይዘርዝሩ።',
          'ከሁሉም በላይ የዘገየ ዕዳ ላለበት ደንበኛ ዛሬ በትህትና የማስታወሻ መልእክት ይላኩ።',
          'ለማን እና ለስንት ቀናት ዱቤ እንደሚፈቀድ የሚገልጽ ባለ 1 መስመር ሕግ ይጻፉ።',
        ],
      },
      15: {
        summary: [
          'በመደርደሪያ ላይ የተቀመጠ ክምችት ወጪ ለመክፈል የማይጠቀሙበት ገንዘብ ነው።',
          'FIFO (መጀመሪያ የገባ መጀመሪያ ይወጣል) ይጠቀሙ፦ አዲሱን ከኋላ፣ የቆየውን ከፊት ያድርጉ።',
          'በፍጥነት የሚሸጡ ዕቃዎች እንዳያልቁ የዳግም ማዘዣ ነጥብዎን (Reorder Point) ይወቁ።',
        ],
        doToday: [
          'መደርደሪያዎን ወይም መጋዘንዎን አይተው የቆዩ ዕቃዎችን ወደ ፊት ያምጡ (FIFO)።',
          'በፍጥነት የሚሸጡ 3 ዕቃዎችን መርጠው የዳግም ማዘዣ ነጥባቸውን ያስሉ።',
          'ለረጅም ጊዜ የተቀመጠ አንድ ዘገምተኛ ዕቃ ለይተው ወደ ገንዘብ ለመቀየር ቅናሽ ያውጡለት።',
        ],
      },
      16: {
        summary: [
          'ለሠራተኞች ትክክለኛውን ደመወዝ በተወሰነው ቀን ሁልጊዜ በሰዓቱ ይክፈሉ።',
          'ጠቅላላ ደመወዝን፣ ተቀናሾችን (የገቢ ግብርና ጡረታ 7%+11%) በግልጽ ይለዩ።',
          'የዘገየ ደመወዝ ከየትኛውም ስህተት በላይ የቡድን እምነትን ያፈርሳል።',
        ],
        doToday: [
          'የሚቀጥለውን የደመወዝ ቀን ይመልከቱና በቂ ጥሬ ገንዘብ መዘጋጀቱን ያረጋግጡ።',
          'የእያንዳንዱ ሠራተኛ የዚህ ሳምንት የሥራ መገኘት መዝገብ መሞላቱን ያረጋግጡ።',
          'የደመወዝ ግብርና የጡረታ ክፍያ ከቀነ-ገደብ በፊት መዘጋጀታቸውን ያረጋግጡ።',
        ],
      },
      17: {
        summary: [
          'ማንም ሰው ያለ ደረሰኝ ከካዝና ገንዘብ ሲወስድ ጥሬ ገንዘብ በፍጥነት ይጠፋል።',
          'ጥቃቅን ወጪ ሳጥንን (Petty Cash) ትንሽ፣ የተቆለፈና ከተጻፈ ሰነድ ጋር የተጣጣመ ያድርጉ።',
          'በየሳምንቱ የባንክ ሂሳብዎን ቀሪ ከደብተርዎ መዝገብ ጋር ያመሳክሩ።',
        ],
        doToday: [
          'የጥቃቅን ወጪ ሳጥኑን ይቁጠሩና ለወጣ እያንዳንዱ ብር ደረሰኝ መኖሩን ያረጋግጡ።',
          'የሞባይል ባንክዎን ከፍተው የዛሬውን ቀሪ ከሽያጭ ደብተርዎ ጋር ያመሳክሩ።',
          'ቁልፍ ወይም የክፍያ ፈቃድ ያላቸው ሰዎች የታመኑና የተወሰኑ ብቻ መሆናቸውን ያረጋግጡ።',
        ],
      },
      18: {
        summary: [
          'ከደንበኞች የሚሰበሰብ የግብር ገንዘብ (VAT 15%) የእርስዎ አይደለም — ወዲያው ለብቻ ያስቀምጡ።',
          'ኦዲት እንዳያስፈራዎት ከመጀመሪያው ቀን ጀምሮ ደረሰኞችንና ፋክቱሮችን በሥርዓት ያዙ።',
          'የማይገባዎትን የግብር ሰነድ ከመፈረምዎ በፊት የተመሰከረለትን የሂሳብ ባለሙያ ያማክሩ።',
        ],
        doToday: [
          'የተሰበሰበ የVAT/ሽያጭ ግብር እንዳይወጣ ወደ ተለየ ሂሳብ ወይም ማስቀመጫ ያዛውሩ።',
          'የዚህን ወር የግብር ማሳወቂያ ቀነ-ገደቦች ሁሉ በስልክዎ ቀን መቁጠሪያ ላይ ያስቀምጡ።',
          'ዛሬ ለተገዙ ዕቃዎች ሁሉ ትክክለኛ የገቢዎች (TIN) ደረሰኝ መቀበልዎን ያረጋግጡ።',
        ],
      },
      19: {
        summary: [
          'በየወሩ 3 ቀላል ቁጥሮችን ያንብቡ፦ ጠቅላላ ሽያጭ፣ የተጣራ ትርፍ እና በባንክ ያለ ገንዘብ።',
          'የዚህን ወር ውጤት ካለፈው ወርና ከዒላማዎ ጋር ያነጻጽሩ — ቅናሽን ቀድመው ይወቁ።',
          'ቁጥሮችን ለመፈተሽ እስከ ዓመቱ መጨረሻ ከጠበቁ ትናንሽ ስህተቶች ትልቅ ኪሳራ ይሆናሉ።',
        ],
        doToday: [
          'የዚህን ወር እስካሁን ያለውን ሽያጭ ከወርሃዊ ዒላማዎ ጋር ያነጻጽሩ።',
          'በዚህ ወር ከፍተኛ የሆኑትን 3 ወጪዎች አይተው ብክነት የት እንዳለ ይጠይቁ።',
          'በሚቀጥለው ወር 1ኛ ቀን ቁጥሮችዎን ለማንበብ የ30 ደቂቃ ቀጠሮ ይያዙ።',
        ],
      },
      20: {
        summary: [
          'ሥራው ሁልጊዜ በትክክል እንዲሠራ ቀላል የSOP ዝርዝሮችን (step-by-step checklists) ይጻፉ።',
          'ማንኛውም ምርት ወይም አገልግሎት ለደንበኛ ከመሰጠቱ በፊት ባለ 3–5 ነጥብ የጥራት ፍተሻ ይጠቀሙ።',
          'ግብ፦ አዲስ ሠራተኛ ሳይጠራጠር የእርስዎን ዝርዝር ተከትሎ መሥራት እንዲችል ማድረግ።',
        ],
        doToday: [
          'ቡድንዎ በየቀኑ ለሚደጋግመው አንድ ሥራ ባለ 5 ደረጃ ቀላል ዝርዝር (SOP) ይጻፉ።',
          'ትዕዛዝ ከሱቅ ከመውጣቱ በፊት የሚታይ ባለ 3 ነጥብ የጥራት ፍተሻ ይፍጠሩ።',
          'ዛሬ አንድ ሥራ ሲሠራ ይመልከቱና አንድ አላስፈላጊ ደረጃ ያስወግዱ።',
        ],
      },
      21: {
        summary: [
          'የንግድ ምዝገባዎን፣ የንግድ ፈቃድዎንና የተለያዩ ፈቃዶችን በጊዜው ያድሱ።',
          'ትላልቅ የአቅራቢ፣ የኪራይና የአጋርነት ስምምነቶችን — ቀላል ቢሆኑም — በጽሑፍ ያድርጉ።',
          'ለሱቅዎና ለመሣሪያዎችዎ መሠረታዊ ኢንሹራንስ ያዙ፤ በጥርጣሬ ጊዜ ባለሙያ ይጠይቁ።',
        ],
        doToday: [
          'ዋናውን የንግድ ፈቃድዎ የሚያበቃበትን ቀን አይተው በቀን መቁጠሪያዎ ላይ ይጻፉ።',
          'አንድ በቃል የተደረገ ስምምነት ወደ ቀላል የተፈረመ ባለ 1 ገጽ ወረቀት ይቀይሩ።',
          'የሱቅዎ/የመሣሪያዎ ኢንሹራንስ ሰነድ ንቁና በቀላሉ የሚገኝ መሆኑን ያረጋግጡ።',
        ],
      },
      22: {
        summary: [
          'መጀመሪያ በቀላሉ ይጀምሩ፦ ለጥሬ ገንዘብ፣ ለሽያጭና ለደንበኛ ዝርዝር አንድ ደብተር ወይም ኤክሴል ይበቃል።',
          'ተጨማሪ ሶፍትዌር የሚገቡት በየሳምንቱ እውነተኛ ሰዓት ሲያድንልዎት ብቻ ነው።',
          'ስልክ ቢጠፋም እንዳይጠፋብዎ መዛግብትዎንና የደንበኛ ዝርዝርዎን Backup ያድርጉ።',
        ],
        doToday: [
          'ለዕለታዊ የገባና የወጣ ገንዘብ አንድ ንጹሕ ደብተር ወይም የኤክሴል ገጽ ያዘጋጁ።',
          'የደንበኞችዎን ስልክ ቁጥርና የሽያጭ ዝርዝር ደህንነቱ በተጠበቀ ቦታ ያስቀምጡ።',
          'አንድ የተዘበራረቀ የወረቀት ልምድን ትተው በአንድ ቀላል ቅጽ ይተኩት።',
        ],
      },
      23: {
        summary: [
          'ደንበኛዎን ይወቁ፦ ማን ይገዛል፣ ምን ይፈልጋል እና ለምን እርስዎን ይመርጣል።',
          '4ቱን Ps ይጠቀሙ፦ ምርት፣ ዋጋ፣ ቦታ፣ ማስታወቂያ — ከጥሩ አገልግሎት ጋር።',
          'በድርድር ወቅት ከ2+ አቅራቢዎች ዋጋ ይጠይቁና የረጅም ጊዜ መልካም ግንኙነትን ይጠብቁ።',
        ],
        doToday: [
          '2 ደስተኛ ደንበኞችን ለምን እርስዎን እንደመረጡና ሌላ ምን እንዲሸጡላቸው እንደሚፈልጉ ይጠይቁ።',
          'ለ5 ነባር ደንበኞች በቴሌግራም/ዋትስአፕ አጭር የምስጋና ወይም የአዲስ ዕቃ መልእክት ይላኩ።',
          'ቀጣዩን ትልቅ ትዕዛዝ ከመስጠትዎ በፊት ከሁለተኛ አቅራቢ ዋጋ ያነጻጽሩ።',
        ],
      },
      24: {
        summary: [
          'ችግር ከመድረሱ በፊት ይዘጋጁ፦ የገንዘብ መጠባበቂያ፣ ተለዋጭ አቅራቢዎች እና ጥበቃ።',
          'ቀውስ ሲመጣ መጀመሪያ ሰዎችን፣ ሁለተኛ ጥሬ ገንዘብን፣ ሦስተኛ ስምን ይጠብቁ።',
          'መጥፎ ዜናን አይሸሹ — አማራጮች እያሉ እውነታውን ቀድመው ይጋፈጡ።',
        ],
        doToday: [
          'ንግድዎን ለአንድ ሳምንት ሊያቆም የሚችለውን ትልቁን ሥጋት ለይተው 1 ተለዋጭ መፍትሔ ይጻፉ።',
          'የሁለተኛ ተለዋጭ አቅራቢ ስልክ ቁጥር ስልክዎ ላይ መቀመጡን ያረጋግጡ።',
          'የአደጋ ጊዜ የገንዘብ መጠባበቂያ ዒላማዎ በጽሑፍ መያዙን ያረጋግጡ።',
        ],
      },
      25: {
        summary: [
          'የደከመ ባለቤት ውድ ስህተቶችን ይሠራል፤ በሳምንትዎ ውስጥ ዕረፍት ያካትቱ።',
          'ቀድሞ ንግድ የመራ አማካሪ (Mentor) አግኝተው ከልምዱ ይማሩ።',
          'ሁሉንም ነገር ማወቅ አይጠበቅብዎትም — ማንን መጠየቅ እንዳለብዎት ማወቅ ይበቃል።',
        ],
        doToday: [
          'በዚህ ሳምንት ውስጥ ምንም የሥራ መልእክት የማያዩበት አንድ ምሽት ወይም ቀን ይመድቡ።',
          'ለአንድ ልምድ ያለው የንግድ ባለቤት ወይም አማካሪ ለ20 ደቂቃ ቡና ይጠይቁ።',
          'ከነገ ጀምሮ የሚተዉትን ወይም የሚያውክሉትን አንድ ጊዜ አባካኝ ነገር ይምረጡ።',
        ],
      },
      26: {
        summary: [
          'ለውጥ የሚመጣው በአንድ ቅዳሜና እሁድ ንባብ ሳይሆን በ90 ቀናት ወጥ ተግባር ነው።',
          'ቀናት 1–30 ገንዘብና አስተሳሰብ፤ 31–60 ሰዎችና አሠራር፤ 61–90 ሽያጭ፣ ሕግና መሣሪያዎች።',
          'ሳምንታዊ ልምዶችዎን ትንሽ፣ የተለኩና በጽሑፍ የተያዙ ያድርጉ።',
        ],
        doToday: [
          'የቀናት 1–30 ቁጥር 1 ግብዎን መርጠው በየቀኑ ጠዋት በሚያዩት ቦታ ይጻፉ።',
          'ሳምንታዊ የተግባር ዕቅድዎን ለመፈተሽ በየእሑዱ 15 ደቂቃ ይመድቡ።',
          'ተጠያቂ ለመሆን የ90 ቀን ግብዎን ለአንድ የታመነ ወዳጅ ወይም አማካሪ ያካፍሉ።',
        ],
      },
    },
    accountingMoneyLab: {
      kicker: 'ነጥብ 2 · ገንዘብ እና ፋይናንስ (የንግዱ ነዳጅ)',
      title: 'የገንዘብ መሠረቶች፦ ዕለታዊ የገንዘብ ፍተሻ እና ዋና ሕጎች',
      subtitle:
        'የሂሳብ ዲግሪ አያስፈልግም። በየቀኑ ጥሬ ገንዘብዎን ይፈትሹ፣ የንግድ ገንዘብን ለይተው ይያዙና ትርፍዎን ይጠብቁ።',
      dailyCheckTitle: 'ዕለታዊ የገንዘብ ፍሰት ፍተሻ (የገባ − የወጣ)',
      cashInLabel: 'ዛሬ የገባ ገንዘብ (ብር)',
      cashOutLabel: 'ዛሬ የወጣ ገንዘብ (ብር)',
      netFlowLabel: 'የዛሬ የተጣራ የገንዘብ ፍሰት',
      revenueVsProfitTitle: 'ጠቅላላ ሽያጭ (Revenue) እና ትርፍ (Profit) አንድ አይደሉም',
      revenueVsProfitBullets: [
        'ጠቅላላ ሽያጭ = ወጪ ከመክፈልዎ በፊት ከሽያጭ የገባው ገንዘብ ሁሉ።',
        'ትርፍ = የዕቃ፣ የኪራይ፣ የሠራተኛና የግብር ወጪዎች ተከፍለው የሚቀረው እውነተኛ ገንዘብ።',
        'ቀላል ልምድ፦ እያንዳንዱን ደረሰኝ ያዙ፤ እያንዳንዱን ሽያጭ በዕለቱ ይመዝግቡ።',
      ],
      rulesTitle: 'ዕለታዊ እና ወርሃዊ የገንዘብ ሕጎች ዝርዝር',
      rulesChecklist: [
        { id: 'm-cashflow', text: 'የዛሬውን የገንዘብ ፍሰት ፈትሽ (የገባው ሲቀነስ የወጣው)።' },
        { id: 'm-separate', text: 'ሕግ 1፦ የንግዱን ገንዘብና የግል ገንዘብዎን በተለያዩ የባንክ ሂሳቦች ያስቀምጡ።' },
        { id: 'm-rainyday', text: 'ሕግ 2፦ ከእያንዳንዱ ጥሩ ወር ለቀዝቃዛ ወራት፣ ለግብር እና ለጥገና ያስቀምጡ።' },
        { id: 'm-receipts', text: 'ዛሬ ከመዝጋትዎ በፊት ደረሰኞችን ሁሉ ይያዙና ሽያጮችን ይመዝግቡ።' },
      ],
    },
    weeklyActionGroupsTitle: 'ሳምንታዊ የባለቤት ልምዶች፦ አሠራር እና ግብይት',
    weeklyActionGroupsSubtitle: 'ነጥብ 4 (የሥራ ማስኬጃ) እና ነጥብ 5 (ሽያጭና ግብይት) — እነዚህን ቀላል ፍተሻዎች በየሳምንቱ ይድገሙ።',
    weeklyResetLabel: 'ሳምንታዊውን አጽዳ',
    weeklyGroups: [
      {
        id: 'ops-weekly',
        title: 'ነጥብ 4 · ሳምንታዊ የአሠራር ተግባራት',
        badge: 'SOPs እና ክምችት',
        items: [
          { id: 'wk-sop', text: 'አዲስ ሠራተኛ ሳይጠራጠር እንዲሠራ 1 ቀላል የSOP ዝርዝር ይፈትሹ ወይም ያሻሽሉ።' },
          { id: 'wk-inv', text: 'በፍጥነት የሚሸጡ ዕቃዎችን ይቁጠሩ፣ የቆዩትን ወደ ፊት ያምጡ (FIFO) እና ሳያልቁ ይዘዙ።' },
          { id: 'wk-qc', text: 'ዕቃ ወይም አገልግሎት ለደንበኛ ከመሰጠቱ በፊት ባለ 3–5 ነጥብ የጥራት ፍተሻ ያድርጉ።' },
        ],
      },
      {
        id: 'sales-weekly',
        title: 'ነጥብ 5 · ሳምንታዊ የሽያጭና ግብይት ተግባራት (4 Ps)',
        badge: 'ምርት · ዋጋ · ቦታ · ማስታወቂያ',
        items: [
          { id: 'wk-cust', text: 'ደንበኛዎን ይወቁ፦ 3 ደንበኞችን ምን እንደወደዱና ለምን እርስዎን እንደመረጡ ይጠይቁ።' },
          { id: 'wk-4ps', text: '4ቱን Ps ይገምግሙ (የምርት ጥራት፣ ተመጣጣኝ ዋጋ፣ ንጹሕ ሱቅ/ቦታ፣ ንቁ ማስታወቂያ)።' },
          { id: 'wk-promo', text: '1 ቀላል ማስታወቂያ ያድርጉ (በሰዎች ጥቆማ፣ ቴሌግራም/ዋትስአፕ፣ በራሪ ወረቀት) እና ነባር ደንበኞችን ያመስግኑ።' },
        ],
      },
    ],
    ninetyDayGoalsTitle: 'ባለ 3-ደረጃ ቀላል የ90 ቀናት ዕቅድ (8ቱንም ነጥቦች የሚሸፍን)',
    ninetyDayGoalsSubtitle: 'ሁሉንም በአንዴ ከመሞከር ይልቅ በየ30 ቀኑ አንድ ግልጽ ዋና ግብ ላይ ያተኩሩ።',
    threeStepGoals: [
      {
        id: 'd1-30',
        periodLabel: 'ቀናት 1–30',
        title: 'ገንዘብ እና አስተሳሰብን አስተካክል',
        subtitle: 'ነጥብ 1፣ 2 እና 7፦ ሁሉንም ብቻዎን መሥራት ያቁሙ፣ ገንዘብ ይለዩና ባለ 1 ገጽ ዕቅድ ይጻፉ።',
        pillarTags: ['አስተሳሰብ', 'ገንዘብ', 'ስትራቴጂ'],
        checklist: [
          'በየቀኑ ጠይቁ፦ በንግዱ ውስጥ ወይስ ንግዱን ለማሳደግ እየሠራሁ ነው?',
          'የንግዱንና የግል ባንክ ሂሳብ ይለዩ + የዕለቱን የገንዘብ ፍሰት ይመዝግቡ።',
          'የወርሃዊ ሽያጭና የብክነት መቀነሻ ዒላማ ያለው ባለ 1 ገጽ ዕቅድ ይጻፉ።',
        ],
      },
      {
        id: 'd31-60',
        periodLabel: 'ቀናት 31–60',
        title: 'ሰዎችን እና አሠራርን አስተካክል',
        subtitle: 'ነጥብ 3 እና 4፦ ቀስ ብለው ይቅጠሩ፣ በ3 ደረጃ ያሠልጥኑ፣ ያውክሉና SOP እና የክምችት ቆጠራ ይዘርጉ።',
        pillarTags: ['ሰዎች', 'አሠራር'],
        checklist: [
          'ለእያንዳንዱ ሠራተኛ የሚጠበቅበትን ሥራ በጽሑፍ ይስጡ።',
          '«እኔ አሳይሃለሁ → አብረን እንሠራለን → ብቻህን ትሠራለህ» በሚል ያሠልጥኑ + ሳምንታዊ ክትትል።',
          'ቀላል SOPs፣ ሳምንታዊ የክምችት ቆጠራና ባለ 3–5 ነጥብ የጥራት ፍተሻ ይጀምሩ።',
        ],
      },
      {
        id: 'd61-90',
        periodLabel: 'ቀናት 61–90',
        title: 'ሽያጭ፣ ሕግ እና መሣሪያዎችን አስተካክል',
        subtitle: 'ነጥብ 5፣ 6 እና 8፦ ደጋግመው የሚገዙ ደንበኞችን ያሳድጉ፣ ንግዱን በሕግ ይጠብቁና አማካሪ ያግኙ።',
        pillarTags: ['ሽያጭ', 'ሕግ', 'መሣሪያዎች'],
        checklist: [
          '4ቱን Ps እና ሳምንታዊ የዋትስአፕ/ቴሌግራም እና የአፍ-በአፍ ማስታወቂያ ይጠቀሙ።',
          'የንግድ ፈቃድ፣ የግብር መዝገብ፣ የጽሑፍ ውሎችንና መሠረታዊ ኢንሹራንስን ያረጋግጡ።',
          'አማካሪ (Mentor) ያግኙ፣ የንግድ ማኅበር ይቀላቀሉና የሂሳብ/ግብር ድጋፍ ይውሰዱ።',
        ],
      },
    ],
    appendicesExtras: {
      tabTemplatesLabel: 'የሥራ ቅጾች (ሀ–በ)',
      tabLegalToolsLabel: 'የሕግ እና መሣሪያዎች ዝርዝር',
      tabGlossaryLabel: 'ቀላል የቃላት መፍቻ',
      legalTitle: 'ነጥብ 6 · የሕግ እና ተገዢነት ማረጋገጫ ዝርዝር',
      legalSubtitle: 'ከመጀመሪያው ቀን ጀምሮ ከችግር ነጻ ሆኖ ለመቆየት የሚረዱ ቀላል እርምጃዎች።',
      legalRule: 'ሕግ፦ እርግጠኛ ካልሆኑ ከመፈረምዎ በፊት የሂሳብ ባለሙያ ወይም የንግድ ጽሕፈት ቤት ይጠይቁ።',
      legalChecklist: [
        { id: 'leg-reg', text: 'ንግድዎን በይፋ ያስመዝግቡና የሚያስፈልጉትን የንግድ ፈቃዶች ሁሉ ይዘርዝሩ።' },
        { id: 'leg-tax', text: 'ከመጀመሪያው ቀን ጀምሮ ለገቢ ግብር፣ ለVAT/ሽያጭ ግብርና ለሠራተኛ ግብር መዝገብ ያዘጋጁ።' },
        { id: 'leg-con', text: 'ትላልቅ የአቅራቢ፣ የኪራይና የአጋርነት ስምምነቶችን — ቀላል ቢሆኑም — በጽሑፍ ያድርጉ።' },
        { id: 'leg-ins', text: 'ለዋና መሣሪያዎች፣ ለሱቅዎ ወይም ለደኅንነት ተጠያቂነት መሠረታዊ ኢንሹራንስ ይውሰዱ።' },
        { id: 'leg-ask', text: 'ማንኛውንም ውል ወይም የግብር ሰነድ ከመፈረምዎ በፊት የሂሳብ ባለሙያ ወይም ጠበቃ ይጠይቁ።' },
      ],
      toolsTitle: 'ነጥብ 8 · የመሣሪያዎች እና ድጋፍ መነሻ ዝርዝር',
      toolsSubtitle: 'መሣሪያዎችዎን ርካሽና ቀላል ያድርጉ — መንገዱን ከሄዱ ሰዎች ድጋፍ ይውሰዱ።',
      toolsRule: 'ሕግ፦ ሁሉንም ነገር ማወቅ አያስፈልግም — ማንን መጠየቅ እንዳለብዎት ማወቅ ይበቃል።',
      toolsChecklist: [
        { id: 'tls-sheet', text: 'ለዕለታዊ ጥሬ ገንዘብ፣ ለሽያጭና ለደንበኛ ዝርዝር አንድ ቀላል ደብተር ወይም ኤክሴል ይጠቀሙ።' },
        { id: 'tls-mentor', text: 'ከዚህ በፊት እውነተኛ ንግድ የመራ አንድ አማካሪ (Mentor) አግኝተው በግልጽ ይጠይቁ።' },
        { id: 'tls-group', text: 'የአካባቢ የንግድ ምክር ቤት/ማኅበር ይቀላቀሉ ወይም ነጻ የሥራ አመራር ሥልጠና ይውሰዱ።' },
        { id: 'tls-cpa', text: 'ጊዜዎንና ውድ ስህተቶችን የሚያድን ከሆነ ገና በጊዜ የሂሳብ ወይም የግብር ባለሙያ እርዳታ ይውሰዱ።' },
      ],
      glossaryTitle: 'ቀላል የንግድ ቃላት መፍቻ (Glossary)',
      glossarySubtitle: 'እያንዳንዱ ባለቤት-ሥራ አስኪያጅ ማወቅ ያለበት ሰባት ቃላት በአንድ ቀላል ዐረፍተ ነገር።',
      glossary: [
        { term: 'የገንዘብ ፍሰት (Cash Flow)', plainDefinition: 'ዛሬ ወደ ንግዱ የገባው ገንዘብ ሲቀነስ የወጣው ገንዘብ — አሁን ባንክ ውስጥ በእጅ ያለው ገንዘብ።' },
        { term: 'ትርፍ (Profit)', plainDefinition: 'የዕቃ፣ የኪራይ፣ የሠራተኛና የግብር ወጪዎች ሁሉ ተከፍለው በኪስዎ የሚቀረው እውነተኛ ገንዘብ።' },
        { term: 'ጠቅላላ ሽያጭ (Revenue)', plainDefinition: 'ማንኛውንም ወጪ ከመክፈልዎ በፊት ከሽያጭ የሚሰበሰብ ገንዘብ ሁሉ።' },
        { term: 'SOP (መደበኛ የአሠራር ሂደት)', plainDefinition: 'አንድን ሥራ ሁልጊዜ በትክክለኛው መንገድ ለመሥራት የሚያሳይ ቀላል ቅደም-ተከተል ዝርዝር።' },
        { term: '4ቱ Ps (4 Ps)', plainDefinition: 'የሽያጭ አራቱ መሠረቶች፦ ምርት (Product)፣ ዋጋ (Price)፣ ቦታ (Place) እና ማስታወቂያ (Promotion)።' },
        { term: 'ውክልና (Delegation)', plainDefinition: 'ተደጋጋሚ ሥራንና ግልጽ ግብን ለሌላ ሰው ሰጥቶ ራስን ከመሥራት ይልቅ ውጤቱን በየሳምንቱ መፈተሽ።' },
        { term: 'ተገዢነት (Compliance)', plainDefinition: 'ከችግር ለመዳን የንግድ ፈቃድ፣ የግብር፣ የደመወዝና የጽሑፍ ውል ሕጎችን በአግባቡ መከተል።' },
      ],
    },
  },
};
