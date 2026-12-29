# HROnline website v3 – shared brief for all agents

Repo `/home/user/website_hronline`:
- `web/` is React 18, TS, Tailwind 3 and Vite 6, with an SSR prerender. Vietnamese lives at the legacy root URLs, English under `/en`.
- `api/` is an ASP.NET minimal API on SQL Server.

The current branch is `claude/hronline-website`. A background job autosaves and pushes every 15 minutes, so **do not commit or push yourself**.

## Positioning
HROnline is the HR platform for Vietnamese businesses, built in Vietnam and going global. Powered by xFlow AI.

It is also the place HR people come every day to learn. That means deep knowledge, document templates and forms, the law, calculators and quizzes.

## Brand (identity v2; see docs/brand/brand-identity-v2.png)
- **Font:** Inter only (Regular, Medium, SemiBold, Bold). No Montserrat.
- **Colours:** primary #2878C8, secondary #00A99D, accent #14BBA6, background #E8F5FC, surface #E3F8F3, white.
  - Navy #0B2545 or similar is for dark bands and footers only.
- **Logo:** never change its shape. The files are in `web/public/images/branding/`.
- **Motif:** the soft wave swoosh (`components/brand/Wave.tsx`).
- **Design principles:** restraint and generous whitespace; a clear type scale; one accent per block. No gradients on text. Flat cards with a 1px border and a soft shadow. Avoid icon soup.
  - Benchmarks for quality: Stripe, Linear, Rippling, Deel.

## Hard rules (owner's instructions; never break)
- **No superlatives** such as "tốt nhất", "số 1" or "hàng đầu" (Luật Quảng cáo 2012, Điều 8). Third-party award names may be quoted as awards.
- **Customer names, logos and testimonials:** never invent them. Use only the existing customer logos in `web/public/images/customers/` and the existing stories.
- **Customer-count claim:** use exactly `site.customersClaim` ("Hơn 1.000+ doanh nghiệp đã tin dùng"). No other invented stats.
- **No prices:** quote-only ("Liên hệ báo giá").
- **Promo** (real): 1 year free for businesses with under 100 employees, until 31/03/2027.
  - Use `site.promo` and `promoActive()` from `web/src/config/site.ts`.
- **No certification claims** (ISO, SOC 2, …) unless they are verified.
- **Product features:** the authoritative feature list of the real system (HrOnline_Goc) is being re-verified.
  - Describe product capability at the generic module level only: hồ sơ, hợp đồng, chấm công, ca, đơn từ, tính lương, BHXH, thuế TNCN, tuyển dụng, đào tạo, KPI/đánh giá, quy trình duyệt, báo cáo, mobile app.
  - Do not claim specific AI agents or AI features as running.
  - Do not cite screen counts or numbers of templates/agents.
- **Personal data:** never use real personal data. Never put passwords or tokens in files.
- **Data submissions:** never send data to unverified external endpoints. Forms post only to our own API.
- **Legal facts:** must be current as of 12/2026 and cite the law, decree or circular plus the article number.
  - When unsure, say so or leave the fact out.
  - `docs/LEGAL_FACTS_2026-12.md` is the shared fact table. The knowledge agent creates it first; others read it.
  - The network blocks thuvienphapluat and vbpl. WebSearch works.
- **Content:** every piece must be deep and start from the customer's real pain points. No thin, duplicated or mass-AI filler.
- **SEO:** never delete or redirect articles to the home page. Keep existing slugs, keys and URLs.

## Accessibility and quality
- axe has 0 violations.
- No horizontal overflow at 1440, 1024, 390 and 320 px.
- Visible focus, landmarks, alt text and correct heading order.
- Both VI and EN must exist for every string.

## Working rules
- Edit only the files in your scope. For shared files (`routes.ts`, `registry.ts`, `App.tsx`, `entry-server.tsx`, `seo/head.ts`, `content/*/ui.ts`, `Header.tsx`, `Footer.tsx`), make small additive edits and re-read the file right before each edit.
- Use your own dev server port, given in your task. Chromium and Playwright are preinstalled (`require('playwright')`).
- Typecheck with `cd web && npx tsc --noEmit -p .`
- Article validator: `node scripts/validate-articles.mjs`
- No `npm run build` unless your task says so.
- Save screenshots to `docs/review/v3/<your-area>/` as compressed JPG with quality about 70, so they are durable.
- Keep token use lean:
  - Do not paste huge files into your context.
  - Prefer scripts for bulk generation.
  - Do not re-read the same large file repeatedly.
- **Final report:** at most 40 lines. List files, decisions that need the owner, and uncertain facts.
