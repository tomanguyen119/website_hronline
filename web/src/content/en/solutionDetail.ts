import type { SolutionKey } from '../../i18n/routes';
import type { FeatureItem, SolutionDetail } from '../types';

/**
 * Module pages: detailed features, flow, links between modules and FAQ, checked against the HROnline feature list
 * (27 Dec 2026). Items that need a contract, a key, a device or setup on the company's side are marked 'setup'.
 * Merged last into content/en/solutions.ts (overrides fields of the same name).
 */
const setup = (text: string): FeatureItem => ({ text, status: 'setup' });

export const solutionDetail: Record<SolutionKey, SolutionDetail> = {
  'core-hr': {
    short: 'Employee records and a 360° page, contracts, HR decisions, batch salary adjustment, org chart, and onboarding and offboarding as task lists.',
    heroLead: 'Records, contracts, decisions and work history sit in one place; the 360° page shows each person’s timeline, history and charts within the viewer’s permissions. An approved hiring decision creates the onboarding task list; an approved resignation locks the account after the last working day.',
    process: [
      { title: 'Hiring decision', text: 'An approved hiring decision creates an onboarding task list from the built-in template (31 tasks). Each owner is notified; due dates follow the start date.' },
      { title: 'Contracts and changes', text: 'Contracts come from templates, are printed, sent for approval and e-signed. Transfers, appointments, salary changes, rewards and violations each have their own form.' },
      { title: 'Approval', text: 'Every form goes through an approval flow. Batch salary adjustment runs in four steps: prepare → review → approve → export.' },
      { title: 'Records updated, tasks close', text: 'Onboarding tasks close when the real record exists, for example an approved contract; progress shows on the decision. On leaving: 22 template tasks and an automatic account lock.' },
    ],
    capabilities: [
      'Employee records and 360° page: timeline, history, charts within data permissions',
      'Contracts: templates, printing, approval, e-signing, expiry reminders',
      'Transfers, appointments, salary changes, rewards, violations / KPI deductions',
      'Batch salary adjustment: prepare → review → approve → export',
      'Hiring, resignation and rehire decisions',
      'Onboarding with 31 template tasks, offboarding with 22',
      'Automatic account lock after the last working day of an approved resignation',
      'Org chart and HR reports',
    ],
    groups: [
      { title: 'Records and the 360° page', items: [
        'Employee list, search and filter by department and title',
        'Each person’s 360° page: timeline, change history and charts',
        'Viewers see only the data they are permitted to see',
        'Org chart by department',
        'Record and headcount-change reports, Excel export',
      ] },
      { title: 'Contracts and decisions', items: [
        'Employment contracts from the company’s templates, printed and sent for approval',
        'Contract e-signing on HROnline',
        'Reminders for contracts about to expire',
        'Hiring, transfer, appointment, resignation and rehire decisions',
        'Salary change forms; batch adjustment (for example at year end): prepare → review → approve → export',
        'Rewards, violations and KPI deduction forms',
      ] },
      { title: 'Onboarding', items: [
        'An approved hiring decision creates a task list from the built-in template: 31 onboarding tasks',
        'Owners are notified; each due date follows the start date',
        'Tasks close when the real record exists, for example an approved contract; progress shows on the decision',
        'A welcome page for the new joiner',
        'Comments and extension requests on each task',
        'Linked to training (course enrolment), documents, probation review, assets and the internal news feed',
      ] },
      { title: 'Offboarding', items: [
        'An approved resignation creates a task list from the template: 22 offboarding tasks',
        'Work handover and asset return',
        'Exit interview, visible to HR only',
        'A farewell page',
        'The account locks automatically after the last working day',
      ] },
    ],
    connections: [
      { k: 'recruitment', text: 'A hired candidate moves to a hiring decision; the approved decision opens the onboarding task list.' },
      { k: 'training', text: 'New joiners are enrolled in courses straight from the onboarding task list.' },
      { k: 'assets', text: 'Onboarding issues assets, offboarding returns them; both are tasks on the list.' },
      { k: 'payroll', text: 'Contracts, salary changes, rewards and violations feed payroll.' },
    ],
    agents: ['hr.contract', 'hr.lifecycle'],
    faq: [
      { q: 'Can everyone see everything on the 360° page?', a: 'No. The timeline, history and charts show only the data the viewer is permitted to see.' },
      { q: 'How is the onboarding task list built?', a: 'When a hiring decision is approved, HROnline creates a task list from the built-in template (31 onboarding tasks), notifies owners and sets due dates from the start date. Tasks close when the real record exists.' },
      { q: 'When is a leaver’s account locked?', a: 'Automatically, after the last working day of the approved resignation.' },
    ],
  },

  attendance: {
    short: 'GPS check-in on the phone with location check and photo, check-in on behalf of others, company WiFi, monthly timesheet, suspicious check-ins, meals, confirmation and period lock.',
    metaDescription: 'GPS check-in on the phone with location check and photo, check-in on behalf of others, company WiFi, time clocks, monthly timesheet, suspicious check-ins, leave, meals, period lock.',
    heroLead: 'Employees check in on their phone by GPS with a location check, a photo when the company asks for one, or over the company WiFi; managers can check in on behalf of others. The monthly timesheet combines punches, shifts, approved requests, holidays and overtime; employees confirm, HR locks the period and it moves on to payroll.',
    process: [
      { title: 'Record punches', text: 'GPS on the phone with location check and optional photo, company WiFi, check-in on behalf of others, or time clocks (depending on the device).' },
      { title: 'Build the timesheet', text: 'Punches are matched to shifts (night and cross-midnight shifts included), approved requests, holidays and annual leave; overtime in detail.' },
      { title: 'Review and confirm', text: 'HR reviews the list of suspicious check-ins; employees confirm their own timesheet.' },
      { title: 'Lock and pay', text: 'HR locks the period; the locked timesheet feeds payroll.' },
    ],
    capabilities: [
      'GPS check-in on the phone: location check, optional photo',
      'Biometric verification on the phone',
      'Check-in on behalf of others',
      'Check-in over the company WiFi',
      'Monthly timesheet, detailed overtime, suspicious check-ins',
      'Annual leave, holidays, meal registration',
      'Employee timesheet confirmation, period lock',
      setup('Time clocks (depending on the device)'),
    ],
    groups: [
      { title: 'Ways to check in', items: [
        'GPS on the phone, location checked against the work site',
        'Photo at check-in (the company turns it on or off)',
        'The phone’s built-in biometric verification',
        'Check-in on behalf of people who cannot check in themselves',
        'Check-in over the company WiFi',
        setup('Time clocks: connection depends on the model'),
      ] },
      { title: 'Timesheet', items: [
        'Monthly timesheet built from punches, shifts, approved requests and holidays',
        'Detailed overtime',
        'A list of suspicious check-ins for HR to review',
        'Night and cross-midnight shifts',
        'Employees confirm their own timesheet',
        'Period lock before payroll',
      ] },
      { title: 'Leave, holidays and meals', items: ['Annual leave per person', 'Holiday calendar', 'Meal registration'] },
    ],
    connections: [
      { k: 'shifts', text: 'Scheduled shifts are the basis for late arrival, early leave and overtime.' },
      { k: 'requests', text: 'Approved leave, timesheet corrections, overtime and business trips go into the timesheet.' },
      { k: 'payroll', text: 'The locked timesheet feeds payroll.' },
      { k: 'mobile', text: 'Employees check in, view and confirm their timesheet in the mobile app.' },
    ],
    agents: ['att.timesheet'],
    notes: [
      'HROnline has no face recognition. The app uses the phone’s built-in biometric verification and can ask for a photo at check-in.',
      'Time clock connection depends on the model; the implementation team checks the device before confirming scope.',
    ],
    faq: [
      { q: 'Does HROnline use face recognition?', a: 'No. The app uses the phone’s built-in biometric verification and can ask for a photo at check-in; the photo is stored with the punch for HR to check.' },
      { q: 'What is a suspicious check-in?', a: 'A punch the system flags for HR to review before the period is locked.' },
      { q: 'Can we use our existing time clocks?', a: 'Possibly, depending on the device. The connection depends on the model; the implementation team checks your device before confirming scope.' },
    ],
  },

  shifts: {
    short: 'Shift setup, scheduling, shift sign-up and approved shift swaps; night and cross-midnight shifts; the schedule is the basis for the timesheet.',
    heroLead: 'Set up shifts, schedule each team, let employees sign up for shifts and swap them through an approved request. Night and cross-midnight shifts are supported; the schedule is the basis the timesheet uses for late arrival, early leave and overtime.',
    process: [
      { title: 'Set up shifts', text: 'Office hours, rotating, night and cross-midnight shifts.' },
      { title: 'Schedule and sign up', text: 'Managers schedule shifts; employees sign up on their phone.' },
      { title: 'Approved swaps', text: 'Shift sign-up and swaps go through requests and approval.' },
      { title: 'Timesheet', text: 'The schedule is matched with punches for hours, late arrival, early leave and overtime.' },
    ],
    capabilities: ['Shift setup', 'Shift scheduling', 'Shift sign-up by employees', 'Shift swaps through approved requests', 'Night and cross-midnight shifts', 'Schedule as the basis for the timesheet'],
    groups: [
      { title: 'Shifts and schedules', items: ['Shift setup: office hours, rotating, night, cross-midnight', 'Scheduling by team and department', 'Shift schedule on the phone'] },
      { title: 'Sign-up and swaps', items: ['Shift sign-up by employees', 'Shift swaps through approved requests', 'Approved requests update the schedule and the timesheet'] },
    ],
    connections: [
      { k: 'attendance', text: 'The schedule is the basis for late arrival, early leave and overtime.' },
      { k: 'requests', text: 'Shift sign-up and swaps are request types that go through approval.' },
      { k: 'mobile', text: 'Employees view, sign up for and swap shifts on their phone.' },
    ],
    agents: ['att.roster'],
    faq: [
      { q: 'Are cross-midnight shifts supported?', a: 'Yes. HROnline supports night and cross-midnight shifts; how hours are assigned to days is set to the company’s rules during implementation.' },
      { q: 'Can employees swap shifts themselves?', a: 'They send a swap request; it goes through approval, and once approved the schedule and timesheet are updated.' },
    ],
  },

  requests: {
    short: 'Leave, timesheet corrections, overtime, business trips, salary advances, shift sign-up and swaps, statutory leave, deductions, resignation, vehicles, remote work, delegation and custom forms.',
    heroLead: 'Employees send requests on the web or their phone; each request follows the configured approval flow and notifies the right people. Approvers decide on the web, in the app or through an email link with a confirmation step. Approved requests flow into attendance and payroll.',
    process: [
      { title: 'Send', text: 'The employee picks a request type on the web or phone.' },
      { title: 'Approval flow', text: 'The request follows the approval flow the company configured.' },
      { title: 'Notify and decide', text: 'Approvers are notified and decide on the web, in the app or through an email link with a confirmation step.' },
      { title: 'Into attendance and payroll', text: 'Approved requests update attendance and payroll.' },
    ],
    capabilities: [
      'Leave, statutory leave',
      'Timesheet corrections, overtime, business trips, remote work',
      'Salary advances, deductions',
      'Shift sign-up, shift swaps',
      'Resignation, vehicle booking, delegation',
      'Custom requests built with the drag-and-drop form builder',
      'Approval on the web, in the app or through an email link with confirmation',
      'Approved requests flow into attendance and payroll',
    ],
    groups: [
      { title: 'Request types', items: ['Leave', 'Timesheet correction', 'Overtime', 'Business trip', 'Salary advance', 'Shift sign-up, shift swap', 'Statutory leave', 'Deduction', 'Resignation', 'Vehicle booking', 'Remote work', 'Delegation', 'Custom requests built on the company’s own forms'] },
      { title: 'Approval and outcome', items: ['Multi-level approval as configured', 'Notifications for approvers and requesters', 'Approval on the web, in the mobile app or through an email link with a confirmation step', 'Approved requests update attendance and payroll'] },
    ],
    connections: [
      { k: 'attendance', text: 'Approved leave, corrections, overtime and business trips go into the timesheet.' },
      { k: 'payroll', text: 'Approved advances, deductions and overtime feed payroll.' },
      { k: 'workflow', text: 'Each request type uses the approval flow the company designed.' },
      { k: 'nocode', text: 'Company-specific request types are built with the drag-and-drop form builder.' },
    ],
    agents: ['req.compose', 'req.approval'],
    faq: [
      { q: 'How do approvers decide without opening the app?', a: 'Through a link in the email; the link has a confirmation step before the decision is recorded.' },
      { q: 'What if we have our own request type?', a: 'HR builds the form with the drag-and-drop builder and attaches an approval flow to it.' },
      { q: 'Do approved requests need re-entering into the timesheet?', a: 'No. Approved requests update attendance and payroll.' },
    ],
  },

  payroll: {
    short: 'Configurable payroll tables and formulas, additions and deductions, allowances, piece-rate pay, unusual-pay alerts, approval, signing and payslips on the phone with confirmation.',
    heroLead: 'The company configures its payroll tables and formulas: additions, deductions, allowances, piece-rate pay. HROnline takes the locked timesheet, flags unusual pay lines, sends the payroll through approval and signing, then delivers payslips to employees’ phones for confirmation.',
    process: [
      { title: 'Inputs', text: 'Locked timesheet, contracts, salary change forms, advances, additions and deductions, output volumes.' },
      { title: 'Calculate by formula', text: 'Payroll tables and formulas configured by the company; unusual pay lines are flagged.' },
      { title: 'Approve and sign', text: 'The payroll goes through approval and signing.' },
      { title: 'Payslips', text: 'Payslips go to the phone; employees view and confirm them.' },
    ],
    capabilities: ['Configurable payroll tables and formulas', 'Additions, deductions, allowances', 'Piece-rate pay', 'Unusual-pay alerts', 'Payroll approval and signing', 'Payslips on the phone with confirmation'],
    groups: [
      { title: 'Configuration', items: ['Payroll tables shaped to the company', 'Configurable formulas', 'Additions and deductions', 'Allowances', 'Piece-rate pay'] },
      { title: 'Control', items: ['Alerts on unusual pay lines', 'Payroll approval', 'Payroll signing'] },
      { title: 'Employees', items: ['Payslips on the phone', 'Payslip confirmation by employees'] },
    ],
    connections: [
      { k: 'attendance', text: 'The locked timesheet feeds the pay period.' },
      { k: 'core-hr', text: 'Contracts and salary changes (batch adjustments included) set the current pay.' },
      { k: 'insurance-tax', text: 'Payroll is the basis for insurance and PIT deductions.' },
      { k: 'mobile', text: 'Payslips go to the app for employees to view and confirm.' },
    ],
    agents: ['pay.payroll', 'pay.payslip'],
    faq: [
      { q: 'Can payroll follow our own pay rules?', a: 'Yes. The company configures the payroll tables and formulas: time-based pay, piece-rate pay, allowances, additions and deductions.' },
      { q: 'How does HROnline flag unusual pay?', a: 'The system marks unusual pay lines so the payroll owner can review them before approval.' },
      { q: 'Where do employees see their payslip?', a: 'In the mobile app, where they view and confirm it.' },
    ],
  },

  'insurance-tax': {
    short: 'Social insurance: participants, increases and decreases, benefits, history, reports. PIT: tax profiles, dependants, returns, finalisation, payments, “My tax”. Export files for submission.',
    heroLead: 'Each change in contract, pay or employment becomes a list of insurance increases and decreases. PIT has tax profiles, dependants, returns, finalisation and a “My tax” page for employees. HROnline exports the files the company submits through its usual channel.',
    process: [
      { title: 'Changes', text: 'New contracts, pay changes, resignations and benefits are taken from the records.' },
      { title: 'Build the lists', text: 'Insurance increase and decrease lists; PIT returns and finalisation from payroll.' },
      { title: 'Approve', text: 'The owner checks and approves the lists.' },
      { title: 'Export for submission', text: 'Files are exported for submission through the company’s channel; reports and history are kept.' },
    ],
    capabilities: ['Social insurance participants, increases and decreases', 'Insurance benefits, history, reports', 'Tax profiles, dependants', 'PIT returns, finalisation, payment tracking', '“My tax” page for employees', 'Configurable taxable and exempt items', 'Export files for submission'],
    groups: [
      { title: 'Social insurance', items: ['Participant list', 'Increases and decreases', 'Insurance benefits', 'Participation history', 'Reports', 'Export files for submission'] },
      { title: 'Personal income tax', items: ['Tax overview', 'Employee tax profiles', 'Dependants', 'Tax returns', 'Finalisation', 'Payment tracking', 'Reports', '“My tax” page for employees', 'Configurable taxable and exempt items', 'Export files for submission'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Contracts, pay changes and resignations drive insurance increases and decreases.' },
      { k: 'payroll', text: 'Insurance and PIT are deducted on the payroll.' },
      { k: 'requests', text: 'Approved statutory leave is the basis for tracking insurance benefits.' },
    ],
    agents: ['ins.taxins'],
    notes: ['HROnline does not submit directly to the insurance or tax authorities; it exports files the company submits through its usual channel.'],
    faq: [
      { q: 'Does HROnline submit insurance and tax filings for us?', a: 'No. HROnline builds the lists and returns and exports the files; the company submits them through its usual channel.' },
      { q: 'Can employees see their own tax?', a: 'Yes, on the “My tax” page.' },
      { q: 'Who decides which items are taxable?', a: 'The company configures taxable and exempt items to its own rules.' },
    ],
  },

  recruitment: {
    short: 'Headcount plans, hiring requests with progress, campaigns, a candidate board, CV import, interviews, assessments, costs, a careers page and scheduled candidate email.',
    heroLead: 'From the headcount plan, a department sends a hiring request; once approved, candidates go into the list and the stage board, then interviews, assessments, the hiring decision and onboarding. The company has a public careers page and sends candidate email from templates, with scheduled sending.',
    process: [
      { title: 'Plan and request', text: 'Headcount plan; hiring requests with hired / needed progress and an overdue filter; requests go through approval.' },
      { title: 'Candidates', text: 'Campaigns, the public careers page, CV and Excel import; candidate list and board by stage.' },
      { title: 'Interview and assess', text: 'Interview schedule, assessment forms, candidate email from templates with scheduled sending.' },
      { title: 'Decide and onboard', text: 'The hiring decision opens the onboarding task list; recruitment costs and reports.' },
    ],
    capabilities: [
      'Headcount plans',
      'Hiring requests: hired / needed progress, overdue filter',
      'Recruitment campaigns',
      'Candidate list and stage board, CV and Excel import',
      'Interviews, assessments, costs, reports',
      'Public careers page',
      'Candidate email from templates, scheduled sending',
      setup('Posting to job boards (needs an account with that board)'),
    ],
    groups: [
      { title: 'Plans and requests', items: ['Headcount plans', 'Hiring requests with approval', 'Hired / needed progress on each request', 'Overdue request filter', 'Recruitment campaigns'] },
      { title: 'Candidate sources', items: ['The company’s public careers page', 'CV import and Excel import', setup('Posting to external job boards (needs an account with that board)')] },
      { title: 'Screening and interviews', items: ['Candidate list and stage board', 'Interview schedule', 'Candidate assessment forms', 'Candidate email from templates, scheduled sending'] },
      { title: 'Outcome', items: ['Hiring decision', 'Hand-over to onboarding', 'Recruitment costs', 'Recruitment reports'] },
    ],
    connections: [
      { k: 'core-hr', text: 'An approved hiring decision opens the onboarding task list for the new joiner.' },
      { k: 'workflow', text: 'Hiring requests go through approval.' },
      { k: 'training', text: 'New joiners are enrolled in courses from the onboarding task list.' },
    ],
    agents: ['rec.recruitment'],
    faq: [
      { q: 'Do we get our own careers page?', a: 'Yes. The company has a public careers page; candidates apply straight into HROnline.' },
      { q: 'Can we post to external job boards?', a: 'Yes, when the company has an account with that job board; this needs setup.' },
      { q: 'Can candidate email be scheduled?', a: 'Yes. Email uses the company’s templates and can be scheduled.' },
    ],
  },

  training: {
    short: 'Online and classroom courses, a content library, question bank and exams, a learner page, results, certificates and reports; new joiners enrolled from onboarding.',
    heroLead: 'Build courses from the content library, run online or classroom sessions and test with the question bank and exams. Learners have their own page; results, certificates and reports sit together. New joiners are enrolled straight from the onboarding task list.',
    pains: [
      { title: 'Nobody knows who actually completed training', text: 'Paper attendance sheets and hand-marked tests. When you need to show who passed, there is no data.' },
      { title: 'Test questions are scattered', text: 'Each trainer keeps their own set on their laptop; every class starts again from scratch.' },
      { title: 'New joiners learn by word of mouth', text: 'With every hire, managers explain the same things again because there is no standard onboarding course.' },
    ],
    process: [
      { title: 'Content', text: 'Content library and question bank.' },
      { title: 'Courses and classes', text: 'Online courses and classroom sessions; learner enrolment, new joiners from onboarding included.' },
      { title: 'Testing', text: 'Exams from the question bank; learners take them on the learner page.' },
      { title: 'Results', text: 'Results, certificates and training reports.' },
    ],
    capabilities: ['Online and classroom courses', 'Content library', 'Question bank and exams', 'Learner page', 'Results and certificates', 'Training reports', 'New joiners enrolled from onboarding'],
    groups: [
      { title: 'Courses', items: ['Courses', 'Content library', 'Online and classroom sessions'] },
      { title: 'Testing', items: ['Question bank', 'Exams', 'Results'] },
      { title: 'Learners and reports', items: ['Learner page', 'Certificates', 'Training reports', 'Enrolment of new joiners from the onboarding task list'] },
    ],
    connections: [
      { k: 'core-hr', text: 'New joiners are enrolled in courses from the onboarding task list.' },
      { k: 'performance', text: 'Completed courses form part of talent and succession records.' },
      { k: 'mobile', text: 'Learners study and take exams on their phone.' },
    ],
    agents: ['el.training'],
    faq: [
      { q: 'Can we run classroom sessions?', a: 'Yes. HROnline manages both online courses and classroom sessions.' },
      { q: 'Are new joiners enrolled in courses?', a: 'Yes. New joiners are enrolled straight from the onboarding task list.' },
    ],
  },

  performance: {
    name: 'KPI, OKR & talent',
    metaTitle: 'KPI, OKR, periodic review and talent software | HROnline',
    short: 'KPI plans and scorecards, periodic reviews with several raters, OKRs with progress; talent profiles, a 9-box grid, succession plans by position and development plans for the talent pool.',
    metaDescription: 'KPI plans and scorecards; periodic reviews with several raters; OKRs with progress; talent profiles, 9-box grid, succession plans by position, development plans.',
    heroLead: 'KPIs have plans, scorecards, criteria, templates and results; periodic reviews have several raters; OKRs run in cycles with objectives and progress. The talent area keeps talent profiles, a 9-box grid, approved nominations, succession plans by position, internal interviews and confidential notes with their own permissions. For people in the talent pool, HR sees the competency gap against the job requirements, builds a development plan and enrols them in courses.',
    process: [
      { title: 'Set goals', text: 'KPI plans from templates and criteria; OKR cycles with objectives.' },
      { title: 'Track', text: 'KPI scorecards and OKR progress are updated during the period.' },
      { title: 'Review', text: 'Periodic reviews with several raters.' },
      { title: 'Results and talent', text: 'KPI results; talent placed on the 9-box grid, approved nominations, succession plans by position and development plans for the talent pool.' },
    ],
    capabilities: ['KPI plans, scorecards, criteria, templates, results', 'Periodic reviews with several raters', 'OKR: cycles, objectives, progress', 'Talent profiles and talent identification', '9-box grid', 'Approved nominations, succession plans by position', 'Competency gaps, development plans and course enrolment for people in the talent pool', 'Talent pools, internal interviews', 'Confidential notes with separate permissions'],
    groups: [
      { title: 'KPI', items: ['KPI plans', 'KPI scorecards', 'Criteria and templates', 'KPI results'] },
      { title: 'Reviews and OKR', items: ['Periodic reviews with several raters', 'OKR cycles', 'Objectives and progress'] },
      { title: 'Internal talent', items: ['Talent profiles', 'Talent identification', '9-box grid', 'Approved nominations', 'Succession plans by position', 'Talent pools', 'Competency gaps, development plans and course enrolment for people in the talent pool', 'Internal interviews', 'Confidential notes with separate permissions'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Violation / KPI deduction forms and review results sit in the employee record.' },
      { k: 'training', text: 'Completed courses form part of the talent profile; courses in a development plan are enrolled through the Training module.' },
      { k: 'tasks', text: 'Completed work is input for the review.' },
    ],
    agents: ['kpi.scorecard', 'tal.succession'],
    shots: ['kpiScorecard', 'kpiOverview', 'okrMap', 'competency360'],
    faq: [
      { q: 'Can one employee have several raters?', a: 'Yes. Periodic reviews support several raters.' },
      { q: 'Can anyone read notes about talent?', a: 'No. Confidential notes have their own view permission, separate from access to the talent profile.' },
      { q: 'Do development plans apply to every employee?', a: 'No. Development plans are for people in the talent pool: HR sees the competency gap against the job requirements, enters the plan items and enrols them in courses.' },
      { q: 'Does HROnline impose a fixed review framework?', a: 'No. The company sets its own criteria, KPI templates and OKR cycles.' },
    ],
  },

  rewards: {
    shots: [],
    name: 'Rewards & violations',
    metaTitle: 'Rewards, violations and KPI deduction management | HROnline',
    short: 'Approved reward, violation and KPI deduction forms, kept on the 360° record and passed to payroll as additions and deductions.',
    metaDescription: 'Record rewards, violations and KPI deductions with approval on HROnline; keep them on the 360° record, pass them to payroll additions and deductions and post recognition to the news feed.',
    heroTitle: 'Rewards and violations with a form, an approval and a trail',
    heroLead: 'Rewards, violations and KPI deductions are recorded as forms, go through approval and stay on the employee’s timeline. Approved amounts move to payroll additions and deductions; recognition can be posted to the internal news feed.',
    pains: [
      { title: 'Recognition waits until year end', text: 'Good work in March is mentioned in December, when the person has forgotten it – or left.' },
      { title: 'Violations live in notebooks', text: 'Incident notes stay in each department; when it is time for a review or action, nobody has the full history.' },
      { title: 'Rewards and penalties re-typed into payroll', text: 'Decisions sit in one place and payroll in another; accounting re-enters them and people get missed.' },
    ],
    process: [
      { title: 'Create the form', text: 'A reward, violation or KPI deduction form for one person.' },
      { title: 'Approve', text: 'The form goes through approval.' },
      { title: 'Into the record', text: 'Approved forms show on the 360° timeline.' },
      { title: 'Payroll and news feed', text: 'Approved amounts move to payroll additions and deductions; recognition can be posted to the news feed.' },
    ],
    capabilities: ['Reward forms', 'Violation forms', 'KPI deduction forms', 'Approval through the flow', 'Kept on the 360° record', 'Passed to payroll additions and deductions'],
    groups: [
      { title: 'Forms', items: ['Rewards', 'Violations', 'KPI deductions', 'Approval through the flow'] },
      { title: 'Outcome', items: ['The 360° record timeline', 'Additions and deductions on payroll', 'Recognition posts on the internal news feed'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Approved forms sit in the employee record and 360° page.' },
      { k: 'payroll', text: 'Approved rewards and penalties are payroll additions and deductions.' },
      { k: 'comms', text: 'Recognition is posted to the internal news feed.' },
    ],
    agents: ['com.news'],
    faq: [
      { q: 'Do rewards go into payroll automatically?', a: 'The amount on an approved form moves to payroll additions and deductions, with no re-entry.' },
      { q: 'What is a KPI deduction form?', a: 'A form recording a KPI point deduction for a violation; it goes through approval and stays in the record.' },
    ],
  },

  workflow: {
    short: 'Design multi-level conditional approval flows, attach a flow to each form, approve on the web, in the app or through an email link with confirmation.',
    heroLead: 'One designer for multi-level conditional approval flows, used for requests, decisions, hiring requests, payroll and custom forms. Approvers are notified and decide on the web, in the app or through an email link with a confirmation step.',
    process: [
      { title: 'Design', text: 'Drag and drop approval levels and branching conditions.' },
      { title: 'Attach to forms', text: 'Each form or request type has its own flow.' },
      { title: 'Approve', text: 'Approvers are notified and decide on the web, in the app or through an email link with confirmation. A delegation request hands over approval while away.' },
      { title: 'Outcome', text: 'Approved forms update the module’s data; the approval history is kept.' },
    ],
    capabilities: ['Multi-level conditional approval design', 'A flow for each form', 'Approval on the web, in the app, through an email link with confirmation', 'Delegation requests', 'Automation rules and alerts', 'Approval history'],
    groups: [
      { title: 'Flow design', items: ['Multi-level approval', 'Branching conditions', 'A flow for each form and request type'] },
      { title: 'Running', items: ['Notifications for approvers', 'Approval on the web, in the mobile app or through an email link with a confirmation step', 'Delegation requests', 'Automation rules and alerts', 'Approval history'] },
    ],
    connections: [
      { k: 'requests', text: 'Every request type goes through its designed approval flow.' },
      { k: 'nocode', text: 'Custom forms get their own approval flow.' },
      { k: 'payroll', text: 'Payroll goes through approval and signing.' },
    ],
    agents: ['req.approval', 'sys.setup'],
    faq: [
      { q: 'Can a flow branch on conditions?', a: 'Yes. The designer supports several approval levels and conditions.' },
      { q: 'What if an approver is away?', a: 'The approver sends a delegation request to hand over approval for that period.' },
    ],
  },

  documents: {
    metaDescription: 'Manage incoming, outgoing and internal letters with a register; an HR document store with folders, permissions, versions, a recycle bin and dangerous-file checks on HROnline.',
    short: 'Incoming, outgoing and internal letters with a register; a document store with folders, permissions, versions, a recycle bin and dangerous-file checks.',
    heroLead: 'Incoming, outgoing and internal letters are logged in a register. The document store is split into folders with permissions; each edit is a version, deleted documents go to the recycle bin, and uploads are checked before they are stored.',
    pains: [
      { title: 'Three copies of the policy, which one is right?', text: 'Pay rules and workplace rules are emailed again and again; employees open an old copy and apply it.' },
      { title: 'Sensitive files anyone can open', text: 'The shared drive has no clear permissions; contracts and disciplinary decisions sit next to general documents.' },
      { title: 'Delete by mistake, lose it for good', text: 'One wrong delete in a shared folder and the documents are gone, with no earlier copy to restore.' },
    ],
    process: [
      { title: 'Receive', text: 'Incoming, outgoing and internal letters are logged; documents are uploaded into folders.' },
      { title: 'File check', text: 'Uploads are checked for dangerous files.' },
      { title: 'Permissions', text: 'Folders and documents have view and edit permissions.' },
      { title: 'Versions and restore', text: 'Each edit is a version; deleted documents go to the recycle bin and can be restored.' },
    ],
    capabilities: ['Incoming, outgoing, internal letters', 'Letter register', 'Document store by folder', 'Folder and document permissions', 'Document versions', 'Recycle bin', 'Dangerous-file checks'],
    groups: [
      { title: 'Letters', items: ['Incoming letters', 'Outgoing letters', 'Internal letters', 'Letter register'] },
      { title: 'Document store', items: ['Folders', 'Permissions', 'Versions', 'Recycle bin', 'Dangerous-file check on upload'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Documents for new joiners are a task on the onboarding list.' },
      { k: 'ai', text: 'Documents in the knowledge store are the source of the Internal Q&A assistant’s answers.' },
      { k: 'esign', text: 'Documents that need signing are sent for e-signature.' },
    ],
    agents: ['dms.knowledge'],
    faq: [
      { q: 'Can a deleted document be recovered?', a: 'Yes. Deleted documents go to the recycle bin and can be restored.' },
      { q: 'Can we see earlier versions?', a: 'Yes. Each edit is a version.' },
      { q: 'Are uploads checked?', a: 'Yes. Uploads are checked for dangerous files before they are stored.' },
    ],
  },

  esign: {
    name: 'E-signature – HROnline Sign',
    metaTitle: 'Electronic signature for contracts and online signing | HROnline',
    short: 'Send contracts and decisions for online signing: templates, signing order, image signatures, reports; signing with a digital certificate through a provider such as Viettel MySign needs a contract.',
    metaDescription: 'E-signature on HROnline: signing requests, templates, signing order, image signatures, reports. Signing with a digital certificate through a provider such as Viettel MySign needs a contract.',
    heroLead: 'Contracts generated from the record go to the right signers in order. Signers use an image signature on HROnline; companies with a contract with a digital certificate provider such as Viettel MySign can sign with a certificate. Reports show which request is waiting on whom.',
    process: [
      { title: 'Create the request', text: 'From a template or an existing document.' },
      { title: 'Signing order', text: 'Set the signers and their order.' },
      { title: 'Sign', text: 'An image signature, or a digital certificate through a provider when the company has a contract.' },
      { title: 'Report', text: 'Status report of signing requests.' },
    ],
    capabilities: ['Signing requests', 'Signing templates', 'Signing order', 'Image signatures', 'Signing reports', setup('Digital certificate signing through a provider such as Viettel MySign (needs a contract)')],
    groups: [
      { title: 'Signing', items: ['Signing requests', 'Signing templates', 'Signing order', 'Image signatures', 'Reports'] },
      { title: 'Digital certificates', items: [setup('Digital certificate signing through a provider such as Viettel MySign (needs a contract with the provider)')] },
    ],
    connections: [
      { k: 'core-hr', text: 'Employment contracts generated from the record are sent for e-signature.' },
      { k: 'documents', text: 'Documents in the store are sent for signing.' },
      { k: 'workflow', text: 'Signing is the step after approval in the flow.' },
    ],
    notes: ['Digital certificate signing needs a contract between the company and a certificate provider (for example Viettel MySign).'],
    faq: [
      { q: 'Does e-signing on HROnline need a digital certificate?', a: 'Not necessarily. HROnline has image signatures. Certificate signing is available when the company has a contract with a provider such as Viettel MySign.' },
      { q: 'Can documents be signed in order?', a: 'Yes. The company sets the signers and signing order for each request.' },
    ],
  },

  assets: {
    short: 'Asset list, issue, return, stock and reports; issued during onboarding, returned during offboarding.',
    heroLead: 'Every laptop, phone, uniform or access card is recorded with who received it and when. Issuing is a task on the onboarding list; on leaving, returning assets is a task on the offboarding list.',
    pains: [
      { title: 'People leave, assets do not come back', text: 'Laptops, SIM cards and uniforms are not returned because nobody has the full list of what was issued.' },
      { title: 'Issued without a trail', text: 'Equipment is handed out by word of mouth; when it breaks or goes missing, nobody knows who has it.' },
      { title: 'Nobody knows what is in stock', text: 'A new joiner starts soon and nobody knows whether there is a laptop to give them.' },
    ],
    process: [
      { title: 'Asset list', text: 'Record assets and stock.' },
      { title: 'Issue', text: 'Issue to employees, including from the onboarding task list.' },
      { title: 'Return', text: 'Return on transfer or resignation.' },
      { title: 'Report', text: 'Report on issued assets and stock.' },
    ],
    capabilities: ['Asset list', 'Issue', 'Return', 'Stock', 'Reports', 'Linked to onboarding and offboarding'],
    groups: [{ title: 'Assets', items: ['Asset list', 'Issue to employees', 'Return', 'Stock', 'Reports', 'Issued during onboarding, returned during offboarding'] }],
    connections: [
      { k: 'core-hr', text: 'Issuing is an onboarding task; returning is an offboarding task.' },
      { k: 'analytics', text: 'Reports on issued assets and stock.' },
    ],
    faq: [{ q: 'When someone leaves, who knows what to collect?', a: 'Returning assets is a task on the offboarding list, listing exactly what is issued to that person.' }],
  },

  tasks: {
    short: 'Tasks with assignee, manager and followers, subtasks, checklists, comments, extension requests and reminders; list, Kanban, calendar and Gantt with dependencies and milestones.',
    heroLead: 'Each task has an assignee, a manager, followers, subtasks and a checklist; people discuss in comments and request extensions on the task. View as a list, Kanban, calendar or Gantt with dependencies and milestones; the system warns when linked task dates overlap and lets you undo. A per-employee work report shows each person’s tasks and work volume.',
    process: [
      { title: 'Assign', text: 'Assignee, manager, followers, due date.' },
      { title: 'Break down', text: 'Subtasks and checklists.' },
      { title: 'Follow up', text: 'Comments, extension requests, reminders; the Gantt warns when linked task dates overlap.' },
      { title: 'See progress', text: 'List, Kanban, calendar, Gantt with dependencies and milestones; a work report per employee.' },
    ],
    capabilities: ['Assignee, manager, followers', 'Subtasks and checklists', 'Comments, extension requests, reminders', 'List, Kanban, calendar', 'Gantt with dependencies and milestones', 'Overlap warnings for linked tasks, undo', 'Work report per employee'],
    groups: [
      { title: 'Tasks', items: ['Assignee, manager, followers', 'Subtasks', 'Checklists', 'Comments', 'Extension requests', 'Reminders'] },
      { title: 'Views', items: ['List', 'Kanban', 'Calendar', 'Gantt with dependencies and milestones', 'Warning when linked task dates overlap', 'Undo'] },
      { title: 'Reports', items: ['Work report per employee: each person’s tasks and work volume'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Work handover is a task on the offboarding list.' },
      { k: 'calendar', text: 'Task due dates show on the calendar.' },
      { k: 'mobile', text: 'Employees view and update tasks on their phone.' },
    ],
    agents: ['wrk.hrtask'],
    faq: [
      { q: 'Is there a Gantt view?', a: 'Yes. The Gantt has dependencies and milestones; the system warns when linked task dates overlap.' },
      { q: 'What if I drag a task by mistake?', a: 'You can undo the last action.' },
    ],
  },

  'work-reports': {
    short: 'Work reports built from templates in the drag-and-drop form builder; managers read, comment and compare with the team’s tasks.',
    heroLead: 'Daily and weekly reports are built with HROnline’s drag-and-drop form builder and sent through a flow. Managers read them alongside the team’s task list, Kanban and Gantt; the Tasks and projects agent drafts the weekly report from the work itself.',
    process: [
      { title: 'Report template', text: 'HR or a manager builds the template with the drag-and-drop form builder.' },
      { title: 'Employees fill in', text: 'Employees fill in the report on the web or phone.' },
      { title: 'Send through the flow', text: 'The report goes to the manager through the flow attached to the form.' },
      { title: 'Read and comment', text: 'Managers read and comment, and compare with the team’s tasks.' },
    ],
    capabilities: ['Report templates built with the drag-and-drop form builder', 'Sent through the form’s flow', 'Filled in on the web and phone', 'Read alongside the team’s tasks', 'Draft weekly report from the Tasks and projects agent'],
    groups: [{ title: 'Work reports', items: ['Report templates built with the drag-and-drop form builder', 'A sending flow for each template', 'Filled in on the web and phone', 'Compared with the task list, Kanban and Gantt', 'Draft weekly report from tasks'] }],
    connections: [
      { k: 'tasks', text: 'The team’s tasks are the context for reading reports.' },
      { k: 'nocode', text: 'Report templates are built with the drag-and-drop form builder.' },
      { k: 'mobile', text: 'Employees fill in reports on their phone.' },
    ],
    agents: ['wrk.hrtask'],
    faq: [{ q: 'Who builds the report templates?', a: 'The company builds them with the drag-and-drop form builder and attaches a sending flow to each one.' }],
  },

  teams: {
    short: 'Internal chat inside the company’s system, on the web and phone; notifications alongside; access stops when the account is locked.',
    heroLead: 'Employees chat inside HROnline, on the web and phone, instead of in personal group chats. Notifications from every module arrive in one place; when someone leaves, the account locks automatically and access stops with it.',
    process: [
      { title: 'Chat', text: 'Chat between people and groups inside the system.' },
      { title: 'Notifications', text: 'Notifications from requests, tasks and the news feed.' },
      { title: 'Comments on tasks', text: 'Discussion about a task stays on the task.' },
      { title: 'Locked on leaving', text: 'The account locks after the last working day; access stops.' },
    ],
    capabilities: ['Internal chat', 'On the web and phone', 'Notifications', 'Comments on tasks', 'Access stops when the account is locked'],
    groups: [{ title: 'Conversations', items: ['Internal chat', 'Notifications', 'Comments on tasks and onboarding tasks', 'On the web and the mobile app'] }],
    connections: [
      { k: 'core-hr', text: 'A leaver’s account locks automatically after the last working day.' },
      { k: 'tasks', text: 'Comments are attached to tasks.' },
      { k: 'comms', text: 'The news feed and chat both live in HROnline.' },
    ],
    faq: [{ q: 'Can leavers still get into chat?', a: 'No. The account locks automatically after the last working day of the approved resignation.' }],
  },

  comms: {
    heroTitle: 'News that reaches shift workers too, and one place for the whole company to connect',
    short: 'Internal news feed with reactions, comments and polls, birthdays, announcements, digital business cards and a welcome page for new joiners.',
    metaDescription: 'Internal news feed on HROnline: posts with reactions, comments and polls; birthdays, announcements, chat, digital business cards and a welcome page for new joiners.',
    heroLead: 'Management and HR post to the internal news feed; employees react, comment and vote in polls, including shift workers who are not at a desk. Birthdays, new joiners and recognition have their own place; everyone has a digital business card.',
    pains: [
      { title: 'Factory and store staff miss the news', text: 'Email announcements reach only office staff; shift and field workers hear by word of mouth.' },
      { title: 'Opinions gathered on paper', text: 'Even asking staff to pick a date for an event means handing out slips and counting by hand.' },
      { title: 'Nobody knows the new joiner', text: 'Someone starts and other departments do not know who they are or what they do.' },
    ],
    process: [
      { title: 'Post', text: 'Posts, announcements and polls on the news feed.' },
      { title: 'Engage', text: 'Reactions, comments and polls on the web and phone.' },
      { title: 'Occasions', text: 'Birthdays, the welcome page for new joiners and the farewell page from onboarding and offboarding.' },
      { title: 'Connect', text: 'Chat, notifications and each person’s digital business card.' },
    ],
    capabilities: ['Internal news feed', 'Reactions, comments', 'Polls', 'Birthdays', 'Announcements and chat', 'Digital business cards', 'Welcome and farewell pages'],
    groups: [
      { title: 'News feed', items: ['Posts', 'Reactions', 'Comments', 'Polls'] },
      { title: 'Engagement', items: ['Birthdays', 'Welcome page for new joiners', 'Farewell page', 'Digital business cards', 'Announcements', 'Chat'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Onboarding has a welcome page, offboarding a farewell page.' },
      { k: 'rewards', text: 'Approved rewards can be posted as recognition.' },
      { k: 'mobile', text: 'The news feed and chat work on the phone.' },
    ],
    agents: ['com.news'],
    faq: [
      { q: 'Can we run polls on the news feed?', a: 'Yes. A post can include a poll; employees vote on the web or phone.' },
      { q: 'What is the digital business card?', a: 'Each employee has a digital business card filled from their work details in the record, ready to share.' },
    ],
  },

  calendar: {
    shots: ['calendar'],
    name: 'Calendar & events',
    metaTitle: 'Meetings, events and a shared work calendar | HROnline',
    short: 'Company meetings and events, a task calendar and meeting room and vehicle booking, on the web and phone; Google Calendar link needs setup.',
    metaDescription: 'Meetings and events on HROnline: a shared company calendar, tasks by due date, meeting room and vehicle booking with weekly views per room and vehicle.',
    heroTitle: 'One calendar for meetings, events and tasks',
    heroLead: 'Company meetings and events sit on one shared calendar, on the web and phone. When creating an event you pick a meeting room or vehicle; rooms and vehicles are set up in the catalogue first, and each room and vehicle has its own weekly view. Tasks with due dates show in the calendar view; companies can link Google Calendar once it is set up.',
    pains: [
      { title: 'Meeting booked, key people away', text: 'With no shared calendar, meetings land on days key staff have already taken off.' },
      { title: 'Events announced in group chats', text: 'Event details get lost in messages; on the day people ask again for the time and place.' },
      { title: 'Calendars everywhere', text: 'Meetings in email, task deadlines in spreadsheets, events in group chats.' },
    ],
    process: [
      { title: 'Create', text: 'Meetings and events; pick a meeting room or vehicle from the catalogue.' },
      { title: 'Invite and notify', text: 'Attendees are notified.' },
      { title: 'Shared view', text: 'Calendar on the web and phone; weekly views per meeting room and per vehicle; tasks with due dates in calendar view.' },
      { title: 'Sync', text: 'Google Calendar link when the company sets it up.' },
    ],
    capabilities: ['Meetings and events', 'Meeting room and vehicle booking when creating an event', 'Weekly views per room and per vehicle', 'Attendee notifications', 'Calendar on the web and phone', 'Tasks in calendar view', setup('Google Calendar link')],
    groups: [
      { title: 'Calendar', items: ['Meetings', 'Events', 'Notifications', 'On the web and phone', 'Tasks in calendar view', setup('Google Calendar link')] },
      { title: 'Rooms and vehicles', items: ['Catalogue of meeting rooms and vehicles', 'Pick a room or vehicle when creating an event', 'Weekly view per room', 'Weekly view per vehicle'] },
    ],
    connections: [
      { k: 'tasks', text: 'Tasks with due dates can be viewed as a calendar.' },
      { k: 'comms', text: 'Events are announced on the news feed.' },
      { k: 'mobile', text: 'The calendar is available on the phone.' },
    ],
    faq: [
      { q: 'Can I book meeting rooms and vehicles?', a: 'Yes. Rooms and vehicles are set up in the catalogue; when creating an event you pick a room or vehicle, and the weekly view per room and per vehicle shows when each is booked.' },
      { q: 'Does it sync with Google Calendar?', a: 'Google Calendar can be linked; this needs setup on the company’s side.' },
    ],
  },

  analytics: {
    short: 'Reports for each module, click a chart to open the detail, self-designed dashboards and Excel export – within each viewer’s permissions.',
    heroLead: 'Each module has its own reports; click a chart to open the data behind it. Users design their own dashboards from the data they may see and export to Excel when needed.',
    process: [
      { title: 'Module data', text: 'Reports read directly from each module’s data.' },
      { title: 'Built-in reports', text: 'Reports for each module.' },
      { title: 'Self-designed dashboards', text: 'Users build dashboards; click a chart to open the detail.' },
      { title: 'Export', text: 'Excel export within permissions.' },
    ],
    capabilities: ['Reports for each module', 'Click a chart to open the detail', 'Self-designed dashboards', 'Excel export', 'Within each viewer’s permissions'],
    groups: [{ title: 'Reports', items: ['Reports for each module', 'Click a chart to open the detail', 'Self-designed dashboards', 'Excel export', 'Shown within the viewer’s data permissions'] }],
    connections: [
      { k: 'payroll', text: 'Pay reports read from payroll.' },
      { k: 'attendance', text: 'Attendance reports read from the timesheet.' },
      { k: 'recruitment', text: 'Recruitment reports read from requests and candidates.' },
    ],
    agents: ['rpt.executive'],
    faq: [
      { q: 'Can we build our own dashboards?', a: 'Yes. HROnline has a dashboard designer built into the system; click a chart to open the detail.' },
      { q: 'Can managers see other departments’ figures?', a: 'Only if permitted. Reports and dashboards follow the viewer’s data permissions.' },
    ],
  },

  nocode: {
    short: 'Drag-and-drop forms with dependent pick lists, a flow for each form, automation rules, alerts and multi-level conditional approval design.',
    heroLead: 'When the company has its own form – an advance request, a uniform order, an improvement idea – HR builds it by drag and drop, attaches a multi-level conditional approval flow and sets automation rules and alerts. No programming needed.',
    process: [
      { title: 'Build the form', text: 'Drag and drop fields; pick lists depend on each other.' },
      { title: 'Attach a flow', text: 'Each form has a multi-level conditional approval flow.' },
      { title: 'Automate', text: 'Automation rules and alerts.' },
      { title: 'Data', text: 'Submissions live in the system, go into reports and export to Excel like other modules.' },
    ],
    capabilities: ['Drag-and-drop forms', 'Dependent pick lists', 'A flow for each form', 'Automation rules', 'Alerts', 'Multi-level conditional approval design'],
    groups: [
      { title: 'Forms', items: ['Drag-and-drop fields', 'Dependent pick lists'] },
      { title: 'Flows and automation', items: ['A flow for each form', 'Multi-level conditional approval design', 'Automation rules', 'Alerts'] },
    ],
    connections: [
      { k: 'workflow', text: 'Forms use the approval flow designer.' },
      { k: 'requests', text: 'A custom form is a request type.' },
      { k: 'analytics', text: 'Form data goes into reports and dashboards.' },
    ],
    agents: ['sys.setup'],
    faq: [{ q: 'Can HR build forms on their own?', a: 'Yes. Drag-and-drop forms, dependent pick lists, flows and automation rules are all configured by the company.' }],
  },

  mobile: {
    short: 'Mobile app and phone web: check-in, requests, approvals, payslips, calendar, tasks, news feed and chat; in Vietnamese, English, Japanese, Chinese and Khmer.',
    metaDescription: 'HROnline app: GPS check-in, requests, approvals, payslips, calendar, tasks, news feed, chat; QR sign-in; Vietnamese, English, Japanese, Chinese and Khmer.',
    heroLead: 'Employees check in, send requests and see payslips, the calendar, tasks, the news feed and chat; managers approve requests on site. The app comes in Vietnamese, English, Japanese, Chinese and Khmer, uses the phone’s biometric verification and allows web sign-in by QR.',
    process: [
      { title: 'Sign in', text: 'Mobile app or phone web; scan a QR code from the phone to sign in on the web.' },
      { title: 'Self-service', text: 'Check in, send requests, see payslips, the calendar and tasks.' },
      { title: 'Approve', text: 'Managers approve requests on the phone.' },
      { title: 'Connect', text: 'News feed, chat, notifications.' },
    ],
    capabilities: ['GPS check-in', 'Send and approve requests', 'Payslips with confirmation', 'Calendar and tasks', 'News feed and chat', 'Vietnamese, English, Japanese, Chinese, Khmer', 'Web sign-in by QR from the phone'],
    groups: [
      { title: 'Employees', items: ['GPS check-in, optional photo', 'Requests', 'Payslips with confirmation', 'Calendar', 'Tasks', 'News feed', 'Chat'] },
      { title: 'Managers', items: ['Request approval', 'Team tasks'] },
      { title: 'Languages and sign-in', items: ['Vietnamese, English, Japanese, Chinese, Khmer', 'Biometric verification on the phone', 'Sign in with a one-time code by email or a Google account', setup('Sign in with a Microsoft account'), 'QR scan to sign in on the web', 'Use the app or the phone web'] },
    ],
    connections: [
      { k: 'attendance', text: 'GPS check-in and timesheet confirmation on the phone.' },
      { k: 'requests', text: 'Send and approve requests on the phone.' },
      { k: 'payroll', text: 'Payslips go to the phone for confirmation.' },
    ],
    agents: ['kb.assistant', 'pay.payslip', 'req.compose'],
    faq: [
      { q: 'Which languages does the app support?', a: 'Vietnamese, English, Japanese, Chinese and Khmer.' },
      { q: 'Do we need to install an app?', a: 'You can use the mobile app or the web on the phone.' },
      { q: 'What is QR sign-in?', a: 'Users scan the QR code on the web screen with their signed-in phone to open the web without typing a password.' },
    ],
  },

  ai: {
    short: '20 AI Agents in 5 business groups read data within permissions and propose, people decide; the Internal Q&A assistant answers from the company’s documents.',
    metaDescription: '20 HROnline AI Agents: timesheet check, payroll check, payslip explainer, approvals, contracts, recruitment, training, reports. The agent proposes, people decide.',
    heroLead: 'HROnline has 20 AI Agents in 5 business groups. Each agent reads data within the user’s permissions, checks and proposes with a link back to the source record; the system calculates, AI only explains. No agent approves forms, pays salaries, ends employment or changes official figures by itself.',
    process: [
      { title: 'Read within permissions', text: 'The agent sees only what the asking account may see.' },
      { title: 'Check', text: 'It reads the system’s existing results, alerts and rules; calculations still run on HROnline’s formulas.' },
      { title: 'People decide', text: 'Each proposal links to the source record; the owner reviews, edits, accepts or dismisses it.' },
      { title: 'Log', text: 'Proposals and decisions are logged.' },
    ],
    capabilities: [
      '20 AI Agents in 5 business groups',
      'Reads data within the user’s permissions',
      'Every proposal links to its source record and is logged',
      'On or off per company; off by default',
      'ID and bank account numbers masked before anything goes to the AI service',
      setup('Internal Q&A assistant (needs an AI key or company-specific setup)'),
    ],
    groups: [
      { title: 'AI Agents by group', items: ['Attendance and payroll: Timesheet check, Pre-close payroll check, Payslip explainer, Shift rostering, Tax and insurance', 'Employees and requests: Internal Q&A assistant, Request by message, Approval assistant, Contracts and records, Joiners and leavers', 'Recruitment and development: Recruitment, Training, KPI, OKR and reviews, Talent and succession', 'Work and documents: Tasks and projects, Letters and documents, Internal communications', 'Management and system operations: Executive reports, Setup and implementation, Security monitoring'] },
      { title: 'Internal Q&A assistant', items: [setup('Answers employee questions from the company’s document store, with the source document; needs an AI key or a configuration for each company'), 'Uses only documents the asker may see', 'Says it does not know when there is no data, and hands over to HR'] },
      { title: 'Principles', items: ['The agent proposes, a person decides', 'The system calculates, AI only explains', 'Within the user’s permissions', 'Every proposal links to its source record and is logged', 'On or off per company; off by default', 'ID and bank account numbers masked before anything goes to the AI service'] },
    ],
    connections: [
      { k: 'payroll', text: 'Pre-close payroll check and Payslip explainer read payroll results; they do not recalculate.' },
      { k: 'attendance', text: 'Timesheet check reads punches, shifts, requests and suspicious check-ins.' },
      { k: 'documents', text: 'The Internal Q&A assistant answers from the permissioned document store.' },
      { k: 'analytics', text: 'Executive reports answer with the reports the asker may see.' },
    ],
    agents: ['att.timesheet', 'pay.payroll', 'pay.payslip', 'att.roster', 'ins.taxins', 'kb.assistant', 'req.compose', 'req.approval', 'hr.contract', 'hr.lifecycle',
      'rec.recruitment', 'el.training', 'kpi.scorecard', 'tal.succession', 'wrk.hrtask', 'dms.knowledge', 'com.news', 'rpt.executive', 'sys.setup', 'sys.security'],
    notes: ['The Internal Q&A assistant needs an AI key or a configuration for each company.'],
    faq: [
      { q: 'Do AI Agents approve requests or change pay?', a: 'No. No agent approves or rejects forms, pays salaries, ends employment, rejects candidates or changes attendance or pay figures by itself.' },
      { q: 'Does AI calculate pay?', a: 'No. Pay, attendance and tax run on the system’s formulas; AI only explains.' },
      { q: 'Is sensitive data sent to the AI service?', a: 'ID and bank account numbers are masked before anything goes to the AI service. Agents are turned on or off per company and are off by default.' },
      { q: 'What does the Internal Q&A assistant need?', a: 'An AI key or a configuration for each company, and documents added to the permissioned knowledge store.' },
    ],
  },
};
