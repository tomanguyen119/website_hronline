import type { ArchitectureContent, SecurityContent } from '../vi/tech';

export const security: SecurityContent = {
  metaTitle: 'HROnline HR data security – 2FA, permissions, RLS, audit logs | HROnline',
  metaDescription: 'How HROnline protects HR and payroll data: two-factor authentication, SSO, data-scope permissions, tenant isolation with Row-Level Security, sensitive-data view logs, encrypted secrets and limits for AI.',
  eyebrow: 'Security',
  title: 'HR data protected in layers, checked on the server and fully traceable.',
  lead: 'Records, contracts, payroll and ID documents are a company’s most sensitive data. HROnline protects them from sign-in, permissions and tenant isolation in the database to audit logs and limits for AI.',

  principlesTitle: 'Four design principles',
  principles: [
    { title: 'The server decides', text: 'Function permissions and data scope are checked on the server for every API; hiding buttons in the UI is only for convenience.' },
    { title: 'Isolation at the data layer', text: 'Each company is separated with SQL Server Row-Level Security, so even an application bug cannot expose another company’s data.' },
    { title: 'Least privilege', text: 'Employees see only their own data, managers their units, HR the scope they are assigned.' },
    { title: 'Traceable', text: 'Viewing sensitive data, changing configuration and editing payroll cells are all logged; the view log is append-only.' },
  ],

  layersEyebrow: 'Layers of protection',
  layersTitle: 'Seven layers of protection in HROnline',
  layersLead: 'The mechanisms below are in the HrOnline 2.0 source code. Items that need to be enabled or configured by your company are marked.',
  techDetails: 'Technical details (for IT teams)',
  layers: [
    { icon: 'identity', title: 'Identity & sign-in', summary: 'Two-factor authentication, SSO, location and time limits.', plain: 'Even with an employee’s password, an attacker struggles to sign in.', items: [
      'Passwords hashed with PBKDF2 at 210,000 iterations; rate limiting and account lockout after repeated failures',
      'Two-factor authentication with a TOTP app, enforceable per user group; e-mail OTP',
      'QR sign-in for desktops scanned from a phone: one-time code valid 30–600 seconds, only a hash is stored on the server',
      'Single sign-on (SSO) with Google or Microsoft accounts',
      'Sign-in restrictions by IP address and time window; session management and login log',
      'Access tokens live at most 15 minutes; refresh tokens sit in HttpOnly, SameSite=Strict cookies and are rotated',
      'Locking an account or offboarding an employee removes access within about 30 seconds',
    ] },
    { icon: 'access', title: 'Data-scope permissions', summary: 'The right person, function and employees.', plain: 'Everyone sees only the employees and functions they are assigned.', items: [
      'Permissions by menu and action (view, add, edit, delete, approve, export…) for each user group',
      'Data scope: Full / Manager / Self, applied consistently through one employee filter function in the database',
      'Every endpoint taking a record ID filters by company and employee scope',
      'Aggregate reports mask amounts for groups under 3 people, so individual pay cannot be inferred',
      'Permission changes take effect immediately via permission versioning',
    ] },
    { icon: 'data', title: 'Tenant isolation in the database', summary: 'Row-Level Security on every table with company data.', plain: 'One company’s data can never be read or written from another.', items: [
      'SQL Server Row-Level Security with both FILTER and BLOCK predicates on every table with a tenant ID (727 tables at the latest review)',
      'An automated test on every build ensures new tables never miss the RLS policy',
      'The tenant ID comes from the signed session, never from browser parameters',
      'Parameterised queries; optimistic concurrency (row version) prevents overwrites when two people edit',
      'On Cloud: each company signs in through its own domain such as company.hronline.vn',
    ] },
    { icon: 'monitor', title: 'Logs & control', summary: 'Who viewed what and who changed what is recorded.', plain: 'Opening a payroll or an ID document leaves a trace.', items: [
      'Append-only log of sensitive-data views',
      'System configuration change log',
      'Per-cell payroll edit history: who, when, value before and after',
      'Multi-level approval for requests, payroll and other key processes',
    ] },
    { icon: 'app', title: 'Application, API & files', summary: 'Blocks the common web application flaws.', plain: 'Malicious files and common web attacks are stopped before they reach the system.', items: [
      'Content-Security-Policy and security headers; API rate limits',
      'Uploads capped at 20 MB, SVG and HTML blocked; signed download links expire after 1 hour',
      'Virus scanning of uploads with ClamAV (when the ClamAV service is installed)',
      'SSRF protection for outbound connections',
      'Partner and AI provider API keys are encrypted at rest',
      'Outgoing webhooks carry an HMAC signature so receivers can verify their origin',
    ] },
    { icon: 'ai', title: 'Limits for AI', summary: 'AI proposes, people decide.', plain: 'AI never approves, signs, pays or changes salaries on its own.', items: [
      'Four run modes per agent: Off / Assist / Semi-auto / Auto; human approval by default',
      'In Auto mode an agent only sends low-risk internal reminders on its own; task-creation proposals always wait for approval',
      'Issue detection is rule-based and needs no AI key; AI only writes optional summaries from aggregate numbers',
      'Agents run with the data scope of their responsible person; reopening after an emergency stop requires re-authentication',
      'Agents never approve, sign, pay, change salaries or contracts, delete data or send externally',
      'An emergency stop switches off every agent at once',
      'AI Gateway: you choose the provider and bring your own key (BYOK), with budgets and quotas; call logs store no content',
    ] },
    { icon: 'ops', title: 'Secure operations & development', summary: 'Automated security scans, planned backups.', plain: 'Every code change is security-scanned before release.', items: [
      'CI runs tests, CodeQL, Semgrep, gitleaks, dependency checks and a ZAP baseline',
      'Operations guidance: daily SQL Server backups kept 35 days, encrypted backups and quarterly restore drills',
      'Documented incident response: contain, lock accounts, revoke sessions, rotate keys',
      'On Premise runs on your Windows Server and IIS; data stays on servers you manage',
    ] },
  ],

  verifyTitle: 'How it was verified',
  verifyLead: 'Security is reviewed through code reading, static scanning tools and regression tests on the HrOnline 2.0 source code.',
  verifyStats: [
    { value: '727', label: 'tables with company data, 100% covered by Row-Level Security' },
    { value: '4', label: 'run modes for AI agents, waiting for human approval by default' },
    { value: '15′', label: 'maximum lifetime of an access token' },
    { value: '6', label: 'security tools in the CI pipeline' },
  ],
  verifyItems: [
    'STRIDE-based review of trust boundaries: internet, browser, API, database, partners',
    'Automated tests ensure every table with a tenant ID has RLS',
    'Scans for unauthenticated endpoints, interpolated SQL strings and raw HTML',
    'Findings are rated by severity and tracked until fixed',
  ],
  verifyNote: 'This is an internal review, not a third-party certification. HROnline has not announced ISO 27001 or SOC 2 certification.',

  openTitle: 'Limitations we disclose',
  open: [
    'No independent third-party penetration test yet.',
    'Upload virus scanning requires the company to install the ClamAV service on the server.',
    'Real-time chat on multiple servers requires sticky sessions.',
    'Two-factor authentication is optional per group; we recommend enforcing it for administrators and payroll HR.',
  ],

  sharedTitle: 'Your responsibilities when running On Premise',
  sharedLead: 'With a self-hosted installation, some layers of protection belong to your operations team. The HROnline team guides and checks them with you during implementation.',
  shared: [
    'Firewall, operating system updates, TLS certificates and server access',
    'Backup schedule, backup storage and regular restore drills',
    'Managing system secrets and administrator accounts',
    'Password policy, two-factor authentication and periodic permission reviews',
  ],
  architectureLink: 'See the technology architecture',
  privacyLink: 'Website privacy policy',
  shots: ['securitySettings', 'roles', 'auditLog'],

  faqTitle: 'Security FAQ',
  faq: [
    { q: 'Where is our data stored?', a: 'With On Cloud, data lives on HROnline infrastructure, isolated per company with Row-Level Security. With On Premise, the database and files sit on servers you manage.' },
    { q: 'Can a manager see the pay of employees outside their unit?', a: 'No. The Full / Manager / Self data scope is enforced on the server, and viewing sensitive data is logged.' },
    { q: 'Can AI approve requests or change salaries by itself?', a: 'No. AI agents only propose; approving, signing, paying and changing salaries or contracts always stay with people. An emergency stop switches off all agents.' },
    { q: 'Does HROnline have a security certification?', a: 'Not yet. The content on this page comes from the source code and internal review. When a certification or independent test is completed, we will publish it here.' },
  ],
};

