# Final QA: pages outside the article and industry areas (VI + EN), 27/12/2026

## Scope and method
- **Pages covered (71 pairs, 142 URLs):**
  - home, product, features, the 24 solution pages, the agent hub and its 20 agents
  - pricing and quote, customers, partners, about, contact, demo, the data-migration campaign
  - security, technology, knowledge hub, templates, laws and tools indexes, glossary, calendar, resources
  - blog index, quizzes and one quiz, verify certificate, privacy, 404
- **Build and server:** `SKIP_FIGURE_IMAGES=1 npm run build`, then a snapshot of `dist` served with `vite preview --port 5217`.
  - Pages were requested with a trailing slash, because `vite preview` serves the home HTML for `/gioi-thieu` without it, which fakes hydration errors.
- **Scripts:** in `/tmp/claude-0/s/188132191719/scratchpad/qa/`.
  - `qa.cjs` runs each page at 1440, 1024, 390 and 320. It checks overflow, clipped text, broken images, console and page errors, HTTP 4xx, axe WCAG 2.1 AA (at 1440 and 390), exactly one H1, tap targets of at least 44px (at 390 and 320) and whether the mobile CTA bar covers the footer.
  - `func.cjs` checks:
    - every link to a form, with its params and values
    - that each form prefills from its params
    - the language switch on every page
    - FAQ toggling, by mouse and by keyboard
    - the desktop mega menus by keyboard (Enter opens and moves focus in; Escape closes and returns focus)
  - `mm.cjs` checks the mobile menu.
  - `hyd.cjs` diffs the SSR output against the client render.

## Result after the fixes (final build)
| Check | Before | After |
|---|---|---|
| Horizontal overflow (4 widths) | 0 | 0 (the 320px header overflow from the first tap-target pass is fixed) |
| axe violations | 4 (`scrollable-region-focusable` on the security and technology tables) | 0 |
| Pages without exactly one H1 / broken images / console errors / 4xx | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| Hydration errors (edited pages) | 0 | 0 |
| Mobile CTA bar covering content | no | no |
| Tap targets under 44px at 390, shared chrome | header (logo 26px, language 32px, menu 36px, promo link 18px), breadcrumbs 32px, all footer links (16–23px), FAQ summaries 34px, chips and filters 36–40px, glossary letters 36px, form selects 43px, contact links 23px, mobile menu items about 37px | all 44px or more, except the inline "Chính sách bảo mật" link inside the consent sentence (WCAG 2.5.8 inline exception) |
| Form links and params | all valid (`module`, `package`, `source`, `campaign=data-migration`, `promo=free-1-year`) | the same; `?promo=free-1-year` now also shows a confirmation box on the form |
| Language switch / FAQ / desktop menus / mobile menu | OK | OK (mobile menu: 44px button, Escape closes it, following a link closes it) |

## Fixes (files)
- **Shared chrome**
  - `components/Header.tsx`:
    - 44px logo, language and menu targets
    - smaller logo below 360px, which fixes the 320px overflow
    - 44px mobile menu items
    - balanced wrapping of the promo line
  - `components/Breadcrumbs.tsx`: 44px hit area with no change to the layout.
  - `components/Footer.tsx`:
    - On mobile, the link columns become disclosure buttons (`aria-expanded`). Every link stays in the SSR HTML.
    - Tighter spacing and 44px links. The footer is about 3,070px tall at 390 before and about 1,100px after.
    - Desktop is unchanged.
- **Components:**
  - `components/ui.tsx`: 44px hit areas for TextLink, FAQ summary and Chips.
  - `PageHero.tsx`: hero buttons have equal widths on phones.
  - `PromoCard`, `MigrationCard` and `CtaBand`: tighter mobile padding.
  - `cards.tsx` and `content/EditorialCards.tsx`: fixed the half-visible fourth line under `line-clamp`.
  - `home/LogoMarquee.tsx`: 44px "see stories" link.
- **Home hero on mobile** (`home/HeroScene.tsx`, `HomeHero.tsx`): below sm the scene is replaced by two legible cards (payslip and leave approval) at a fixed 15–16px scale. `min-w-0` stops the grid from blowing out at 320.
- **Migration campaign** (`pages/Migration.tsx`): the weak three-bullet hero aside is now a "from → into HROnline" visual.
  - It shows the three sources, the six data groups and the five-step rail, followed by the three commitments.
- **Customers** (`pages/Customers.tsx`): a "next story" CTA tile fills the last row, so 13 stories no longer leave one card alone. The tile follows the filter count.
- **Agent hub** (`pages/Agents.tsx`): group grids are balanced. A group of 4 shows as 2×2 or one row of 4; a group of 5 shows as 3 plus 2 wider cards.
- **Resources** (`pages/Resources.tsx`): a new band links to templates, laws, calculators and quizzes, because the page ended thin after the two gated PDFs.
- **Forms and tables:**
  - `pages/LeadForm.tsx`: promo confirmation box, 44px inputs and contact links.
  - `pages/Partners.tsx`: contact links.
  - `pages/Company.tsx`: pillar links.
  - `Knowledge*.tsx` and `Insights.tsx`: filter chips.
  - `pages/Technology.tsx`: scrollable tables are keyboard-focusable regions.

## Solution pages (handed over, not edited)
Found on `/tinh-nang`, `/san-pham` and the 24 module pages (`Solutions.tsx` and `components/product`):
- The sticky section subnav ("Trước và sau / Quy trình / Chức năng / Kết nối / Kiến thức / Hỏi đáp / AI Agent / Di động") has 40px targets. It should be 44px on mobile.
- The group anchor chips on `/tinh-nang` are 40px.
- On `/san-pham`, the related text links ("Ứng dụng di động", "Bảng giá", …) are 23px.
- On `/tinh-nang` at 1024px, the group summary lines are cut off with an ellipsis ("Records, contracts, decisions, documents…"). They should wrap or be shortened.
- The hero scenes scale down until their text cannot be read at 390 and 320 (the same problem the home hero had). That agent has it in hand.

## Notes and owner decisions
- The footer and contact blocks show the email `danh.nguyen@hronline.vn`, which is a personal mailbox. Consider a role address such as info@ or sales@ (`site.contact`).
- Swipe row for promo and migration: both cards appear together only on pages owned by other agents (solution, industry) and on pricing. I tightened their mobile padding instead of restructuring those pages.
- New VI and EN strings are short and live inline in the components (they follow the existing `locale === 'vi' ? … : …` pattern):
  - the customers "next story" tile
  - the resources band
  - the migration visual labels
  - Nothing claims numbers, customers or certifications.

## Screenshots (before | after)
1. `01-migration-hero-1440.jpg`
2. `02-customers-grid-1440.jpg`
3. `03-agent-groups-1440.jpg`
4. `04-home-hero-390.jpg`
5. `05-footer-390.jpg`
6. `06-resources-1440.jpg`
