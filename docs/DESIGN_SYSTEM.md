# HROnline design system (brand identity v2)

Source: `docs/brand/brand-identity-v2.png`. Tokens: `web/tailwind.config.js`. Base styles: `web/src/index.css`. Primitives: `web/src/components/ui.tsx`.

## Principles
- Restraint and white space: a section does one job and has one accent.
- Flat cards with a 1px `border-line` border and `shadow-card`; hover uses `shadow-lift`.
- No gradients on text or behind body text. `.text-gradient` now renders as solid primary.
- One icon per card, only when it means something.
- Navy is for dark bands, the CTA band, the promo bar and the footer.

## Colour
| Token | Hex | Use |
|---|---|---|
| `brand-600` | #2878C8 | Primary: buttons, links, accents |
| `brand-700` | #1E62A8 | Link text, hover |
| `accent-500` | #00A99D | Secondary fills |
| `accent-300` | #14BBA6 | Accent on navy |
| `accent-700` | #007A70 | Teal text on white (AA) |
| `tint` | #E8F5FC | Background band |
| `mint` | #E3F8F3 | Surface band, promo |
| `navy` | #0B2545 | Dark bands, footer |
| `line` | #DCE7F1 | Borders |
| `ink` / `ink-muted` | #0B1F3A / #45556C | Text |

## Type (Inter only, 400/500/600/700)
`text-display-xl` (hero H1), `text-display`, `text-h2` (section titles), `text-h3`, `text-h4` (card titles), `text-lead`, `text-body`, `text-small`, `text-eyebrow` (uppercase labels). Headings use `font-bold` or `font-semibold`, with tracking built into the scale.

## Rhythm
`Section size="sm|md|lg"` gives 48/64, 64/96 or 80/128 px of vertical padding. `SectionHead` leaves 40 to 56 px below itself. Cards use 20, 24 or 28 px of padding, and grids use `gap-4` or `gap-5`. The container is 1240 px wide.

## Primitives (`components/ui.tsx`)
- **Layout:** `Container`, `Section` (tone `white|tint|mint|dark`, optional `wave`), `SectionHead` (eyebrow, title, lead, optional `accent`).
- **Actions:** `LinkButton` and `Button` (variants `primary|accent|outline|ghost|white|light`), `TextLink`.
- **Content:**
  - `Card` (with `to`, it becomes a link), `IconBox`, `Tag`, `Stat` (verified figures only), `CheckList`, `Steps`.
  - `Tabs` (follows the ARIA tabs pattern).
  - `Callout` (`info|tip|warn|law`).
  - `DataTable` (a focusable scroll region with a caption).
  - `Prose` (`.prose-hr`) for long-form text.
  - `FaqList`, `IconTile`, `StatusBadge`.
- **Chips:** links mode, or toggle mode with `selected` and `onToggle`. Toggle mode wraps the list in `<div role="group" aria-label>`.

## Shared navigation data
`components/knowledgeLinks.ts` lists the knowledge-centre entries used by the header, home page and footer. An entry stays hidden until its route id exists in `i18n/routes.ts`.