export const architecture: ArchitectureContent = {
  metaTitle: 'HROnline technology architecture – .NET 8, SQL Server, On Cloud & On Premise | HROnline',
  metaDescription: 'HROnline architecture: React, ASP.NET Core 8, SQL Server with Row-Level Security, multi-tenant On Cloud or On Premise on IIS, AI Gateway and integration through webhooks / API.',
  eyebrow: 'Architecture',
  title: 'One platform, one database, two ways to deploy.',
  lead: 'HROnline is built on widely used, long-term supported Microsoft and React technologies. Choose On Cloud or install it On Premise on your own servers – same code base, same features.',

  diagramTitle: 'How a request flows through the system',
  diagramLead: 'Four stages, each with its own controls.',
  diagramAria: 'Four-stage diagram: users, gateway, application server, database',
  blocks: [
    { icon: 'users', step: '1', title: 'Users', text: 'Employees, managers and HR in a desktop browser or the phone interface.', tech: 'React, TypeScript' },
    { icon: 'gate', step: '2', title: 'Gateway', text: 'Encrypted HTTPS, security headers, rate limiting.', tech: 'IIS / reverse proxy, TLS' },
    { icon: 'server', step: '3', title: 'HROnline server', text: 'Checks function permissions and employee scope on every operation.', tech: 'ASP.NET Core 8, Dapper' },
    { icon: 'database', step: '4', title: 'Data', text: 'One unified database for all modules, tenants isolated with RLS.', tech: 'Microsoft SQL Server' },
  ],
  shieldTitle: 'Protection around all 4 stages',
  shield: [
    { icon: 'log', text: 'Logs for sensitive-data views, configuration changes and payroll edits' },
    { icon: 'key', text: 'Two-factor authentication, SSO, IP and time-window limits' },
    { icon: 'backup', text: 'Daily backup plan and restore drills' },
    { icon: 'test', text: 'Automated tests and security scans in CI' },
  ],
  connectTitle: 'Connections to other systems',
  connects: [
    { title: 'ZKTeco time clocks', text: 'Automatic push (ADMS) or file import' },
    { title: 'Excel, Word, PDF', text: 'Import / export, print templates, bank transfer files' },
    { title: 'Google, Microsoft', text: 'Single sign-on, Google Calendar, SMTP e-mail' },
    { title: 'Webhooks & REST API', text: 'HMAC-signed so receivers can verify the origin' },
    { title: 'AI: OpenAI, Anthropic, Gemini, Azure OpenAI', text: 'Chosen and keyed by your company' },
  ],

  assurancesTitle: '6 reasons to feel confident',
  assurancesLead: 'A summary of what the HROnline architecture guarantees – details on the Security page.',
  assurances: [
    { icon: 'home', title: 'Choose where data lives', text: 'On Cloud on HROnline infrastructure or On Premise on your own servers.' },
    { icon: 'eye', title: 'Clear visibility rules', text: 'Function permissions plus Full / Manager / Self data scope.' },
    { icon: 'key', title: 'Secure sign-in', text: 'Two-factor authentication, Google / Microsoft SSO, one-time QR sign-in.' },
    { icon: 'log', title: 'Every change is traceable', text: 'Per-cell payroll history, configuration log and data view log.' },
    { icon: 'radar', title: 'Multi-language, multi-entity', text: 'Vietnamese, English, Japanese, Chinese and Khmer UI; many companies on one system.' },
    { icon: 'ai', title: 'AI does not decide', text: 'Agents only propose; people approve, sign and pay.' },
  ],

  numbersTitle: 'The platform in numbers',
  numbersNote: 'Counted on the HrOnline 2.0 source code.',
  numbers: [
    { value: '23', label: 'modules on one database' },
    { value: '14', label: 'HR AI agents' },
    { value: '85', label: 'ready-made automation templates' },
    { value: '5', label: 'interface languages' },
  ],

  stackTitle: 'Technology stack',
  stackLead: 'Widely used, long-term supported technologies – easy to find people to run them.',
  stack: [
    { label: 'Front end', items: 'React, TypeScript – desktop browsers and a dedicated phone interface' },
    { label: 'Application server', items: 'Microsoft ASP.NET Core 8, Dapper' },
    { label: 'Database', items: 'Microsoft SQL Server, Row-Level Security per company' },
    { label: 'On Cloud', items: 'Multi-tenant, a dedicated domain per company' },
    { label: 'On Premise', items: 'Windows Server 2016 or later, IIS; multi-server deployment supported' },
    { label: 'AI', items: 'AI Gateway: OpenAI, Anthropic, Gemini, Azure OpenAI or an allow-listed private AI server' },
  ],

  notesTitle: 'Notes',
  notes: [
    'Push notifications (FCM): the sender is built but switched off by default.',
    'E-signature supports USB tokens and a remote signing adapter; no certificate authority (CA) is integrated out of the box.',
    'Filing social insurance and tax through iVAN / T-VAN is on the roadmap.',
  ],
  securityLink: 'See security details',
  shots: ['appLauncher', 'aiGateway', 'automation'],

  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'What infrastructure do we need for On Premise?', a: 'A Windows Server 2016 or later machine with IIS and SQL Server. The HROnline team surveys your environment and proposes a configuration before implementation.' },
    { q: 'Do On Cloud and On Premise have different features?', a: 'No. Both use the same code base; they differ in where data lives, how you pay and who runs the servers.' },
    { q: 'Can it connect to other software?', a: 'Yes, through a REST API and HMAC-signed webhooks, plus Excel import / export. Integration scope is quoted per system.' },
  ],
};
