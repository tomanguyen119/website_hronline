# Content contract (A3 → A4)

Source of truth: `web/src/content/types.ts` (TypeScript). This note summarises it. VI and EN files have **identical
structure**; EN imports the same types. Only real HrOnline 2.0 features; `FeatureStatus` = `live | partial | roadmap`.
Screenshots: `ShotId` from `web/src/content/shots.ts` only. No URLs / emails / phone numbers / HTML in texts.

## Files and exports (A4)

| File (vi + en) | Export | Type |
|---|---|---|
| `content/<l>/solutions.ts` | `export const solutions: Record<SolutionKey, SolutionContent>` | one entry per `solutionKeys` (23) |
| `content/<l>/industries.ts` | `export const industries: Record<IndustryKey, IndustryContent>` | one per `industryKeys` (14) |
| `content/<l>/agents.ts` | `export const agents: AgentsContent` = `{ groups: AgentGroup[]; details: Record<AgentCode, AgentDetail> }` | all 14 `agentKeys`, each in exactly one group |
| `content/<l>/agentDetails.ts` (optional helper) | `export const agentDetails: Record<AgentCode, AgentDetail>` imported by agents.ts | |
| `content/<l>/stories.ts` | `export const stories: StoriesContent` (= `Record<StoryKey, StoryContent>`) | one per `storyKeys` (17) |

Import types with `import type { … } from '../types'` and keys from `'../../i18n/routes'`.
Hub-page texts (AI agents hub intro, industries hub intro, customers page, features hub) are in `pages.ts` (A3) – do not put them in A4 files.

## SolutionContent (module page)
`key, product` (module family label, e.g. "Chấm công & Tiền lương"), `name` (menu name), `short` (card, ≤140 chars),
`metaTitle` (≤65 chars incl. "| HROnline"), `metaDescription` (140–160), `eyebrow, heroTitle, heroLead`,
`highlights` (3 short proof points), `groups: FeatureGroup[]` (3–6; `{ title, status?, items: (string | {text, status})[] }`),
`benefits: {title,text}[]` (3–4), `flowTitle, flow: string[]` (4–7 steps), `shots: ShotId[]` (2–5, first = hero),
`agents?: AgentCode[]`, `notes?: string[]` (honest scope), `related: SolutionKey[]` (3), `faq?: {q,a}[]` (3–5 → FAQPage JSON-LD).

## IndustryContent
`key, name, short, metaTitle, metaDescription, heroTitle, heroLead`, `context: string[]` (workforce traits),
`pains: { title, text, answer }[]` (3–5: pain + how HROnline handles it), `operations: {title,text}[]` (3–6 industry-specific HR operations),
`solution: string[]`, `modules: SolutionKey[]` (4–8), `agents?: AgentCode[]`, `benefits: {title,text}[]` (3–4),
`questions: string[]` (questions management can answer from the data), `shot: ShotId` (hero), `gallery: ShotId[]` (3), `faq?`.

## Agents
`AgentMode` (hub page explains it): `off | assist | semi | auto` = ai.AgentSetting.Mode 0–3.
`AgentIcon`: `director | profile | contract | clock | leave | payroll | insurance | tax | recruit | training | kpi | okr | task | knowledge`.
`AgentCard { code, icon, name, module: SolutionKey, short, trigger, does: string[] (2–4), never }`.
`AgentGroup { title, lead, agents: AgentCard[] }`.
`AgentDetail { summary (≤160, meta description), who, reads[], checks[], proposes[], result[], example[] (3–5 steps, demo data), shot?: ShotId, faq? }`.
Run pipeline shown by A3 on the hub: EVENT → ANALYZE → PLAN → APPROVAL → EXECUTE → VERIFY → REPORT → LEARN.

## StoryContent (customers / news, old-site facts only)
`key, kind: 'case' | 'news', title, metaDescription, customer, industry` (label), `industryKey?: IndustryKey`, `date` (ISO, old site),
`cover?: ShotId` (real HrOnline 2.0 screenshot only – never old-system images), `logo?: string` (file name under `/images/customers/`,
available: `a25hotel.webp, angia.webp, gocafe.webp, takako.webp, tanthanh.webp, tenpao.webp` – only these), `summary, challenge[], solution[], results[]` (only claims the old site states; may be `[]`),
`modules: SolutionKey[]`.

## Articles
Article JSON `vi.category` / `en.category` = a `categoryKeys` key; labels come from `pages.ts` → `pages.insights.categories[key]`.
