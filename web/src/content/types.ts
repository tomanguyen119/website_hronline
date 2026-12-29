import type { AgentCode, ArticleKey, IndustryKey, SolutionKey, StoryKey } from '../i18n/routes';
import type { ShotId } from './shots';

/**
 * CONTENT CONTRACT (see docs/content-contract.md). VI files define the data; EN files must have the identical shape.
 * Only describe what HrOnline 2.0 (/home/user/hronline2) actually does. Never mark something "live" that the app does not do.
 */
/** live = in the product today · setup = in the product, needs a contract, key, device or setting on the customer side · soon = planned. */
export type FeatureStatus = 'live' | 'setup' | 'soon';

export interface FeatureItem { text: string; status: FeatureStatus }
export interface FeatureGroup { title: string; status?: FeatureStatus; items: (string | FeatureItem)[] }
export interface Benefit { title: string; text: string }
export interface Faq { q: string; a: string }

/** A module (feature) page: /tinh-nang-cham-cong.html … */
export interface SolutionContent {
  key: SolutionKey;
  /** Module family shown above the name, e.g. "Nhân sự cốt lõi", "Chấm công & Tiền lương", "AI HRM". */
  product: string;
  name: string; // menu / card name, e.g. "Chấm công"
  short: string; // card description (1 sentence, ≤ 140 chars)
  metaTitle: string; // ≤ 65 chars incl. "| HROnline"
  metaDescription: string; // 140–160 chars
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  highlights?: string[];
  /** Detailed feature groups (content/{vi,en}/solutionDetail.ts), reconciled with the product's feature inventory. */
  groups?: FeatureGroup[];
  benefits?: Benefit[];
  flowTitle: string;
  flow?: string[];
  shots: ShotId[]; // 2–5 real screenshots; first = hero
  /** AI agents that work in this module (optional). */
  agents?: AgentCode[];
  notes?: string[]; // honest scope notes (what needs configuration, roadmap items…)
  related: SolutionKey[]; // 3
  faq?: Faq[]; // 3–5, shown on page + FAQPage JSON-LD
  /** v3 page story (merged from solutionStory.ts). */
  pains?: SolutionStory['pains'];
  process?: SolutionStory['process'];
  capabilities?: (string | FeatureItem)[];
  connections?: SolutionStory['connections'];
}

/** Module page v3 story (content/{vi,en}/solutionStory.ts), merged into SolutionContent. Module-level capability only. */
export interface SolutionStory {
  short: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  /** 3 concrete pains. */
  pains: { title: string; text: string }[];
  /** Exactly 4 stages: input → processing → approval → output/report. */
  process?: { title: string; text: string }[];
  capabilities?: (string | FeatureItem)[];
  /** 3–4 explicit relations: what flows between this module and another. */
  connections?: { k: SolutionKey; text: string }[];
  faq?: Faq[];
}

/** Module page facts reconciled with the product's feature inventory (content/{vi,en}/solutionDetail.ts); merged last. */
export interface SolutionDetail extends Partial<Pick<SolutionContent, 'name' | 'metaTitle' | 'short' | 'metaDescription' | 'heroTitle' | 'heroLead' | 'pains' | 'notes' | 'shots'>> {
  process: { title: string; text: string }[];
  capabilities: (string | FeatureItem)[];
  groups: FeatureGroup[];
  connections: { k: SolutionKey; text: string }[];
  agents?: AgentCode[];
  faq: Faq[];
}

/** An industry page: /giai-phap-phan-mem-nhan-su-nganh-san-xuat … */
/** HR processes used to group an industry's capability checklist (labels live in pages/Industries.tsx). */
export type IndustryProcess = 'recruit' | 'onboard' | 'time' | 'payroll' | 'insurance' | 'training' | 'performance' | 'offboard';
/** Filter groups on the industries hub. */
export type IndustryGroup = 'production' | 'commerce' | 'services' | 'knowledge' | 'enterprise';

export interface IndustryContent {
  key: IndustryKey;
  name: string;
  /** One-line pain point: shown on the hub grid, menus and cards. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  group: IndustryGroup;
  /** Workforce profile: headcount mix, shift pattern, wage structure, turnover (qualitative, no invented stats). */
  workforce: { label: string; text: string }[];
  /** Real pain points with a concrete situation, each paired with how it is handled at module level (5–6). */
  pains: { title: string; text: string; answer: string }[];
  /** Industry-specific legal points; `cite` names the law/decree and article. */
  legal: { topic: string; rule: string; cite: string }[];
  /** HR capability checklist grouped by process (generic module level only). */
  capabilities: Partial<Record<IndustryProcess, string[]>>;
  /** Typical monthly HR cycle. */
  workflow: { when: string; text: string }[];
  /** HR metrics worth tracking. */
  metrics: { name: string; why: string }[];
  /** Page ids (category:*, solution:*, article:*) for related knowledge. */
  related: string[];
  modules: SolutionKey[]; // 4–8 relevant modules
  shot: ShotId; // hero
  faq: Faq[];
  /** Legacy v2 fields, no longer rendered. */
  context?: string[];
  operations?: Benefit[];
  solution?: string[];
  agents?: AgentCode[];
  benefits?: Benefit[];
  questions?: string[];
  gallery?: ShotId[];
}

