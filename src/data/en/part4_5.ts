import type { Chapter, SprintWeek } from '../../types/book';

export const EN_PART_4_AND_5_CHAPTERS: Chapter[] = [
  {
    id: 'ch-20',
    number: 20,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations and Quality',
    title: 'Operations, Quality, and Process Improvement',
    readTimeMinutes: 3,
    blocks: [
      {
        type: 'p',
        segments: ['Your job is to engineer the machine—not to act as one of its gears.'],
      },
      { type: 'h3', text: '20.1 Process Mapping' },
      {
        type: 'p',
        segments: [
          'Sketch your core workflow (Order → Production → Delivery → Payment) on a single page. Circle every bottleneck where work stalls, piles up, or gets reworked. Fix one bottleneck every month—small compounding gains reshape margins.',
        ],
      },
      { type: 'h3', text: '20.2 PDCA: The Improvement Engine' },
      {
        type: 'p',
        segments: [
          'Teach your managers Plan → Do → Check → Act: define a fix, test it small, measure the result, then standardize or adjust. PDCA turns recurring complaints into permanent upgrades.',
        ],
      },
      { type: 'h3', text: '20.3 Practical Quality Control' },
      {
        type: 'ul',
        items: [
          ['Define "good" on a clear visual checklist.'],
          ['Inspect via disciplined sampling rather than checking 100% by hand.'],
          ['Track defect and rework rates weekly and drive them down monthly.'],
          ['Ask "What in the process allowed this error?" before blaming an operator.'],
        ],
      },
      { type: 'h3', text: '20.4 Supply and Stock Discipline' },
      {
        type: 'p',
        segments: [
          'Know your reorder points, dual-source critical materials, and avoid both costly stockouts and bloated warehouse shelves.',
        ],
      },
    ],
    doThisNow: [
      'Map your primary operational workflow on one page and circle three bottlenecks.',
      'Create a visual quality checklist for your flagship product or service.',
      'Start a monthly PDCA improvement review with your department heads.',
    ],
  },
  {
    id: 'ch-21',
    number: 21,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations and Quality',
    title: 'Legal Essentials Every Owner-Manager Must Know',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '21.1 Business Registration & Corporate Structure' },
      {
        type: 'p',
        segments: [
          'Select the proper legal structure (Sole Proprietorship, LLC, Private Limited Company, or Corporation) and keep commercial registrations, beneficial ownership filings, and industry licenses renewed on schedule to protect limited liability and avoid penalties.',
        ],
      },
      { type: 'h3', text: '21.2 Tax & Regulatory Compliance' },
      {
        type: 'p',
        segments: [
          'Stay current on VAT/GST or sales tax registration thresholds, withholding obligations, corporate income tax, payroll withholdings, social security/pension filings, and compliant electronic invoicing.',
        ],
      },
      { type: 'h3', text: '21.3 Employment Law Basics' },
      {
        type: 'p',
        segments: [
          'Honor written employment contracts, statutory probationary windows, standard working-hour and overtime limits, paid annual leave, anti-discrimination laws, and lawful termination/severance procedures. One lost labor dispute costs more than years of clean compliance.',
        ],
      },
      { type: 'h3', text: '21.4 Safety, Written Contracts & Intellectual Property' },
      {
        type: 'p',
        segments: [
          'Enforce workplace PPE and occupational health & safety (OHS/OSHA) logs daily, put every supplier, lease, loan, NDA, and customer agreement in writing, and register trademarks, patents, and domains with national or international IP offices (such as WIPO).',
        ],
      },
    ],
    doThisNow: [
      'Audit all corporate registrations, trade licenses, and regulatory renewal dates on one calendar.',
      'Verify every employee holds a compliant written employment contract under local labor law.',
      'Walk your facility this week to complete a basic workplace safety inspection.',
    ],
  },
  {
    id: 'ch-22',
    number: 22,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations and Quality',
    title: 'Digital Tools and Practical Technology',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '22.1 Right-Sized Software' },
      {
        type: 'p',
        segments: [
          'Do not overbuy enterprise software for a small team—and do not run a scaling enterprise on loose notebooks. Choose practical tools fit for your stage:',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Accounting:' },
          ' QuickBooks, Xero, Sage, NetSuite, or Zoho Books with regular cloud backup and clean IFRS or GAAP reporting.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Payroll, Payments & POS:' },
          ' Structured cloud payroll platforms (such as Gusto, Deel, ADP, or local equivalents), ACH/SEPA/SWIFT bank transfers, and compliant digital POS systems issuing itemized receipts and daily close reports.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Team Coordination:' },
          ' Slack or Microsoft Teams for rapid shift alerts, formal email for client commitments, and Trello, Jira, or Asana for project accountability.',
        ],
      },
      { type: 'h3', text: '22.2 Automation, Security & Tech Budget' },
      {
        type: 'p',
        segments: [
          'Automate recurring invoices, reorder alerts, and payroll sheets. Enforce two-factor authentication, cloud backups, and role-based access, and reinvest 2–5% of revenue into practical tools that cut error and save labor.',
        ],
      },
    ],
    doThisNow: [
      'Audit your current software and pick one bottleneck where technology saves time or errors.',
      'Select a right-sized tool and implement it within 90 days.',
      'Turn on automated cloud backups for all accounting and customer records.',
    ],
  },
  {
    id: 'ch-23',
    number: 23,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Negotiation and Stakeholder Management',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '23.1 Five Pillars of Negotiation' },
      {
        type: 'p',
        segments: [
          'Prepare Interests, Options, Alternatives (',
          { type: 'strong', text: 'BATNA' },
          ' — your walk-away fallback), Objective Benchmarks, and disciplined Communication before any major negotiation. Preparation is 80% of the outcome.',
        ],
      },
      { type: 'h3', text: '23.2 Negotiating With Suppliers & Customers' },
      {
        type: 'p',
        segments: [
          'Gather competing quotes and negotiate payment terms, delivery speed, and warranties—not unit price alone. With customers, know your floor cost and protect value rather than caving on price without strategic reason.',
        ],
      },
      { type: 'h3', text: '23.3 Stakeholder Mapping' },
      {
        type: 'p',
        segments: [
          'Map employees, customers, suppliers, banks, regulators, and community partners. Know what each group values, communicate proactively, and treat commitments fairly over the long haul.',
        ],
      },
    ],
    doThisNow: [
      'Identify your top five stakeholders and write down their core expectations.',
      'Write out your BATNA and tradeable terms before your next major negotiation.',
      'Schedule a quarterly stakeholder review on your leadership calendar.',
    ],
  },
  {
    id: 'ch-24',
    number: 24,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Crisis Management and Business Risk',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '24.1 Crisis Readiness' },
      {
        type: 'p',
        segments: [
          'Every enterprise faces shocks—fire, theft, sudden resignations, supplier defaults, power outages, or reputational hits. List your top 10 risks, write a one-page response plan for each, name a crisis team, and run a tabletop drill once a year.',
        ],
      },
      { type: 'h3', text: '24.2 Crisis Communication' },
      {
        type: 'p',
        segments: [
          'Communicate ',
          { type: 'strong', text: 'early, honestly, clearly, and repeatedly' },
          '. Bad news never improves with age or silence.',
        ],
      },
      { type: 'h3', text: '24.3 Continuity & Post-Mortems' },
      {
        type: 'p',
        segments: [
          'Maintain backup power, cloud backups, cross-trained staff, backup suppliers, and adequate property, liability, and business-interruption insurance. After any incident, run a blameless post-mortem so the company learns permanently.',
        ],
      },
    ],
    doThisNow: [
      'List your top 10 operational and financial risks and assign one mitigation step to each.',
      'Review all business insurance policies with a qualified advisor or broker.',
      'Cross-train a backup person on one critical role where single-person risk exists.',
    ],
  },
  {
    id: 'ch-25',
    number: 25,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Managing Yourself for the Long Haul',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '25.1 A Marathon, Not a Sprint' },
      {
        type: 'p',
        segments: [
          'Building a durable business is a marathon. Working eighty-hour weeks indefinitely breaks the founder—and breaks the company right behind them.',
        ],
      },
      { type: 'h3', text: '25.2 Four Pillars of Longevity' },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Health:' }, ' Sleep 7–8 hours, exercise daily, eat well, and complete annual medical checkups.'],
          [{ type: 'strong', text: 'Mind:' }, ' Take one full device-free rest day weekly and real vacations—if the firm cannot run without you for a week, your systems are incomplete.'],
          [{ type: 'strong', text: 'Relationships:' }, ' Guard time with family and friends outside business walls.'],
          [{ type: 'strong', text: 'Purpose:' }, ' Celebrate jobs created, customers served, and leaders developed—not revenue alone.'],
        ],
      },
      { type: 'h3', text: '25.3 Succession & Exit Readiness' },
      {
        type: 'p',
        segments: [
          'Identify a deputy, document your responsibilities, keep powers of attorney current, and build an enterprise clean enough to run—or sell—without you.',
        ],
      },
    ],
    doThisNow: [
      'Book your next annual medical checkup today.',
      'Take one complete 24-hour rest day off work email and calls this week.',
      'Begin documenting your core owner-manager responsibilities for succession.',
    ],
  },
  {
    id: 'ch-26',
    number: 26,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Your 90-Day Study Plan and Free Resources',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '26.1 The 90-Day Implementation Curriculum' },
      {
        type: 'p',
        segments: [
          'Knowledge without execution is entertainment. Follow six two-week sprints to install every core mindset, people, financial, and operational system in ninety days:',
        ],
      },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Weeks 1–2: Mindset' }, ' — Read Chapters 1–4, track hours for two weeks, draft your Charter and One-Page Strategy.'],
          [{ type: 'strong', text: 'Weeks 3–4: Organization' }, ' — Read Chapters 5–7, draw current/target org charts, write one-line accountabilities, launch weekly 1:1s.'],
          [{ type: 'strong', text: 'Weeks 5–6: People Systems' }, ' — Read Chapters 8–10, publish your communication calendar, write three SOPs, launch monthly manager workshops.'],
          [{ type: 'strong', text: 'Weeks 7–8: Financial Foundations' }, ' — Read Chapters 11–14, build your 13-week cash forecast, enforce a credit policy, call overdue accounts.'],
          [{ type: 'strong', text: 'Weeks 9–10: Financial Controls' }, ' — Read Chapters 15–19, enforce POs & three-way matching, audit payroll & tax accounts, run your first monthly review.'],
          [{ type: 'strong', text: 'Weeks 11–12: Operations & Risk' }, ' — Read Chapters 20–25, map bottlenecks, complete your risk register, verify written contracts, hold your Thinking Day.'],
        ],
      },
      { type: 'h3', text: '26.2 Recommended Books & Free Learning Resources' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Essential Books:' },
          ' ',
          { type: 'em', text: 'The E-Myth Revisited' },
          ' (Michael Gerber), ',
          { type: 'em', text: 'The Great CEO Within' },
          ' (Matt Mochary), ',
          { type: 'em', text: 'Financial Intelligence' },
          ' (Berman & Knight), ',
          { type: 'em', text: 'The Lean Startup' },
          ' (Eric Ries), ',
          { type: 'em', text: 'Good to Great' },
          ' (Jim Collins), ',
          { type: 'em', text: 'Work Rules!' },
          ' (Laszlo Bock).',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Global & Open Resources:' },
          ' International Chambers of Commerce, Small Business Development Centers (SBDC / SCORE), IFC SME Management Toolkit, IFRS Foundation guides, plus Harvard, Stanford, MIT OpenCourseWare, Coursera, and Khan Academy online.',
        ],
      },
      { type: 'h3', text: '26.3 Final Word' },
      {
        type: 'p',
        segments: [
          'You do not need a university degree to lead a great enterprise. You need discipline, systems, care for people, humility to learn, and patience to execute. This book is the starting line—practice is everything that follows.',
        ],
      },
    ],
    doThisNow: [
      'Commit to the 90-day implementation roadmap, print it, and post it in your office.',
      'Choose one recommended book from Section 26.2 and read one chapter a week.',
      'Put your next quarterly Thinking Day on your calendar and protect it.',
    ],
  },
];

