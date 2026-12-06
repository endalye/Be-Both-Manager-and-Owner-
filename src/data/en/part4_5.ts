import type { Chapter, SprintWeek } from '../../types/book';

export const EN_PART_4_AND_5_CHAPTERS: Chapter[] = [
  {
    id: 'ch-20',
    number: 20,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations & Quality',
    title: 'Operations, Quality & Process Improvement',
    readTimeMinutes: 3,
    blocks: [
      {
        type: 'p',
        segments: ['Your job is to design the machine, not to be a cog in it.'],
      },
      { type: 'h3', text: '20.1 Process Mapping' },
      {
        type: 'p',
        segments: [
          'Draw your core workflow (order → production → delivery → payment) on one page. Circle every bottleneck — where work waits, backs up, or gets redone. Fix one bottleneck per month. Small, steady fixes compound into large gains.',
        ],
      },
      { type: 'h3', text: '20.2 PDCA: The Improvement Engine' },
      {
        type: 'p',
        segments: [
          'Plan (define the change and expected result) → Do (test it small) → Check (measure the result) → Act (adopt, adjust, or abandon). Teach this loop to your managers; it turns complaints into improvements.',
        ],
      },
      { type: 'h3', text: '20.3 Basic Quality Control' },
      {
        type: 'ul',
        items: [
          ['Define what “good” looks like in a checklist.'],
          ['Inspect by sampling, not by inspecting everything.'],
          ['Track defect and rework rates; aim to reduce them monthly.'],
          ['When a defect occurs, ask “what in the process allowed this?” rather than “who did this?”'],
        ],
      },
      { type: 'h3', text: '20.4 Supply & Inventory Discipline' },
      {
        type: 'p',
        segments: [
          'Know your reorder points. Never let one supplier hold you hostage — dual-source critical inputs. Keep a simple inventory log; stockouts and overstock both cost money.',
        ],
      },
    ],
    doThisNow: [
      'Map your core process on one page and circle three bottlenecks.',
      'Create a quality checklist for your main product or service.',
      'Start a monthly PDCA improvement meeting with your managers.',
    ],
  },
  {
    id: 'ch-21',
    number: 21,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations & Quality',
    title: 'Legal Essentials Every Owner-Manager Must Know',
    readTimeMinutes: 3,
    blocks: [
      { type: 'h3', text: '21.1 Business Registration and Licenses' },
      {
        type: 'p',
        segments: [
          'Keep them current. Renew before expiry. Operating without a license risks fines and closure.',
        ],
      },
      { type: 'h3', text: '21.2 Tax Compliance' },
      {
        type: 'p',
        segments: [
          'Know your obligations — VAT thresholds, income tax, payroll taxes, and filing deadlines. Late filing costs money and reputation. Clean records are your defense.',
        ],
      },
      { type: 'h3', text: '21.3 Employment Law Basics' },
      {
        type: 'p',
        segments: [
          'Written contracts, working hours, leave, termination procedures, and severance rules. One labor dispute can cost more than years of compliance.',
        ],
      },
      { type: 'h3', text: '21.4 Workplace Safety' },
      {
        type: 'p',
        segments: [
          'Safety rules enforced daily, protective equipment provided, incidents recorded. One serious accident can erase years of profit.',
        ],
      },
      { type: 'h3', text: '21.5 Contracts' },
      {
        type: 'p',
        segments: [
          'Every significant agreement should be in writing: customer contracts, supplier contracts, employment contracts, lease agreements, loan agreements. Verbal agreements are difficult to enforce.',
        ],
      },
      { type: 'h3', text: '21.6 Intellectual Property' },
      {
        type: 'p',
        segments: [
          'Protect your brand (trademark), your inventions (patent), your creative works (copyright). Register where applicable. Monitor for infringement.',
        ],
      },
    ],
    doThisNow: [
      'Review your business licenses. Note renewal dates.',
      'Ensure every employee has a written contract.',
      'Conduct a basic safety inspection of your premises.',
    ],
  },
  {
    id: 'ch-22',
    number: 22,
    partId: 'part-4',
    partRoman: 'Part IV',
    partTitle: 'Operations & Quality',
    title: 'Digital Tools & Simple Technology',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '22.1 The Right Tools for Your Size' },
      {
        type: 'p',
        segments: [
          'Do not buy enterprise software for a small business. Do not run a growing business on paper. Choose tools appropriate to your size and needs.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Accounting:' },
          ' QuickBooks, Xero, Sage, Zoho Books, or local equivalents. Cloud-based is better: accessible anywhere, automatic backups, easy collaboration with accountant.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Payroll:' },
          ' Integrated with accounting or standalone (Gusto, Paylocity, local providers). Automates calculations, payslips, tax filings.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Inventory:' },
          ' Simple spreadsheet for small operations; dedicated software (TradeGecko, Cin7, Zoho Inventory) as you grow.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Communication:' },
          ' WhatsApp groups for teams, email for formal communication, project management tools (Trello, Asana, Monday) for tasks.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Point of Sale (POS):' },
          ' For retail or food service, a POS system tracks sales, inventory, and customers.',
        ],
      },
      { type: 'h3', text: '22.2 Automation Opportunities' },
      {
        type: 'p',
        segments: [
          'Automate repetitive tasks: invoicing (recurring invoices), payment reminders, payroll calculations, inventory reorder alerts, financial reports. Automation saves time and reduces errors.',
        ],
      },
      { type: 'h3', text: '22.3 Data Security' },
      {
        type: 'p',
        segments: [
          'Protect your data: strong passwords, two-factor authentication, regular backups (cloud and local), antivirus and firewall, train staff on phishing, restrict access. Only those who need data can access it.',
        ],
      },
      { type: 'h3', text: '22.4 The Technology Budget' },
      {
        type: 'p',
        segments: [
          'Allocate 2–5% of revenue to technology: hardware, software, training, support. This is an investment, not an expense. Outdated technology costs more in inefficiency and errors than updating would cost.',
        ],
      },
    ],
    doThisNow: [
      'Review your current tools. Identify one area where technology would save time or reduce errors.',
      'Research options. Choose one and implement within 90 days.',
      'Set up automatic cloud backup for your critical data.',
    ],
  },
  {
    id: 'ch-23',
    number: 23,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Negotiation & Stakeholder Management',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '23.1 Negotiation Basics' },
      {
        type: 'p',
        segments: [
          'Every negotiation has five elements: ',
          { type: 'strong', text: 'Interests' },
          ' (what each party really wants), ',
          { type: 'strong', text: 'Options' },
          ' (possible agreements), ',
          { type: 'strong', text: 'Alternatives' },
          ' (what each party will do if no agreement — BATNA), ',
          { type: 'strong', text: 'Legitimacy' },
          ' (fair standards, benchmarks), ',
          { type: 'strong', text: 'Communication' },
          ' (listening, asking, proposing).',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Preparation is 80% of negotiation.' },
          ' Before any significant negotiation, write: What do I want? What does the other party want? What is my BATNA? What is their likely BATNA? What are possible trades?',
        ],
      },
      { type: 'h3', text: '23.2 Negotiating with Suppliers' },
      {
        type: 'p',
        segments: [
          'Know market prices. Get multiple quotes. Negotiate terms, not just price (payment terms, delivery, warranty). Build long-term relationships; fair dealing pays over time.',
        ],
      },
      { type: 'h3', text: '23.3 Negotiating with Customers' },
      {
        type: 'p',
        segments: [
          'Know your costs; never negotiate below cost without strategic reason. Offer value, not just discounts. Have a walk-away point. Say no politely when terms are unacceptable.',
        ],
      },
      { type: 'h3', text: '23.4 Stakeholder Management' },
      {
        type: 'p',
        segments: [
          'Stakeholders include: employees, customers, suppliers, investors, lenders, regulators, community. Each has interests, expectations, and power.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Stakeholder map:' },
          ' List all stakeholders. For each: What do they want? What power do they have? How do they affect you? Prioritize: Who matters most? Who can cause most harm or help? Engage: Regular communication, responsiveness, fairness.',
        ],
      },
    ],
    doThisNow: [
      'Identify your top five stakeholders. Write their interests and expectations.',
      'Prepare for your next negotiation: write your BATNA and options.',
      'Schedule a quarterly stakeholder review.',
    ],
  },
  {
    id: 'ch-24',
    number: 24,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Crisis Management & Risk',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '24.1 The Crisis Plan' },
      {
        type: 'p',
        segments: [
          'Every business faces crises: fire, theft, key employee departure, supplier failure, legal action, natural disaster, reputational attack. The question is not if, but when.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Prepare:' },
          ' Identify top 10 risks. For each, write a one-page response plan: who does what, in what order, communicating to whom. Designate a crisis team. Practice: run a tabletop exercise annually.',
        ],
      },
      { type: 'h3', text: '24.2 Crisis Communication' },
      {
        type: 'p',
        segments: [
          'When crisis hits: ',
          { type: 'strong', text: 'Be first.' },
          ' Communicate before rumors spread. ',
          { type: 'strong', text: 'Be honest.' },
          ' Bad news does not improve with age. ',
          { type: 'strong', text: 'Be clear.' },
          ' What happened? What are we doing? What should people do? ',
          { type: 'strong', text: 'Be frequent.' },
          ' Update regularly, even if just “no change.”',
        ],
      },
      { type: 'h3', text: '24.3 Business Continuity' },
      {
        type: 'p',
        segments: [
          'Ensure you can continue operating through disruption: backup systems (data, power, supplies), cross-trained employees who can cover for each other, alternate suppliers, insurance (property, liability, business interruption, key person).',
        ],
      },
      { type: 'h3', text: '24.4 Learning from Crisis' },
      {
        type: 'p',
        segments: [
          'After every crisis, conduct a post-mortem: What happened? Why? What did we do well? What will we change? Document and share lessons. Crisis is a harsh teacher; learn the lesson or repeat the class.',
        ],
      },
    ],
    doThisNow: [
      'List your top 10 risks and one mitigation for each.',
      'Review your insurance coverage with a broker.',
      'Identify one critical function and cross-train a backup for it.',
    ],
  },
  {
    id: 'ch-25',
    number: 25,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'Managing Yourself for the Long Run',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '25.1 The Marathon, Not the Sprint' },
      {
        type: 'p',
        segments: [
          'Building a business is a marathon, not a sprint. Burnout is the enemy. The owner who works 80-hour weeks for years eventually crashes — physically, mentally, or both. The business suffers.',
        ],
      },
      { type: 'h3', text: '25.2 The Four Pillars of Sustainability' },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Health:' }, ' Sleep 7–8 hours. Exercise 30 minutes daily. Eat well. Annual medical checkup.'],
          [{ type: 'strong', text: 'Mind:' }, ' Read, learn, reflect. Take one day off per week completely. Take real vacations. The business will survive without you; if it cannot, you have not built systems.'],
          [{ type: 'strong', text: 'Relationships:' }, ' Protect time with family and friends. Nurture relationships outside business.'],
          [{ type: 'strong', text: 'Purpose:' }, ' Remember why you started. Reconnect with your vision. Celebrate wins — not just financial, but the jobs created, the customers served, the people developed.'],
        ],
      },
      { type: 'h3', text: '25.3 Succession Planning' },
      {
        type: 'p',
        segments: [
          'What happens when you are gone? Even if you never retire, you may be ill, injured, or need a break. Plan: identify your successor; document your role; train your successor; write your will and establish power of attorney; review with your family and key managers. Succession planning is not about leaving; it is about ensuring the business survives you.',
        ],
      },
      { type: 'h3', text: '25.4 The Exit Option' },
      {
        type: 'p',
        segments: [
          'Some owners want to sell eventually. Even if you do not, building a business that could be sold makes you a better operator. A sellable business has: systems that run without the owner, strong management team, clean financial records, diversified customer base, growth potential.',
        ],
      },
    ],
    doThisNow: [
      'Schedule your next medical checkup. Book it now.',
      'Take one full day off this week. No work calls, no email.',
      'Start documenting your role for succession.',
    ],
  },
  {
    id: 'ch-26',
    number: 26,
    partId: 'part-5',
    partRoman: 'Part V',
    partTitle: 'Leading at Scale',
    title: 'The 90-Day Curriculum & Free Resources',
    readTimeMinutes: 4,
    blocks: [
      { type: 'h3', text: '26.1 The 90-Day Curriculum' },
      {
        type: 'p',
        segments: [
          'This book is a guide, not a lecture. Knowledge without action is entertainment. Here is a 90-day plan to implement the core systems.',
        ],
      },
      {
        type: 'ul',
        items: [
          [{ type: 'strong', text: 'Weeks 1–2: Mindset' }, ' — Read Chapters 1–4. Complete all Do This Now actions. Write your Manager’s Charter and identity sentence. Track your time for two weeks.'],
          [{ type: 'strong', text: 'Weeks 3–4: Organization' }, ' — Read Chapters 5–7. Draw your current and target org charts. Write accountability chart. Start weekly 1:1s.'],
          [{ type: 'strong', text: 'Weeks 5–6: People Systems' }, ' — Read Chapters 8–10. Create communication calendar. Write three SOPs. Schedule first training session.'],
          [{ type: 'strong', text: 'Weeks 7–8: Financial Foundations' }, ' — Read Chapters 11–14. Build weekly cash flow forecast. Write credit policy. Review aging report.'],
          [{ type: 'strong', text: 'Weeks 9–10: Financial Controls' }, ' — Read Chapters 15–19. Implement purchasing procedure. Review payroll process. Create tax calendar. Schedule monthly financial review.'],
          [{ type: 'strong', text: 'Weeks 11–12: Operations & Risk' }, ' — Read Chapters 20–25. Map core process. List top 10 risks. Review insurance. Schedule quarterly thinking day.'],
        ],
      },
      { type: 'h3', text: '26.2 Free Resources' },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Books:' },
          ' ',
          { type: 'em', text: 'The E-Myth Revisited' },
          ' by Michael Gerber; ',
          { type: 'em', text: 'The Great CEO Within' },
          ' by Matt Mochary; ',
          { type: 'em', text: 'Financial Intelligence' },
          ' by Karen Berman and Joe Knight; ',
          { type: 'em', text: 'The Lean Startup' },
          ' by Eric Ries; ',
          { type: 'em', text: 'Good to Great' },
          ' by Jim Collins; ',
          { type: 'em', text: 'Work Rules!' },
          ' by Laszlo Bock.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Online (free):' },
          ' YouTube: Lectures from Harvard Business School, Stanford, MIT. Coursera: Financial Accounting (Wharton), Operations Management (University of Pennsylvania). Khan Academy: Accounting and finance basics. SBA.gov: Business planning, loans, disaster assistance (US). Local chambers of commerce, industry associations.',
        ],
      },
      {
        type: 'p',
        segments: [
          { type: 'strong', text: 'Software (free/cheap):' },
          ' Wave: Free accounting software for small businesses. Zoho Books: Affordable cloud accounting. Trello/Asana: Project management. Google Workspace: Email, docs, spreadsheets.',
        ],
      },
      { type: 'h3', text: '26.3 The Final Word' },
      {
        type: 'p',
        segments: [
          'You do not need a degree to build a great business. You need discipline, systems, and care for people. You need the humility to learn and the courage to act. You need the patience to build slowly and the urgency to fix problems fast. This book is a start. The rest is practice.',
        ],
      },
    ],
    doThisNow: [
      'Commit to the 90-day plan. Print it and post it.',
      'Choose one book from the list. Buy it. Read one chapter per week.',
      'Set your next quarterly thinking day. Protect it.',
    ],
  },
];

