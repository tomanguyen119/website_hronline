import type { MigrationContent } from '../vi/migration';

export const migration: MigrationContent = {
  metaTitle: 'Free HR data migration to HROnline | HROnline',
  metaDescription: 'Move records, contracts, leave balances, pay and insurance settings from another HR system, Excel or Google Sheets to HROnline for free, checked step by step.',
  eyebrow: 'Support programme',
  title: 'Free data migration to HROnline',
  titleAccent: 'Free data migration',
  lead: 'From another HR system, Excel or Google Sheets: the HROnline implementation team reviews, maps, cleans and reconciles your data with you, step by step. The migration fee within the scope agreed at the data review is waived.',
  heroCta: 'Talk to an advisor',
  heroSecondary: 'See the 5 steps',
  asideTitle: 'The programme at a glance',
  aside: ['No migration fee within the scope agreed at the data review', 'Your old system keeps running until you confirm', 'Your data stays yours'],
  untilLabel: 'Register',

  forEyebrow: 'Who it is for',
  forTitle: 'For businesses in one of three situations',
  forLead: 'What they share: the HR data exists, but it lives somewhere that no longer fits how the business runs.',
  forItems: [
    { title: 'Using another HR software', text: 'The current system no longer keeps up with your size, processes or new regulations, but years of data keep the switch on hold.' },
    { title: 'Running HR in Excel or Google Sheets', text: 'Records, timesheets and payroll are spread over many files, each person with their own copy. You want one place without retyping everything.' },
    { title: 'On an older HROnline version', text: 'You want to move to the current version or change between On Cloud and On Premise while keeping your data history.' },
  ],

  scopeEyebrow: 'Scope',
  scopeTitle: 'What we move',
  scopeLead: 'These are the usual groups of data. The exact scope – data types, years of history, legal entities and branches – follows the scope agreed at the data review, based on the data you actually have.',
  scope: [
    { title: 'Employee records', text: 'Personal and contact details, qualifications, employment history.' },
    { title: 'Organisation structure', text: 'Legal entities, branches, departments, job titles and reporting lines.' },
    { title: 'Employment contracts', text: 'Contract types, terms, annexes and signing history.' },
    { title: 'Leave balances', text: 'Remaining annual leave, carried-over leave and other leave types you track.' },
    { title: 'Pay and allowance settings', text: 'Salary, allowances and fixed items per employee.' },
    { title: 'Insurance and tax details', text: 'Social insurance contribution base, tax codes, registered dependants.' },
    { title: 'Attendance and shift history', text: 'Timesheets and shifts of past periods, where the old system can export them.' },
    { title: 'Documents', text: 'Scanned files, decisions and papers attached to each employee.' },
  ],

  stepsEyebrow: 'Process',
  stepsTitle: 'How the migration works: 5 steps',
  stepsLead: 'Each step has a clear output that you confirm before the next one starts.',
  steps: [
    { title: 'Review your current data', text: 'An HROnline specialist looks at where your data lives, what it contains and how many years of history there are, and agrees the migration scope with you.' },
    { title: 'Export from the old system', text: 'You export the data as Excel/CSV or your system’s own export file. HROnline sends the list of fields we need first, so the export is quicker.' },
    { title: 'Map columns and clean the data', text: 'The HROnline implementation team maps your columns to HROnline, standardises lists, finds duplicate, missing or badly formatted rows and sends back what needs your confirmation.' },
    { title: 'Check and confirm', text: 'We check step by step together: headcount, contracts, leave balances and sample payslips in the old system and in HROnline. You confirm each part before we move on.' },
    { title: 'Run in parallel, then switch', text: 'Your old system keeps running during the parallel period. You decide when to switch over to HROnline for good.' },
  ],
  agentLink: 'About the Setup and implementation assistant',

  commitEyebrow: 'Commitments',
  commitTitle: 'Our commitments',
  commits: [
    { title: 'Your data stays yours', text: 'Data moved to HROnline still belongs to your business. HROnline uses it only to carry out the migration and to run the system under the contract.' },
    { title: 'Exchanged under a confidentiality agreement', text: 'Data is sent and received under a confidentiality agreement or the contract between us, with named contacts and an agreed channel.' },
    { title: 'Your old system runs until you confirm', text: 'There is no forced cut-off: the old system keeps running until you confirm that the data in HROnline is right.' },
  ],

  termsTitle: 'Terms',
  terms: [
    'No migration fee within the scope agreed at the data review.',
    'Applies when your business subscribes to HROnline.',
    'An ongoing programme with no end date.',
    'Your data must be exportable (Excel/CSV or the system’s export file).',
    'Details are agreed at the data review.',
  ],

  faqTitle: 'Data migration FAQ',
  faq: [
    { q: 'Is the programme really free?', a: 'The data migration fee within the scope agreed at the data review is waived when your business subscribes to HROnline. The scope is written down before we start; any work outside it is discussed and agreed with you first.' },
    { q: 'What if my old system cannot export data?', a: 'The programme requires exportable data: Excel/CSV files, the system’s export file or downloadable reports. During the review, our specialist looks at the export options your old system has.' },
    { q: 'How long does a migration take?', a: 'It depends on the data volume, the years of history and how clean the data is. HROnline gives you a plan only after reviewing your real data, rather than one number for every business.' },
    { q: 'How do I know the migrated data is right?', a: 'The data is checked step by step: record counts, totals and sample records you choose. You confirm each part before the parallel run and the final switch.' },
    { q: 'Will daily HR work be disrupted?', a: 'Your old system keeps running until you confirm. The parallel run lets your HR team get used to HROnline before switching over.' },
    { q: 'Can past attendance and payroll periods be moved?', a: 'Attendance and shift history is moved when the old system can export it and it is within the agreed scope. For closed payroll periods, we agree at the review how much detail to keep.' },
  ],

  midTitle: 'Not sure what your old data can bring over?',
  midText: 'Send a request: an HROnline advisor reviews your current system with you and agrees the scope of the free migration.',
  ctaTitle: 'Start with a data review',
  ctaText: 'Tell us which system you use today and how many employees you have. An HROnline specialist will contact you to agree the migration scope.',
};
