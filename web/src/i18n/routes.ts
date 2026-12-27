import { articleRecords } from '../content/articles';
import knowledgeIndex from 'virtual:knowledge-index';
import quizIndex from '../knowledge/quizIndex.json';

export type Locale = 'vi' | 'en';
export const locales: Locale[] = ['vi', 'en'];

/**
 * URL POLICY (SEO migration, see docs/seo-redirect-map.csv):
 * - Vietnamese pages keep the EXACT paths of the old hronline.vn (no /vi prefix, legacy ".html" module pages,
 *   legacy industry slugs, blog posts at the site root). Never change a Vietnamese path that exists in docs/seo-url-inventory.csv.
 * - English pages live under /en/.
 */

/** Product modules (feature pages). VI path = legacy URL where one existed. */
export const solutionKeys = ['core-hr', 'attendance', 'shifts', 'requests', 'payroll', 'insurance-tax', 'recruitment', 'training', 'performance',
  'rewards', 'workflow', 'documents', 'esign', 'assets', 'tasks', 'work-reports', 'teams', 'comms', 'calendar', 'analytics', 'nocode', 'mobile', 'ai'] as const;
export type SolutionKey = (typeof solutionKeys)[number];

export const industryKeys = ['fdi', 'manufacturing', 'construction', 'real-estate', 'retail', 'fnb', 'technology', 'education', 'agriculture',
  'healthcare', 'services', 'logistics', 'hospitality', 'multi-branch',
  // v3 additions
  'garment', 'finance', 'bpo', 'security', 'pharma', 'transport', 'soe'] as const;
export type IndustryKey = (typeof industryKeys)[number];

/** AI agents as implemented in HrOnline 2.0 (agent keys in the application). */
export const agentKeys = ['hr.master', 'hr.profile', 'hr.contract', 'att.timesheet', 'att.leave', 'pay.payroll', 'ins.insurance', 'tax.pit',
  'rec.recruitment', 'el.training', 'kpi.scorecard', 'okr.objective', 'wrk.hrtask', 'dms.knowledge'] as const;
export type AgentCode = (typeof agentKeys)[number];

/** Customer stories & news kept from the old site (same slugs). Content: src/content/{vi,en}/stories.ts */
export const storyKeys = ['sushi-tei', 'pi-group', 'white-palace', 'coffee-chain', 'lucky-zone', 'jumbo-seafood', 'gas-south', 'vt-healthcare',
  'ttcl', 'ql-vietnam', 'manufacturing-payroll', 'service-attendance', 'recruitment-digital', 'tech-okr',
  'softone-award-2021', 'seminar-digital-breakthrough', 'seminar-hcmc'] as const;
export type StoryKey = (typeof storyKeys)[number];

/** Blog categories. The legacy URL /kien-thuc-nhan-su is now the knowledge-centre hub (kc-hub), which also lists the "hr" articles. */
export const categoryKeys = ['hr', 'payroll', 'attendance', 'recruitment', 'training', 'performance', 'labor-law', 'pit', 'social-insurance', 'digital', 'ai', 'future'] as const;
export type CategoryKey = (typeof categoryKeys)[number];

export type ArticleKey = string;
export const articleKeys: ArticleKey[] = articleRecords.map(a => a.key);
/** Pillar articles shown on the home page. */
export const featuredArticleKeys: ArticleKey[] = ['gross-to-net-salary', 'kpi-guide', 'labor-law-2026-changes'];

export type PageKind = 'home' | 'product' | 'solutions' | 'solution' | 'features' | 'industries' | 'industry' | 'ai-hrm' | 'agents' | 'agent'
  | 'about' | 'consultation' | 'demo' | 'thanks' | 'insights' | 'category' | 'article' | 'privacy' | 'pricing' | 'quote'
  | 'customers' | 'story' | 'resources' | 'security' | 'architecture' | 'partners'
  // Knowledge centre (src/knowledge, src/pages/Knowledge*.tsx)
  | 'kc-hub' | 'kc-templates' | 'kc-template' | 'kc-laws' | 'kc-law' | 'kc-tools' | 'kc-tool' | 'kc-glossary' | 'kc-calendar'
  // Quizzes, assessments and certificates (src/pages/Quizzes.tsx, src/pages/Certificate.tsx)
  | 'kc-quizzes' | 'kc-quiz' | 'kc-quiz-result' | 'kc-certificate' | 'kc-verify';

