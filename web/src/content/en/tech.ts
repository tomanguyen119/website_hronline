import type { ArchitectureContent, SecurityContent } from '../vi/tech';

export const security: SecurityContent = {
  metaTitle: 'HR data security – permissions, approvals, change history | HROnline',
  metaDescription: 'How HROnline protects records, contracts and payroll: role and data-scope permissions, approval workflows, change history, and AI that only proposes. Plus the questions your IT team should ask.',
  eyebrow: 'Security',
  title: 'HR data reaches only the right people, and every change leaves a trace',
  lead: 'Payroll, contracts and ID documents are a company’s most sensitive data. HROnline limits who can see, who can edit and who can approve – and records what happened.',
  note: 'This page describes principles and mechanisms at module level. Detailed technical documentation is provided to your IT team during evaluation. HROnline does not claim third-party security certifications on this page.',

  risksEyebrow: 'Common risks', risksTitle: 'HR data usually leaks in very ordinary ways',
  risksLead: 'Most incidents do not come from sophisticated attacks but from how data is shared every day.',
  risks: [
    { title: 'Payroll sent by e-mail and Excel', text: 'One payroll file sent to the wrong person or kept on a personal laptop is enough for everyone to know each other’s pay.' },
    { title: 'Access wider than the job', text: 'Managers can see other departments’ records; people who left can still sign in because nobody revoked their account.' },
    { title: 'Nobody knows who changed what', text: 'A pay cell or a working day changes without history – when a complaint comes, nobody can prove anything.' },
  ],

  controlsEyebrow: 'Controls', controlsTitle: 'Six layers of control in daily operations',
  controlsLead: 'Each layer answers one question: who is signed in, what they may see, who decides and what happened.',
  controls: [
    { icon: 'login', title: 'Controlled sign-in', text: 'One account per person; leavers’ accounts are locked as part of the offboarding process.', points: ['Password policy set by your company', 'Email OTP (optional)', 'QR sign-in from the phone', 'Sign in with Google (optional)', { text: 'Sign in with Microsoft', status: 'setup' }, 'Activity log and device management'] },
    { icon: 'scope', title: 'Role and scope permissions', text: 'Permissions have two parts: which functions someone can use and which employees they can see.', points: ['Function rights: view, add, edit, approve, export', 'Data scope: self, managed unit, whole company', 'Pay visibility granted separately from record access'] },
    { icon: 'approval', title: 'Decisions go through approval', text: 'Requests, timesheets, payroll and key record changes need an authorised approver.', points: ['Multi-level approval along the org chart', 'No approving your own request', 'Payroll locked once closed'] },
    { icon: 'history', title: 'Change history', text: 'Changes to records, attendance, pay and settings are logged: who, when, before and after.', points: ['Traceability when complaints arise', 'Evidence for audits and inspections', 'Monitoring board with alerts by account and IP', 'IP blocking (optional, off by default)'] },
    { icon: 'files', title: 'Documents and attachments', text: 'IDs, certificates and contracts live in the employee record under the same permissions, not in shared folders.', points: ['Payslips viewed in the app, no files sent', 'Exports follow permissions', 'Uploads checked for dangerous files'] },
    { icon: 'ai', title: 'AI only proposes', text: '20 AI Agents read data within the user’s permissions and create proposals; people decide. No agent approves, signs, pays or changes pay by itself.', points: ['On or off per company; off by default', 'Every proposal links to its source record and is logged', 'The system calculates; AI only explains', 'ID and bank account numbers masked before anything goes to the AI service'] },
  ],

  scopeEyebrow: 'Who sees what', scopeTitle: 'One system, a different view for each role',
  scopeLead: 'An example of a common setup; each company adjusts it to its own org chart.',
  scope: [
    { role: 'Employee', sees: 'Their own record, attendance, leave and payslips', not: 'Colleagues’ data' },
    { role: 'Line manager', sees: 'Attendance, requests and reviews for their unit', not: 'Team pay, unless granted separately' },
    { role: 'HR specialist', sees: 'Records, contracts and insurance within assigned scope', not: 'Units outside scope, system settings' },
    { role: 'Payroll owner', sees: 'Assigned payrolls and pay reports', not: 'Changes to a locked payroll' },
  ],

  lawEyebrow: 'Personal data', lawTitle: 'Employee data is personal data',
  lawText: 'Vietnam’s Personal Data Protection Law 2025 (Law No. 91/2025/QH15) took effect on 01/01/2026. The employer – who decides why employee data is processed – needs to know where that data is, who can access it and why.',
  lawPoints: [
    'Bring HR data into one place instead of many files and inboxes',
    'Limit access by role, for the purpose of the job',
    'Keep history to answer “who viewed, who changed”',
  ],
  lawNote: 'For reference only, not legal advice. Check your specific obligations against current implementing regulations.',

  sharedTitle: 'Shared responsibilities',
  sharedLead: 'Security is a job for both the vendor and the customer. The exact split differs between On Cloud and On Premise and is written into the contract.',
  vendorTitle: 'HROnline',
  vendor: ['Develop and update the software, fix security issues', 'Operate infrastructure and backups for On Cloud', 'Guide permission setup during onboarding', 'Support during incidents'],
  customerTitle: 'Your company',
  customer: ['Grant and revoke accounts for the right people at the right time', 'Review permissions regularly, especially pay visibility', 'Protect users’ devices and passwords', 'For On Premise: servers, network, backups and OS updates'],

  checklistEyebrow: 'For your IT team', checklistTitle: 'Questions to ask any HR software vendor',
  checklistLead: 'We answer each one in writing during evaluation. You can also use this list to compare vendors.',
  checklist: [
    'Where is data stored, and who on the vendor side can access it?',
    'Can permissions separate “which functions” from “which employees”?',
    'Can pay visibility be granted separately?',
    'Which changes are logged, for how long, and who can see the log?',
    'How often are backups taken, how is restore done, has it been rehearsed?',
    'When the contract ends, how is data returned and deleted?',
    'What data does AI (if any) read, where is it sent, can it be switched off?',
    'What is the incident notification and response process?',
  ],
  architectureLink: 'See architecture and deployment',
  privacyLink: 'Website privacy policy',
  faqTitle: 'Security FAQ',
  faq: [
    { q: 'Can managers see their team’s pay?', a: 'Only if granted. Pay visibility is configured separately from record access or approval rights, and limited to the unit scope.' },
    { q: 'Where is our data stored?', a: 'With On Cloud, on infrastructure operated by HROnline. With On Premise, on servers your company manages. Details are covered in the technical evaluation.' },
    { q: 'Can AI change HR data by itself?', a: 'No. AI Agents only create proposals; approving, signing, paying, or changing pay or contracts is always done by people. You can choose not to enable AI.' },
    { q: 'Does HROnline hold security certifications?', a: 'This page does not claim third-party certifications. Your IT team can request technical documentation and talk directly with our engineers during evaluation.' },
  ],
};