export const EN_NINETY_DAY_SPRINTS: SprintWeek[] = [
  {
    id: 'sprint-1',
    weeksLabel: 'Weeks 1–2',
    focus: 'Mindset',
    chapterNumbers: [1, 2, 3, 4],
    summary: 'Separate ownership from daily technician tasks and lock down your one-page strategy.',
    deliverables: [
      'Read Chapters 1–4 and complete every Do This Now action item.',
      'Write your Manager’s Charter and personal Identity Statement.',
      'Track your hours honestly for two weeks (Doing, Managing, Leading).',
      'Draft your one-page strategic plan and schedule your first Thinking Day.',
    ],
  },
  {
    id: 'sprint-2',
    weeksLabel: 'Weeks 3–4',
    focus: 'Organization',
    chapterNumbers: [5, 6, 7],
    summary: 'Design your management layer, span of control, and weekly 1:1 operating cadence.',
    deliverables: [
      'Read Chapters 5–7 and draw both current and target org charts.',
      'Assign one clear outcome line to every leadership seat.',
      'Start unbreakable 15–30 minute weekly 1:1s with all direct reports.',
      'Create a hiring scorecard and 30/60/90 onboarding plan aligned with your formal probation window.',
    ],
  },
  {
    id: 'sprint-3',
    weeksLabel: 'Weeks 5–6',
    focus: 'People Systems',
    chapterNumbers: [8, 9, 10],
    summary: 'Systematize communication cadences, SOPs, culture values, and ongoing training.',
    deliverables: [
      'Read Chapters 8–10 and publish your company communication calendar.',
      'Document one-page SOPs for your three core operational workflows.',
      'Publish 3–5 plain-language values and launch monthly recognition.',
      'Schedule your first monthly two-hour management leadership workshop.',
    ],
  },
  {
    id: 'sprint-4',
    weeksLabel: 'Weeks 7–8',
    focus: 'Financial Foundations',
    chapterNumbers: [11, 12, 13, 14],
    summary: 'Master financial statements, double-entry literacy, cash forecasting, and credit terms.',
    deliverables: [
      'Read Chapters 11–14 and review three months of P&L and Balance Sheet data.',
      'Build and populate your 13-week rolling cash forecast (Appendix B).',
      'Write a one-page credit policy and call every customer past 60 days overdue.',
      'Set a weekly payables schedule prioritizing payroll and taxes first.',
    ],
  },
  {
    id: 'sprint-5',
    weeksLabel: 'Weeks 9–10',
    focus: 'Financial Controls',
    chapterNumbers: [15, 16, 17, 18, 19],
    summary: 'Tighten purchasing, reorder points, payroll controls, banking, and statutory tax compliance.',
    deliverables: [
      'Read Chapters 15–19 and enforce POs with three-way invoice matching.',
      'Audit payroll against statutory income tax, social security/pension withholdings, and all eight steps.',
      'Open a dedicated tax bank account and populate Appendix D tax deadlines.',
      'Run your first structured monthly review using Appendices A and C.',
    ],
  },
  {
    id: 'sprint-6',
    weeksLabel: 'Weeks 11–12',
    focus: 'Operations & Risk',
    chapterNumbers: [20, 21, 22, 23, 24, 25, 26],
    summary: 'Map bottlenecks, audit licenses and contracts, populate your risk register, and guard sustainability.',
    deliverables: [
      'Read Chapters 20–26 and map your core operational flow on one page.',
      'Complete your Risk Register (Appendix I) and verify insurance coverage.',
      'Verify compliant written contracts for all staff and key suppliers.',
      'Protect one rest day weekly and complete your first Thinking Day (Appendix J).',
    ],
  },
];
