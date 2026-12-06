import type { Chapter } from '../../types/book';

export const EN_PART_3_CHAPTERS: Chapter[] = [
  {
    id: 'ch-11',
    number: 11,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Financial Literacy Foundations: The Language of Money',
    readTimeMinutes: 6,
    blocks: [
      { type: 'h3', text: '11.1 Why Numbers Are Non-Negotiable' },
      {
        type: 'p',
        segments: [
          'If you cannot read your numbers, you cannot manage — you can only hope. Many owners avoid financial statements because they feel like a foreign language. But the core of business finance is small and learnable in weeks, not years. You do not need to become an accountant. You need to become fluent enough to ask good questions, spot danger early, and make decisions with evidence rather than intuition.',
        ],
      },
      { type: 'h3', text: '11.2 The Three Financial Statements' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Profit & Loss (P&L) — The Movie.' },
          ' The P&L shows whether you made money over a period — a month, a quarter, a year. It answers: “Did we earn more than we spent?”',
        ],
      },
      {
        type: 'p',
        segments: [
          'The basic structure: ',
          { type: 'strong', text: 'Revenue' },
          ' → ',
          { type: 'strong', text: 'Cost of Goods Sold (COGS)' },
          ' → ',
          { type: 'strong', text: 'Gross Profit' },
          ' → ',
          { type: 'strong', text: 'Operating Expenses' },
          ' → ',
          { type: 'strong', text: 'Operating Profit' },
          ' → ',
          { type: 'strong', text: 'Net Profit' },
          '.',
        ],
      },
      {
        type: 'p',
        segments: [
          'Example: A bakery sells $100,000 in bread per month. Flour, yeast, and direct baker wages cost $40,000 (COGS). Gross profit is $60,000. Rent, utilities, administrative salaries, and marketing cost $45,000. Net profit is $15,000.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Cash Flow Statement — The Reality Check.' },
          ' Profitable companies die from cash shortages every day. Why? Because profit is an accounting idea and cash is a survival fact. You can have $50,000 in profit on paper but have $0 in the bank if customers haven’t paid yet.',
        ],
      },
      {
        type: 'p',
        segments: [
          'The cash flow statement tracks: ',
          { type: 'strong', text: 'Cash in' },
          ' (sales, loans, asset sales), ',
          { type: 'strong', text: 'Cash out' },
          ' (purchases, payroll, rent, loan payments, taxes), ',
          { type: 'strong', text: 'Net cash flow' },
          ', and ',
          { type: 'strong', text: 'Opening + Net = Closing cash balance' },
          '. Review this weekly. If cash is shrinking, you have a problem, even if profits look good on paper.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Balance Sheet — The Snapshot.' },
          ' The balance sheet shows what you own and what you owe at a single moment in time. ',
          { type: 'strong', text: 'Assets' },
          ' (what you own) minus ',
          { type: 'strong', text: 'Liabilities' },
          ' (what you owe) equals ',
          { type: 'strong', text: 'Equity' },
          ' (owner’s stake). The balance sheet balances because: Assets = Liabilities + Equity.',
        ],
      },
      { type: 'h3', text: '11.3 Key Financial Ratios' },
      {
        type: 'ol',
        items: [
          [{ type: 'strong', text: 'Gross Margin:' }, ' (Revenue - COGS) ÷ Revenue × 100. Measures pricing power and production efficiency.'],
          [{ type: 'strong', text: 'Net Profit Margin:' }, ' Net Profit ÷ Revenue × 100. Measures overall profitability.'],
          [{ type: 'strong', text: 'Current Ratio:' }, ' Current Assets ÷ Current Liabilities. Measures ability to pay short-term bills. Aim for 1.5–2.0.'],
          [{ type: 'strong', text: 'Debt-to-Equity:' }, ' Total Liabilities ÷ Equity. Measures financial risk.'],
          [{ type: 'strong', text: 'Return on Equity:' }, ' Net Profit ÷ Equity × 100. Measures how well you are using owner capital.'],
        ],
      },
      { type: 'h3', text: '11.4 Common Financial Mistakes Owners Make' },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Mistake 1: Confusing profit with cash.' }, ' You can be profitable and broke. Track cash weekly.'],
          [{ type: 'strong', text: 'Mistake 2: Ignoring the balance sheet.' }, ' The P&L tells you if you made money. The balance sheet tells you if you are financially healthy.'],
          [{ type: 'strong', text: 'Mistake 3: Not separating personal and business finances.' }, ' This destroys clarity and creates legal risk.'],
          [{ type: 'strong', text: 'Mistake 4: Hiding from bad numbers.' }, ' Bad numbers are information. They tell you what to fix.'],
          [{ type: 'strong', text: 'Mistake 5: Growing too fast without cash.' }, ' Rapid growth consumes cash. Many profitable companies fail because they grew faster than their cash could support.'],
        ],
      },
    ],
    doThisNow: [
      'Obtain your last three months of P&L and balance sheet. Read them line by line.',
      'Calculate your five key ratios. Write them down.',
      'Open a separate business bank account if you do not have one.',
    ],
  },
  {
    id: 'ch-12',
    number: 12,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Understanding Debits and Credits: The Double-Entry System',
    readTimeMinutes: 5,
    blocks: [
      { type: 'h3', text: '12.1 Why Debits and Credits Matter' },
      {
        type: 'p',
        segments: [
          'You may never keep your own books, but you must understand the system. Debits and credits are the language your accountant speaks. Without this knowledge, you cannot spot errors, ask intelligent questions, or understand why your books say one thing and your bank account says another.',
        ],
      },
      { type: 'h3', text: '12.2 The Fundamental Equation' },
      {
        type: 'p',
        segments: [
          'Every transaction affects at least two accounts. This is the heart of double-entry accounting: ',
          { type: 'strong', text: 'Assets = Liabilities + Equity' },
          '. Every debit has a corresponding credit. Every credit has a corresponding debit.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Debit (Dr)' },
          ' means the left side of an account. ',
          { type: 'strong', text: 'Credit (Cr)' },
          ' means the right side. This is not about “good” or “bad.” It is about left and right, increase and decrease.',
        ],
      },
      { type: 'h3', text: '12.3 The Rules by Account Type' },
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
      { type: 'h3', text: '12.4 Common Transactions Explained' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 1:' },
          ' You invest $50,000 of personal savings into the business.',
          { type: 'br' },
          'Debit: Cash $50,000 · Credit: Owner’s Equity $50,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 2:' },
          ' You buy equipment for $20,000 cash.',
          { type: 'br' },
          'Debit: Equipment $20,000 · Credit: Cash $20,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 3:' },
          ' You buy $5,000 of inventory on credit.',
          { type: 'br' },
          'Debit: Inventory $5,000 · Credit: Accounts Payable $5,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 4:' },
          ' You sell goods for $10,000 cash.',
          { type: 'br' },
          'Debit: Cash $10,000 · Credit: Revenue $10,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 5:' },
          ' You pay $2,000 for rent.',
          { type: 'br' },
          'Debit: Rent Expense $2,000 · Credit: Cash $2,000',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Transaction 6:' },
          ' You pay a supplier $5,000 owed from Transaction 3.',
          { type: 'br' },
          'Debit: Accounts Payable $5,000 · Credit: Cash $5,000',
        ],
      },
      { type: 'h3', text: '12.5 The Chart of Accounts' },
      {
        type: 'p',
        segments: [
          'A chart of accounts is simply a numbered list of every account in your books. A simple version:',
        ],
      },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Assets (1000s):' }, ' 1000 Cash · 1100 Accounts Receivable · 1200 Inventory · 1500 Equipment · 1600 Vehicles'],
          [{ type: 'strong', text: 'Liabilities (2000s):' }, ' 2000 Accounts Payable · 2100 Accrued Wages · 2200 VAT Payable · 2300 Bank Loan'],
          [{ type: 'strong', text: 'Equity (3000s):' }, ' 3000 Owner’s Capital · 3100 Retained Earnings'],
          [{ type: 'strong', text: 'Revenue (4000s):' }, ' 4000 Sales Revenue · 4100 Service Revenue'],
          [{ type: 'strong', text: 'Expenses (5000s):' }, ' 5000 COGS · 5100 Rent · 5200 Utilities · 5300 Wages · 5400 Office Supplies'],
        ],
      },
      { type: 'h3', text: '12.6 The Trial Balance' },
      {
        type: 'p',
        segments: [
          'At the end of each period, your accountant prepares a trial balance: a list of all accounts with their balances. Total debits must equal total credits. If they do not, there is an error somewhere. This is why double-entry matters: it catches mistakes that single-entry bookkeeping misses.',
        ],
      },
    ],
    doThisNow: [
      'Request your chart of accounts from your accountant. Review it.',
      'Ask your accountant to walk you through one month of transactions: debits and credits for each.',
      'Identify the five accounts most important to your business.',
    ],
  },
  {
    id: 'ch-13',
    number: 13,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Cash Flow Control: The Lifeblood of Your Business',
    readTimeMinutes: 5,
    blocks: [
      { type: 'h3', text: '13.1 Cash Is Not Profit' },
      {
        type: 'p',
        segments: [
          'Profit is an opinion; cash is a fact. You can have a profitable month and still be unable to pay wages on Friday. Why? Because profit is recorded when you earn it, not when you collect it. If you sell $50,000 of goods on credit, your P&L shows $50,000 revenue and some profit — but your bank account shows zero until the customer pays. Cash flow management is the art of ensuring you always have enough cash to pay what must be paid, when it must be paid.',
        ],
      },
      { type: 'h3', text: '13.2 The Cash Flow Cycle' },
      {
        type: 'p',
        segments: [
          'Every business has a cash conversion cycle: buy materials (cash out) → produce goods (more cash out) → sell goods (revenue recorded, no cash yet if sold on credit) → collect payment (cash in) → pay suppliers (cash out). The gap between paying for materials and collecting from customers is where cash gets trapped. The longer this gap, the more cash you need to survive. Your goal is to shorten the gap: collect faster, pay slower (within terms), reduce inventory.',
        ],
      },
      { type: 'h3', text: '13.3 The Weekly Cash Flow Forecast' },
      {
        type: 'p',
        segments: [
          'Every Monday morning, prepare a 13-week cash flow forecast. This is your financial radar. It shows: opening cash balance, expected cash in, expected cash out, and closing cash balance for each week. If any week shows a negative closing balance, you have time to act: delay a purchase, accelerate a collection, arrange a credit line.',
        ],
      },
      {
        type: 'table',
        headers: ['Week', 'Opening Cash', 'Cash In', 'Cash Out', 'Net Flow', 'Closing Cash'],
        rows: [
          [['1'], ['$50,000'], ['$30,000'], ['$25,000'], ['+$5,000'], ['$55,000']],
          [['2'], ['$55,000'], ['$20,000'], ['$45,000'], ['−$25,000'], ['$30,000']],
          [['…'], [''], [''], [''], [''], ['']],
        ],
      },
      {
        type: 'p',
        segments: [
          'Review this every week. Update it with actuals. The discipline of looking forward 13 weeks prevents most cash crises.',
        ],
      },
      { type: 'h3', text: '13.4 Cash Control Rules' },
      {
        type: 'ol',
        items: [
          [{ type: 'strong', text: 'Keep a cash buffer.' }, ' Maintain at least 1–3 months of fixed costs in cash.'],
          [{ type: 'strong', text: 'Separate accounts.' }, ' Have at least two business bank accounts: operating and reserve.'],
          [{ type: 'strong', text: 'Collect aggressively.' }, ' Invoice immediately, follow up weekly, offer early payment discounts.'],
          [{ type: 'strong', text: 'Pay strategically.' }, ' Pay on time, not early — unless early payment earns a discount.'],
          [{ type: 'strong', text: 'Review large outflows.' }, ' Any expense above a threshold requires your approval.'],
          [{ type: 'strong', text: 'Reconcile weekly.' }, ' Match your bank statement to your cash book every week.'],
        ],
      },
      { type: 'h3', text: '13.5 Cash Flow Warning Signs' },
      {
        type: 'p',
        segments: [
          'Watch for: cash declining for three consecutive months; accounts receivable aging (more than 20% over 60 days); inventory growing faster than sales; increasing reliance on overdrafts; delaying supplier payments to meet payroll; profit on P&L but no cash in bank. Any of these requires immediate action. Do not wait.',
        ],
      },
    ],
    doThisNow: [
      'Create a 13-week cash flow forecast template. Fill in the first four weeks.',
      'Review your accounts receivable aging report. Call the top five overdue customers this week.',
      'Set your cash buffer target and open a reserve account if you do not have one.',
    ],
  },
  {
    id: 'ch-14',
    number: 14,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Managing Credit: Receivables, Payables & Terms',
    readTimeMinutes: 5,
    blocks: [
      { type: 'h3', text: '14.1 Credit Is a Tool, Not a Gift' },
      {
        type: 'p',
        segments: [
          'Offering credit to customers is a sales tool: it makes buying easier and can increase sales. But credit is also a risk: the customer may not pay, or may pay late, tying up your cash. The owner-manager must manage credit deliberately, with clear rules.',
        ],
      },
      { type: 'h3', text: '14.2 Accounts Receivable — Money Owed to You' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The credit policy.' },
          ' Write it down: Who qualifies for credit? What terms? What is the credit limit per customer? What happens when payment is late? Publish this policy internally. Salespeople must follow it; no exceptions without your approval.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The aging report.' },
          ' Every month, produce an accounts receivable aging report: current, 1–30 days, 31–60, 61–90, 90+ days. Focus on the 60+ days columns. These are potential bad debts.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The collection process.' },
          ' Day 1 after due date: friendly email reminder. Day 7: phone call. Day 14: written notice. Day 30: final notice. Day 45: refer to collection agency or legal action. Follow the process consistently.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Bad debt provision.' },
          ' Some customers will never pay. Estimate the percentage (typically 1–5% of credit sales) and record it as an expense monthly.',
        ],
      },
      { type: 'h3', text: '14.3 Accounts Payable — Money You Owe' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The supplier relationship.' },
          ' Pay on time. Early payment may earn discounts; late payment damages relationships and credit rating. Negotiate terms: net 30, net 60, or extended terms for large orders.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The payment schedule.' },
          ' Create a weekly payment schedule: list all invoices due in the next two weeks, prioritize payroll and taxes first, then critical suppliers, then others. Pay on the due date, not before (unless discount), not after.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Three-way match.' },
          ' Before paying any supplier invoice, match three documents: Purchase order, Goods received note, Supplier invoice. If all three match, pay. If not, investigate. This simple control prevents overpayment and fraud.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Early payment discounts.' },
          ' If a supplier offers “2/10 net 30” (2% discount if paid in 10 days), the annualized return is about 36%. Take it if cash allows.',
        ],
      },
      { type: 'h3', text: '14.4 Managing the Credit Gap' },
      {
        type: 'p',
        segments: [
          'Shorten the gap between when you pay suppliers and when customers pay you: speed up collections (invoice immediately, offer discounts, accept multiple payment methods, follow up relentlessly); slow down payments within terms (negotiate longer terms, pay on due date); reduce inventory (order smaller quantities, just-in-time delivery, sell slow-moving stock).',
        ],
      },
    ],
    doThisNow: [
      'Write your credit policy in one page. Share it with sales.',
      'Run an aging report. Call every customer over 60 days this week.',
      'Set up a weekly payment schedule. Prioritize payroll and taxes.',
    ],
  },
  {
    id: 'ch-15',
    number: 15,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Purchases, Stores & Inventory Control',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '15.1 Purchasing Discipline' },
      {
        type: 'p',
        segments: [
          'Purchasing is where cash leaks invisibly. Establish a purchasing process: ',
          { type: 'strong', text: 'Requisition' },
          ' (what, how much, why) → ',
          { type: 'strong', text: 'Approval' },
          ' (thresholds: supervisor, department head, owner) → ',
          { type: 'strong', text: 'Purchase Order' },
          ' (no PO, no payment) → ',
          { type: 'strong', text: 'Receiving' },
          ' (receiving report) → ',
          { type: 'strong', text: 'Payment' },
          ' (after three-way match).',
        ],
      },
      { type: 'h3', text: '15.2 Choosing Suppliers' },
      {
        type: 'p',
        segments: [
          'Do not use one supplier for critical items. Dual-source: have a primary and a backup. Evaluate suppliers on quality, price, reliability, terms, and ethics. Review annually. Negotiate prices. Ask for improvements.',
        ],
      },
      { type: 'h3', text: '15.3 Stores and Inventory Control' },
      {
        type: 'p',
        segments: [
          'Inventory is cash sitting on a shelf. Too much ties up cash; too little causes stockouts. The goal is optimal inventory.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Reorder point' },
          ' = (Average daily usage × Lead time in days) + Safety stock. Example: 10 units/day × 5 days + 20 safety = 70 units. Order when inventory hits 70.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Stock counts.' },
          ' Physical counts catch discrepancies. Count high-value items monthly, all items quarterly or annually. Investigate discrepancies — they may indicate theft, errors, or waste.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Slow-moving and obsolete stock.' },
          ' Review inventory aging. Discount, return, or write off items not used in 6–12 months.',
        ],
      },
      { type: 'h3', text: '15.4 Preventing Inventory Theft and Waste' },
      {
        type: 'p',
        segments: [
          'Controls: segregation of duties, access control, documentation for every issue, regular surprise counts, cameras in high-value areas, and a culture where reporting waste is protected.',
        ],
      },
    ],
    doThisNow: [
      'Write a purchasing procedure: requisition, approval, PO, receiving, payment.',
      'List your top ten inventory items. Calculate reorder points for each.',
      'Schedule a physical inventory count this month.',
    ],
  },
  {
    id: 'ch-16',
    number: 16,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Payroll Systems: Paying People Correctly and On Time',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '16.1 Payroll Is Sacred' },
      {
        type: 'p',
        segments: [
          'Nothing destroys trust faster than late or incorrect pay. Employees plan their lives around payday. Payroll must be correct, on time, every time. No exceptions.',
        ],
      },
      { type: 'h3', text: '16.2 The Payroll Process' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Step 1:' },
          ' Maintain employee records (name, address, job, pay rate, bank details, tax ID, contract).',
          { type: 'br' },
          { type: 'strong', text: 'Step 2:' },
          ' Track time and attendance (time clock, supervisor sign-off, overtime, leave).',
          { type: 'br' },
          { type: 'strong', text: 'Step 3:' },
          ' Calculate gross pay (hours × rate, or salary, plus overtime, bonuses, allowances).',
          { type: 'br' },
          { type: 'strong', text: 'Step 4:' },
          ' Calculate deductions (statutory: PAYE, social security, pension, health insurance; voluntary: loans, union dues).',
          { type: 'br' },
          { type: 'strong', text: 'Step 5:' },
          ' Calculate net pay = gross minus deductions.',
          { type: 'br' },
          { type: 'strong', text: 'Step 6:' },
          ' Prepare payslips showing gross, each deduction, net pay, year-to-date totals.',
          { type: 'br' },
          { type: 'strong', text: 'Step 7:' },
          ' Pay by bank transfer where possible. Pay on the agreed date.',
          { type: 'br' },
          { type: 'strong', text: 'Step 8:' },
          ' Record and report. Pay statutory deductions by the deadline. File required reports.',
        ],
      },
      { type: 'h3', text: '16.3 Payroll Controls' },
      {
        type: 'p',
        segments: [
          'Segregation of duties: the person who calculates payroll is not the person who approves it, is not the person who pays it. Authorization: all new hires, pay changes, and terminations require written approval. Review: owner reviews payroll summary before payment; investigate variances. Ghost employee checks: periodically verify all employees exist and are working.',
        ],
      },
      { type: 'h3', text: '16.4 Payroll Taxes and Compliance' },
      {
        type: 'p',
        segments: [
          'Know your obligations: income tax withholding (PAYE), social security contributions, pension contributions, health insurance, other levies. Create a remittance calendar. Late remittance is a common and expensive mistake.',
        ],
      },
      { type: 'h3', text: '16.5 Casual and Seasonal Labor' },
      {
        type: 'p',
        segments: [
          'Maintain a separate casual payroll register. Track days worked and pay rate. Pay at agreed intervals. Deduct and remit statutory deductions where applicable. Issue payslips or payment records. Treat casual workers fairly.',
        ],
      },
    ],
    doThisNow: [
      'Review your payroll process against the eight steps. Fix any gaps.',
      'Create a payroll calendar with all remittance deadlines.',
      'Implement segregation of duties: no one person controls the entire payroll process.',
    ],
  },
  {
    id: 'ch-17',
    number: 17,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Petty Cash, Payments & Banking Controls',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '17.1 Petty Cash' },
      {
        type: 'p',
        segments: [
          'Use the ',
          { type: 'strong', text: 'imprest system' },
          ': set a fixed float (e.g., $500). Every payment requires a receipt and a signed voucher. When cash runs low, the custodian presents vouchers and the float is replenished. The total of cash on hand plus vouchers must always equal the float. Controls: one custodian, maximum payment limit, receipts required, surprise counts, monthly reconciliation.',
        ],
      },
      { type: 'h3', text: '17.2 Payments' },
      {
        type: 'p',
        segments: [
          'Payment methods: bank transfer (best for large, traceable payments), check (traceable but slow), cash (risky), card (convenient but adds fees). Payment controls: two signatures above a threshold, supporting documents for every payment, sequential numbering of vouchers and checks, monthly bank reconciliation, restricted access to online banking.',
        ],
      },
      { type: 'h3', text: '17.3 Banking Controls' },
      {
        type: 'p',
        segments: [
          'Account structure: operating account, reserve account (cash buffer), tax account (set aside taxes as collected), payroll account (fund before payday). Signatories: at least two on every account; no single person can withdraw significant funds alone. Online banking security: strong passwords, two-factor authentication, daily monitoring, immediate reporting of suspicious activity. Reconciliation: monthly, within 5 days of receipt; owner reviews and signs off.',
        ],
      },
      { type: 'h3', text: '17.4 Preventing Fraud' },
      {
        type: 'p',
        segments: [
          'Common frauds: check fraud (forged signatures, altered checks), wire transfer fraud (fake invoices, email hacking), payroll fraud (ghost employees, inflated hours), expense fraud (fake receipts), inventory theft. The fraud triangle: pressure, opportunity, rationalization. Your job is to eliminate opportunity through strong controls.',
        ],
      },
    ],
    doThisNow: [
      'Implement the imprest system for petty cash if you have not already.',
      'Review your bank signatories. Remove anyone who should not be there.',
      'Set up a tax account and transfer collected taxes immediately.',
    ],
  },
  {
    id: 'ch-18',
    number: 18,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Tax Compliance: VAT, Income Tax & Payroll Taxes',
    readTimeMinutes: 6,
    blocks: [
      { type: 'h3', text: '18.1 Taxes Are Not Optional' },
      {
        type: 'p',
        segments: [
          'Tax evasion is a crime. Tax avoidance (legal structuring) is acceptable; tax evasion (illegal non-payment or misreporting) is not. The owner-manager must ensure full compliance, on time, every time.',
        ],
      },
      { type: 'h3', text: '18.2 Value Added Tax (VAT)' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'What is VAT?' },
          ' VAT is a consumption tax charged on most goods and services. You charge VAT on your sales (output VAT), pay VAT on your purchases (input VAT), and remit the difference to the tax authority.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Registration.' },
          ' You must register for VAT when your turnover exceeds the threshold (varies by country; often $50,000–$100,000 annually).',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Calculation:' },
          ' Output VAT (charged on sales) minus Input VAT (paid on purchases) = VAT payable. Example: You sell goods for $10,000 + 20% VAT = $12,000 collected. You bought materials for $6,000 + 20% VAT = $7,200 paid. Output VAT = $2,000. Input VAT = $1,200. VAT payable = $800.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'VAT invoice requirements:' },
          ' Your name, address, VAT number; customer name and address; invoice number and date; description; quantity and unit price; total before VAT; VAT rate and amount; total including VAT.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Filing and payment.' },
          ' VAT returns typically monthly or quarterly. Deadlines are strict. Late filing and payment incur penalties and interest.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Record keeping.' },
          ' Keep all VAT invoices for the required period (often 5–7 years).',
        ],
      },
      { type: 'h3', text: '18.3 Income Tax (Corporate or Personal)' },
      {
        type: 'p',
        segments: [
          'Depending on your business structure: sole proprietor (profit taxed as personal income), partnership (profits allocated to partners), limited company (company pays corporate income tax; dividends may be taxed separately). ',
          { type: 'strong', text: 'Taxable profit' },
          ' = Revenue − allowable expenses − deductions − losses carried forward. ',
          { type: 'strong', text: 'Allowable expenses' },
          ' are incurred wholly and exclusively for business purposes. ',
          { type: 'strong', text: 'Non-allowable:' },
          ' personal expenses, fines, capital expenditures (depreciated instead), entertainment (often restricted). Filing: annual tax return due by a specified date; estimated payments may be required quarterly. Tax planning (legal): timing of income and expenses, capital allowances, pension contributions, R&D credits. Engage a tax advisor.',
        ],
      },
      { type: 'h3', text: '18.4 Payroll Taxes (PAYE, Social Security, etc.)' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'PAYE:' },
          ' Income tax withheld from employee wages, remitted monthly. You are a tax collector. Failure to remit is theft. ',
          { type: 'strong', text: 'Social security:' },
          ' employer and employee contributions; remit monthly. ',
          { type: 'strong', text: 'Other payroll taxes:' },
          ' training levies, housing levies, skills development levies (depending on jurisdiction).',
        ],
      },
      { type: 'h3', text: '18.5 Tax Compliance System' },
      {
        type: 'p',
        segments: [
          'Create a ',
          { type: 'strong', text: 'tax calendar' },
          ' listing every obligation and deadline. Segregate tax funds: as soon as you collect VAT or withhold PAYE, transfer the amount to a separate tax bank account. Engage a tax advisor. Keep records for 5–7 years.',
        ],
      },
      { type: 'h3', text: '18.6 When You Cannot Pay' },
      {
        type: 'p',
        segments: [
          'Contact the tax authority before the deadline. Explain. Propose a plan. Pay something. Get it in writing. Ignoring tax problems makes them worse.',
        ],
      },
    ],
    doThisNow: [
      'Create your tax calendar with all deadlines. Post it visibly.',
      'Open a tax bank account and transfer collected taxes immediately.',
      'Meet with a tax advisor to review your compliance and identify planning opportunities.',
    ],
  },
  {
    id: 'ch-19',
    number: 19,
    partId: 'part-3',
    partRoman: 'Part III',
    partTitle: 'Financial Mastery for Owner-Managers',
    title: 'Financial Reporting: Reading Your Numbers Monthly',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '19.1 The Monthly Financial Review' },
      {
        type: 'p',
        segments: [
          'Once a month, without exception, sit down with your financial statements and review them carefully. This is not optional. This is how you catch problems early and make informed decisions.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'The agenda:' },
          ' (1) Review P&L vs. budget and last month. (2) Review cash flow. (3) Review balance sheet. (4) Review key ratios. (5) Review KPIs. (6) Identify actions and owners.',
        ],
      },
      { type: 'h3', text: '19.2 The One-Page Dashboard' },
      {
        type: 'p',
        segments: [
          'Create a one-page dashboard summarizing the most important numbers: cash on hand and weeks of coverage, revenue vs. target, gross margin %, net profit %, accounts receivable over 60 days, inventory value, payroll % of revenue, top 3 KPIs. Print it and post it. Review it weekly.',
        ],
      },
      { type: 'h3', text: '19.3 Reading the Signals' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Healthy signs:' },
          ' revenue growing, gross margin stable or improving, cash growing, receivables current, inventory turns healthy, debt low.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Warning signs:' },
          ' revenue declining for 3+ months, gross margin falling, cash shrinking, receivables aging, inventory growing faster than sales, debt increasing.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Danger signs:' },
          ' cash below 2 weeks of expenses, payroll delayed, suppliers demanding cash on delivery, tax authority notices, bank refusing credit.',
        ],
      },
      {
        type: 'p',
        segments: [
          'When you see warning signs, act immediately. When you see danger signs, act urgently.',
        ],
      },
      { type: 'h3', text: '19.4 The Annual Financial Review' },
      {
        type: 'p',
        segments: [
          'Once a year, conduct a deeper review: full-year P&L vs. prior year and budget; full-year cash flow; year-end balance sheet; tax position; audit preparation if required; strategic review — what did we learn, what will we do differently next year?',
        ],
      },
    ],
    doThisNow: [
      'Schedule your monthly financial review. Make it a non-negotiable appointment.',
      'Create your one-page dashboard template.',
      'Gather last month’s statements and do the review this week.',
    ],
  },
];
