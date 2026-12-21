import type { OnPremPlanKey, PlanContent, SaasPlanKey } from '../pricing-keys';
import type { PricingContent } from '../vi/pricing';

export const pricing: PricingContent = {
  metaTitle: 'HROnline pricing – HR software, SaaS & On-Premise',
  metaDescription: 'HROnline plans: SaaS Starter, Business, Professional, Enterprise and On-Premise Standard, Professional, Enterprise, Custom Enterprise. Contact us for a quote based on your size.',
  eyebrow: 'Pricing', title: 'Choose the deployment model that fits your company',
  lead: 'HROnline comes in two forms: an annual subscription (SaaS) or a perpetual licence installed on your own servers (On-Premise). Quotes depend on headcount, features and customisation.',
  priceLabel: 'Contact for a quote',
  tabs: { saas: 'SaaS – Annual subscription', onprem: 'On-Premise – Perpetual licence' },
  tabLead: {
    saas: 'Runs on HROnline infrastructure with a dedicated domain per company and continuous updates. No IT team needed to run servers.',
    onprem: 'Installed on your Windows Server and SQL Server. Every plan includes licence, implementation, customisation, training, first-year maintenance and integration within scope.',
  },
  recommended: 'Popular',
  notes: { live: 'In the product', service: 'Implementation service', roadmap: 'Roadmap' },
  saas: {
    starter: {
      name: 'Starter', tagline: 'Start digitising HR', audience: 'Small companies replacing spreadsheets for records, attendance and requests.',
      items: [
        { text: 'Employee records, contracts, org chart' }, { text: 'GPS / Wi-Fi attendance, time clocks' }, { text: 'Leave, overtime and attendance correction requests' },
        { text: 'Phone interface for employees' }, { text: 'Excel import / export, basic reports' },
      ],
      cta: 'Get a Starter quote',
    },
    business: {
      name: 'Business', tagline: 'Attendance and payroll connected', audience: 'Multi-shift, multi-branch companies running payroll, social insurance and tax in one system.', includesPrev: 'Everything in Starter, plus:',
      items: [
        { text: 'Shift rostering, split and overnight shifts, schedule publishing' }, { text: 'Dynamic payroll, payslips, payment requests' }, { text: 'Social insurance and personal income tax' },
        { text: 'Drag-and-drop approval workflow designer' }, { text: 'Documents, internal communications, calendar' },
      ],
      cta: 'Get a Business quote', recommended: true,
    },
    professional: {
      name: 'Professional', tagline: 'Talent and performance management', audience: 'Fast-growing companies that need recruitment, training and KPI – OKR on one platform.', includesPrev: 'Everything in Business, plus:',
      items: [
        { text: 'Recruitment (ATS), careers page' }, { text: 'E-learning, exams, learning paths' }, { text: 'KPI, OKR, 360° competencies, IDP' },
        { text: 'Recognition, tasks & projects, internal chat' }, { text: 'E-signature, asset management, dynamic reports & dashboards' },
      ],
      cta: 'Get a Professional quote',
    },
    enterprise: {
      name: 'Enterprise', tagline: 'AI, automation and scale', audience: 'Groups and multi-entity companies that need AI agents, no-code and integration.', includesPrev: 'Everything in Professional, plus:',
      items: [
        { text: '14 AI agents and the AI Gateway (with your own AI keys)' }, { text: 'No-code Form Builder, Automation Center' }, { text: 'Google / Microsoft SSO, webhooks, API' },
        { text: 'Multiple entities, languages and custom themes' }, { text: 'Dedicated implementation consultant', note: 'service' },
      ],
      cta: 'Talk to us about Enterprise',
    },
  } as Record<SaasPlanKey, PlanContent>,
  onprem: {
    standard: {
      name: 'Standard', tagline: 'Core HR licence', audience: 'Companies that need HR data to stay on internal servers.',
      items: [
        { text: 'Licence: records, attendance, shifts, requests, payroll, social insurance, tax' }, { text: 'Installation on your servers', note: 'service' },
        { text: 'Print and payroll templates configured to your policies', note: 'service' }, { text: 'Training for HR and system administrators', note: 'service' },
        { text: 'First-year maintenance and updates', note: 'service' }, { text: 'Time clock, Excel and email integration', note: 'service' },
      ],
      cta: 'Get a Standard quote',
    },
    professional: {
      name: 'Professional', tagline: 'Adds talent and collaboration', audience: 'Mid-size and large companies moving all HR processes into an internal system.', includesPrev: 'Everything in Standard, plus:',
      items: [
        { text: 'Licence: recruitment, training, KPI – OKR, recognition, tasks, documents, e-signature, assets' }, { text: 'Custom reports, approval workflows, data fields', note: 'service' },
        { text: 'End-user training by department', note: 'service' }, { text: 'SSO, SMTP, Google Calendar integration', note: 'service' },
      ],
      cta: 'Get a Professional quote', recommended: true,
    },
    enterprise: {
      name: 'Enterprise', tagline: 'The whole platform, AI included', audience: 'Groups that need AI agents, no-code and multi-server deployment.', includesPrev: 'Everything in Professional, plus:',
      items: [
        { text: 'Licence: AI Gateway & 14 AI agents, no-code, automation, dynamic reports' }, { text: 'Multi-server IIS deployment, encrypted backups', note: 'service' },
        { text: 'Connection to self-hosted AI on your network (if any)', note: 'service' }, { text: 'Webhook / API integration with internal systems', note: 'service' },
      ],
      cta: 'Get an Enterprise quote',
    },
    custom: {
      name: 'Custom Enterprise', tagline: 'Designed around your requirements', audience: 'Companies with complex policies, integrations or legacy data.', includesPrev: 'Enterprise scope, plus:',
      items: [
        { text: 'Feature development to your specification', note: 'service' }, { text: 'ERP, accounting and internal system integration', note: 'service' },
        { text: 'Legacy data migration with parallel reconciliation', note: 'service' }, { text: 'Contractual support and maintenance commitments', note: 'service' },
      ],
      cta: 'Discuss your requirements',
    },
  } as Record<OnPremPlanKey, PlanContent>,
  includedTitle: 'What does an On-Premise plan include?',
  included: [
    { title: 'Licence', text: 'Perpetual right to use the plan’s features for the agreed number of users / employees.' },
    { title: 'Implementation', text: 'Installation on your servers; setup of companies, departments, permissions and approval workflows.' },
    { title: 'Customisation', text: 'Print templates, payroll templates, reports and data fields matching your policies.' },
    { title: 'Training', text: 'Training for HR, managers and system administrators, with user guides.' },
    { title: 'Annual maintenance', text: 'Version updates, bug fixes and technical support per year.' },
    { title: 'Integration', text: 'Time clocks, email, SSO, webhooks / API and internal systems within scope.' },
  ],
  compareTitle: 'SaaS plan comparison', compareCriterion: 'Feature group',
  compare: [
    { label: 'Records, contracts, org chart', plans: [true, true, true, true] },
    { label: 'GPS attendance, time clocks, requests', plans: [true, true, true, true] },
    { label: 'Phone interface for employees', plans: [true, true, true, true] },
    { label: 'Advanced shift rostering', plans: [false, true, true, true] },
    { label: 'Payroll, social insurance, PIT', plans: [false, true, true, true] },
    { label: 'Approval workflow designer', plans: [false, true, true, true] },
    { label: 'Recruitment, training, KPI – OKR', plans: [false, false, true, true] },
    { label: 'E-signature, assets, tasks & projects', plans: [false, false, true, true] },
    { label: 'Dynamic reports & dashboards', plans: [false, false, true, true] },
    { label: 'AI agents & AI Gateway', plans: [false, false, false, true] },
    { label: 'No-code, automation, SSO, API', plans: [false, false, false, true] },
  ],
  compareNote: 'The exact scope of each plan is confirmed in the quote and contract after a needs assessment.',
  factorsTitle: 'Pricing depends on', factors: ['Number of employees and users', 'Selected features', 'Number of entities and branches', 'SaaS or On-Premise', 'Customisation, integration and data migration'],
  faq: [
    { q: 'Why doesn’t HROnline publish fixed prices?', a: 'Cost depends on headcount, features, deployment model and customisation. A tailored quote means you only pay for what you actually use.' },
    { q: 'Can we start small and upgrade later?', a: 'Yes. Data lives on the same platform, so upgrading only unlocks features – no data migration.' },
    { q: 'How do SaaS and On-Premise differ?', a: 'SaaS runs on HROnline infrastructure, billed annually, with no servers to run. On-Premise is installed on your servers: a one-off licence plus annual maintenance.' },
    { q: 'Are implementation and training included?', a: 'For On-Premise, the quote covers licence, implementation, customisation, training, annual maintenance and integration within scope. For SaaS, a consultant proposes a matching implementation package.' },
  ],
  quote: {
    metaTitle: 'Get an HROnline HR software quote | HROnline',
    metaDescription: 'Share your headcount, industry, branches, SaaS or On-Premise preference and features of interest to receive an HROnline quote.',
    eyebrow: 'Get a quote', title: 'Get an HROnline quote', lead: 'Fill in the form below and an HROnline consultant will send a quote and a matching implementation plan.',
    submit: 'Request a quote', package: 'Plan of interest', unsure: 'Not sure – need advice',
    aside: ['A quote matching your size and features', 'SaaS vs On-Premise options compared', 'A phased implementation roadmap', 'No commitment when you ask'],
    thanksTitle: 'Thank you for requesting a quote', thanksText: 'An HROnline consultant will contact you to clarify your needs and send a detailed quote.',
  },
};