export const EN_NINETY_DAY_SPRINTS: SprintWeek[] = [
  {
    id: 'sprint-1',
    weeksLabel: 'Weeks 1–2',
    focus: 'Mindset',
    chapterNumbers: [1, 2, 3, 4],
    summary: 'Complete Chapters 1–4 and install your personal leadership discipline and one-page plan.',
    deliverables: [
      'Read Chapters 1–4 and complete all Do This Now actions.',
      'Write your Manager’s Charter and identity sentence.',
      'Track your time honestly for two weeks (Doing, Managing, Leading).',
      'Draft your one-page strategic plan and schedule your first quarterly thinking day.',
    ],
  },
  {
    id: 'sprint-2',
    weeksLabel: 'Weeks 3–4',
    focus: 'Organization',
    chapterNumbers: [5, 6, 7],
    summary: 'Design your management layer, accountability chart, hiring scorecards, and weekly 1:1 rhythm.',
    deliverables: [
      'Read Chapters 5–7 and draw your current and target org charts.',
      'Write your accountability chart with one main outcome per role.',
      'Start weekly 1:1s with all direct reports — no exceptions.',
      'Build a hiring scorecard and 30/60/90-day onboarding template.',
    ],
  },
  {
    id: 'sprint-3',
    weeksLabel: 'Weeks 5–6',
    focus: 'People Systems',
    chapterNumbers: [8, 9, 10],
    summary: 'Systematize communication cadences, SOPs, culture values, and team training.',
    deliverables: [
      'Read Chapters 8–10 and create your communication calendar.',
      'Write one-page SOPs for your three most important recurring processes.',
      'Define your 3–5 plain-language values and launch monthly recognition.',
      'Schedule your first training session and monthly managers’ workshop.',
    ],
  },
  {
    id: 'sprint-4',
    weeksLabel: 'Weeks 7–8',
    focus: 'Financial Foundations',
    chapterNumbers: [11, 12, 13, 14],
    summary: 'Master financial statements, double-entry literacy, cash forecasting, and credit controls.',
    deliverables: [
      'Read Chapters 11–14 and review your last three months of P&L and balance sheet.',
      'Build your weekly 13-week cash flow forecast (Appendix B).',
      'Write your one-page credit policy and call every customer over 60 days.',
      'Set up a weekly payment schedule prioritizing payroll and taxes.',
    ],
  },
  {
    id: 'sprint-5',
    weeksLabel: 'Weeks 9–10',
    focus: 'Financial Controls',
    chapterNumbers: [15, 16, 17, 18, 19],
    summary: 'Tighten purchasing, payroll controls, banking, tax calendars, and monthly reviews.',
    deliverables: [
      'Read Chapters 15–19 and implement a five-step purchasing procedure.',
      'Review your payroll process against the eight steps and create a tax calendar.',
      'Open a separate tax bank account and transfer collected taxes immediately.',
      'Schedule and run your monthly financial review using Appendices A and C.',
    ],
  },
  {
    id: 'sprint-6',
    weeksLabel: 'Weeks 11–12',
    focus: 'Operations & Risk',
    chapterNumbers: [20, 21, 22, 23, 24, 25, 26],
    summary: 'Map bottlenecks, tighten legal & contract compliance, map risks, and protect owner sustainability.',
    deliverables: [
      'Read Chapters 20–26 and map your core operational process on one page.',
      'List your top 10 risks in the Risk Register (Appendix I) and review insurance.',
      'Ensure every employee has a written contract and verify license renewal dates.',
      'Take one full day off weekly and schedule your quarterly thinking day (Appendix J).',
    ],
  },
];