export interface PageDef {
  id: string; kind: PageKind; param?: string; paths: Record<Locale, string>; noindex?: boolean;
  /** Robots value overriding the noindex default (e.g. 'noindex, follow'). */ robots?: string;
  /** Page id whose URL is the canonical of this page (shareable quiz result pages point at their quiz). */ canonicalId?: string;
}

const solutionSlugs: Record<SolutionKey, [string, string]> = {
  'core-hr': ['/tinh-nang-nhan-su.html', 'core-hr'], attendance: ['/tinh-nang-cham-cong.html', 'time-attendance'], shifts: ['/quan-ly-ca.html', 'shift-scheduling'],
  requests: ['/tinh-nang-don-tu.html', 'employee-requests'], payroll: ['/tinh-nang-tien-luong.html', 'payroll'],
  'insurance-tax': ['/tinh-nang-bao-hiem-thue.html', 'insurance-tax'], recruitment: ['/tinh-nang-tuyen-dung.html', 'recruitment'],
  training: ['/quan-ly-dao-tao.html', 'training-elearning'], performance: ['/tinh-nang-danh-gia.html', 'performance-kpi-okr'],
  rewards: ['/tinh-nang-khen-thuong.html', 'recognition-rewards'], workflow: ['/tinh-nang-quy-trinh-duyet.html', 'approval-workflows'],
  documents: ['/tinh-nang-tai-lieu.html', 'document-management'], esign: ['/chu-ky-dien-tu.html', 'e-signature'], assets: ['/tinh-nang-tai-san.html', 'asset-management'],
  tasks: ['/tinh-nang-quan-ly-cong-viec.html', 'tasks-projects'], 'work-reports': ['/bao-cao-tuan.html', 'work-reports'], teams: ['/quan-ly-nhom.html', 'team-chat'],
  comms: ['/tinh-nang-truyen-thong-noi-bo.html', 'internal-communications'], calendar: ['/tinh-nang-lich-bieu.html', 'calendar-booking'],
  analytics: ['/tinh-nang-bao-cao-phan-tich.html', 'hr-analytics'], nocode: ['/tinh-nang-no-code-tu-dong-hoa.html', 'no-code-automation'],
  mobile: ['/ung-dung-di-dong.html', 'mobile-app'], ai: ['/ai-hrm', 'ai-hrm'],
};
const industrySlugs: Record<IndustryKey, [string, string]> = {
  fdi: ['giai-phap-phan-mem-nhan-su-doanh-nghiep-fdi', 'fdi-enterprises'], manufacturing: ['giai-phap-phan-mem-nhan-su-nganh-san-xuat', 'manufacturing'],
  construction: ['giai-phap-phan-mem-nhan-su-nganh-xay-dung', 'construction'], 'real-estate': ['giai-phap-phan-mem-nhan-su-nganh-bat-dong-san', 'real-estate'],
  retail: ['giai-phap-phan-mem-nhan-su-nganh-ban-le', 'retail'], fnb: ['giai-phap-phan-mem-nhan-su-nganh-FnB', 'food-and-beverage'],
  technology: ['giai-phap-phan-mem-nhan-su-nganh-cong-nghe', 'technology'], education: ['giai-phap-phan-mem-nhan-su-nganh-giao-duc', 'education'],
  agriculture: ['giai-phap-phan-mem-nhan-su-nganh-nong-nghiep', 'agriculture'], healthcare: ['giai-phap-phan-mem-nhan-su-nganh-y-te', 'healthcare'],
  services: ['giai-phap-phan-mem-nhan-su-nganh-dich-vu', 'services'], logistics: ['giai-phap-phan-mem-nhan-su-nganh-logistics', 'logistics'],
  hospitality: ['giai-phap-phan-mem-nhan-su-nganh-khach-san', 'hospitality'], 'multi-branch': ['giai-phap-phan-mem-nhan-su-chuoi-da-chi-nhanh', 'multi-branch-enterprises'],
  garment: ['giai-phap-phan-mem-nhan-su-nganh-det-may-da-giay', 'garment-and-footwear'], finance: ['giai-phap-phan-mem-nhan-su-nganh-tai-chinh-ngan-hang-bao-hiem', 'finance-banking-insurance'],
  bpo: ['giai-phap-phan-mem-nhan-su-nganh-bpo-tong-dai', 'bpo-and-contact-centres'], security: ['giai-phap-phan-mem-nhan-su-dich-vu-bao-ve', 'security-services'],
  pharma: ['giai-phap-phan-mem-nhan-su-nganh-duoc-pham', 'pharma-distribution'], transport: ['giai-phap-phan-mem-nhan-su-nganh-van-tai', 'transport-and-fleets'],
  soe: ['giai-phap-phan-mem-nhan-su-doanh-nghiep-nha-nuoc', 'state-owned-enterprises'],
};
const agentSlugs: Record<AgentCode, [string, string]> = {
  'hr.master': ['giam-doc-nhan-su-ai', 'ai-hr-director'], 'hr.profile': ['agent-ho-so-nhan-vien', 'employee-records-agent'],
  'hr.contract': ['agent-hop-dong-lao-dong', 'employment-contract-agent'], 'att.timesheet': ['agent-cham-cong', 'attendance-agent'],
  'att.leave': ['agent-nghi-phep', 'leave-agent'], 'pay.payroll': ['agent-luong-cb', 'payroll-cb-agent'], 'ins.insurance': ['agent-bao-hiem', 'social-insurance-agent'],
  'tax.pit': ['agent-thue-tncn', 'personal-income-tax-agent'], 'rec.recruitment': ['agent-tuyen-dung', 'recruitment-agent'],
  'el.training': ['agent-dao-tao', 'training-agent'], 'kpi.scorecard': ['agent-kpi', 'kpi-agent'], 'okr.objective': ['agent-okr', 'okr-agent'],
  'wrk.hrtask': ['agent-cong-viec-hr', 'hr-task-agent'], 'dms.knowledge': ['agent-tai-lieu-tri-thuc', 'knowledge-agent'],
};
const storySlugs: Record<StoryKey, [string, string]> = {
  'sushi-tei': ['giai-phap-quan-ly-cham-cong-hieu-qua-cho-sushi-tei-voi-phan-mem-hronline', 'sushi-tei-attendance'],
  'pi-group': ['hien-dai-hoa-quan-ly-dao-tao-pi-group-tim-kiem-giai-phap-cung-hronline', 'pi-group-training'],
  'white-palace': ['hronline-giai-phap-quan-ly-dao-tao-hieu-qua-cho-white-palace', 'white-palace-training'],
  'coffee-chain': ['hronline-phan-mem-tinh-luong-toi-uu-hoa-cho-doanh-nghiep-chuoi-coffee', 'coffee-chain-payroll'],
  'lucky-zone': ['tang-cuong-hieu-qua-tuyen-dung-voi-phan-mem-tuyen-dung-hronline-tai-lucky-zone', 'lucky-zone-recruitment'],
  'jumbo-seafood': ['toi-uu-hoa-quan-ly-cham-cong-tinh-luong-tai-jumbo-seafood-viet-nam-voi-hronline', 'jumbo-seafood-attendance-payroll'],
  'gas-south': ['softone-hop-tac-cung-gas-south-trien-khai-giai-phap-hronline', 'gas-south'],
  'vt-healthcare': ['softone-va-vt-healthcare-buoc-tien-moi-trong-so-hoa-quan-ly-nhan-su-nganh-y-te', 'vt-healthcare'],
  ttcl: ['ttcl-viet-nam-khac-phuc-thach-thuc-voi-phan-mem-quan-ly-du-an-hronline', 'ttcl-vietnam'],
  'ql-vietnam': ['ql-vietnam-vuot-qua-thach-thuc-quan-ly-nhan-su-voi-phan-mem-quan-ly-hien-dai', 'ql-vietnam'],
  'manufacturing-payroll': ['tien-ich-va-hieu-qua-cua-phan-mem-tinh-luong-hronline-doi-voi-cac-doanh-nghiep-san-xuat', 'manufacturing-payroll'],
  'service-attendance': ['phan-mem-cham-cong-hronline-giai-phap-toi-uu-cho-cac-doanh-nghiep-nganh-dich-vu', 'service-attendance'],
  'recruitment-digital': ['phan-mem-tuyen-dung-hronline-so-hoa-quy-trinh-tuyen-dung-cua-doanh-nghiep', 'digital-recruitment'],
  'tech-okr': ['quan-tri-muc-tieu-voi-hronline-chia-khoa-cho-su-thanh-cong-cua-cac-doanh-nghiep-cong-nghe', 'tech-okr'],
  'softone-award-2021': ['softone-nhan-giai-thuong-thuong-hieu-hang-dau-viet-nam-2021', 'softone-top-brand-2021'],
  'seminar-digital-breakthrough': ['hoi-thao-but-pha-trong-chuyen-doi-so-cac-giai-dap-ve-thi-truong-va-phap-ly', 'seminar-digital-breakthrough'],
  'seminar-hcmc': ['hoi-thao-chuyen-doi-so-cho-cac-doanh-nghiep-tai-tphcm', 'seminar-digital-transformation-hcmc'],
};
const categorySlugs: Record<CategoryKey, [string, string]> = {
  hr: ['/blog/quan-tri-nhan-su', 'hr-management'], payroll: ['/blog/tien-luong', 'payroll'], attendance: ['/blog/cham-cong', 'time-attendance'],
  recruitment: ['/blog/tuyen-dung', 'recruitment'], training: ['/blog/dao-tao', 'training'], performance: ['/blog/danh-gia-hieu-suat', 'performance'],
  'labor-law': ['/blog/luat-lao-dong', 'labor-law'], pit: ['/blog/thue-tncn', 'personal-income-tax'], 'social-insurance': ['/blog/bao-hiem-xa-hoi', 'social-insurance'],
  digital: ['/blog/chuyen-doi-so-nhan-su', 'hr-digital-transformation'], ai: ['/blog/ai-quan-tri-nhan-su', 'ai-in-hr'],
  future: ['/blog/tuong-lai-nganh-nhan-su', 'future-of-hr'],
};
const knowledgeSections: [string, string, string, string][] = [
  ['template', 'kc-templates', '/bieu-mau-nhan-su', '/en/hr-templates'], ['law', 'kc-laws', '/van-ban-luat-nhan-su', '/en/hr-laws'],
  ['tool', 'kc-tools', '/cong-cu-tinh-nhan-su', '/en/hr-calculators'],
];
const articleSlugs = new Map(articleRecords.map(a => [a.key, [a.vi, a.en] as const]));

