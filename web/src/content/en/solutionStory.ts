import type { SolutionKey } from '../../i18n/routes';
import type { SolutionStory } from '../types';

/** Module pages v3 (English). Same shape as content/vi/solutionStory.ts. Module-level capability only. */
export const solutionStory: Record<SolutionKey, SolutionStory> = {
  'core-hr': {
    short: 'Employee records, contracts, HR decisions and the org structure in one source of data for every other module.',
    metaDescription: 'Manage employee records, labour contracts, approved transfer, promotion and termination decisions, and the org chart in one source of data on HROnline.',
    heroTitle: 'One correct, complete employee record – from first day to last',
    heroLead: 'Personal data, contracts, decisions and employment history live in one place. Attendance, payroll, insurance and reviews all read from this record, so a change is entered once.',
    pains: [
      { title: 'Every team keeps its own copy', text: 'HR has a spreadsheet, finance has a payroll list, managers have their own contacts. When the board or an inspector asks, three sources give three numbers.' },
      { title: 'Contracts expire unnoticed', text: 'Fixed-term contracts, probation and annexes are tracked from memory. If someone keeps working after expiry, the contract can become indefinite-term under Article 20 of the 2019 Labour Code.' },
      { title: 'Decisions signed, records unchanged', text: 'A transfer or pay rise takes effect on the 1st but the record is updated on the 20th, so the wrong manager approves requests and the wrong salary is paid.' },
    ],
  },

  attendance: {
    short: 'Clock in on the mobile app, a time clock or office Wi-Fi; the timesheet is built from shifts, punches and approved requests.',
    metaDescription: 'Mobile clock-in with location, time-clock integration, timesheets built from shifts and approved requests, and period close for payroll on HROnline.',
    heroTitle: 'A timesheet built from source data, not from three spreadsheets',
    heroLead: 'Punches from phones or time clocks, published shifts and approved leave and overtime meet in one timesheet. HR clears the exceptions, closes the period once and hands it straight to payroll.',
    pains: [
      { title: 'Checking timesheets by hand every month', text: 'Time-clock data, paper leave forms and rosters sit in three places. Each period HR spends days reconciling, and one wrong cell means a wrong payslip.' },
      { title: 'Buddy punching and wrong locations', text: 'Staff in stores, on sites or in the field have no time clock; clocking in by text message cannot be verified.' },
      { title: 'Disputes over hours', text: 'Employees cannot see their own attendance until payday. Every complaint means digging through the raw data again.' },
    ],
  },

  shifts: {
    short: 'Define shifts, roster by week or month, publish to employees, approve swaps and get warned before hours are exceeded.',
    metaDescription: 'Define shifts, split and night shifts; build weekly or monthly rosters, publish them, approve swaps and get warnings on excessive hours on HROnline.',
    heroTitle: 'Roster a whole chain without double-booking, gaps or excess hours',
    heroLead: 'Managers roster to each location’s needs, publish to employees’ phones and approve swap requests. The published roster is the standard the timesheet uses for lateness, early leave and overtime.',
    pains: [
      { title: 'Rosters shared as photos in group chats', text: 'Store managers roster on paper or in Excel and post a photo. Staff swap among themselves without the manager knowing, and attendance stops matching.' },
      { title: 'Night and split shifts miscounted', text: 'Shifts that cross midnight, split shifts and 12-hour shifts tangle spreadsheet formulas and miscount night and overtime hours.' },
      { title: 'Excess hours with no warning', text: 'In peak season one person is rostered on long shifts back to back. The business only finds out when overtime passes the limits in Article 107 of the 2019 Labour Code.' },
    ],
  },

  requests: {
    short: 'Leave, overtime, business travel and attendance corrections sent from a phone, checked on creation and fed to the timesheet once approved.',
    metaDescription: 'Online leave, overtime, travel and attendance-correction requests: balance checks on creation, mobile approval by workflow, automatic timesheet updates on HROnline.',
    heroTitle: 'Requests sent from a phone, approved by the right person, applied to the timesheet',
    heroLead: 'Employees create a request in a few taps and the system checks leave balance and rules as they type. The request follows your approval workflow; once approved, the timesheet and leave balance update without HR re-entering anything.',
    pains: [
      { title: 'Requests detour through chat and email', text: 'Leave is requested by text and approved with an emoji. There is no history, nobody knows who it is waiting for, and at month-end HR chases confirmations.' },
      { title: 'Nobody knows the leave balance', text: 'Employees ask HR, HR opens a spreadsheet. A request over the balance is only noticed after the leave is taken.' },
      { title: 'Overtime without prior approval', text: 'Overtime is declared after the fact with no approver, leading to payroll disputes and weak control of overtime limits.' },
    ],
  },

  payroll: {
    short: 'Payroll built on your pay structure, from closed attendance, with social insurance and PIT deductions; approved close and e-payslips.',
    metaDescription: 'Automatic payroll from closed attendance, allowances and one-off items; social insurance and PIT deductions; approved payroll close and electronic payslips on HROnline.',
    heroTitle: 'A pay run from closed attendance to payslip, with approval at each step',
    heroLead: 'You define the pay structure: base pay, allowances, piece rates, bonuses, deductions. HROnline takes closed attendance, applies insurance and tax parameters by effective date, lets finance review and management approve, then sends each person a payslip.',
    pains: [
      { title: 'One wrong formula, a wrong payroll', text: 'The payroll spreadsheet passes through several hands; formulas shift or get overwritten. Errors surface only when an employee questions a payslip.' },
      { title: 'The law changes, the file does not', text: 'Regional minimum wages, insurance contributions and family deductions change with new regulations. The old formula keeps running until an inspection finds it.' },
      { title: 'Salaries leak', text: 'Payroll is emailed around and printed for signature. Anyone can forward it; nobody knows who has seen it.' },
    ],
  },

  'insurance-tax': {
    short: 'Track social insurance participation, prepare registrations and adjustments, manage dependants, PIT withholding and year-end finalisation.',
    metaDescription: 'Manage social, health and unemployment insurance and PIT from HR data and closed payroll: registrations, dependants, withholding and annual finalisation on HROnline.',
    heroTitle: 'Insurance and PIT based on the same records and closed payroll',
    heroLead: 'Every contract, salary or termination change becomes a list of registrations, de-registrations and adjustments. PIT is withheld from the closed payroll and gathered for filing and the annual finalisation.',
    pains: [
      { title: 'Leavers not de-registered', text: 'People who have left stay on the contribution list for a month or two; the company overpays and has to claim it back.' },
      { title: 'Contributions do not match payroll', text: 'The insured salary is updated by hand and drifts from the new contract; it is only noticed at reconciliation with the insurance agency.' },
      { title: 'Tax finalisation piles up in March', text: 'Dependants, monthly income and tax withheld are scattered. At finalisation time HR rebuilds the whole year from payroll files.' },
    ],
  },

  recruitment: {
    short: 'From headcount request, job posting, screening and interviews to the offer and turning the candidate into an employee record.',
    metaDescription: 'Recruitment management: approved headcount requests, job postings, screening, interview scheduling, candidate scorecards, offers and conversion to employee on HROnline.',
    heroTitle: 'From headcount request to first day on one flow of data',
    heroLead: 'Departments request headcount, leaders approve, HR posts the job and collects applications in one place. Interviews, scorecards and offers stay with the candidate; on hire, the data becomes the employee record.',
    pains: [
      { title: 'Candidates live in inboxes', text: 'CVs come from many channels and sit in email and personal drives. Good candidates are missed; returning applicants go unrecognised.' },
      { title: 'Interviews scheduled by phone', text: 'HR calls each person to agree a time with the panel; managers forget, candidates wait, paper scorecards go missing.' },
      { title: 'Retyping data on day one', text: 'The information was there at application, but on the first day HR retypes it into the employee record and contract.' },
    ],
  },

  training: {
    short: 'Training plans, online and classroom courses, assignment by job title, tests, certificates and completion reports.',
    metaDescription: 'Internal training management: plans, online and classroom courses, assignment by job title, tests, certificates and completion reports by department on HROnline.',
    heroTitle: 'Internal training with a plan, a test and a completion report',
    heroLead: 'Plan training for the year, assign courses to the right job titles, let employees learn on their phones and test at the end. Managers see who has finished and whose mandatory certificates are about to expire.',
    pains: [
      { title: 'No proof of who was trained', text: 'Paper attendance sheets and hand-marked tests. At an audit or a review, nobody can show who passed.' },
      { title: 'Mandatory certificates expire', text: 'Safety training and trade certificates have expiry dates; the business finds out when the inspectors arrive.' },
      { title: 'New hires learn by word of mouth', text: 'With every hiring wave, managers explain the same basics again because there is no standard onboarding course.' },
    ],
  },

  performance: {
    short: 'KPIs and goals by period, self-review, manager review, calibration, with results feeding bonuses and training.',
    metaDescription: 'Performance management with KPIs and goals: set targets, update results, self and manager reviews, calibration, and results that feed bonuses and training on HROnline.',
    heroTitle: 'Reviews backed by data – from company goals to each person’s result',
    heroLead: 'Goals are set per period and results updated during it, not only at year end. Employees self-assess, managers score and comment, a panel calibrates; approved results flow on to bonuses and development plans.',
    pains: [
      { title: 'Reviews remembered at year end', text: 'Review forms go round by email, each department in its own format. Managers score by impression because there is no data from the period.' },
      { title: 'Goals not linked to strategy', text: 'Individual KPIs are set in isolation; nobody can see how company and department goals cascade down.' },
      { title: 'Results that go nowhere', text: 'Scores sit in a file and never reach bonuses, raises or training, so employees see reviews as a formality.' },
    ],
  },

  rewards: {
    short: 'Peer recognition, approved reward proposals, reward budgets and cash rewards moved into the pay run.',
    metaDescription: 'Employee recognition and rewards: public thank-yous, approved reward proposals, reward budgets and cash rewards moved into payroll on HROnline.',
    heroTitle: 'Timely recognition, transparent rewards, budgets kept',
    heroLead: 'Colleagues send recognition the moment good work happens; managers propose rewards with a reason, which go through approval and draw on a budget. Approved cash rewards go into the pay run rather than a list emailed to finance.',
    pains: [
      { title: 'Rewards saved for year end', text: 'Good work in March is mentioned in December, when the person has forgotten – or left.' },
      { title: 'No idea how much was spent', text: 'Each department rewards in its own way with no shared budget; finance adds it up at year end.' },
      { title: 'Reward lists retyped into payroll', text: 'Reward decisions sit in one place and payroll in another; finance retypes them and people get missed.' },
    ],
  },

  workflow: {
    short: 'One approval engine for requests, decisions, recruitment and payroll: approvers, order, conditions, delegation and reminders.',
    metaDescription: 'Design shared approval workflows: approvers by job title and department, conditions on request values, multi-level approval, delegation and reminders on HROnline.',
    heroTitle: 'Every request reaches the right approver, in the right order, on time',
    heroLead: 'One set of approval workflows serves every module: leave, overtime, HR decisions, headcount requests, payroll. Approvers are resolved by job title and department, so when people change roles the workflow does not need editing.',
    pains: [
      { title: 'Chasing managers for signatures', text: 'Paper forms wait on a desk while the approver travels; nobody knows where a request is stuck.' },
      { title: 'Workflows tied to people', text: 'Workflows name specific people; when a manager leaves, requests pile up and must be rerouted by hand.' },
      { title: 'No approval trail', text: 'Approvals happen by chat or word of mouth; in a dispute nobody can prove who agreed, or when.' },
    ],
  },

  documents: {
    short: 'A permissioned, versioned library for HR documents: policies, procedures, internal notices and forms for employees.',
    metaDescription: 'Document and internal notice management: permissioned folders, versions, approved publication of policies, read confirmations and HR document search on HROnline.',
    heroTitle: 'Policies, procedures and forms in one place – the right people, the right version',
    heroLead: 'HR documents are kept in permissioned folders and every edit is a version. Published documents can require employees to confirm they have read them, so you know a new policy reached the right people.',
    pains: [
      { title: 'Three copies of a policy, which one is current?', text: 'Pay policies and work rules are emailed several times; employees open an old version and apply it.' },
      { title: 'Sensitive files open to everyone', text: 'Shared drives have unclear permissions; contracts and disciplinary decisions sit next to general documents.' },
      { title: 'No proof of communication', text: 'In a dispute the company cannot show employees were told about the work rules or a new policy.' },
    ],
  },

  esign: {
    short: 'Sign contracts and HR decisions online: signing order, signature placement, reminders, and the signed copy stored with its log.',
    metaDescription: 'Sign labour contracts and HR documents online: signing order, reminders, signed copies and signing logs on HROnline, in line with the Law on Electronic Transactions.',
    heroTitle: 'Sign contracts and HR documents without printing or couriers',
    heroLead: 'Contracts generated from the record go to the right signers in order. Employees sign on their phone, the company signs with its digital signature; the signed copy and log are stored with the employee record.',
    pains: [
      { title: 'Print – sign – scan – send', text: 'Each contract is printed in several copies, sent to a branch, signed and sent back. Remote staff can work a month before their contract is fully signed.' },
      { title: 'Where is the contract?', text: 'The paper copy is on someone’s desk; HR calls around to find it.' },
      { title: 'Signed copies go missing', text: 'Originals are in a filing cabinet; finding one for a check takes half a day.' },
    ],
  },

  assets: {
    short: 'Asset register, issue to employees with confirmed handover, recovery on exit and periodic stock-takes.',
    metaDescription: 'Asset and equipment management for employees: confirmed handover records, recovery on exit, stock-takes and asset reports by department on HROnline.',
    heroTitle: 'Everything issued is returned – especially when someone leaves',
    heroLead: 'Every laptop, phone, uniform or access card is recorded: to whom and when. When a termination decision is made, the list of items to recover is ready for the person in charge.',
    pains: [
      { title: 'People leave, equipment does not come back', text: 'Laptops, SIM cards and uniforms are not recovered because nobody has a full list of what was issued.' },
      { title: 'Handover without confirmation', text: 'Equipment is handed over verbally; when it breaks or goes missing, responsibility is unclear.' },
      { title: 'Stock-takes take a week', text: 'Walking every office with an outdated spreadsheet.' },
    ],
  },

  tasks: {
    short: 'Assign work with a clear owner and deadline; track progress by project and team; hand over open work when people leave or move.',
    metaDescription: 'Task and project management: clear owners and deadlines, progress tracking, reminders, handover of open work on exit and workload reports on HROnline.',
    heroTitle: 'Clear owners, clear deadlines – and you can see who is overloaded',
    heroLead: 'Work is assigned with an owner, collaborators and a due date. Managers see progress by project and team; when someone leaves, their open work is handed over instead of disappearing.',
    pains: [
      { title: 'Work assigned in group chats', text: 'Tasks are given in a message and scroll away within hours; at the deadline someone asks who was doing it.' },
      { title: 'No view of who is overloaded', text: 'Strong performers keep getting more while others wait; managers lack a picture of workload.' },
      { title: 'Leavers take open work with them', text: 'When someone leaves, nobody knows what they were holding.' },
    ],
  },

  'work-reports': {
    short: 'Daily and weekly reports on a template: done, planned, blockers; manager comments and department roll-ups.',
    metaDescription: 'Daily and weekly work reports on a template: done, planned, blockers; suggestions from completed tasks, manager comments and roll-ups on HROnline.',
    heroTitle: 'Daily and weekly reports in minutes – built from real work',
    heroLead: 'Employees fill a shared template with completed tasks suggested for them. Managers read, comment and see the whole team’s roll-up instead of dozens of emails.',
    pains: [
      { title: 'Email reports nobody reads in full', text: 'Each person uses a different format; managers get dozens of emails a week and miss important blockers.' },
      { title: 'Retyping what was done', text: 'Employees spend time recalling and retyping work already recorded elsewhere.' },
      { title: 'No roll-up', text: 'To see what the team is stuck on, a manager reads every report.' },
    ],
  },

  teams: {
    short: 'Work conversations inside the company system: department groups and discussion attached to requests and tasks.',
    metaDescription: 'Internal chat inside your company system: department groups, discussion attached to requests and tasks, and access removed when employees leave on HROnline.',
    heroTitle: 'Work conversations in the company’s system, not on personal apps',
    heroLead: 'Chat groups follow departments; discussion about a request, a record or a task sits on that item. When someone leaves, their access ends with their account.',
    pains: [
      { title: 'Work data on personal apps', text: 'Internal documents, payroll and customer details are shared in personal chat groups the company cannot control.' },
      { title: 'Leavers still in the group', text: 'Nobody remembers to remove leavers from groups, so information keeps reaching them.' },
      { title: 'Discussion detached from work', text: 'A request or task is discussed in chat, but opening the item shows no history of the conversation.' },
    ],
  },

  comms: {
    short: 'Company feed, notices with read confirmation, employee surveys and events; engagement reporting.',
    metaDescription: 'Internal communications: company feed, notices requiring read confirmation, employee surveys, events and engagement reports by department on HROnline.',
    heroTitle: 'Notices that reach the right people – and you know who read them',
    heroLead: 'Leadership and HR post to the whole company or to groups; important notices require a read confirmation. Surveys let you hear from employees, including those who never sit at a desk.',
    pains: [
      { title: 'Factory and store staff miss the news', text: 'Email reaches only office staff; shift and field workers hear by word of mouth.' },
      { title: 'No idea who has read it', text: 'A policy change is announced but there is no way to know who has read it.' },
      { title: 'Paper surveys', text: 'Satisfaction surveys on paper take weeks to tally and people hesitate to answer honestly.' },
    ],
  },

  calendar: {
    short: 'One calendar for shifts, leave, meetings, interviews and training; meeting-room and shared-resource booking.',
    metaDescription: 'Calendars and booking: personal and team calendars with leave, shifts, meetings, interviews and training; meeting-room and resource booking with clash checks on HROnline.',
    heroTitle: 'One calendar for shifts, leave, meetings, interviews and training',
    heroLead: 'The calendar draws on other modules: who is on leave, who works which shift, when interviews and classes are. Meeting rooms and shared resources are booked with clash checks.',
    pains: [
      { title: 'Meetings set when key people are away', text: 'Without a shared calendar, meetings land on days key staff have already taken off.' },
      { title: 'Double-booked rooms', text: 'Rooms are booked in a notebook or a chat group and two teams turn up together.' },
      { title: 'Calendars everywhere', text: 'Rosters in one file, leave in another, training in email.' },
    ],
  },

  analytics: {
    short: 'HR reports and dashboards: headcount movement, payroll cost, attendance, recruitment – by permission and closed period.',
    metaDescription: 'HR reports and leadership dashboards: headcount movement, payroll cost, turnover, attendance and recruitment, scoped by permission and closed period on HROnline.',
    heroTitle: 'HR numbers for leadership – the right scope, the closed period',
    heroLead: 'Reports read directly from module data, so there is no manual roll-up. Each person sees only their permitted scope; payroll and attendance figures come from closed periods.',
    pains: [
      { title: 'Leadership asks, HR “builds a report”', text: 'Headcount movement, payroll cost, turnover – each question is a manual roll-up that takes days.' },
      { title: 'Every report, a different number', text: 'Reports come from different files closed at different times, so HR and finance headcounts disagree.' },
      { title: 'Sending a report leaks data', text: 'Roll-up files with individual salaries are emailed to several levels.' },
    ],
  },

  nocode: {
    short: 'Build internal forms, attach approval workflows and automatic reminders without writing code.',
    metaDescription: 'No-code tools for HR: build internal forms, attach approval workflows, set reminders and automate on HR events on HROnline.',
    heroTitle: 'Build forms, workflows and reminders yourself – no code needed',
    heroLead: 'When you need a form of your own – an advance request, a uniform order, an improvement idea – HR builds it, attaches an approval workflow and reminders. The data stays in the system instead of scattered online forms.',
    pains: [
      { title: 'Every new need is a development request', text: 'A small internal form waits for the vendor to build it, or ends up in an outside tool.' },
      { title: 'Scattered forms, scattered data', text: 'Outside forms do not know who manages whom, are not linked to records and are approved by email.' },
      { title: 'Reminders kept in someone’s head', text: 'Birthdays, end of probation, expiring documents – HR sets reminders on a personal phone.' },
    ],
  },

  mobile: {
    short: 'An app for employees and managers: clock in, send and approve requests, view timesheet, payslip, roster and notices.',
    metaDescription: 'The HROnline mobile app for employees and managers: clock in, send and approve requests, view timesheets, payslips, rosters and company notices on the phone.',
    heroTitle: 'Clock in, request leave, approve, check pay – on the phone',
    heroLead: 'Employees do for themselves what they used to ask HR; managers approve while on site. The app uses the same data as the desktop system, so there is no copy to sync by hand.',
    pains: [
      { title: 'HR becomes a help desk', text: 'How much leave is left, how many days this month, why is my pay this – every question is a message to HR.' },
      { title: 'Managers on site cannot approve', text: 'Requests wait until the manager is back at a computer.' },
      { title: 'People without computers are left out', text: 'Factory workers, store staff and drivers do not use email, so they miss digital processes.' },
    ],
  },

  ai: {
    short: 'AI Agents built into each module: they review data, spot anomalies and create proposals for people to approve.',
    metaDescription: 'AI in HR on HROnline: AI Agents review records, attendance and payroll, spot anomalies and create proposals for people to approve; they never decide on their own.',
    heroTitle: 'AI does the reviewing, people keep the decisions',
    heroLead: 'HROnline builds AI Agents into each process: they read data within their permitted scope, find what is missing, inconsistent or coming due, and create proposals for the owner. No agent approves, signs, pays or changes a contract on its own.',
    pains: [
      { title: 'Manual checks take days', text: 'Before payroll, HR scans every line for missing attendance, wrong allowances, new hires without contracts. It repeats monthly and still misses things.' },
      { title: 'Due dates slip through', text: 'Contracts, probation, documents and training certificates expire throughout the year; nobody has time to watch them all.' },
      { title: 'Fear of AI acting on its own', text: 'Companies want AI but will not accept a system that changes pay or contracts by itself.' },
    ],
  },
};
