import type { Chapter } from '../../types/book';

export const EN_PART_3_CHAPTERS: Chapter[] = [
  {
    id: 'ch-11',
    number: 11,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Financial Literacy Foundations — The Language of Money',
    readTimeMinutes: 5,
    blocks: [
      { type: 'h3', text: '11.1 Why Numbers Are Non-Negotiable' },
      {
        type: 'p',
        segments: [
          'If you cannot read your numbers, you cannot manage—you can only hope. You do not need to become a certified accountant, but you do need fluency to spot risks early, challenge assumptions, and decide from evidence rather than guesswork.',
        ],
      },
      { type: 'h3', text: '11.2 The Three Financial Statements' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Profit & Loss (P&L) — The Movie.' },
          ' Shows whether you made money over a month, quarter, or year: ',
          { type: 'strong', text: 'Revenue' },
          ' − ',
          { type: 'strong', text: 'Cost of Goods Sold (COGS)' },
          ' = ',
          { type: 'strong', text: 'Gross Profit' },
          ' − ',
          { type: 'strong', text: 'Operating Expenses' },
          ' = ',
          { type: 'strong', text: 'Net Profit' },
          '. Example: a bakery sells $1,000,000 in bread, spends $400,000 on flour, yeast, and direct baker wages ($600,000 gross profit), spends $450,000 on rent, utilities, and admin, leaving $150,000 net profit.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Cash Flow Statement — The Reality Check.' },
          ' Profitable firms fail every day because they run out of cash. Track ',
          { type: 'strong', text: 'Cash In' },
          ', ',
          { type: 'strong', text: 'Cash Out' },
          ', ',
          { type: 'strong', text: 'Net Cash Flow' },
          ', and ',
          { type: 'strong', text: 'Opening + Net = Closing Cash' },
          ' every single week.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Balance Sheet — The Snapshot.' },
          ' Shows what you own (',
          { type: 'strong', text: 'Assets' },
          '), what you owe (',
          { type: 'strong', text: 'Liabilities' },
          '), and what remains for owners (',
          { type: 'strong', text: 'Equity' },
          ') on one date: Assets = Liabilities + Equity.',
        ],
      },
      { type: 'h3', text: '11.3 Key Financial Ratios' },
      {
        type: 'ol',
        items: [
          [{ type: 'strong', text: 'Gross Margin:' }, ' (Revenue − COGS) ÷ Revenue × 100. Measures pricing power and production efficiency.'],
          [{ type: 'strong', text: 'Net Profit Margin:' }, ' Net Profit ÷ Revenue × 100. Measures bottom-line profitability.'],
          [{ type: 'strong', text: 'Current Ratio:' }, ' Current Assets ÷ Current Liabilities. Aim for 1.5–2.0 to cover short-term bills comfortably.'],
          [{ type: 'strong', text: 'Debt-to-Equity:' }, ' Total Liabilities ÷ Equity. Measures financial leverage and risk.'],
          [{ type: 'strong', text: 'Return on Equity:' }, ' Net Profit ÷ Equity × 100. Measures return earned on owner capital.'],
        ],
      },
      { type: 'h3', text: '11.4 Five Common Owner Finance Mistakes' },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Confusing profit with cash.' }, ' Credit sales create paper profit while bank balances sit near zero.'],
          [{ type: 'strong', text: 'Ignoring the balance sheet.' }, ' P&L shows earnings; the balance sheet shows solvency.'],
          [{ type: 'strong', text: 'Mixing personal and business funds.' }, ' Blurs clarity and invites tax and legal trouble.'],
          [{ type: 'strong', text: 'Hiding from bad numbers.' }, ' Bad numbers are early warning data—read them immediately.'],
          [{ type: 'strong', text: 'Growing faster than working capital allows.' }, ' Rapid growth consumes cash before receivables arrive.'],
        ],
      },
    ],
    doThisNow: [
      'Pull the last three months of P&L and Balance Sheet statements and read every line.',
      'Calculate your five core financial ratios and write them down.',
      'Separate personal and business banking completely if they still overlap.',
    ],
  },
  {
    id: 'ch-12',
    number: 12,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Understanding Debits and Credits — Double-Entry Accounting',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '12.1 Why Debits and Credits Matter' },
      {
        type: 'p',
        segments: [
          'You may never post your own journal entries, but understanding double-entry mechanics lets you audit mistakes, ask sharp questions, and understand why reported profit differs from cash in the bank.',
        ],
      },
      { type: 'h3', text: '12.2 The Fundamental Equation' },
      {
        type: 'p',
        segments: [
          'Every transaction touches at least two accounts so ',
          { type: 'strong', text: 'Assets = Liabilities + Equity' },
          ' stays balanced. ',
          { type: 'strong', text: 'Debit (Dr)' },
          ' means the left side of an account; ',
          { type: 'strong', text: 'Credit (Cr)' },
          ' means the right side. Neither means "good" or "bad"—they simply record increases and decreases.',
        ],
      },
      { type: 'h3', text: '12.3 Rules by Account Type' },
      {
        type: 'table',
        headers: ['Account Type', 'Increases With', 'Decreases With'],
        rows: [
          [[{ type: 'strong', text: 'Assets' }], ['Debit'], ['Credit']],
          [[{ type: 'strong', text: 'Liabilities' }], ['Credit'], ['Debit']],
          [[{ type: 'strong', text: 'Equity' }], ['Credit'], ['Debit']],
          [[{ type: 'strong', text: 'Revenue' }], ['Credit'], ['Debit']],
          [[{ type: 'strong', text: 'Expenses' }], ['Debit'], ['Credit']],
        ],
      },
      { type: 'h3', text: '12.4 Everyday Business Transactions' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 1:' },
          ' Owner invests $500,000 from personal savings.',
          { type: 'br' },
          'Debit Cash $500,000 · Credit Owner Capital $500,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 2:' },
          ' Buy equipment for $200,000 via bank transfer.',
          { type: 'br' },
          'Debit Equipment $200,000 · Credit Cash/Bank $200,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 3:' },
          ' Buy $50,000 inventory on credit.',
          { type: 'br' },
          'Debit Inventory $50,000 · Credit Accounts Payable $50,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 4:' },
          ' Sell goods for $100,000 cash or electronic payment.',
          { type: 'br' },
          'Debit Cash $100,000 · Credit Sales Revenue $100,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 5:' },
          ' Pay $20,000 rent.',
          { type: 'br' },
          'Debit Rent Expense $20,000 · Credit Cash $20,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 6:' },
          ' Settle the $50,000 supplier invoice by wire transfer or check.',
          { type: 'br' },
          'Debit Accounts Payable $50,000 · Credit Bank $50,000',
        ],
      },
      { type: 'h3', text: '12.5 Chart of Accounts & Trial Balance' },
      {
        type: 'p',
        segments: [
          'Your Chart of Accounts groups numbered ledgers into Assets (1000s), Liabilities (2000s), Equity (3000s), Revenue (4000s), and Expenses (5000s), structured cleanly for IFRS or GAAP reporting. At period end, total Debits on your Trial Balance must always equal total Credits.',
        ],
      },
    ],
    doThisNow: [
      'Request and review your company’s Chart of Accounts with your accountant.',
      'Walk through one month of real entries showing Debits and Credits side by side.',
      'Identify the five ledger accounts that drive 80% of your financial decisions.',
    ],
  },
  {
    id: 'ch-13',
    number: 13,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Cash Flow Mastery — The Lifeblood of Your Business',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '13.1 Cash Is Not Profit' },
      {
        type: 'p',
        segments: [
          'Profit is an accounting calculation; cash is survival. You can book $500,000 of credit sales in a month and still miss payroll if customers have not settled their invoices yet.',
        ],
      },
      { type: 'h3', text: '13.2 The Cash Conversion Cycle' },
      {
        type: 'p',
        segments: [
          'Cash leaves when you buy raw materials, leaves again during production, waits while inventory sits or customers delay paying, and returns only upon collection. Shorten the cycle by invoicing immediately, collecting firmly, negotiating supplier terms, and trimming slow stock.',
        ],
      },
      { type: 'h3', text: '13.3 The Weekly 13-Week Cash Flow Forecast' },
      {
        type: 'p',
        segments: [
          'Every Monday morning, update a rolling 13-week cash forecast showing Opening Cash, Cash In, Cash Out, Net Flow, and Closing Cash. Seeing a projected shortfall six weeks ahead gives you time to accelerate collections or pause discretionary spending.',
        ],
      },
      {
        type: 'table',
        headers: ['Week', 'Opening ($)', 'Cash In ($)', 'Cash Out ($)', 'Net Flow', 'Closing ($)'],
        rows: [
          [['1'], ['500,000'], ['300,000'], ['250,000'], ['+50,000'], ['550,000']],
          [['2'], ['550,000'], ['200,000'], ['450,000'], ['−250,000'], ['300,000']],
          [['…'], [''], [''], [''], [''], ['']],
        ],
      },
      { type: 'h3', text: '13.4 Six Cash Control Rules' },
      {
        type: 'ol',
        items: [
          [{ type: 'strong', text: 'Keep a reserve buffer' }, ' covering 1–3 months of fixed overhead.'],
          [{ type: 'strong', text: 'Separate bank accounts' }, ' for operating cash and reserves.'],
          [{ type: 'strong', text: 'Collect proactively' }, ' with prompt invoices and weekly follow-up.'],
          [{ type: 'strong', text: 'Pay strategically' }, ' on due dates unless early settlement wins a discount.'],
          [{ type: 'strong', text: 'Require owner approval' }, ' above a set disbursement threshold.'],
          [{ type: 'strong', text: 'Reconcile weekly' }, ' against bank statements without exception.'],
        ],
      },
      { type: 'h3', text: '13.5 Cash Warning Signs' },
      {
        type: 'p',
        segments: [
          'Act immediately if cash declines three straight months, receivables over 60 days exceed 20%, inventory grows faster than sales, or supplier bills are delayed to fund payroll.',
        ],
      },
    ],
    doThisNow: [
      'Build a 13-week cash flow forecast template and complete the first four weeks.',
      'Pull your Accounts Receivable aging report and call the top five overdue accounts this week.',
      'Set your cash reserve target and open a dedicated reserve bank account.',
    ],
  },
  {
    id: 'ch-14',
    number: 14,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Managing Credit — Receivables, Payables, and Payment Terms',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '14.1 Credit Is a Tool, Not a Gift' },
      {
        type: 'p',
        segments: [
          'Extending customer credit boosts sales volume but locks up cash and introduces default risk. It must operate under written limits rather than personal favors.',
        ],
      },
      { type: 'h3', text: '14.2 Accounts Receivable Controls' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Written credit policy:' },
          ' Define eligibility, credit caps, collateral or bank-guarantee/letter-of-credit rules for large orders, and overdue consequences. ',
          { type: 'strong', text: 'Aging review:' },
          ' Monitor 30, 60, and 90+ day buckets monthly and follow a consistent reminder ladder (Day 1 reminder, Day 7 call, Day 14 written notice, Day 30 final warning, Day 45 formal legal step). ',
          { type: 'strong', text: 'Bad debt provision:' },
          ' Budget 1–5% of credit sales so defaults never shock earnings.',
        ],
      },
      { type: 'h3', text: '14.3 Accounts Payable Controls' },
      {
        type: 'p',
        segments: [
          'Schedule weekly disbursements prioritizing payroll and statutory taxes first, critical suppliers second, and general bills third. Apply ',
          { type: 'strong', text: 'three-way matching' },
          ' before releasing payment: verify the Purchase Order, Goods Received Note, and Supplier Invoice match identically.',
        ],
      },
      { type: 'h3', text: '14.4 Shrinking the Credit Gap' },
      {
        type: 'p',
        segments: [
          'Collect faster, negotiate net-30 or net-60 supplier terms, capture worthwhile early-payment discounts (such as 2/10 net 30 when cash allows), and keep stock lean.',
        ],
      },
    ],
    doThisNow: [
      'Write a one-page customer credit policy and brief your sales team.',
      'Generate your A/R aging report and contact every account past 60 days.',
      'Institute a weekly A/P payment run prioritizing payroll and taxes first.',
    ],
  },
  {
    id: 'ch-15',
    number: 15,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Purchasing, Warehouses, and Inventory Control',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '15.1 Purchasing Discipline' },
      {
        type: 'p',
        segments: [
          'Uncontrolled purchasing drains cash invisibly. Enforce five clean steps: ',
          { type: 'strong', text: 'Requisition → Approval → Purchase Order (no PO, no payment) → Goods Received Note → Payment after three-way match' },
          '.',
        ],
      },
      { type: 'h3', text: '15.2 Dual-Sourcing Suppliers' },
      {
        type: 'p',
        segments: [
          'Never depend on a single vendor for critical inputs. Maintain a primary and backup supplier scored annually on quality (30%), price (25%), reliability (25%), terms (10%), and ethics (10%).',
        ],
      },
      { type: 'h3', text: '15.3 Inventory and Reorder Points' },
      {
        type: 'p',
        segments: [
          'Inventory is cash sitting on shelves. Calculate ',
          { type: 'strong', text: 'Reorder Point = (Average Daily Usage × Lead Time in Days) + Safety Stock' },
          '. Conduct scheduled physical stock counts (monthly for high-value items, quarterly/annually overall) and clear slow-moving stock past 6–12 months.',
        ],
      },
      { type: 'h3', text: '15.4 Preventing Shrinkage and Waste' },
      {
        type: 'p',
        segments: [
          'Segregate storekeeping from purchasing, restrict warehouse access, require signed release slips for every issue, and run surprise spot counts.',
        ],
      },
    ],
    doThisNow: [
      'Document your five-step purchasing workflow and enforce No PO, No Payment.',
      'Calculate reorder points for your top ten inventory items.',
      'Schedule a physical stock count this month and investigate all variances.',
    ],
  },
  {
    id: 'ch-16',
    number: 16,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Payroll Systems — Paying People Accurately and On Time',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '16.1 Payroll Is Sacred' },
      {
        type: 'p',
        segments: [
          'Nothing destroys trust faster than late or inaccurate pay. Families build their budgets around payday; payroll must always run accurately and on schedule.',
        ],
      },
      { type: 'h3', text: '16.2 Eight Steps of Clean Payroll' },
      {
        type: 'p',
        segments: [
          'Maintain verified staff files (national tax ID, social security/pension number, signed contract, bank details) → Track attendance & approved overtime under applicable labor law → Compute gross pay → Calculate statutory withholdings (income tax / PAYE, social security, employee & employer pension contributions, and authorized deductions) → Compute net pay → Issue itemized payslips → Pay cleanly via electronic bank transfer (ACH / SEPA / wire) → File and remit withheld taxes and contributions by your statutory monthly deadline.',
        ],
      },
      { type: 'h3', text: '16.3 Payroll Controls & Daily Labor' },
      {
        type: 'p',
        segments: [
          'Separate who calculates payroll, who approves it, and who releases bank payment. Review summaries personally before release to prevent ghost workers, and maintain signed payment vouchers for casual or seasonal workers.',
        ],
      },
    ],
    doThisNow: [
      'Audit your payroll workflow against all eight steps and statutory tax/pension rates.',
      'Build a payroll and statutory remittance calendar covering every monthly deadline.',
      'Enforce segregation of duties so no single person prepares, approves, and pays payroll.',
    ],
  },
  {
    id: 'ch-17',
    number: 17,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Petty Cash, Payments, and Bank Controls',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '17.1 The Imprest Petty Cash System' },
      {
        type: 'p',
        segments: [
          'Run petty cash on an ',
          { type: 'strong', text: 'imprest float' },
          ' (e.g., $500–$1,000): one custodian, strict per-voucher caps (e.g., $100), valid tax receipts, signed vouchers, surprise counts, and replenishment strictly equal to documented vouchers.',
        ],
      },
      { type: 'h3', text: '17.2 Payment Instruments & Thresholds' },
      {
        type: 'p',
        segments: [
          'Prefer traceable electronic bank transfers (ACH, SEPA, SWIFT, or corporate cards) and verified checks over cash—observing statutory anti-money-laundering (AML) cash reporting limits and dual-signature approval above set thresholds.',
        ],
      },
      { type: 'h3', text: '17.3 Bank Structure & Fraud Prevention' },
      {
        type: 'p',
        segments: [
          'Maintain dedicated accounts for Operations, Reserve, Statutory Taxes, and Payroll. Require dual bank signatories, enable OTP/2FA, reconcile bank statements within five days of month-end, and review every statement yourself to remove fraud opportunity.',
        ],
      },
    ],
    doThisNow: [
      'Establish a fixed imprest petty cash float with strict voucher and receipt rules.',
      'Review bank signatories and enforce electronic bank settlement for major payments.',
      'Open a dedicated tax holding account and transfer collected indirect and payroll taxes immediately.',
    ],
  },
  {
    id: 'ch-18',
    number: 18,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Tax Compliance — VAT/GST, Corporate Income Tax, and Payroll Taxes',
    readTimeMinutes: 5,
    blocks: [
      { type: 'h3', text: '18.1 Taxes Are Not Optional' },
      {
        type: 'p',
        segments: [
          'Tax planning within the law is smart management; tax evasion, off-book cash sales, or unrecorded invoices invite severe financial penalties, interest, and criminal exposure from revenue authorities.',
        ],
      },
      { type: 'h3', text: '18.2 Indirect Tax — VAT, GST, or Sales Tax' },
      {
        type: 'p',
        segments: [
          'Under international indirect tax systems (VAT, GST, or regional sales tax), businesses crossing the statutory registration threshold must register, collect tax on taxable supplies (with zero-rating on qualifying exports and statutory exemptions where applicable), file Output Tax minus Input Tax electronically on schedule, issue compliant sequential tax invoices, remit any required withholding taxes, and retain accounting records for the statutory audit window (typically 5–10 years).',
        ],
      },
      { type: 'h3', text: '18.3 Corporate & Business Profit Tax' },
      {
        type: 'p',
        segments: [
          'Incorporated entities and qualifying businesses must maintain audited double-entry IFRS or GAAP accounts, calculate corporate income tax accurately after allowable deductions, verify dividend withholding and minimum tax rules, and file annual returns with supporting audited statements ahead of the fiscal year-end deadline.',
        ],
      },
      { type: 'h3', text: '18.4 Payroll Taxes & Managing Arrears' },
      {
        type: 'p',
        segments: [
          'Withhold employee income tax (PAYE) and mandatory social security/pension contributions every payroll cycle and remit on time from a segregated tax bank account. If cash ever tightens, notify your tax authority proactively before the deadline to arrange a formal payment plan rather than defaulting silently.',
        ],
      },
    ],
    doThisNow: [
      'Build a master tax compliance calendar covering every monthly, quarterly, and annual deadline.',
      'Open a dedicated tax bank account and sweep VAT/GST, withholding, PAYE, and social contributions upon collection.',
      'Review your corporate tax registration, indirect tax thresholds, and audit obligations with a certified CPA or chartered accountant.',
    ],
  },
  {
    id: 'ch-19',
    number: 19,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Literacy for Owner-Managers',
    title: 'Financial Reporting — Reading Your Numbers Every Month',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '19.1 The Monthly Financial Review' },
      {
        type: 'p',
        segments: [
          'Once a month without exception, review six items: P&L vs. budget and prior month, Cash Flow, Balance Sheet, five core Ratios, department KPIs, and assigned follow-up actions.',
        ],
      },
      { type: 'h3', text: '19.2 The One-Page Weekly Dashboard' },
      {
        type: 'p',
        segments: [
          'Track cash on hand, weeks of cash coverage, revenue vs. target, gross margin %, net margin %, receivables >60 days, inventory value, payroll % of revenue, and your top three operational KPIs on one weekly sheet.',
        ],
      },
      { type: 'h3', text: '19.3 Reading Green, Amber, and Red Signals' },
      {
        type: 'p',
        segments: [
          'Healthy signs: rising cash reserves, stable margins, current receivables. Warning signs: three months of slipping sales or shrinking margin. Danger signs: cash below two weeks of overhead or delayed payroll—act immediately.',
        ],
      },
      { type: 'h3', text: '19.4 Annual Fiscal Close & External Audit' },
      {
        type: 'p',
        segments: [
          'After fiscal year-end, close full-year IFRS or GAAP statements, complete your external statutory audit if required, and file annual returns cleanly ahead of your jurisdiction’s deadline.',
        ],
      },
    ],
    doThisNow: [
      'Lock a recurring monthly financial review meeting onto your calendar.',
      'Create your one-page weekly dashboard using Appendix A.',
      'Gather last month’s financial statements and run your first full review this week.',
    ],
  },
];