export const pages: PageDef[] = [
  { id: 'home', kind: 'home', paths: { vi: '/', en: '/en' } },
  { id: 'product', kind: 'product', paths: { vi: '/san-pham', en: '/en/product' } },
  { id: 'features', kind: 'features', paths: { vi: '/tinh-nang', en: '/en/features' } },
  ...solutionKeys.map(k => ({ id: `solution:${k}`, kind: 'solution' as const, param: k, paths: { vi: solutionSlugs[k][0], en: `/en/features/${solutionSlugs[k][1]}` } })),
  { id: 'ai-agents', kind: 'agents', paths: { vi: '/agentic-ai', en: '/en/ai-agents' } },
  ...agentKeys.map(k => ({ id: `agent:${k}`, kind: 'agent' as const, param: k, paths: { vi: `/agentic-ai/${agentSlugs[k][0]}`, en: `/en/ai-agents/${agentSlugs[k][1]}` } })),
  { id: 'industries', kind: 'industries', paths: { vi: '/giai-phap', en: '/en/solutions' } },
  ...industryKeys.map(k => ({ id: `industry:${k}`, kind: 'industry' as const, param: k, paths: { vi: `/${industrySlugs[k][0]}`, en: `/en/solutions/${industrySlugs[k][1]}` } })),
  { id: 'security', kind: 'security', paths: { vi: '/bao-mat-he-thong', en: '/en/security' } },
  { id: 'architecture', kind: 'architecture', paths: { vi: '/kien-truc-cong-nghe', en: '/en/technology' } },
  { id: 'pricing', kind: 'pricing', paths: { vi: '/bang-gia', en: '/en/pricing' } },
  { id: 'quote', kind: 'quote', paths: { vi: '/bang-gia/nhan-bao-gia', en: '/en/pricing/request-a-quote' } },
  { id: 'customers', kind: 'customers', paths: { vi: '/Chuyen-doi-so', en: '/en/customers' } },
  ...storyKeys.map(k => ({ id: `story:${k}`, kind: 'story' as const, param: k, paths: { vi: `/${storySlugs[k][0]}`, en: `/en/customers/${storySlugs[k][1]}` } })),
  { id: 'resources', kind: 'resources', paths: { vi: '/tai-lieu', en: '/en/resources' } },
  { id: 'about', kind: 'about', paths: { vi: '/gioi-thieu', en: '/en/about' } },
  { id: 'partners', kind: 'partners', paths: { vi: '/doi-tac', en: '/en/partners' } },
  { id: 'consultation', kind: 'consultation', paths: { vi: '/lien-he', en: '/en/contact' } },
  { id: 'demo', kind: 'demo', paths: { vi: '/dat-lich-demo', en: '/en/book-a-demo' } },
  { id: 'thanks', kind: 'thanks', paths: { vi: '/cam-on', en: '/en/thank-you' }, noindex: true },
  { id: 'insights', kind: 'insights', paths: { vi: '/blog', en: '/en/insights' } },
  ...categoryKeys.map(k => ({ id: `category:${k}`, kind: 'category' as const, param: k, paths: { vi: categorySlugs[k][0], en: `/en/insights/topic/${categorySlugs[k][1]}` } })),
  ...articleKeys.map(k => ({ id: `article:${k}`, kind: 'article' as const, param: k, paths: { vi: `/${articleSlugs.get(k)![0]}`, en: `/en/insights/${articleSlugs.get(k)![1]}` } })),
  // Knowledge centre: hub at the legacy /kien-thuc-nhan-su URL, then templates, laws, calculators, glossary and calendar.
  { id: 'kc-hub', kind: 'kc-hub', paths: { vi: '/kien-thuc-nhan-su', en: '/en/hr-knowledge' } },
  ...knowledgeSections.flatMap(([type, list, vi, en]) => [
    { id: list, kind: list as PageKind, paths: { vi, en } },
    ...knowledgeIndex.filter(k => k.type === type).map(k => ({ id: `kc-${type}:${k.key}`, kind: `kc-${type}` as PageKind, param: k.key, paths: { vi: `${vi}/${k.vi}`, en: `${en}/${k.en}` } })),
  ]),
  { id: 'kc-glossary', kind: 'kc-glossary', paths: { vi: '/tu-dien-nhan-su', en: '/en/hr-glossary' } },
  { id: 'kc-calendar', kind: 'kc-calendar', paths: { vi: '/lich-phap-ly-nhan-su', en: '/en/hr-compliance-calendar' } },
  // Quizzes: index, one page per quiz, a shareable static page per outcome (noindex, follow; canonical = the quiz), certificate and verification.
  { id: 'quizzes', kind: 'kc-quizzes', paths: { vi: '/trac-nghiem-nhan-su', en: '/en/hr-quizzes' } },
  ...quizIndex.flatMap(q => [
    { id: `quiz:${q.key}`, kind: 'kc-quiz' as const, param: q.key, paths: { vi: `/trac-nghiem-nhan-su/${q.vi.slug}`, en: `/en/hr-quizzes/${q.en.slug}` } },
    ...q.outcomes.map(o => ({ id: `quiz-result:${q.key}:${o.key}`, kind: 'kc-quiz-result' as const, param: `${q.key}:${o.key}`, noindex: true, robots: 'noindex, follow', canonicalId: `quiz:${q.key}`,
      paths: { vi: `/trac-nghiem-nhan-su/${q.vi.slug}/ket-qua/${o.vi}`, en: `/en/hr-quizzes/${q.en.slug}/result/${o.en}` } })),
  ]),
  { id: 'certificate', kind: 'kc-certificate', noindex: true, paths: { vi: '/chung-nhan', en: '/en/certificate' } },
  { id: 'verify-certificate', kind: 'kc-verify', noindex: true, paths: { vi: '/xac-thuc-chung-nhan', en: '/en/verify-certificate' } },
  { id: 'privacy', kind: 'privacy', paths: { vi: '/chinh-sach-bao-mat-a1138', en: '/en/privacy-policy' } },
];

const byId = new Map(pages.map(p => [p.id, p]));
export const pathOf = (id: string, locale: Locale): string => {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown page ${id}`);
  return p.paths[locale];
};
export const pageById = (id: string) => byId.get(id);

const byPath = new Map<string, { page: PageDef; locale: Locale }>();
for (const p of pages) for (const l of locales) {
  const k = p.paths[l].toLowerCase();
  if (byPath.has(k)) throw new Error(`Duplicate path ${p.paths[l]} (${p.id} / ${byPath.get(k)!.page.id})`);
  byPath.set(k, { page: p, locale: l });
}

/** Normalises a URL path (no trailing slash, no query; case-insensitive like the old IIS site) and finds its page + locale. */
export function matchPath(pathname: string): { page: PageDef; locale: Locale } | undefined {
  const clean = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  return byPath.get(clean);
}

/** Locale of an arbitrary path (for 404 pages): /en/... → en, otherwise vi. */
export const localeOfPath = (pathname: string): Locale => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'vi');

/** The equivalent page in the other language; falls back to that language's home when there is none. */
export const alternatePath = (pathname: string, target: Locale): string => {
  const m = matchPath(pathname);
  return m ? m.page.paths[target] : pathOf('home', target);
};
