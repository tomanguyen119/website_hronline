/** Data model of the knowledge centre. One JSON file per item in src/knowledge/<type>/<key>.json; VI and EN side by side. */
export type L = 'vi' | 'en';
export interface Faq { q: string; a: string }
export interface Ref { ref: string; text: string }

/** Body of a template as shown in the preview and written to the .docx (scripts/knowledge/build-templates.py). */
export interface DocBlock { h?: string; p?: string[]; fields?: string[]; table?: { cols: string[]; rows: string[][] }; sign?: string[] }
export interface Sheet { name: string; cols: string[]; rows: (string | number)[][]; widths?: number[]; notes?: string[] }

export interface TemplateText {
  slug: string; title: string; summary: string; metaTitle?: string; metaDescription?: string;
  /** The real problem HR runs into without this form. */
  pain: string;
  purpose: string[]; legal: Ref[]; fields: { name: string; note: string }[]; mistakes: string[]; faq: Faq[];
  doc?: { title: string; subtitle?: string; blocks: DocBlock[] };
  sheet?: Sheet;
}
export interface Template {
  key: string; group: TemplateGroup; format: 'docx' | 'xlsx'; order?: number; popular?: boolean; updated: string;
  laws: string[]; tools: string[]; articles: string[];
  vi: TemplateText; en: TemplateText;
}
export const templateGroups = ['recruitment', 'contract', 'onboarding', 'time', 'payroll', 'performance', 'discipline', 'offboarding', 'policy'] as const;
export type TemplateGroup = (typeof templateGroups)[number];

export type LawType = 'code' | 'law' | 'resolution' | 'decree' | 'circular' | 'decision';
export type LawStatus = 'in-force' | 'replaced' | 'upcoming';
export interface LawText {
  slug: string; title: string; summary: string; pain: string; metaTitle?: string; metaDescription?: string;
  mustDo: string[]; keyArticles: Ref[]; faq: Faq[]; note?: string;
}
export interface Law {
  key: string; number: string; type: LawType; issuer: string; issued: string; effective: string; status: LawStatus;
  replaces?: string[]; replacedBy?: string; order?: number; popular?: boolean; confidence?: 'high' | 'medium';
  templates: string[]; tools: string[]; articles: string[];
  vi: LawText; en: LawText;
}

export interface ToolText {
  slug: string; title: string; summary: string; pain: string; metaTitle?: string; metaDescription?: string;
  how: string[]; legal: Ref[]; faq: Faq[]; example?: string;
}
export interface Tool { key: string; calc: string; order?: number; popular?: boolean; laws: string[]; templates: string[]; articles: string[]; vi: ToolText; en: ToolText }

export interface Term { key: string; letter?: string; vi: { term: string; def: string }; en: { term: string; def: string }; see?: string }

export interface CalendarItem {
  date: string; // yyyy-mm-dd, or yyyy-mm for "during the month"
  area: 'tax' | 'insurance' | 'labour' | 'union' | 'holiday';
  vi: { title: string; text: string; ref?: string }; en: { title: string; text: string; ref?: string };
}