/**
 * AI agents. Modes are the real ones of HrOnline 2.0 (ai.AgentSetting.Mode 0–3): off · assist · semi-auto · auto.
 * No agent ever approves, signs, pays, changes salary/contracts, deletes or sends anything outside (db/0082_ai_agents.sql).
 */
export type AgentMode = 'off' | 'assist' | 'semi' | 'auto';
export type AgentIcon = 'director' | 'profile' | 'contract' | 'clock' | 'leave' | 'payroll' | 'insurance' | 'tax' | 'recruit'
  | 'training' | 'kpi' | 'okr' | 'task' | 'knowledge' | 'payslip' | 'shift' | 'chat' | 'request' | 'approval' | 'lifecycle'
  | 'talent' | 'news' | 'report' | 'setup' | 'security';
export interface AgentCard {
  code: AgentCode;
  icon: AgentIcon;
  name: string; // e.g. "Agent Chấm công"
  module: SolutionKey; // module it belongs to
  short: string; // one sentence for cards/menus
  trigger: string; // when it runs (schedule / event / on demand)
  does: string[]; // 2–4 things it checks / proposes
  never: string; // its hard limit in one sentence
  /** Only when the agent is not simply available: 'setup' = needs the customer's AI key or configuration. */
  status?: FeatureStatus;
  statusNote?: string;
}
export interface AgentGroup { title: string; lead: string; agents: AgentCard[] }
export interface AgentDetail {
  summary: string; // hero lead + meta description (≤ 160 chars)
  who: string; // who receives the result
  reads: string[]; // data it reads (plain language)
  checks: string[]; // what it detects / analyses
  proposes: string[]; // proposals it can create (internal actions waiting for approval)
  result: string[]; // what the person receives after a run
  example: string[]; // illustrative scenario with demo data, 3–5 steps
  shot?: ShotId;
  faq?: Faq[];
  /** v3 agent pages (pages/Agents.tsx). */
  metaTitle?: string; // unique <title>
  metaDescription?: string; // <meta description> when the hero summary is too long for it (120–160 chars)
  pain?: { title: string; lead: string; points: { title: string; text: string }[] };
  screen?: AgentScreen; // code-built illustration of the example (sample data)
  guards?: string[]; // what this agent never does
  modules?: SolutionKey[]; // related HROnline modules
  related?: AgentCode[]; // related agents
  /** "Ví dụ trao đổi": one sample question and the agent's answer (illustration, sample data). */
  chat?: { q: string; a: string };
}
/** Sample-data panel drawn in code next to an agent's example: the proposals waiting for a person. */
export interface AgentScreen {
  title: string;
  context: string;
  rows: { who: string; text: string; tag: string; tone: 'warn' | 'ok' | 'info'; source: string }[];
  actions: [string, string];
}
export interface AgentsContent {
  groups: AgentGroup[];
  details: Record<AgentCode, AgentDetail>;
}

/** Customer stories & company news kept from the old site (only what the old site states). */
export interface StoryContent {
  key: StoryKey;
  kind: 'case' | 'news';
  title: string;
  metaTitle?: string; // <title> when the H1 is longer than ~65 chars
  metaDescription: string;
  customer: string; // customer or event name
  industry: string; // free text label, e.g. "Nhà hàng – F&B"
  industryKey?: IndustryKey;
  date: string; // ISO yyyy-mm-dd (old site publish date)
  /** Optional cover: a real HrOnline 2.0 screenshot id (never the old system's images). */
  cover?: ShotId;
  /** Optional customer logo file under /images/customers/ (only logos the old site published). */
  logo?: string;
  summary: string;
  challenge: string[];
  solution: string[];
  results: string[]; // only claims stated on the old site; may be empty
  modules: SolutionKey[];
}
export type StoriesContent = Record<StoryKey, StoryContent>;

export type { ArticleBlock, ArticleFaq } from './articles';
export interface ArticleContent {
  key: ArticleKey;
  title: string;
  description: string;
  metaTitle?: string; // <title> when the H1 is too long for the result snippet
  metaDescription?: string; // <meta description> when the card description is longer than 160 chars
  category: string;
  author: string;
  published: string; // ISO date
  updated?: string;
  readingMinutes: number;
  cover: ShotId;
  related: ArticleKey[];
  modules: SolutionKey[];
}
