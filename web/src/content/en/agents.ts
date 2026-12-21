import type { AgentsContent } from '../types';
import { agentDetails } from './agentDetails';

/** English edition of the 14 HROnline AI agents in 5 groups. Same structure as ../vi/agents.ts. */
export const agents: AgentsContent = {
  groups: [
    {
      title: 'Orchestration',
      lead: 'See the whole picture and turn findings into owned work.',
      agents: [
        {
          code: 'hr.master', icon: 'director', name: 'AI HR Director', module: 'ai',
          short: 'Summarises turnover and the state of the whole agent system for leadership.',
          trigger: 'Daily, after the HR tasks agent, or on demand',
          does: ['Warns on monthly turnover and high-turnover units', 'Tracks the share of early leavers', 'Flags overdue pending proposals and failed agent runs'],
          never: 'Never makes people decisions or approves on behalf of the owner.',
        },
        {
          code: 'wrk.hrtask', icon: 'task', name: 'HR tasks agent', module: 'tasks',
          short: 'Turns open agent findings into tasks with an owner and a due date.',
          trigger: 'Daily on schedule, or on demand',
          does: ['Proposes tasks for findings open over 3 days', 'Reminds assignees of overdue HR tasks', 'Flags tasks whose source has been resolved'],
          never: 'Never creates tasks on its own: task proposals always await approval, even in Automatic mode.',
        },
      ],
    },
    {
      title: 'Records & contracts',
      lead: 'Keep employee data complete and contracts on time.',
      agents: [
        {
          code: 'hr.profile', icon: 'profile', name: 'Records agent', module: 'core-hr',
          short: 'Finds incomplete records, expiring documents, duplicate IDs and overdue probation.',
          trigger: 'Daily, or when the Recruitment agent signals new starters',
          does: ['Detects records missing mandatory fields', 'Warns of documents expiring within 60 days and duplicate IDs', 'Flags probation past its end date without an outcome'],
          never: 'Never edits employee records itself.',
        },
        {
          code: 'hr.contract', icon: 'contract', name: 'Contract agent', module: 'core-hr',
          short: 'Tracks expiring, expired-but-working, missing and overlapping contracts.',
          trigger: 'Daily, after the Records agent',
          does: ['Warns of contracts expiring within 30 days', 'Detects employees working on expired or missing contracts', 'Flags draft contracts past their start date'],
          never: 'Never creates, renews, signs or terminates contracts.',
        },
      ],
    },
    {
      title: 'Time, leave & payroll',
      lead: 'Catch errors before the timesheet closes and before payroll is closed.',
      agents: [
        {
          code: 'att.timesheet', icon: 'clock', name: 'Timesheet agent', module: 'attendance',
          short: 'Reviews the last 7 days: missing punches, absence without leave, no schedule, work on days off.',
          trigger: 'Daily, after the Contract agent',
          does: ['Detects missing clock-ins / clock-outs', 'Detects absence without leave and punches without a schedule', 'Flags work on days off without an overtime request'],
          never: 'Never edits punches or closes the timesheet.',
        },
        {
          code: 'att.leave', icon: 'leave', name: 'Leave agent', module: 'requests',
          short: 'Tracks long-pending requests, negative balances and units with too many people off.',
          trigger: 'Daily, after the Timesheet agent',
          does: ['Reminds on requests pending over 2 days or past their start date', 'Detects negative leave balances', 'Warns when 30% of a unit is off within the next 14 days'],
          never: 'Never approves or rejects leave.',
        },
        {
          code: 'pay.payroll', icon: 'payroll', name: 'Payroll & C&B agent', module: 'payroll',
          short: 'Reviews draft payroll: line errors, negative net pay, missing bank details, large changes, open feedback.',
          trigger: 'Daily, after the Contract agent',
          does: ['Flags formula errors and negative net pay', 'Warns when pay changes by over 30% from the previous period', 'Reminds on unanswered payslip feedback'],
          never: 'Never changes formulas, recalculates, closes or pays; notifications contain no amounts.',
        },
      ],
    },
    {
      title: 'Insurance & tax',
      lead: 'No missed insurance actions, no late tax filings.',
      agents: [
        {
          code: 'ins.insurance', icon: 'insurance', name: 'Social insurance agent', module: 'insurance-tax',
          short: 'Suggests enrolments, terminations, adjustments and benefit claims from HR changes.',
          trigger: 'Daily, after the Contract agent',
          does: ['Lists new hires not enrolled and leavers not terminated', 'Detects pay differing from the contribution base', 'Flags maternity, returns, long absences and missing insurance numbers'],
          never: 'Never prepares, signs or submits insurance filings.',
        },
        {
          code: 'tax.pit', icon: 'tax', name: 'PIT agent', module: 'insurance-tax',
          short: 'Reviews tax codes, IDs, dependants and personal income tax deadlines.',
          trigger: 'Daily, after the Payroll & C&B agent',
          does: ['Detects missing / invalid tax codes, IDs and dependant issues', 'Reminds on returns due within 10 days or overdue', 'Warns of unverified tax policies'],
          never: 'Never recalculates tax or prepares and files returns.',
        },
      ],
    },
    {
      title: 'Talent & knowledge',
      lead: 'Keep hiring, learning, goals and documents on track.',
      agents: [
        {
          code: 'rec.recruitment', icon: 'recruit', name: 'Recruitment agent', module: 'recruitment',
          short: 'Tracks slow positions, overdue applications, interviews without results and expiring offers.',
          trigger: 'Daily, or on demand',
          does: ['Warns of overdue or slow positions', 'Reminds on applications past SLA and interviews without results', 'Flags offers expiring within 2 days and intake errors'],
          never: 'Never rejects or selects candidates; never uses candidate names in reports.',
        },
        {
          code: 'el.training', icon: 'training', name: 'Training agent', module: 'training',
          short: 'Reminds on overdue and soon-due mandatory courses and inactive learners.',
          trigger: 'Daily, after the Payroll & C&B agent',
          does: ['Reminds on overdue enrolments and those due within 3 days', 'Detects learners inactive for 14 days'],
          never: 'Never enrols people, grades exams or issues certificates.',
        },
        {
          code: 'kpi.scorecard', icon: 'kpi', name: 'KPI agent', module: 'performance',
          short: 'Tracks at-risk items, missing actuals and late review milestones.',
          trigger: 'Daily, after the Training agent',
          does: ['Warns of items at risk of missing target', 'Reminds people to enter actuals', 'Reminds on late assignment, self-review and manager review'],
          never: 'Never scores, rates or approves results.',
        },
        {
          code: 'okr.objective', icon: 'okr', name: 'OKR agent', module: 'performance',
          short: 'Tracks at-risk or stale key results and late or ownerless objectives.',
          trigger: 'Daily, after the KPI agent',
          does: ['Reminds owners of stale KRs to check in', 'Warns of KRs at risk', 'Flags ownerless objectives and late objectives or initiatives'],
          never: 'Never edits objectives or updates progress on the owner’s behalf.',
        },
        {
          code: 'dms.knowledge', icon: 'knowledge', name: 'Documents & knowledge agent', module: 'documents',
          short: 'Tracks expiring documents, retention, overdue correspondence, commercial contracts and due obligations.',
          trigger: 'Daily, or on demand',
          does: ['Warns of documents about to expire or due for retention review', 'Reminds on incoming correspondence past its deadline', 'Flags expiring commercial contracts and due obligations'],
          never: 'Never deletes, destroys or shares documents.',
        },
      ],
    },
  ],
  details: agentDetails,
};
