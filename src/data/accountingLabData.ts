import type { BookLanguage } from '../types/book';

export interface EquationTx {
  id: string;
  label: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  deltaCash: number;
  deltaEquipment: number;
  deltaReceivable: number;
  deltaLiabilities: number;
  deltaCapital: number;
  deltaRevenue: number;
  deltaExpense: number;
  explanation: string;
}

export interface AccountTypeRow {
  type: string;
  normalBalance: string;
  increasesWith: string;
  decreasesWith: string;
  statement: string;
  category: 'permanent' | 'temporary';
}

export interface CycleStep {
  number: number;
  title: string;
  summary: string;
  detail: string;
  journalRows?: { account: string; debit?: number; credit?: number }[];
  tAccounts?: {
    title: string;
    debits: { label: string; amount: number }[];
    credits: { label: string; amount: number }[];
  }[];
  trialBalance?: {
    title: string;
    rows: { account: string; debit?: number; credit?: number }[];
    totalDebit: number;
    totalCredit: number;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OwnerLabData {
  kicker: string;
  title: string;
  subtitle: string;
  resetLabel: string;
  jargonTitle: string;
  jargonItems: { term: string; def: string }[];
  calculatorsTitle: string;
  grossMargin: {
    title: string;
    salesLabel: string;
    salesPlaceholder: string;
    cogsLabel: string;
    cogsPlaceholder: string;
    formula: string;
    resultLabel: string;
    promptText: string;
    badges: {
      healthy: string;
      okay: string;
      danger: string;
    };
    messages: {
      healthy: string;
      okay: string;
      danger: string;
    };
  };
  breakEven: {
    title: string;
    fixedLabel: string;
    fixedPlaceholder: string;
    priceLabel: string;
    pricePlaceholder: string;
    varCostLabel: string;
    varCostPlaceholder: string;
    formula: string;
    resultLabel: string;
    unitsLabel: string;
    promptText: string;
    invalidMarginText: string;
    noteText: string;
  };
  cashRunway: {
    title: string;
    cashLabel: string;
    cashPlaceholder: string;
    burnLabel: string;
    burnPlaceholder: string;
    formula: string;
    resultLabel: string;
    monthsSuffix: string;
    promptText: string;
    badges: {
      profitable: string;
      safe: string;
      warning: string;
      emergency: string;
    };
    messages: {
      profitable: string;
      safe: string;
      warning: string;
      emergency: string;
    };
  };
}

export interface AccountingLabContent {
  unitLabel: string;
  title: string;
  subtitle: string;
  unitOverviewLabel: string;
  markCompleteLabel: string;
  completedLabel: string;
  currencySymbol: string;
  currencyPosition: 'prefix' | 'suffix';
  navSections: { id: string; num: string; label: string }[];
  ownerLab: OwnerLabData;
  sec1: {
    kicker: string;
    title: string;
    definitionLead: string;
    definitionNote: string;
    siblingsTitle: string;
    siblings: { title: string; role: string }[];
  };
  sec2: {
    kicker: string;
    title: string;
    intro: string;
    assetsLabel: string;
    liabilitiesLabel: string;
    equityLabel: string;
    cashLabel: string;
    equipmentLabel: string;
    receivableLabel: string;
    capitalLabel: string;
    netIncomeLabel: string;
    balancedLabel: string;
    outOfBalanceLabel: string;
    txPrompt: string;
    resetLabel: string;
    ledgerTitle: string;
    ledgerEmpty: string;
    accountCol: string;
    debitCol: string;
    creditCol: string;
    transactions: EquationTx[];
  };
  sec3: {
    kicker: string;
    title: string;
    intro: string;
    debitTitle: string;
    debitDesc: string;
    creditTitle: string;
    creditDesc: string;
    tableTitle: string;
    headers: [string, string, string, string, string];
    rows: AccountTypeRow[];
    tempNote: string;
  };
  sec4: {
    kicker: string;
    title: string;
    intro: string;
    cards: { code: string; title: string; subtitle: string; points: string[] }[];
  };
  sec5: {
    kicker: string;
    title: string;
    intro: string;
    caseBanner: string;
    viewAllLabel: string;
    viewCashLabel: string;
    viewAccrualLabel: string;
    cashTitle: string;
    accrualTitle: string;
    months: string[];
    subscriptionTotal: number;
    cashSeries: number[];
    accrualSeries: number[];
    yearEndNote: string;
  };
  sec6: {
    kicker: string;
    title: string;
    intro: string;
    expandAllLabel: string;
    collapseAllLabel: string;
    steps: CycleStep[];
  };
  sec7: {
    kicker: string;
    title: string;
    intro: string;
    statements: {
      title: string;
      timeframe: string;
      formula: string;
      description: string;
      relatedChapter: number;
      relatedChapterLabel: string;
    }[];
  };
  sec8: {
    kicker: string;
    title: string;
    intro: string;
    scoreLabel: string;
    resetQuizLabel: string;
    questions: QuizQuestion[];
  };
  crosswalk: {
    kicker: string;
    title: string;
    items: {
      chapterNumber: number;
      chapterTitle: string;
      description: string;
    }[];
    openAppendixB: string;
    openAppendixA: string;
  };
}

export const ACCOUNTING_LAB_DATA: Record<BookLanguage, AccountingLabContent> = {
  en: {
    unitLabel: 'Unit 3 · Foundations of the Firm',
    title: 'Financial Accounting: The Language of the Business',
    subtitle:
      'An interactive companion lab to Part III of the book. Practice the accounting equation, double-entry debits and credits, cash vs. accrual timing, the 8-step accounting cycle, and financial statement logic.',
    unitOverviewLabel: 'Interactive Workbook Lab',
    markCompleteLabel: 'Mark Lab Complete',
    completedLabel: 'Lab Completed',
    currencySymbol: '$',
    currencyPosition: 'prefix',
    navSections: [
      { id: 'sec-owner-lab', num: '00', label: "Owner's Math" },
      { id: 'sec-def', num: '01', label: 'Definition' },
      { id: 'sec-eq', num: '02', label: 'Equation' },
      { id: 'sec-dc', num: '03', label: 'Debits & Credits' },
      { id: 'sec-std', num: '04', label: 'IFRS & GAAP' },
      { id: 'sec-ca', num: '05', label: 'Cash vs. Accrual' },
      { id: 'sec-cyc', num: '06', label: '8-Step Cycle' },
      { id: 'sec-stm', num: '07', label: 'Statements' },
      { id: 'sec-quiz', num: '08', label: 'Self-Check' },
    ],
    ownerLab: {
      kicker: "00 · Survival Workbench",
      title: "The Owner's Financial Lab",
      subtitle:
        'No accounting degree needed. Just the 8th-grade math required to keep your business alive and profitable.',
      resetLabel: 'Reset Inputs',
      jargonTitle: 'Speak Like an Owner (Jargon Buster)',
      jargonItems: [
        {
          term: 'Revenue (Sales)',
          def: 'All the money coming into the business before you pay any bills. (The "Top Line").',
        },
        {
          term: 'Cost of Goods Sold (COGS)',
          def: "What it directly costs to make or buy the product you sold (e.g., ingredients + baker's hourly wage).",
        },
        {
          term: 'Gross Profit',
          def: 'Revenue minus COGS. This is the money left over to pay rent, marketing, and yourself.',
        },
        {
          term: 'Operating Expenses',
          def: 'The fixed costs required to keep the doors open (rent, admin salaries, internet, marketing).',
        },
        {
          term: 'Net Profit',
          def: 'What is actually left in your pocket after paying for ingredients AND rent. (The "Bottom Line").',
        },
        {
          term: 'Cash Flow',
          def: "The actual money sitting in your bank account today. Warning: You can be profitable on paper and still have $0 cash in the bank if clients haven't paid their invoices!",
        },
      ],
      calculatorsTitle: 'Your 3 Survival Calculators',
      grossMargin: {
        title: '1. Gross Margin',
        salesLabel: 'Total Sales ($)',
        salesPlaceholder: '10000',
        cogsLabel: 'Cost of Goods Sold ($)',
        cogsPlaceholder: '4000',
        formula: '(Sales - COGS) ÷ Sales = Margin %',
        resultLabel: 'Gross Margin',
        promptText: 'Enter sales & COGS above to calculate.',
        badges: {
          healthy: 'Healthy',
          okay: 'Okay',
          danger: 'Danger',
        },
        messages: {
          healthy: 'For every $100 you sell, you keep ${{kept}} to pay rent and yourself.',
          okay: 'You need high volume to cover your bills.',
          danger: 'You are barely making anything on each sale!',
        },
      },
      breakEven: {
        title: '2. Break-Even Point',
        fixedLabel: 'Monthly Fixed Costs ($)',
        fixedPlaceholder: '5000',
        priceLabel: 'Price per Unit ($)',
        pricePlaceholder: '50',
        varCostLabel: 'Variable Cost per Unit ($)',
        varCostPlaceholder: '20',
        formula: 'Fixed Costs ÷ (Price - Variable Cost) = Units to Sell',
        resultLabel: 'Break-Even Volume',
        unitsLabel: 'units',
        promptText: 'Enter costs and unit price above.',
        invalidMarginText: 'Price per unit must exceed variable cost per unit.',
        noteText: 'Sell {{units}} units per month to reach $0 profit; each unit beyond this builds net profit.',
      },
      cashRunway: {
        title: '3. Cash Runway',
        cashLabel: 'Cash in Bank Today ($)',
        cashPlaceholder: '15000',
        burnLabel: 'Monthly Cash Burn ($)',
        burnPlaceholder: '3000',
        formula: 'Cash in Bank ÷ Monthly Burn Rate = Months Left',
        resultLabel: 'Cash Runway',
        monthsSuffix: 'months',
        promptText: 'Enter bank balance and monthly burn rate.',
        badges: {
          profitable: 'Profitable',
          safe: 'Safe',
          warning: 'Warning',
          emergency: 'Emergency',
        },
        messages: {
          profitable: 'You are not burning cash!',
          safe: 'You have plenty of time to figure it out.',
          warning: 'Start collecting receivables or cutting costs.',
          emergency: 'You need cash in the door THIS month.',
        },
      },
    },
    sec1: {
      kicker: '01 · The Definition',
      title: 'What Financial Accounting Actually Is',
      definitionLead:
        'Financial accounting is the discipline of identifying, recording, summarizing, and analyzing financial transactions so owners, lenders, investors, and regulators can read the true condition of a business.',
      definitionNote:
        'Unlike gut feeling or checking a bank app, financial accounting separates cash movement from economic performance and obligations.',
      siblingsTitle: 'How it fits beside the four other accounting disciplines',
      siblings: [
        {
          title: 'Managerial Accounting',
          role: 'Forward-looking internal budgets, unit economics, break-even pricing, and department performance for managers.',
        },
        {
          title: 'Tax Accounting',
          role: 'Translating financial records into statutory tax filings (income tax, VAT/GST, payroll withholding) under national tax law.',
        },
        {
          title: 'Auditing',
          role: 'Independent verification of internal controls and external statements so banks and shareholders can trust the numbers.',
        },
        {
          title: 'Bookkeeping',
          role: 'Daily recording of source documents—invoices, receipts, bank deposits, and payroll runs—into the general ledger.',
        },
      ],
    },
    sec2: {
      kicker: '02 · The Foundation',
      title: 'The Accounting Equation Simulator',
      intro:
        'Every transaction in double-entry accounting affects at least two accounts so the fundamental identity never breaks. Trigger real business events below and inspect both the equation and the double-entry journal.',
      assetsLabel: 'Assets',
      liabilitiesLabel: 'Liabilities',
      equityLabel: 'Equity',
      cashLabel: 'Cash',
      equipmentLabel: 'Equipment',
      receivableLabel: 'Accounts Receivable',
      capitalLabel: "Owner's Capital",
      netIncomeLabel: 'Net Income (Rev − Exp)',
      balancedLabel: 'Balanced',
      outOfBalanceLabel: 'Out of Balance',
      txPrompt: 'Trigger a business transaction',
      resetLabel: 'Reset Ledger',
      ledgerTitle: 'Live Double-Entry Journal (Latest Entries)',
      ledgerEmpty: 'Trigger a transaction on the left to record your first double-entry journal posting.',
      accountCol: 'Account',
      debitCol: 'Debit',
      creditCol: 'Credit',
      transactions: [
        {
          id: 'invest',
          label: 'Owner invests $25,000 savings',
          debitAccount: 'Cash',
          creditAccount: "Owner's Capital",
          amount: 25000,
          deltaCash: 25000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 25000,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'Cash (Asset) increases on the left; Owner Capital (Equity) increases on the right.',
        },
        {
          id: 'loan',
          label: 'Bank loan received $15,000',
          debitAccount: 'Cash',
          creditAccount: 'Notes Payable',
          amount: 15000,
          deltaCash: 15000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 15000,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'Borrowing raises Cash (Asset) and raises Notes Payable (Liability) equally—it is not revenue.',
        },
        {
          id: 'equip',
          label: 'Buy equipment with cash $8,000',
          debitAccount: 'Equipment',
          creditAccount: 'Cash',
          amount: 8000,
          deltaCash: -8000,
          deltaEquipment: 8000,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'An asset swap: Equipment rises $8,000 and Cash falls $8,000. Total Assets stay unchanged.',
        },
        {
          id: 'invoice',
          label: 'Invoice clients for work done $6,500',
          debitAccount: 'Accounts Receivable',
          creditAccount: 'Service Revenue',
          amount: 6500,
          deltaCash: 0,
          deltaEquipment: 0,
          deltaReceivable: 6500,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 6500,
          deltaExpense: 0,
          explanation: 'Under accrual rules, earned revenue increases Receivables (Asset) and flows into Equity via Net Income.',
        },
        {
          id: 'rent',
          label: 'Pay monthly office rent $2,000',
          debitAccount: 'Rent Expense',
          creditAccount: 'Cash',
          amount: 2000,
          deltaCash: -2000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 2000,
          explanation: 'Cash (Asset) decreases by $2,000 and Rent Expense reduces Net Income inside Equity by $2,000.',
        },
      ],
    },
    sec3: {
      kicker: '03 · Mechanics',
      title: 'Debits, Credits & The Six Account Types',
      intro:
        'Forget banking slang where "credit" sounds good and "debit" sounds like a charge. In accounting, Debit strictly means Left and Credit strictly means Right.',
      debitTitle: 'Debit (Left Side) — Destination',
      debitDesc:
        'Shows where value landed or what resource/cost increased. Assets, Expenses, and Owner Withdrawals increase with a Debit.',
      creditTitle: 'Credit (Right Side) — Source',
      creditDesc:
        'Shows where value came from—who funded it or how it was earned. Liabilities, Equity, and Revenue increase with a Credit.',
      tableTitle: 'Normal Balances Across the Six Core Accounts',
      headers: ['Account Type', 'Normal Balance', 'Increases With', 'Decreases With', 'Statement'],
      rows: [
        {
          type: 'Assets',
          normalBalance: 'Debit',
          increasesWith: 'Debit',
          decreasesWith: 'Credit',
          statement: 'Balance Sheet (Permanent)',
          category: 'permanent',
        },
        {
          type: 'Liabilities',
          normalBalance: 'Credit',
          increasesWith: 'Credit',
          decreasesWith: 'Debit',
          statement: 'Balance Sheet (Permanent)',
          category: 'permanent',
        },
        {
          type: 'Equity',
          normalBalance: 'Credit',
          increasesWith: 'Credit',
          decreasesWith: 'Debit',
          statement: 'Balance Sheet (Permanent)',
          category: 'permanent',
        },
        {
          type: 'Revenue',
          normalBalance: 'Credit',
          increasesWith: 'Credit',
          decreasesWith: 'Debit',
          statement: 'Income Statement (Temporary)',
          category: 'temporary',
        },
        {
          type: 'Expenses',
          normalBalance: 'Debit',
          increasesWith: 'Debit',
          decreasesWith: 'Credit',
          statement: 'Income Statement (Temporary)',
          category: 'temporary',
        },
        {
          type: 'Withdrawals / Dividends',
          normalBalance: 'Debit',
          increasesWith: 'Debit',
          decreasesWith: 'Credit',
          statement: 'Equity Statement (Temporary)',
          category: 'temporary',
        },
      ],
      tempNote:
        'Permanent accounts carry their ending balance forward into the next year. Temporary accounts (Revenue, Expenses, Withdrawals) are reset to zero at year-end and transferred into Retained Earnings.',
    },
    sec4: {
      kicker: '04 · The Rulebook',
      title: 'International Standards: IFRS vs. US GAAP',
      intro:
        'Financial statements only travel across borders, banks, and investors when everyone uses shared definitions for revenue, leases, inventory, and profit.',
      cards: [
        {
          code: 'IFRS',
          title: 'International Financial Reporting Standards',
          subtitle: 'Used across 140+ jurisdictions globally (EU, UK, Commonwealth, Africa, Asia)',
          points: [
            'Principles-based framework emphasizing economic substance over rigid legal form.',
            'Allows inventory costing via FIFO or Weighted Average (prohibits LIFO).',
            'Requires clear separation between earned revenue and unearned contract liabilities (IFRS 15).',
          ],
        },
        {
          code: 'US GAAP',
          title: 'Generally Accepted Accounting Principles',
          subtitle: 'Set by FASB for United States capital markets and SEC registrants',
          points: [
            'More rules-based with detailed industry-specific authoritative guidance.',
            'Permits LIFO inventory valuation alongside FIFO and Weighted Average.',
            'Converged closely with IFRS on core revenue recognition principles (ASC 606).',
          ],
        },
      ],
    },
    sec5: {
      kicker: '05 · Timing',
      title: 'Cash Basis vs. Accrual Accounting',
      intro:
        'Why can a profitable business run out of cash—or a cash-rich business actually be losing money? Timing. Compare how Cash and Accrual record the exact same subscription sale.',
      caseBanner:
        'Case Study — Ruff Times (Pet Newspaper): A customer pays $40,000 upfront in March for a 12-month subscription running April 1 through March 31 of the following year.',
      viewAllLabel: 'Side-by-Side',
      viewCashLabel: 'Cash Basis Only',
      viewAccrualLabel: 'Accrual Basis Only',
      cashTitle: 'Cash Basis (Follows the Cash)',
      accrualTitle: 'Accrual Basis (Follows the Work Earned)',
      months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
      subscriptionTotal: 40000,
      cashSeries: [40000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      accrualSeries: [0, 3333, 3333, 3333, 3333, 3333, 3333, 3333, 3333, 3334, 3333, 3333, 3334],
      yearEndNote:
        'At December 31 year-end, 9 months of service (April–December = $30,000) have been earned as Revenue, while 3 months (January–March = $10,000) remain Deferred (Unearned) Revenue—a Liability until delivered.',
    },
    sec6: {
      kicker: '06 · The Workflow',
      title: 'The 8-Step Accounting Cycle',
      intro:
        'Follow the Ruff Times $40,000 subscription from raw March receipt to closed year-end books. Click any step to inspect the journal entries, T-accounts, and trial balances.',
      expandAllLabel: 'Expand All Steps',
      collapseAllLabel: 'Collapse All',
      steps: [
        {
          number: 1,
          title: 'Identify & Analyze the Transaction',
          summary: 'March 15: Customer pays $40,000 upfront for a 12-month subscription starting April 1.',
          detail:
            'Source documents (sales contract and bank deposit slip) verify two economic impacts: Cash rises by $40,000 and an obligation to deliver 12 monthly issues begins.',
        },
        {
          number: 2,
          title: 'Prepare the Journal Entry',
          summary: 'Record the chronological double entry on March 15.',
          detail:
            'During the year, many businesses book receipts directly to Subscription Revenue and adjust unearned portions at period-end.',
          journalRows: [
            { account: 'Cash', debit: 40000 },
            { account: '   Subscription Revenue', credit: 40000 },
          ],
        },
        {
          number: 3,
          title: 'Post to the General Ledger (T-Accounts)',
          summary: 'Transfer journal lines into individual account buckets.',
          detail:
            'Every account maintains its own running ledger. Debits post to the left side of the T; Credits post to the right side.',
          tAccounts: [
            {
              title: 'Cash (Asset)',
              debits: [{ label: 'Mar 15 Deposit', amount: 40000 }],
              credits: [],
            },
            {
              title: 'Subscription Revenue',
              debits: [],
              credits: [{ label: 'Mar 15 Receipt', amount: 40000 }],
            },
          ],
        },
        {
          number: 4,
          title: 'Unadjusted Trial Balance (Dec 31)',
          summary: 'Verify total debits equal total credits before year-end adjustments.',
          detail:
            'The books balance at $40,000 = $40,000 mathematically, but Subscription Revenue is overstated because 3 months of newspapers remain undelivered.',
          trialBalance: {
            title: 'Unadjusted Trial Balance · Dec 31',
            rows: [
              { account: 'Cash', debit: 40000 },
              { account: 'Subscription Revenue', credit: 40000 },
            ],
            totalDebit: 40000,
            totalCredit: 40000,
          },
        },
        {
          number: 5,
          title: 'Post Adjusting Entry (Dec 31)',
          summary: 'Remove the 3 unearned months ($10,000) from Revenue into Deferred Revenue.',
          detail:
            '9/12 × $40,000 = $30,000 earned (Apr–Dec). 3/12 × $40,000 = $10,000 unearned (Jan–Mar). Adjusting reduces Revenue and creates a Liability.',
          journalRows: [
            { account: 'Subscription Revenue', debit: 10000 },
            { account: '   Deferred Revenue (Liability)', credit: 10000 },
          ],
          tAccounts: [
            {
              title: 'Subscription Revenue',
              debits: [{ label: 'Dec 31 Adj.', amount: 10000 }],
              credits: [{ label: 'Mar 15 Receipt', amount: 40000 }],
            },
            {
              title: 'Deferred Revenue (Liability)',
              debits: [],
              credits: [{ label: 'Dec 31 Adj.', amount: 10000 }],
            },
          ],
        },
        {
          number: 6,
          title: 'Adjusted Trial Balance (Dec 31)',
          summary: 'Confirm all balances reflect accrual truth before drafting statements.',
          detail:
            'Now Cash shows $40,000, earned Subscription Revenue shows $30,000, and Deferred Revenue Liability shows $10,000.',
          trialBalance: {
            title: 'Adjusted Trial Balance · Dec 31',
            rows: [
              { account: 'Cash', debit: 40000 },
              { account: 'Deferred Revenue (Liability)', credit: 10000 },
              { account: 'Subscription Revenue', credit: 30000 },
            ],
            totalDebit: 40000,
            totalCredit: 40000,
          },
        },
        {
          number: 7,
          title: 'Create Financial Statements',
          summary: 'Publish the Income Statement, Balance Sheet, and Cash Flow Statement.',
          detail:
            'Income Statement reports $30,000 Revenue. Balance Sheet reports $40,000 Cash Asset = $10,000 Liability + $30,000 Equity (via Retained Earnings). Cash Flow Statement shows +$40,000 Operating Cash inflow.',
        },
        {
          number: 8,
          title: 'Post Closing Entries',
          summary: 'Reset temporary accounts to zero so the next fiscal year starts clean.',
          detail:
            'Close the $30,000 Subscription Revenue balance into Retained Earnings. Permanent accounts (Cash $40,000, Deferred Revenue $10,000, Retained Earnings $30,000) roll into Year 2.',
          journalRows: [
            { account: 'Subscription Revenue', debit: 30000 },
            { account: '   Retained Earnings (Equity)', credit: 30000 },
          ],
        },
      ],
    },
    sec7: {
      kicker: '07 · The Output',
      title: 'The Three Financial Statements',
      intro:
        'Every closing cycle culminates in three linked documents that answer distinct questions for the owner-manager.',
      statements: [
        {
          title: 'Balance Sheet',
          timeframe: 'Point-in-time snapshot (e.g., Dec 31)',
          formula: 'Assets = Liabilities + Equity',
          description:
            'Shows what the company owns, what it owes to outsiders, and the residual net worth belonging to owners on one exact date.',
          relatedChapter: 11,
          relatedChapterLabel: 'Read Chapter 11',
        },
        {
          title: 'Income Statement (P&L)',
          timeframe: 'Period performance (Month / Quarter / Year)',
          formula: 'Revenue − Expenses = Net Income',
          description:
            'Measures whether operations generated an economic profit or loss over a defined span of time under accrual matching rules.',
          relatedChapter: 19,
          relatedChapterLabel: 'Read Chapter 19',
        },
        {
          title: 'Cash Flow Statement',
          timeframe: 'Period cash movement (Operating · Investing · Financing)',
          formula: 'Beginning Cash + Net Cash Change = Ending Cash',
          description:
            'Reconciles accrual profit back to actual cash sitting in the bank so profitable companies never get blindsided by insolvency.',
          relatedChapter: 13,
          relatedChapterLabel: 'Read Chapter 13',
        },
      ],
    },
    sec8: {
      kicker: '08 · Check Yourself',
      title: 'Financial Accounting Self-Check',
      intro: 'Test your grasp of the mechanics before moving to monthly financial reviews.',
      scoreLabel: 'Score',
      resetQuizLabel: 'Reset Quiz',
      questions: [
        {
          id: 'q1',
          question: 'Under accrual accounting, when should service revenue be recognized on the Income Statement?',
          options: [
            'Only when cash clears the bank account',
            'When the promised service or good is delivered and earned',
            'When the customer first requests a price quote',
            'At the end of the following tax year',
          ],
          correctIndex: 1,
          explanation:
            'Accrual accounting recognizes revenue in the period it is earned—regardless of whether cash arrived earlier (deferred revenue) or arrives later (accounts receivable).',
        },
        {
          id: 'q2',
          question: 'Which side of a T-account increases an Asset such as Cash or Equipment?',
          options: [
            'Credit (Right side)',
            'Debit (Left side)',
            'Neither side—assets only decrease with debits',
            'Whichever side makes profit look higher',
          ],
          correctIndex: 1,
          explanation:
            'Assets sit on the left side of the accounting equation and hold a normal Debit (left) balance—debits increase assets and credits decrease them.',
        },
        {
          id: 'q3',
          question:
            'Ruff Times receives $40,000 in March for a 12-month subscription running April 1 to March 31. On Dec 31, what is the Deferred (Unearned) Revenue Liability?',
          options: ['$40,000', '$30,000', '$10,000', '$0'],
          correctIndex: 2,
          explanation:
            'Nine months (Apr–Dec = $30,000) have been earned. Three remaining months (Jan–Mar = 3/12 × $40,000 = $10,000) remain a Deferred Revenue liability.',
        },
        {
          id: 'q4',
          question: 'Which financial statement represents a single point-in-time snapshot rather than a period of time?',
          options: [
            'Income Statement (P&L)',
            'Cash Flow Statement',
            'Balance Sheet',
            'Statement of Operating Expenses',
          ],
          correctIndex: 2,
          explanation:
            'The Balance Sheet captures Assets, Liabilities, and Equity on one specific date (such as December 31), whereas Income and Cash Flow measure flows over a span of time.',
        },
        {
          id: 'q5',
          question: 'Why are Closing Entries posted at the end of the fiscal year (Step 8)?',
          options: [
            'To erase unpaid customer invoices from the Balance Sheet',
            'To reset temporary Revenue, Expense, and Withdrawal accounts to zero and transfer Net Income to Retained Earnings',
            'To hide cash balances from tax authorities',
            'To convert IFRS accounts into Cash Basis ledgers',
          ],
          correctIndex: 1,
          explanation:
            'Closing entries zero out temporary income-statement accounts so the new fiscal year starts fresh while transferring net results permanently into Equity (Retained Earnings).',
        },
      ],
    },
    crosswalk: {
      kicker: 'Book Integration · Part III',
      title: 'Continue Inside the Owner-Manager Chapters',
      items: [
        {
          chapterNumber: 11,
          chapterTitle: 'Chapter 11 · Financial Literacy Foundations',
          description: 'How to read your three core financial statements each month without jargon.',
        },
        {
          chapterNumber: 12,
          chapterTitle: 'Chapter 12 · Understanding Debits and Credits',
          description: 'The practical double-entry guide for business owners who manage bookkeepers.',
        },
        {
          chapterNumber: 13,
          chapterTitle: 'Chapter 13 · Cash Flow Control',
          description: 'Why profitable firms run out of cash and how to manage a rolling 13-week forecast.',
        },
        {
          chapterNumber: 15,
          chapterTitle: 'Chapter 15 · Store & Stock Control Lab',
          description: 'Interactive Reorder Point calculator, FIFO rules, daily store checklist, and Stock Boss quiz.',
        },
      ],
      openAppendixB: 'Open 13-Week Cash Flow Template (Appendix B)',
      openAppendixA: 'Open Weekly Dashboard (Appendix A)',
    },
  },
  am: {
    unitLabel: 'ክፍል 3 · የድርጅት መሠረቶች (Foundations of the Firm)',
    title: 'የፋይናንስ ሂሳብ አያያዝ (Financial Accounting)፦ የንግድ ቋንቋ',
    subtitle:
      'ለመጽሐፉ ክፍል III የተዘጋጀ ተግባራዊ መለማመጃ። የሂሳብ እኩልታን (Accounting Equation)፣ ድርብ የሂሳብ አያያዝን (Double-Entry)፣ የጥሬ ገንዘብ እና የአክሩዋል (Accrual) ጊዜን፣ ባለ 8 ደረጃ የሂሳብ ዑደትንና በኢትዮጵያ የAABE (IFRS) ማዕቀፍ መሠረት የፋይናንስ መግለጫዎችን በተግባር ይለማመዱ።',
    unitOverviewLabel: 'ተግባራዊ የመለማመጃ ቤተ-ሙከራ',
    markCompleteLabel: 'መለማመጃውን ተጠናቋል በል',
    completedLabel: 'መለማመጃው ተጠናቋል',
    currencySymbol: 'ብር',
    currencyPosition: 'suffix',
    navSections: [
      { id: 'sec-owner-lab', num: '00', label: 'የባለቤት ስሌት' },
      { id: 'sec-def', num: '01', label: 'ትርጉም' },
      { id: 'sec-eq', num: '02', label: 'እኩልታ' },
      { id: 'sec-dc', num: '03', label: 'ዴቢት እና ክሬዲት' },
      { id: 'sec-std', num: '04', label: 'AABE / IFRS' },
      { id: 'sec-ca', num: '05', label: 'ጥሬ ገንዘብ እና አክሩዋል' },
      { id: 'sec-cyc', num: '06', label: '8ቱ ደረጃዎች' },
      { id: 'sec-stm', num: '07', label: 'መግለጫዎች' },
      { id: 'sec-quiz', num: '08', label: 'ፈተና' },
    ],
    ownerLab: {
      kicker: '00 · ፈጣን የንግድ ስሌት',
      title: "የባለቤቱ የፋይናንስ ቤተ-ሙከራ (The Owner's Financial Lab)",
      subtitle:
        'የሂሳብ ዲግሪ አያስፈልግዎትም። ንግድዎን ከኪሳራ ለማዳንና ትርፋማ ለማድረግ የሚያስፈልገው የ8ኛ ክፍል ሂሳብ ብቻ ነው።',
      resetLabel: 'ግቤቶችን አጽዳ',
      jargonTitle: 'እንደ ባለቤት መነጋገር (የቃላት መፍቻ)',
      jargonItems: [
        {
          term: 'ጠቅላላ ገቢ (Revenue / Sales)',
          def: 'ማንኛውንም ወጪ ከመክፈልዎ በፊት ወደ ንግዱ የገባው አጠቃላይ የሽያጭ ገንዘብ («የላይኛው መስመር / Top Line»)።',
        },
        {
          term: 'የተሸጡ ዕቃዎች ቀጥታ ወጪ (COGS)',
          def: 'የሸጡትን ምርት ለማምረት ወይም ለመግዛት የወጣ ቀጥተኛ ወጪ (ለምሳሌ፦ ለዳቦ ቤት ዱቄት፣ ዘይት እና የጋጋሪው የሰዓት ክፍያ)።',
        },
        {
          term: 'ጠቅላላ ትርፍ (Gross Profit)',
          def: 'ከጠቅላላ ገቢ ላይ ቀጥታ የምርት ወጪን (COGS) ሲቀንሱ የሚቀረው። የሱቅ ኪራይ፣ የገበያ ወጪና የራስዎን ደመወዝ የሚከፍሉት ከዚህ ነው።',
        },
        {
          term: 'የሥራ ማስኬጃ ወጪዎች (Operating Expenses)',
          def: 'በሩን ከፍቶ ለማቆየት የሚወጡ ቋሚ ወጪዎች (የሱቅ ኪራይ፣ የአስተዳደር ደመወዝ፣ ኢንተርኔት፣ ማስታወቂያ)።',
        },
        {
          term: 'የተጣራ ትርፍ (Net Profit)',
          def: 'የምርት ወጪንም ሆነ ኪራይን ከከፈሉ በኋላ በኪስዎ የሚቀረው እውነተኛ ትርፍ («የታችኛው መስመር / Bottom Line»)።',
        },
        {
          term: 'የጥሬ ገንዘብ ፍሰት (Cash Flow)',
          def: 'ዛሬ በባንክ ሂሳብዎ ውስጥ በእጅ የሚገኝ እውነተኛ ገንዘብ። ማስጠንቀቂያ፦ ደንበኞች በዱቤ የወሰዱትን ካልከፈሉ በወረቀት ላይ ትርፋማ ሆነው ባንክ ውስጥ 0 ብር ሊኖርዎት ይችላል!',
        },
      ],
      calculatorsTitle: '3ቱ የንግድ ሕልውና ማስያዎች',
      grossMargin: {
        title: '1. የጠቅላላ ትርፍ ኅዳግ (Gross Margin)',
        salesLabel: 'ጠቅላላ ሽያጭ (ብር)',
        salesPlaceholder: '100000',
        cogsLabel: 'የተሸጡ ዕቃዎች ቀጥታ ወጪ (ብር)',
        cogsPlaceholder: '40000',
        formula: '(ሽያጭ - ቀጥታ ወጪ) ÷ ሽያጭ = ኅዳግ %',
        resultLabel: 'ጠቅላላ ትርፍ ኅዳግ',
        promptText: 'ለማስላት ከላይ ሽያጭ እና ቀጥታ ወጪ ያስገቡ።',
        badges: {
          healthy: 'ጤናማ',
          okay: 'መካከለኛ',
          danger: 'አደገኛ',
        },
        messages: {
          healthy: 'ከሚሸጡት እያንዳንዱ 100 ብር ውስጥ ኪራይ ለመክፈልና ለራስዎ የሚቀርዎት {{kept}} ብር ነው።',
          okay: 'ቋሚ ወጪዎችዎን ለመሸፈን ከፍተኛ የሽያጭ መጠን ያስፈልግዎታል።',
          danger: 'ከእያንዳንዱ ሽያጭ ላይ ምንም ያህል ትርፍ እያገኙ አይደለም!',
        },
      },
      breakEven: {
        title: '2. ወጪን የሚሸፍን የሽያጭ ነጥብ (Break-Even Point)',
        fixedLabel: 'ወርሃዊ ቋሚ ወጪዎች (ብር)',
        fixedPlaceholder: '50000',
        priceLabel: 'የአንድ ዕቃ መሸጫ ዋጋ (ብር)',
        pricePlaceholder: '500',
        varCostLabel: 'የአንድ ዕቃ ቀጥታ ወጪ (ብር)',
        varCostPlaceholder: '200',
        formula: 'ቋሚ ወጪ ÷ (መሸጫ ዋጋ - ቀጥታ ወጪ) = መሸጥ ያለበት ብዛት',
        resultLabel: 'ኪሳራ የሌለበት የሽያጭ መጠን',
        unitsLabel: 'ዕቃዎች',
        promptText: 'ከላይ ወጪዎችን እና የአንድ ዕቃ ዋጋ ያስገቡ።',
        invalidMarginText: 'የአንድ ዕቃ መሸጫ ዋጋ ከቀጥታ ወጪው መብለጥ አለበት።',
        noteText: 'በወር {{units}} ዕቃዎችን ሲሸጡ ወጪዎን ይሸፍናሉ፤ ከዚያ በኋላ የሚሸጥ እያንዳንዱ ዕቃ የተጣራ ትርፍ ያመጣል።',
      },
      cashRunway: {
        title: '3. የጥሬ ገንዘብ ዕድሜ (Cash Runway)',
        cashLabel: 'ዛሬ በባንክ ያለ ጥሬ ገንዘብ (ብር)',
        cashPlaceholder: '150000',
        burnLabel: 'ወርሃዊ የገንዘብ ፍሰት ኪሳራ / Burn (ብር)',
        burnPlaceholder: '30000',
        formula: 'በባንክ ያለ ገንዘብ ÷ ወርሃዊ የኪሳራ ፍጥነት = የቀሩ ወራት',
        resultLabel: 'የጥሬ ገንዘብ ዕድሜ',
        monthsSuffix: 'ወራት',
        promptText: 'በባንክ ያለውን ገንዘብና ወርሃዊ ፍሰት ያስገቡ።',
        badges: {
          profitable: 'ትርፋማ',
          safe: 'ደኅና',
          warning: 'ማስጠንቀቂያ',
          emergency: 'አስቸኳይ አደጋ',
        },
        messages: {
          profitable: 'ጥሬ ገንዘብ እየተሟጠጠ አይደለም!',
          safe: 'ሁኔታዎችን ለማስተካከል በቂ ጊዜ አለዎት።',
          warning: 'ያልተሰበሰቡ ዕዳዎችን መሰብሰብ ወይም ወጪ መቀነስ ይጀምሩ።',
          emergency: 'በዚህ ወር ውስጥ በአስቸኳይ ጥሬ ገንዘብ ወደ ድርጅቱ ማስገባት አለብዎት።',
        },
      },
    },
    sec1: {
      kicker: '01 · ትርጉም (The Definition)',
      title: 'የፋይናንስ ሂሳብ አያያዝ (Financial Accounting) ምንድን ነው?',
      definitionLead:
        'የፋይናንስ ሂሳብ አያያዝ የንግድ ልውውጦችን የመለየት፣ የመመዝገብ፣ የማጠቃለል እና የመተንተን ሥርዓት ሲሆን ባለቤቶች፣ ባንኮች፣ ባለሀብቶች እና የመንግሥት ተቆጣጣሪዎች የንግዱን እውነተኛ ጤና እንዲያነቡ ያስችላል።',
      definitionNote:
        'ከባንክ ሂሳብ ቀሪ ወይም ከግምት በተለየ መልኩ የፋይናንስ ሂሳብ አያያዝ የገንዘብ እንቅስቃሴን ከእውነተኛ የኢኮኖሚ ትርፍና ዕዳ ለይቶ ያሳያል።',
      siblingsTitle: 'ከሌሎቹ አራት የሂሳብ ዘርፎች ጋር ያለው ግንኙነት',
      siblings: [
        {
          title: 'የአመራር ሂሳብ (Managerial Accounting)',
          role: 'ለውስጥ አመራሮች የሚዘጋጁ ወደፊት ተመልካች በጀቶች፣ የአንድ ምርት ወጪ (Unit Cost) እና የትርፍ ኅዳግ ውሳኔዎች።',
        },
        {
          title: 'የግብር ሂሳብ (Tax Accounting)',
          role: 'በኢትዮጵያ የገቢዎች ሚኒስቴር (MOR) ሕጎች — በተጨማሪ እሴት ታክስ (VAT 1341/2024)፣ በገቢ ግብር (1395/2025) እና በደመወዝ ግብር መሠረት ሂሳብን ማስላት።',
        },
        {
          title: 'ኦዲት (Auditing)',
          role: 'በኢትዮጵያ የሂሳብ አያያዝና ኦዲት ቦርድ (AABE) ፈቃድ ባላቸው ገለልተኛ ኦዲተሮች የሂሳብ መዛግብትን ትክክለኛነት ማረጋገጥ።',
        },
        {
          title: 'ዕለታዊ የመዝገብ አያያዝ (Bookkeeping)',
          role: 'ፋክቱሮችን፣ ደረሰኞችን፣ የባንክ ገቢዎችን እና የደመወዝ ክፍያዎችን በየቀኑ በዋናው ደብተር (General Ledger) ላይ መመዝገብ።',
        },
      ],
    },
    sec2: {
      kicker: '02 · መሠረቱ (The Foundation)',
      title: 'የሂሳብ እኩልታ መለማመጃ (Accounting Equation Simulator)',
      intro:
        'በድርብ የሂሳብ አያያዝ (Double-Entry) ውስጥ እያንዳንዱ ልውውጥ ቢያንስ ሁለት ሂሳቦችን ይነካል፤ ስለዚህ ዋናው እኩልታ መቼም አይዛባም። ከታች ያሉትን ክስተቶች በመጫን እኩልታውንና የዴቢት/ክሬዲት መዝገቡን ይመልከቱ።',
      assetsLabel: 'ሀብት (Assets)',
      liabilitiesLabel: 'ዕዳ (Liabilities)',
      equityLabel: 'ባለቤትነት ካፒታል (Equity)',
      cashLabel: 'ጥሬ ገንዘብ (Cash)',
      equipmentLabel: 'መሣሪያዎች (Equipment)',
      receivableLabel: 'ተሰብሳቢ ሂሳብ (Accounts Receivable)',
      capitalLabel: 'የባለቤት ካፒታል (Capital)',
      netIncomeLabel: 'የተጣራ ገቢ (ገቢ − ወጪ)',
      balancedLabel: 'ሚዛኑ የተጠበቀ',
      outOfBalanceLabel: 'ሚዛኑ ተዛብቷል',
      txPrompt: 'የንግድ ልውውጥ ይሞክሩ',
      resetLabel: 'ደብተሩን አጽዳ (Reset)',
      ledgerTitle: 'ቀጥታ ድርብ የሂሳብ መዝገብ (Double-Entry Journal)',
      ledgerEmpty: 'የመጀመሪያውን ድርብ የሂሳብ መዝገብ ለማየት ከግራ በኩል አንዱን ልውውጥ ይጫኑ።',
      accountCol: 'ሂሳብ (Account)',
      debitCol: 'ዴቢት (Debit)',
      creditCol: 'ክሬዲት (Credit)',
      transactions: [
        {
          id: 'invest',
          label: 'ባለቤቱ 250,000 ብር ካፒታል አስገባ',
          debitAccount: 'ጥሬ ገንዘብ (Cash)',
          creditAccount: 'የባለቤት ካፒታል (Owner Capital)',
          amount: 250000,
          deltaCash: 250000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 250000,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'ጥሬ ገንዘብ (ሀብት) በግራ በኩል ይጨምራል፤ የባለቤት ካፒታል በቀኝ በኩል ይጨምራል።',
        },
        {
          id: 'loan',
          label: '150,000 ብር የባንክ ብድር ተገኘ',
          debitAccount: 'ጥሬ ገንዘብ (Cash)',
          creditAccount: 'የባንክ ብድር ዕዳ (Notes Payable)',
          amount: 150000,
          deltaCash: 150000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 150000,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'ብድር ጥሬ ገንዘብን (ሀብት) እና ዕዳን (Liability) በእኩል ይጨምራል እንጂ የሽያጭ ገቢ አይደለም።',
        },
        {
          id: 'equip',
          label: 'በጥሬ ገንዘብ 80,000 ብር መሣሪያ ተገዛ',
          debitAccount: 'መሣሪያ (Equipment)',
          creditAccount: 'ጥሬ ገንዘብ (Cash)',
          amount: 80000,
          deltaCash: -80000,
          deltaEquipment: 80000,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 0,
          explanation: 'የሀብት ልውውጥ፦ መሣሪያ በ80,000 ብር ሲጨምር ጥሬ ገንዘብ በ80,000 ብር ይቀንሳል። ጠቅላላ ሀብት አይለወጥም።',
        },
        {
          id: 'invoice',
          label: 'ለተሠራ ሥራ 65,000 ብር ፋክቱር ተቆረጠ',
          debitAccount: 'ተሰብሳቢ ሂሳብ (Receivables)',
          creditAccount: 'የአገልግሎት ገቢ (Revenue)',
          amount: 65000,
          deltaCash: 0,
          deltaEquipment: 0,
          deltaReceivable: 65000,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 65000,
          deltaExpense: 0,
          explanation: 'በአክሩዋል መርሕ ሥራው እንደተጠናቀቀ ተሰብሳቢ ሂሳብ (ሀብት) ይጨምራል፤ ገቢም ወደ ካፒታል ይገባል።',
        },
        {
          id: 'rent',
          label: 'የወሩ የቢሮ ኪራይ 20,000 ብር ተከፈለ',
          debitAccount: 'የኪራይ ወጪ (Rent Expense)',
          creditAccount: 'ጥሬ ገንዘብ (Cash)',
          amount: 20000,
          deltaCash: -20000,
          deltaEquipment: 0,
          deltaReceivable: 0,
          deltaLiabilities: 0,
          deltaCapital: 0,
          deltaRevenue: 0,
          deltaExpense: 20000,
          explanation: 'ጥሬ ገንዘብ በ20,000 ብር ሲቀንስ የኪራይ ወጪም የተጣራ ገቢን በ20,000 ብር ይቀንሳል።',
        },
      ],
    },
    sec3: {
      kicker: '03 · አሠራሩ (Mechanics)',
      title: 'ዴቢት፣ ክሬዲት እና ስድስቱ የሂሳብ ዓይነቶች',
      intro:
        'በባንክ ንግግር «ክሬዲት» ጥሩ «ዴቢት» ደግሞ መቀነስ የሚመስለውን ይርሱ። በሂሳብ አያያዝ ውስጥ ዴቢት (Debit) ማለት «ግራ ጎን»፤ ክሬዲት (Credit) ማለት ደግሞ «ቀኝ ጎን» ማለት ብቻ ነው።',
      debitTitle: 'ዴቢት (Debit · ግራ ጎን) — መድረሻ',
      debitDesc:
        'እሴቱ ወዴት እንደደረሰ ወይም ምን ሀብት/ወጪ እንደጨመረ ያሳያል። ሀብት (Assets)፣ ወጪዎች (Expenses) እና የባለቤት ወጪ (Withdrawals) በዴቢት ይጨምራሉ።',
      creditTitle: 'ክሬዲት (Credit · ቀኝ ጎን) — ምንጭ',
      creditDesc:
        'እሴቱ ከየት እንደመጣ (ከብድር፣ ከካፒታል ወይም ከሽያጭ ገቢ) ያሳያል። ዕዳ (Liabilities)፣ ካፒታል (Equity) እና ገቢ (Revenue) በክሬዲት ይጨምራሉ።',
      tableTitle: 'በስድስቱ ዋና ዋና ሂሳቦች ውስጥ መደበኛ ሚዛን (Normal Balance)',
      headers: ['የሂሳብ ዓይነት', 'መደበኛ ሚዛን', 'የሚጨምረው በ', 'የሚቀንሰው በ', 'የሚገኝበት መግለጫ'],
      rows: [
        {
          type: 'ሀብት (Assets)',
          normalBalance: 'ዴቢት (Debit)',
          increasesWith: 'ዴቢት (Debit)',
          decreasesWith: 'ክሬዲት (Credit)',
          statement: 'የሀብትና ዕዳ መግለጫ (ቋሚ)',
          category: 'permanent',
        },
        {
          type: 'ዕዳ (Liabilities)',
          normalBalance: 'ክሬዲት (Credit)',
          increasesWith: 'ክሬዲት (Credit)',
          decreasesWith: 'ዴቢት (Debit)',
          statement: 'የሀብትና ዕዳ መግለጫ (ቋሚ)',
          category: 'permanent',
        },
        {
          type: 'ባለቤትነት ካፒታል (Equity)',
          normalBalance: 'ክሬዲት (Credit)',
          increasesWith: 'ክሬዲት (Credit)',
          decreasesWith: 'ዴቢት (Debit)',
          statement: 'የሀብትና ዕዳ መግለጫ (ቋሚ)',
          category: 'permanent',
        },
        {
          type: 'ገቢ (Revenue)',
          normalBalance: 'ክሬዲት (Credit)',
          increasesWith: 'ክሬዲት (Credit)',
          decreasesWith: 'ዴቢት (Debit)',
          statement: 'የገቢና ወጪ መግለጫ (ጊዜያዊ)',
          category: 'temporary',
        },
        {
          type: 'ወጪዎች (Expenses)',
          normalBalance: 'ዴቢት (Debit)',
          increasesWith: 'ዴቢት (Debit)',
          decreasesWith: 'ክሬዲት (Credit)',
          statement: 'የገቢና ወጪ መግለጫ (ጊዜያዊ)',
          category: 'temporary',
        },
        {
          type: 'የባለቤት ማውጣት (Withdrawals)',
          normalBalance: 'ዴቢት (Debit)',
          increasesWith: 'ዴቢት (Debit)',
          decreasesWith: 'ክሬዲት (Credit)',
          statement: 'የካፒታል ለውጥ መግለጫ (ጊዜያዊ)',
          category: 'temporary',
        },
      ],
      tempNote:
        'ቋሚ ሂሳቦች (Permanent Accounts) ቀሪያቸውን ወደ ቀጣዩ የበጀት ዓመት ያሻግራሉ። ጊዜያዊ ሂሳቦች (ገቢ፣ ወጪ እና የባለቤት ማውጣት) ግን በበጀት ዓመቱ መጨረሻ (በኢትዮጵያ ብዙ ጊዜ ሰኔ 30) ወደ ዜሮ ተዘግተው ወደ የተከማቸ ትርፍ (Retained Earnings) ይተላለፋሉ።',
    },
    sec4: {
      kicker: '04 · ደንቦቹ (The Rulebook)',
      title: 'የኢትዮጵያ (AABE / IFRS) እና ዓለም አቀፍ መሥፈርቶች',
      intro:
        'ባንኮች፣ የገቢዎች ሚኒስቴር (MOR) እና ባለሀብቶች የሂሳብ መግለጫዎችን ሊያምኑ የሚችሉት ሁሉም ወገኖች ወጥ በሆነ ዓለም አቀፍ መሥፈርት ሲመሩ ነው።',
      cards: [
        {
          code: 'IFRS / AABE',
          title: 'ዓለም አቀፍ የፋይናንስ ሪፖርት ደረጃ (IFRS በኢትዮጵያ)',
          subtitle: 'በኢትዮጵያ በአዋጅ ቁጥር 847/2006 በAABE በኩል የሚተገበር ሕጋዊ መሥፈርት',
          points: [
            'በኢትዮጵያ ውስጥ ያሉ ኩባንያዎች እና መካከለኛ/ትላልቅ ድርጅቶች በAABE መመሪያ መሠረት Full IFRS ወይም IFRS for SMEs ይጠቀማሉ።',
            'በቅርጽ ብቻ ሳይሆን በተጨባጭ ኢኮኖሚያዊ እውነታ (Substance over Form) ላይ የተመሠረተ መርሕ ነው።',
            'በቅድሚያ የተቀበሉትን ገንዘብ (Deferred Revenue) ከተሠራ ገቢ በIFRS 15 መሠረት መለየትን ያስገድዳል።',
          ],
        },
        {
          code: 'US GAAP',
          title: 'የአሜሪካ የሂሳብ አያያዝ መርሖዎች (GAAP)',
          subtitle: 'በአሜሪካ FASB እና የአክሲዮን ገበያ ድርጅቶች የሚጠቀሙበት ዝርዝር ሕግ',
          points: [
            'ከመርሕ ይልቅ በዝርዝር ዘርፍ-ተኮር ሕጎች (Rules-based) ላይ ያተኩራል።',
            'እንደ LIFO ያሉ የክምችት ግመታ ዘዴዎችን ይፈቅዳል (IFRS LIFOን አይፈቅድም)።',
            'ከዓለም አቀፍ አጋሮች ወይም ኢንቨስተሮች ጋር ሲሠራ ልዩነቱን ማወቅ ይጠቅማል።',
          ],
        },
      ],
    },
    sec5: {
      kicker: '05 · የጊዜ አቆጣጠር (Timing)',
      title: 'የጥሬ ገንዘብ (Cash Basis) እና የአክሩዋል (Accrual Basis) ልዩነት',
      intro:
        'ትርፋማ የነበረ ንግድ ለምን ጥሬ ገንዘብ ያጥረዋል? ወይም ብዙ ገንዘብ የሰበሰበ ንግድ ለምን በኪሳራ ሊሆን ይችላል? መልሱ የጊዜ አቆጣጠር ነው።',
      caseBanner:
        'ምሳሌ — ሩፍ ታይምስ (Ruff Times)፦ አንድ ደንበኛ ከሚያዝያ 1 እስከ መጋቢት 30 ለሚቆይ የ12 ወር አገልግሎት በመጋቢት ወር 400,000 ብር በቅድሚያ ከፈለ።',
      viewAllLabel: 'ጎን ለጎን አሳይ',
      viewCashLabel: 'በጥሬ ገንዘብ (Cash)',
      viewAccrualLabel: 'በአክሩዋል (Accrual)',
      cashTitle: 'በጥሬ ገንዘብ መሠረት (Cash Basis)',
      accrualTitle: 'በአክሩዋል መሠረት (Accrual Basis)',
      months: ['መጋ', 'ሚያ', 'ግን', 'ሰኔ', 'ሐም', 'ነሐ', 'መስ', 'ጥቅ', 'ኅዳ', 'ታኅ', 'ጥር', 'የካ', 'መጋ'],
      subscriptionTotal: 400000,
      cashSeries: [400000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      accrualSeries: [0, 33333, 33333, 33334, 33333, 33333, 33334, 33333, 33333, 33334, 33333, 33333, 33334],
      yearEndNote:
        'በ9ኛው ወር መጨረሻ (ለምሳሌ ታኅሣሥ 30 / Dec 31 በዚህ ምሳሌ) የ9 ወራት አገልግሎት (300,000 ብር) እንደ ትክክለኛ ገቢ ተሠርቷል፤ ቀሪው የ3 ወራት (100,000 ብር) ግን አገልግሎቱ እስኪሰጥ ድረስ በቅድሚያ የተቀበለ ዕዳ (Deferred Revenue) ሆኖ ይቆያል።',
    },
    sec6: {
      kicker: '06 · የሥራ ሂደት (The Workflow)',
      title: 'ባለ 8 ደረጃው የሂሳብ ዑደት (8-Step Accounting Cycle)',
      intro:
        'የ400,000 ብር የሩፍ ታይምስ የዓመት አባልነት ክፍያን ከመጀመሪያው ደረሰኝ እስከ ዓመት መዝጊያ ድረስ በእያንዳንዱ ደረጃ ይከታተሉ።',
      expandAllLabel: 'ሁሉንም ደረጃዎች ክፈት',
      collapseAllLabel: 'ሁሉንም ዝጋ',
      steps: [
        {
          number: 1,
          title: 'ልውውጡን መለየትና መተንተን (Identify Transaction)',
          summary: 'መጋቢት 15፦ ደንበኛው ለ12 ወራት አገልግሎት 400,000 ብር በቅድሚያ ከፈለ።',
          detail:
            'የባንክ የገቢ ደረሰኝና ውሉ ሁለት እውነታዎችን ያሳያሉ፦ ጥሬ ገንዘብ በ400,000 ብር ጨምሯል፤ እንዲሁም የ12 ወራት አገልግሎት የማቅረብ ግዴታ ተጀምሯል።',
        },
        {
          number: 2,
          title: 'የጆርናል መዝገብ ማዘጋጀት (Journal Entry)',
          summary: 'የመጀመሪያውን ድርብ የሂሳብ መዝገብ በዕለቱ መጻፍ።',
          detail:
            'ብዙ ድርጅቶች በዓመቱ መሃል የተቀበሉትን ገንዘብ በገቢ መዝገብ ላይ አስገብተው በዓመቱ መጨረሻ የማስተካከያ (Adjusting Entry) ይሠራሉ።',
          journalRows: [
            { account: 'ጥሬ ገንዘብ (Cash)', debit: 400000 },
            { account: '   የአባልነት ገቢ (Subscription Revenue)', credit: 400000 },
          ],
        },
        {
          number: 3,
          title: 'ወደ ዋናው ደብተር (General Ledger / T-Accounts) ማስተላለፍ',
          summary: 'እያንዳንዱን መስመር ወደ የራሱ የሂሳብ ሳጥን (T-Account) መውሰድ።',
          detail:
            'ዴቢቶች ወደ T-Account ግራ ጎን፣ ክሬዲቶች ደግሞ ወደ ቀኝ ጎን ይገባሉ።',
          tAccounts: [
            {
              title: 'ጥሬ ገንዘብ (Cash · ሀብት)',
              debits: [{ label: 'መጋቢት 15 ገቢ', amount: 400000 }],
              credits: [],
            },
            {
              title: 'የአባልነት ገቢ (Subscription Revenue)',
              debits: [],
              credits: [{ label: 'መጋቢት 15 ገቢ', amount: 400000 }],
            },
          ],
        },
        {
          number: 4,
          title: 'ያልተስተካከለ የሙከራ ሚዛን (Unadjusted Trial Balance)',
          summary: 'ከዓመት መጨረሻ ማስተካከያ በፊት ዴቢት እና ክሬዲት እኩል መሆናቸውን ማረጋገጥ።',
          detail:
            'በሂሳብ 400,000 = 400,000 ብር እኩል ቢሆንም የ3 ወራቱ አገልግሎት ገና ስላልተሠራ ገቢው ከትክክለኛው በላይ ተጋኗል።',
          trialBalance: {
            title: 'ያልተስተካከለ የሙከራ ሚዛን (Unadjusted Trial Balance)',
            rows: [
              { account: 'ጥሬ ገንዘብ (Cash)', debit: 400000 },
              { account: 'የአባልነት ገቢ (Subscription Revenue)', credit: 400000 },
            ],
            totalDebit: 400000,
            totalCredit: 400000,
          },
        },
        {
          number: 5,
          title: 'የማስተካከያ መዝገብ (Adjusting Entry)',
          summary: 'ያልተሠራውን የ3 ወራት ድርሻ (100,000 ብር) ከገቢ ወደ ዕዳ (Deferred Revenue) ማዞር።',
          detail:
            '9/12 × 400,000 = 300,000 ብር የተሠራ ገቢ ነው። 3/12 × 400,000 = 100,000 ብር ገና ያልተሠራ (Deferred Revenue ዕዳ) ነው።',
          journalRows: [
            { account: 'የአባልነት ገቢ (Subscription Revenue)', debit: 100000 },
            { account: '   በቅድሚያ የተቀበለ ገቢ (Deferred Revenue · ዕዳ)', credit: 100000 },
          ],
          tAccounts: [
            {
              title: 'የአባልነት ገቢ (Subscription Revenue)',
              debits: [{ label: 'ማስተካከያ (3 ወር)', amount: 100000 }],
              credits: [{ label: 'መጋቢት 15 ገቢ', amount: 400000 }],
            },
            {
              title: 'በቅድሚያ የተቀበለ ገቢ (Deferred Revenue)',
              debits: [],
              credits: [{ label: 'ማስተካከያ (3 ወር)', amount: 100000 }],
            },
          ],
        },
        {
          number: 6,
          title: 'የተስተካከለ የሙከራ ሚዛን (Adjusted Trial Balance)',
          summary: 'መግለጫዎችን ከማውጣት በፊት ትክክለኛውን የአክሩዋል ቀሪ ማረጋገጥ።',
          detail:
            'አሁን ጥሬ ገንዘብ 400,000 ብር፣ የተሠራ የአባልነት ገቢ 300,000 ብር እና በቅድሚያ የተቀበለ ዕዳ 100,000 ብር ሆኖ ሚዛኑ ይጠበቃል።',
          trialBalance: {
            title: 'የተስተካከለ የሙከራ ሚዛን (Adjusted Trial Balance)',
            rows: [
              { account: 'ጥሬ ገንዘብ (Cash)', debit: 400000 },
              { account: 'በቅድሚያ የተቀበለ ገቢ (Deferred Revenue · ዕዳ)', credit: 100000 },
              { account: 'የአባልነት ገቢ (Subscription Revenue)', credit: 300000 },
            ],
            totalDebit: 400000,
            totalCredit: 400000,
          },
        },
        {
          number: 7,
          title: 'የፋይናንስ መግለጫዎችን ማዘጋጀት (Financial Statements)',
          summary: 'የገቢ መግለጫ፣ የሀብትና ዕዳ መግለጫ እና የጥሬ ገንዘብ ፍሰት መግለጫን ማዘጋጀት።',
          detail:
            'የገቢ መግለጫው 300,000 ብር ገቢ ያሳያል። የሀብትና ዕዳ መግለጫው 400,000 ብር ሀብት = 100,000 ብር ዕዳ + 300,000 ብር ካፒታል ያሳያል። የጥሬ ገንዘብ ፍሰት ደግሞ +400,000 ብር መግባቱን ያሳያል።',
        },
        {
          number: 8,
          title: 'የመዝጊያ መዝገብ (Closing Entries)',
          summary: 'ጊዜያዊ የገቢና ወጪ ሂሳቦችን ወደ ዜሮ ዘግቶ አዲስ በጀት ዓመት መጀመር።',
          detail:
            'የ300,000 ብር የአባልነት ገቢ ሂሳብ ተዘግቶ ወደ የተከማቸ ትርፍ (Retained Earnings) ይተላለፋል። ቋሚ ሂሳቦች (ጥሬ ገንዘብ 400,000፣ ዕዳ 100,000፣ የተከማቸ ትርፍ 300,000) ወደ ቀጣዩ ዓመት ይዞራሉ።',
          journalRows: [
            { account: 'የአባልነት ገቢ (Subscription Revenue)', debit: 300000 },
            { account: '   የተከማቸ ትርፍ (Retained Earnings)', credit: 300000 },
          ],
        },
      ],
    },
    sec7: {
      kicker: '07 · ውጤቱ (The Output)',
      title: 'ሦስቱ ዋና ዋና የፋይናንስ መግለጫዎች',
      intro:
        'እያንዳንዱ የሂሳብ ዑደት ለባለቤት-ሥራ አስኪያጁ የተለያዩ ወሳኝ ጥያቄዎችን በሚመልሱ ሦስት ተያያዥ መግለጫዎች ይጠናቀቃል።',
      statements: [
        {
          title: 'የሀብትና ዕዳ መግለጫ (Balance Sheet)',
          timeframe: 'የአንድ የተወሰነ ቀን ምስል (ለምሳሌ ሰኔ 30)',
          formula: 'ሀብት (Assets) = ዕዳ (Liabilities) + ካፒታል (Equity)',
          description:
            'ድርጅቱ በዚያ ዕለት ምን ያህል ሀብት እንዳለው፣ ለሌሎች ምን ያህል ዕዳ እንዳለበት እና ለባለቤቱ የሚቀረው የተጣራ ዋጋ ስንት እንደሆነ ያሳያል።',
          relatedChapter: 11,
          relatedChapterLabel: 'ምዕራፍ 11ን አንብብ',
        },
        {
          title: 'የገቢና ወጪ መግለጫ (Income Statement / P&L)',
          timeframe: 'የተወሰነ ጊዜ ውጤት (ወር / ሩብ ዓመት / ዓመት)',
          formula: 'ገቢ (Revenue) − ወጪ (Expenses) = የተጣራ ትርፍ (Net Income)',
          description:
            'በአክሩዋል መርሕ መሠረት ንግዱ በተወሰነ ጊዜ ውስጥ ትርፋማ ነበር ወይስ ከስሯል የሚለውን ይለካል።',
          relatedChapter: 19,
          relatedChapterLabel: 'ምዕራፍ 19ን አንብብ',
        },
        {
          title: 'የጥሬ ገንዘብ ፍሰት መግለጫ (Cash Flow Statement)',
          timeframe: 'የጥሬ ገንዘብ እንቅስቃሴ (የሥራ · ኢንቨስትመንት · ፋይናንስ)',
          formula: 'የመጀመሪያ ገንዘብ + የተጣራ ለውጥ = የመጨረሻ ገንዘብ',
          description:
            'በወረቀት ላይ ያለውን ትርፍ በባንክ ውስጥ ካለው እውነተኛ ጥሬ ገንዘብ ጋር በማገናኘት የጥሬ ገንዘብ እጥረት እንዳያጋጥም ይጠብቃል።',
          relatedChapter: 13,
          relatedChapterLabel: 'ምዕራፍ 13ን አንብብ',
        },
      ],
    },
    sec8: {
      kicker: '08 · ራስን መፈተሻ (Check Yourself)',
      title: 'የፋይናንስ ሂሳብ አያያዝ ፈተና',
      intro: 'ወደ ወርሃዊ የፋይናንስ ግምገማ ከመሸጋገርዎ በፊት መሠረታዊ መርሖቹን መረዳትዎን ያረጋግጡ።',
      scoreLabel: 'ውጤት',
      resetQuizLabel: 'ፈተናውን እንደገና ጀምር',
      questions: [
        {
          id: 'q1',
          question: 'በአክሩዋል የሂሳብ አያያዝ (Accrual Basis) መሠረት የአገልግሎት ገቢ በገቢ መግለጫ ላይ መቼ ይመዘገባል?',
          options: [
            'ጥሬ ገንዘቡ ባንክ ውስጥ ሲገባ ብቻ',
            'ቃል የተገባው አገልግሎት ወይም ምርት ለደንበኛው ተሠርቶ ሲቀርብ',
            'ደንበኛው የዋጋ ግምት (Proforma) ሲጠይቅ',
            'በሚቀጥለው የግብር ዓመት መጨረሻ ላይ',
          ],
          correctIndex: 1,
          explanation:
            'አክሩዋል ገቢን ገንዘብ በተቀበልንበት ሳይሆን ሥራውን በሠራንበት ጊዜ ይመዘግባል።',
        },
        {
          id: 'q2',
          question: 'እንደ ጥሬ ገንዘብ (Cash) ወይም መሣሪያ (Equipment) ያለ ሀብት (Asset) የሚጨምረው በየትኛው የT-Account ጎን ነው?',
          options: [
            'ክሬዲት (ቀኝ ጎን)',
            'ዴቢት (ግራ ጎን)',
            'በሁለቱም ጎን አይጨምርም',
            'ትርፍ ከፍ ባለበት ጎን',
          ],
          correctIndex: 1,
          explanation:
            'ሀብቶች በሂሳብ እኩልታው በግራ በኩል ስለሚገኙ መደበኛ ሚዛናቸው ዴቢት (ግራ ጎን) ነው።',
        },
        {
          id: 'q3',
          question:
            'ሩፍ ታይምስ ለ12 ወራት አገልግሎት 400,000 ብር በቅድሚያ ተቀብሎ 9 ወራቱን ሠርቷል። ቀሪው የ3 ወራት በቅድሚያ የተቀበለ ዕዳ (Deferred Revenue) ስንት ይሆናል?',
          options: ['400,000 ብር', '300,000 ብር', '100,000 ብር', '0 ብር'],
          correctIndex: 2,
          explanation:
            '9/12 (300,000 ብር) ተሠርቶ ገቢ ሆኗል፤ ቀሪው 3/12 (100,000 ብር) አገልግሎቱ እስኪሰጥ ዕዳ (Deferred Revenue) ሆኖ ይቆያል።',
        },
        {
          id: 'q4',
          question: 'የአንድን ድርጅት የአንድ የተወሰነ ቀን (Snapshot) የፋይናንስ ቁመና የሚያሳየው የትኛው መግለጫ ነው?',
          options: [
            'የገቢና ወጪ መግለጫ (Income Statement)',
            'የጥሬ ገንዘብ ፍሰት መግለጫ (Cash Flow)',
            'የሀብትና ዕዳ መግለጫ (Balance Sheet)',
            'የወጪዎች ዝርዝር መግለጫ',
          ],
          correctIndex: 2,
          explanation:
            'Balance Sheet በአንድ የተወሰነ ቀን ያለውን ሀብት፣ ዕዳና ካፒታል ያሳያል፤ ሌሎቹ የጊዜ ሂደትን ይለካሉ።',
        },
        {
          id: 'q5',
          question: 'በበጀት ዓመቱ መጨረሻ (ደረጃ 8) የመዝጊያ መዝገብ (Closing Entries) ለምን ይሠራል?',
          options: [
            'ያልተከፈሉ የደንበኛ ዕዳዎችን ለመሰረዝ',
            'ጊዜያዊ የገቢና ወጪ ሂሳቦችን ወደ ዜሮ መልሶ የተጣራውን ትርፍ ወደ Retained Earnings ለማስገባት',
            'ገንዘብን ከግብር ባለሥልጣን ለመደበቅ',
            'IFRSን ወደ Cash Basis ለመቀየር',
          ],
          correctIndex: 1,
          explanation:
            'የመዝጊያ መዝገብ ጊዜያዊ ሂሳቦችን ወደ ዜሮ በመመለስ አዲሱ የበጀት ዓመት ከዜሮ እንዲጀምር ያደርጋል።',
        },
      ],
    },
    crosswalk: {
      kicker: 'ከመጽሐፉ ጋር ያለው ትስስር · ክፍል III',
      title: 'በባለቤት-ሥራ አስኪያጅ ምዕራፎች ውስጥ ይቀጥሉ',
      items: [
        {
          chapterNumber: 11,
          chapterTitle: 'ምዕራፍ 11 · የፋይናንስ እውቀት መሠረቶች',
          description: 'ሦስቱን የፋይናንስ መግለጫዎች በየወሩ ያለ ግራ መጋባት እንዴት ማንበብ እንደሚቻል።',
        },
        {
          chapterNumber: 12,
          chapterTitle: 'ምዕራፍ 12 · ዴቢት እና ክሬዲትን መረዳት',
          description: 'ሂሳብ ሠራተኞችን ለሚያስተዳድሩ ባለቤቶች የተዘጋጀ ድርብ የሂሳብ አያያዝ መመሪያ።',
        },
        {
          chapterNumber: 13,
          chapterTitle: 'ምዕራፍ 13 · የጥሬ ገንዘብ ፍሰት ቁጥጥር',
          description: 'ትርፋማ ድርጅቶች ለምን ጥሬ ገንዘብ እንደሚያጥራቸውና የ13 ሳምንታት ትንበያ እንዴት እንደሚሠራ።',
        },
        {
          chapterNumber: 15,
          chapterTitle: 'ምዕራፍ 15 · የመደብር እና የክምችት ቁጥጥር መለማመጃ',
          description: 'የዳግም ማዘዣ ነጥብ ማስያ፣ የFIFO ሕጎች፣ ዕለታዊ የመደብር ማረጋገጫ ዝርዝር እና ፈጣን ፈተና።',
        },
      ],
      openAppendixB: 'የ13 ሳምንታት የገንዘብ ፍሰት ቅጽን ክፈት (አባሪ ለ)',
      openAppendixA: 'ሳምንታዊ የቁጥጥር ሰሌዳን ክፈት (አባሪ ሀ)',
    },
  },
};
