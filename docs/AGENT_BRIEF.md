# HROnline website rebuild – shared brief for all agents

Repo: `/home/user/website_hronline` (branch `claude/hronline-website`). It is a fork of the ConBase website
(`/home/user/tomanguyen119/website_conbase`, read its `WEBSITE_ARCHITECTURE.md` + code as the design/architecture reference)
already renamed ConBase→HROnline in identifiers. Its ConBase *content* (construction ERP texts) is still in `web/src/content/{vi,en}/*.ts`
and must be replaced by HRM content. **Do not commit or push** – the lead commits. Only edit the files you own (see table).

## Product facts (source of truth)
- Product: **HROnline** – "The Intelligent HR Management Platform" / "Nền tảng quản trị nhân sự thông minh toàn diện cho doanh nghiệp Việt Nam". *Powered by xFlow AI.*
- The NEW system **HrOnline 2.0** is the product we market: source at `/home/user/hronline2` (branch `claude/hronline-unified`).
  Read `/home/user/hronline2/README.md` (module-by-module feature list, ~640 lines) and `/home/user/hronline2/docs/` before writing claims.
  Only describe features that exist there. Partial/roadmap features must be labelled (`FeatureStatus`: live | partial | roadmap).
- 14 AI agents exist (`src/Modules/*/Agents/*Agent.cs`, keys in `web/src/i18n/routes.ts` `agentKeys`). Agents propose; they never approve,
  sign, pay, change salary/contracts, delete or send externally (see `db/0082_ai_agents.sql` header). AI text generation needs the customer's
  own AI provider key (AI Gateway: providers, routing, budgets, call log).
- Stack: ASP.NET Core + Dapper + SQL Server, React; SaaS (multi-tenant by domain, `congty.hronline.vn`) **and** On-Premise (IIS, Windows Server 2016+).
- Legacy public facts (old site text in `/tmp/claude-0/s/188132191719/scratchpad/old/legacy-text/*.txt`): company SoftOne, "5000+ doanh nghiệp tin dùng",
  hotline 0988 849 119, customer stories (Sushi Tei, PI Group, White Palace, Jumbo Seafood, Gas South, VT Healthcare, TTCL, QL Vietnam, Lucky Zone…),
  awards (Thương hiệu hàng đầu Việt Nam 2021, Sao Khuê…). Use these only as the old site states them; never invent customers, numbers, logos,
  quotes or certifications (no ISO/SOC2 claims). No prices unless official (none are) → "Liên hệ báo giá".

## URLs (SEO – critical)
`web/src/i18n/routes.ts` is the single routing table. Vietnamese = legacy hronline.vn paths with NO prefix (e.g. `/tinh-nang-cham-cong.html`,
`/giai-phap-phan-mem-nhan-su-nganh-san-xuat`, articles at `/<legacy-slug>`, `/Chuyen-doi-so`), English under `/en/...`. Never change a VI path.
Always link with `pathOf(id, locale)`, never hard-code.

## Screenshots
`web/src/content/shots.ts` = registry of real screenshots of HrOnline 2.0 (ids → files). Use only these ids (`ShotId`). Agents A1/A2 are
capturing them now; files appear in `web/public/images/product/...` progressively. Never use stock images or the OLD system's images.

## Writing rules
- Vietnamese natural & professional (HR terminology of Vietnam); English = enterprise HR software register; never mix languages on one page.
- VI and EN files must have identical structure (EN types are inferred from VI).
- No URLs, emails, phone numbers or HTML tags inside article/content text (validator).
- Legal facts (Bộ luật Lao động 2019, Luật BHXH 2024 số 41/2024/QH15 hiệu lực 1/7/2025, Luật Việc làm 2025, thuế TNCN, lương tối thiểu vùng…):
  cite the document; when unsure of a number, verify with WebSearch (mode standard) or phrase without the number. Add "đối chiếu văn bản hiện hành" where rules change.

## File ownership
| Agent | Owns |
|---|---|
| A1 demo data + capture (people & money) | `/home/user/hronline2` demo-data scripts (outside git of website), `web/scripts/capture-screenshots.cjs`, shots for: dashboard/*, employee/*, organization/*, attendance/*, timesheet/*, payroll/*, insurance-tax/*, requests & approvals (leaveRequests, overtimeRequests, attendanceCorrection, businessTrip, approvalInbox, workflowDesigner, workflowList), roles/users/securitySettings/auditLog/login, mobile/*; `public/assets/hr-product/manifest-A1.json` |
| A2 demo data + capture (talent, workplace, AI) | shots for recruitment, training/elearning, KPI/OKR/competency/idp, rewards, tasks/projects/workload/weekly/daily reports, chat/social/announcements/events/calendar/meetingRooms, documents/letters/sign, assets, reports/BI/no-code/automation, AI; `web/scripts/capture-screenshots-a2.cjs`; `public/assets/hr-product/manifest-A2.json` |
| A3 UI/design system & pages | `web/src/components/**`, `web/src/pages/**`, `web/src/App.tsx`, `main.tsx`, `entry-server.tsx`, `index.css`, `tailwind.config.js`, `index.html`, `vite.config.ts`, `web/scripts/prerender.mjs`, `serve.mjs`, `render-og.mjs`, `build-resources.mjs`, `src/seo/head.ts`, `src/content/types.ts`, `src/content/index.ts`, `split.ts`, `src/config/site.ts`, `public/images/branding/**`, content files `content/{vi,en}/ui.ts, pages.ts, pricing.ts, pricing-keys.ts, legal.ts, resources.ts, tech.ts` (delete `compare.ts`) |
| A4 product content | `content/{vi,en}/solutions.ts, industries.ts, agents.ts, agentDetails.ts, stories.ts` (+ `agentCard.ts` if needed) |
| A5/A6/A7 articles | `web/src/content/articles/<key>.json` for their rows of `docs/article-plan.tsv` only |
| Lead | routes.ts, shots.ts, validate/export scripts, api/, deploy/, docs/, SEO redirect map, SQL load |

## Confirmed by the owner (2026-12-20)
- "5.000+ doanh nghiệp" (5,000+ businesses) is correct and may be used.
- Branding "Powered by xFlow AI" is wanted (hero + footer).