export const architecture: ArchitectureContent = {
  metaTitle: 'HROnline architecture – one data source, On Cloud or On Premise | HROnline',
  metaDescription: 'How HROnline organises HR data: every module shares one data source, permissions are checked on every action, deploy On Cloud or On Premise, connect time clocks and other systems.',
  eyebrow: 'Architecture',
  title: 'One data source for every HR process, two ways to deploy',
  lead: 'A record entered once is used for attendance, payroll, insurance, tax and reports. Choose On Cloud, or install On Premise on your own servers.',

  flowEyebrow: 'Request flow', flowTitle: 'How one action moves through the system',
  flowLead: 'Example: an employee submits a leave request on their phone.',
  flow: [
    { title: 'The user acts', text: 'In a desktop browser or the mobile app; the connection is encrypted.' },
    { title: 'Permission check', text: 'The system checks this person may do this action, on this employee.' },
    { title: 'Approval workflow', text: 'The request follows the configured approval route; the manager is notified and decides.' },
    { title: 'Shared data updated', text: 'The approved request updates the timesheet, leave balance and payroll inputs; history is logged.' },
  ],

  dataEyebrow: 'One data source', dataTitle: 'Enter once, every module uses it',
  dataLead: 'When modules read the same data, the numbers in reports match the numbers on the payroll.',
  data: [
    { title: 'Records and contracts', text: 'The root for every module: department, title, pay, dependants.' },
    { title: 'Attendance, shifts and requests', text: 'Time-clock data and approved requests flow into the same timesheet.' },
    { title: 'Payroll, insurance and tax', text: 'Calculated from the closed timesheet and records, not re-typed from Excel.' },
    { title: 'Reports', text: 'Read directly from operational data, within the viewer’s permissions.' },
  ],

  deployEyebrow: 'Deployment', deployTitle: 'On Cloud or On Premise',
  deployLead: 'The same HR modules; the difference is where data lives and who runs the servers.',
  compareHead: ['', 'On Cloud', 'On Premise'],
  compare: [
    { label: 'Data lives on', cloud: 'Infrastructure operated by HROnline', prem: 'Servers your company manages' },
    { label: 'Server operations, backups', cloud: 'HROnline', prem: 'Your IT team, guided by HROnline' },
    { label: 'Version updates', cloud: 'Applied by HROnline', prem: 'On a schedule agreed with you' },
    { label: 'Fits when', cloud: 'You want to start fast without a server team', prem: 'Policy requires in-house data, or you have your own IT team' },
    { label: 'Pricing', cloud: 'Contact us for a quote', prem: 'Contact us for a quote' },
  ],

  connectEyebrow: 'Connections', connectTitle: 'Connect the devices and systems you already use',
  connectLead: 'The exact connection scope is confirmed during the current-state survey.',
  connects: [
    { title: 'Time clocks', text: 'Collect punches from time clocks (depending on the device) or import files.', status: 'setup' },
    { title: 'Excel', text: 'Import initial data, export reports and spreadsheets.' },
    { title: 'Banks', text: 'Export salary payment files in your bank’s format.' },
    { title: 'E-mail and mobile app', text: 'Approval notices, payslips, reminders.' },
    { title: 'Other systems', text: 'Accounting, ERP: data exchange agreed during onboarding.' },
  ],
  connectNote: 'Compatible devices and systems are confirmed during the survey.',

  evalEyebrow: 'Technical evaluation', evalTitle: 'How your IT team evaluates HROnline',
  evalLead: 'A short process so IT has the information it needs before your company decides.',
  evalSteps: [
    { title: 'Current-state survey', text: 'Headcount, time clocks, systems in use, data-location requirements.' },
    { title: 'Technical documentation', text: 'HROnline sends the architecture description, infrastructure requirements (for On Premise) and answers your security questionnaire.' },
    { title: 'Trial with sample data', text: 'Configure permissions and approval routes and try reports in a demo environment.' },
    { title: 'Onboarding plan', text: 'Agree scope, data migration schedule and both parties’ responsibilities in the contract.' },
  ],
  securityLink: 'See security details',
  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'Do On Cloud and On Premise differ in features?', a: 'Both use the same HR modules; they differ in where data lives and how it is operated and updated. The exact scope is written into the quote.' },
    { q: 'What do we need for On Premise?', a: 'Servers and an in-house operations team. Specific infrastructure requirements are sent after the survey, depending on headcount.' },
    { q: 'Can it connect to accounting or ERP software?', a: 'It can, using an approach agreed during onboarding (file exchange or direct connection). Integration scope is quoted per system.' },
    { q: 'How do we move data from Excel or an old system?', a: 'The onboarding team provides import templates and helps clean and reconcile data before go-live.' },
  ],
};
