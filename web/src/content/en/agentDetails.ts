import type { AgentCode } from '../../i18n/routes';
import type { AgentDetail } from '../types';

/** English edition of the 14 AI agent details. Same structure as ../vi/agentDetails.ts. Examples use illustrative data. */
export const agentDetails: Record<AgentCode, AgentDetail> = {
  'hr.master': {
    summary: 'Summarises the people situation for leadership: turnover, hot-spot units, agent backlogs and proposals left waiting too long for approval.',
    who: 'The HR director / the agent’s designated owner',
    reads: ['Headcount and monthly turnover', 'Leavers by department and early leavers', 'Run history and proposals of the other 13 agents'],
    checks: [
      'Monthly turnover above the threshold (5% by default)',
      'Units with high turnover (units of 10 people or more)',
      'Share of early leavers above the threshold (30% by default)',
      'Agent findings open for over 7 days, proposals pending for over 3 days, failed agent runs',
    ],
    proposes: ['Notify managers of units with unusual movements', 'Remind approvers of overdue pending proposals'],
    result: ['A daily summary ranked by priority', 'Optional: a natural-language summary written by AI from aggregate figures, without employee names'],
    example: [
      'Illustrative data: this month two departments saw leavers double compared with last month.',
      'The AI HR Director records a "high unit turnover" finding and 5 Contract agent proposals pending for over 3 days.',
      'The agent proposes notifying both department heads and reminding the approver.',
      'The HR director reviews the morning summary and approves the notifications to send.',
    ],
    shot: 'aiCenter',
    faq: [
      { q: 'Does the AI HR Director replace the HR director?', a: 'No. The agent only consolidates signals and sends reminders; every people decision is still made by a person.' },
      { q: 'Does AI receive the list of leavers?', a: 'No. When AI reports are enabled, the model receives only aggregate figures, never names or employee IDs.' },
    ],
  },

  'hr.profile': {
    summary: 'Reviews employee records daily: missing mandatory data, expiring documents, duplicate national IDs and overdue probation outcomes.',
    who: 'HR and the employee’s line manager',
    reads: ['Records of active employees', 'Identity documents and expiry dates', 'Probation end dates'],
    checks: [
      'Records missing mandatory fields',
      'Documents expired or expiring within 60 days',
      'Two records sharing the same national ID number',
      'Probation past its end date without an outcome',
    ],
    proposes: ['Remind employees to complete data or documents', 'Notify the line manager of overdue probation'],
    result: ['Records to fix, grouped by issue type', 'Reminder proposals awaiting approval (or sent directly in Automatic mode)'],
    example: [
      'Illustrative data: the Recruitment agent signals 3 new starters.',
      'The Records agent runs next and finds 2 of them without bank account or ID issue date.',
      'The agent proposes reminding each employee to complete the data on My Profile.',
      'HR approves; the employees are notified, update their data and submit it for approval.',
    ],
    shot: 'aiProposals',
  },

  'hr.contract': {
    summary: 'Tracks labour contracts: expiring soon, expired while still working, missing contracts, drafts past their start date and overlapping contracts.',
    who: 'HR and line managers',
    reads: ['Contracts and annexes in force', 'Employment status', 'Contracts still in draft'],
    checks: [
      'Contracts expiring in the next 30 days',
      'Contracts expired for over 7 days while the employee is still working',
      'Active employees with no contract',
      'Draft contracts past their start date; overlapping contracts',
    ],
    proposes: ['Notify the line manager to decide on renewal or termination'],
    result: ['Contracts to act on, sorted by expiry date', 'Signals passed to the Timesheet and Social insurance agents'],
    example: [
      'Illustrative data: 4 fixed-term contracts expire next month.',
      'The Contract agent creates 4 proposals to notify the line managers.',
      'One contract expired 10 days ago but the employee is still clocking in – the agent marks it high priority.',
      'HR approves the notifications and prepares a renewal annex through the normal approval workflow.',
    ],
    faq: [
      { q: 'Does the agent renew contracts automatically?', a: 'No. The agent never creates, edits or signs contracts; it only notifies the people responsible.' },
      { q: 'Can the 30-day threshold be changed?', a: 'Yes. The warning period and grace period are agent parameters configured by the administrator.' },
    ],
  },

  'att.timesheet': {
    summary: 'Reviews the last 7 days of attendance: missing punches, absence without leave, punches without a schedule, work on days off without overtime.',
    who: 'Employees, line managers and the timekeeping team',
    reads: ['Published schedules', 'GPS, WiFi and time clock punches', 'Approved leave, business trip and overtime requests'],
    checks: [
      'Scheduled days missing a clock-in or clock-out',
      'Absence without a request',
      'Punches with no schedule',
      'Work on a day off without an overtime request',
    ],
    proposes: ['Remind employees to submit a punch correction or leave request', 'Notify managers of absence without leave'],
    result: ['Data errors to resolve before the period closes', 'Reminder proposals per employee'],
    example: [
      'Illustrative data: last week one store had 12 days missing a clock-out.',
      'The Timesheet agent groups them by employee and proposes punch-correction reminders.',
      'In Automatic mode the reminders go out immediately, as low-risk internal actions.',
      'Employees submit corrections on their phones; the manager approves; the timesheet updates.',
    ],
    shot: 'timesheet',
  },

  'att.leave': {
    summary: 'Tracks leave: requests pending too long, requests whose start date has arrived unapproved, negative balances and units with too many people off at once.',
    who: 'Approvers, unit managers and HR',
    reads: ['Leave requests and approval status', 'Annual leave balances', 'Unit headcount and leave over the next 14 days'],
    checks: [
      'Requests pending for over 2 days',
      'Requests whose start date has arrived without approval',
      'Employees with a negative leave balance',
      'Units with 30% or more of staff off on the same day (units of 4 or more)',
    ],
    proposes: ['Remind approvers to act', 'Notify managers of understaffed days'],
    result: ['Urgent requests to handle', 'Warnings for days a unit risks being understaffed'],
    example: [
      'Illustrative data: ahead of a public holiday, 5 of 12 people in one department requested the same day off.',
      'The Leave agent detects over 30% of the unit absent and 2 requests pending for 3 days.',
      'The agent proposes notifying the department head and reminding the approver.',
      'The department head reorganises the schedule before approving.',
    ],
  },

  'pay.payroll': {
    summary: 'Reviews draft payroll before closing: line errors, negative net pay, missing bank details, large pay changes and unanswered payslip feedback.',
    who: 'The payroll (C&B) team',
    reads: ['Draft payroll for the current and previous period', 'Employee bank details', 'Payslip feedback from employees'],
    checks: [
      'Lines with formula or data errors',
      'Negative net pay',
      'Employees without a bank account',
      'Gross pay changing by more than 30% from the previous period',
      'Payslip feedback unanswered for over 3 days',
    ],
    proposes: ['Notify the payroll owner of lines to review', 'Remind them to answer payslip feedback'],
    result: ['Payroll lines to check before closing', 'Notifications contain no amounts'],
    example: [
      'Illustrative data: the monthly draft payroll has 3 formula errors and 1 employee whose pay rose by more than 30%.',
      'The Payroll & C&B agent proposes notifying the payroll owner, with no amounts in the message.',
      'The payroll owner opens the payroll, fixes the formula and checks the one-off bonus.',
      'Once clean, the payroll is closed through the normal approval workflow.',
    ],
    shot: 'payrollAudit',
    faq: [
      { q: 'Does the agent edit or recalculate payroll?', a: 'No. The agent never changes formulas, recalculates, closes or pays; it only flags lines to check.' },
      { q: 'Are pay amounts sent in notifications or to AI?', a: 'No. Agent notifications contain no amounts, and AI reports receive aggregate figures only.' },
    ],
  },

  'ins.insurance': {
    summary: 'Suggests social insurance actions from HR changes: new hires, leavers, pay changes, maternity, returns, unpaid and sick leave, missing insurance numbers.',
    who: 'The social insurance team',
    reads: ['The month’s HR changes', 'Insurance participation history', 'Unpaid, sick and maternity leave'],
    checks: [
      'New hires not enrolled; leavers not terminated',
      'Pay changes differing from the contribution base',
      'Maternity leave and return from maternity leave',
      'Long unpaid leave, sick leave; employees without a social insurance number',
    ],
    proposes: ['No actions – reports only, so the owner can prepare declarations'],
    result: ['Actions to prepare this month, by type', 'Signals from the Contract agent merged into the same period'],
    example: [
      'Illustrative data: this month there are 6 new hires, 2 leavers and 1 pay adjustment.',
      'The Social insurance agent lists 6 enrolments, 2 terminations and 1 contribution adjustment to prepare.',
      'The owner opens the Insurance module, selects the suggestions and prepares a declaration batch.',
    ],
    shot: 'insuranceDeclaration',
  },

  'tax.pit': {
    summary: 'Reviews personal income tax data: missing or invalid tax codes and IDs, dependant issues, returns due or overdue and unverified tax policies.',
    who: 'Payroll / tax accounting',
    reads: ['Tax profiles and dependants', 'Filing calendar and return status', 'Tax policies in use'],
    checks: [
      'Missing or invalid tax codes, missing national IDs',
      'Dependants with missing information or duplicate claims',
      'Returns due within 10 days, overdue or needing attention',
      'Tax policies still marked unverified',
    ],
    proposes: ['Remind employees to provide tax codes or dependant data', 'Notify the owner of upcoming return deadlines'],
    result: ['Tax profiles to complete', 'Filing deadline reminders by period'],
    example: [
      'Illustrative data: the quarterly return is due in 8 days and 4 employees have no tax code.',
      'The PIT agent proposes reminding the 4 employees and notifying the owner of the deadline.',
      'It also warns that the deduction table in use is unverified, so accountants check it against current regulations.',
    ],
  },

  'rec.recruitment': {
    summary: 'Tracks hiring: overdue or slow positions, applications past their SLA, interviews without results, expiring offers and intake errors.',
    who: 'The recruitment team and hiring managers',
    reads: ['Positions and campaigns', 'Candidate status at each stage', 'Interviews, offers and the intake log'],
    checks: [
      'Positions past their deadline or progressing slowly',
      'Applications past the SLA of their current stage',
      'Interviews held without a result',
      'Offers expiring within 2 days or expired; errors receiving applications by email / feed',
    ],
    proposes: ['Remind recruiters to process applications', 'Notify managers of slow positions'],
    result: ['Recruitment items to act on – without candidate names', 'A signal to the Records agent when someone starts'],
    example: [
      'Illustrative data: a sales position is 2 weeks past its deadline and 9 applications have not been reviewed within the SLA.',
      'The Recruitment agent proposes reminding the recruiter and notifying the hiring manager.',
      'The recruiter screens on the Kanban and schedules interviews.',
    ],
    shot: 'recruitmentPipeline',
  },

  'el.training': {
    summary: 'Tracks training: overdue mandatory courses, courses due within 3 days and learners inactive for 14 days.',
    who: 'Assigned learners and their line managers',
    reads: ['Enrolments and due dates', 'Learning progress', 'Learners’ last activity'],
    checks: ['Enrolments past their due date', 'Courses due within 3 days', 'Learners inactive for 14 days'],
    proposes: ['Remind employees to complete courses', 'Notify managers of overdue learners'],
    result: ['Learners to remind, by course', 'A signal to the KPI agent in the agent chain'],
    example: [
      'Illustrative data: a mandatory safety course is due in 3 days and 15 people have not finished.',
      'The Training agent proposes reminding the 15 people; in Automatic mode the reminders go out immediately.',
      'After the deadline, the remaining learners are reported to their line managers.',
    ],
    shot: 'trainingReport',
  },

  'kpi.scorecard': {
    summary: 'Tracks the KPI period: items at risk, missing actuals, and late assignment, self-review or manager review.',
    who: 'Employees, line managers and the performance team',
    reads: ['Current-period KPI scorecards', 'Actuals entered', 'Review period milestones'],
    checks: ['Items at risk of missing target', 'Items without actuals', 'Late assignment, late self-review, late manager review'],
    proposes: ['Remind employees to enter actuals or complete their self-review', 'Remind managers to complete reviews'],
    result: ['Scorecards to act on, by milestone', 'A signal to the OKR agent'],
    example: [
      'Illustrative data: self-review is due in 5 days and 20 scorecards have no actuals.',
      'The KPI agent proposes reminding employees to enter actuals.',
      'After the self-review milestone, it reminds managers who have not yet reviewed.',
    ],
    shot: 'kpiScorecard',
    faq: [{ q: 'Does the KPI agent score or rate people?', a: 'No. The agent never scores, rates or approves; it only reminds people of milestones and items needing attention.' }],
  },

  'okr.objective': {
    summary: 'Tracks OKRs: key results at risk or not updated, objectives without an owner, and late objectives or initiatives.',
    who: 'Objective owners and managers',
    reads: ['Objectives and key results of the cycle', 'Check-in history', 'Initiatives and due dates'],
    checks: ['KRs at risk', 'KRs without a recent check-in', 'Objectives without an owner', 'Late objectives or initiatives'],
    proposes: ['Remind owners to check in', 'Notify managers of late or ownerless objectives'],
    result: ['Objectives needing attention this cycle'],
    example: [
      'Illustrative data: mid-quarter, 6 KRs have had no check-in for 3 weeks.',
      'The OKR agent proposes reminding the owners to update progress.',
      'A department objective with no owner is reported to the department head.',
    ],
    shot: 'okrCheckin',
  },

  'wrk.hrtask': {
    summary: 'Turns agent findings that need follow-up into owned tasks, and tracks overdue tasks and tasks whose source has already been resolved.',
    who: 'HR and task assignees',
    reads: ['Open agent findings', 'HR tasks proposed by agents', 'The status of each task’s source'],
    checks: [
      'Findings open for over 3 days that need a task',
      'Overdue HR tasks',
      'Tasks whose source has been resolved or no longer exists',
    ],
    proposes: ['Create tasks (up to 20 per run) – always awaiting approval, even in Automatic mode', 'Remind assignees of overdue tasks'],
    result: ['Owned tasks with due dates in the Tasks module', 'Tasks that can be closed'],
    example: [
      'Illustrative data: 8 contract and records findings have been open for 4 days without action.',
      'The HR tasks agent proposes creating 8 tasks for the responsible HR specialist.',
      'HR approves; the tasks appear in "My tasks" with due dates.',
      'When the contract is renewed, the agent reports that the related task can be closed.',
    ],
    shot: 'tasks',
  },

  'dms.knowledge': {
    summary: 'Tracks documents and correspondence: expiring documents, retention due, overdue incoming correspondence, expiring commercial contracts and due obligations.',
    who: 'Owners of correspondence, documents and contracts',
    reads: ['Documents with expiry dates', 'Retention periods', 'Incoming correspondence, commercial contracts and obligations'],
    checks: ['Documents about to expire', 'Documents due for retention review / destruction', 'Incoming correspondence past its handling deadline', 'Commercial contracts expiring; obligations due or overdue'],
    proposes: ['Remind handlers of overdue correspondence', 'Notify contract owners of due obligations'],
    result: ['Documents, correspondence and contracts needing attention'],
    example: [
      'Illustrative data: 2 incoming letters are past their handling deadline and an office lease expires in 30 days.',
      'The Documents & knowledge agent reminds the assigned handlers.',
      'The contract owner is notified to prepare the renewal.',
    ],
    shot: 'documents',
  },
};
