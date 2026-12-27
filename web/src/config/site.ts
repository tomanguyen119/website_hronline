/**
 * Site-wide configuration. Contact details default to the PUBLIC company data published on the old hronline.vn
 * (lien-he, gioi-thieu, footer); every value can be overridden by a build-time environment variable (see .env.example).
 * Analytics ids come ONLY from the environment: no id → no script.
 */
const env = import.meta.env;
const clean = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

export const site = {
  /** Canonical host of the old and new site: apex domain, no www. */
  url: (clean(env.VITE_SITE_URL) ?? 'https://hronline.vn').replace(/\/$/, ''),
  appUrl: clean(env.VITE_APP_URL), // HrOnline sign-in (e.g. https://congty.hronline.vn) – optional
  brand: 'HROnline',
  fullName: 'HROnline – The Intelligent HR Management Platform',
  tagline: 'The Intelligent HR Management Platform',
  developer: 'xFlow AI',
  /** The company behind HROnline, as published on the old website. */
  legalEntity: {
    // Per the business registration certificate (MSDN 0319263941, first registered 13/11/2025).
    name: 'Công ty TNHH Công nghệ xFlow',
    nameEn: 'xFlow Technology Company Limited',
    short: 'xFlow',
    taxCode: '0319263941',
    addressCountry: 'VN',
    addressLocality: 'TP. Hồ Chí Minh',
    streetAddress: 'Số 19, đường số 32, Rio Vista, Phường Phước Long',
    foundingDate: '2025',
    /** HROnline has served customers since 2016 (shown as the product's start year). */
    productSince: '2016',
  },
  offices: [
    { vi: 'Trụ sở: Số 19, đường số 32, Rio Vista, Phường Phước Long, TP. Hồ Chí Minh', en: 'Head office: No. 19, Street 32, Rio Vista, Phuoc Long Ward, Ho Chi Minh City' },
  ],
  contact: {
    phone: clean(env.VITE_CONTACT_PHONE) ?? '0988 849 119', // hotline
    tel: clean(env.VITE_CONTACT_TEL) ?? '(028) 66 849 119', // switchboard
    email: clean(env.VITE_CONTACT_EMAIL) ?? 'danh.nguyen@hronline.vn',
    zalo: clean(env.VITE_CONTACT_ZALO) ?? 'https://zalo.me/568717865762599232', // Zalo OA "Hronline nền tảng quản lý nhân sự"
    zaloOaId: '568717865762599232', // phone number or full https://zalo.me/... link
    address: clean(env.VITE_CONTACT_ADDRESS),
  },
  analytics: {
    gtmId: clean(env.VITE_GTM_ID),
    ga4Id: clean(env.VITE_GA4_ID),
    metaPixelId: clean(env.VITE_META_PIXEL_ID),
  },
  /** Version of the privacy / consent text shown on the lead forms; stored with every lead. */
  founder: {
    name: 'Nguyễn Thành Danh',
    title: { vi: 'CEO & Founder', en: 'CEO & Founder' },
    photo: '/images/team/nguyen-thanh-danh-800.webp' as string | undefined,
    quote: {
      vi: 'Người làm nhân sự xứng đáng có thời gian cho con người, chứ không phải cho bảng tính. HROnline ra đời để gánh phần việc lặp lại – chấm công, tính lương, giấy tờ, thủ tục – và để mỗi người làm nhân sự ở Việt Nam có một nơi học hỏi, tra cứu luật và biểu mẫu mỗi ngày. Chúng tôi xây dựng từ thực tiễn doanh nghiệp Việt, với khát vọng đưa một nền tảng nhân sự Việt Nam ra thế giới.',
      en: 'HR people deserve to spend their time on people, not spreadsheets. HROnline exists to carry the repetitive work – timekeeping, payroll, paperwork, procedures – and to give every HR professional in Vietnam a place to learn and look up laws and templates every day. We build from the reality of Vietnamese businesses, with the ambition of taking a Vietnamese HR platform to the world.',
    },
  },
  reviewer: { name: 'Nguyễn Thành Danh', role: { vi: 'CEO & Founder HROnline', en: 'CEO & Founder, HROnline' } },
  promo: { endsOn: '2027-03-31', maxEmployees: 100, freeMonths: 12 },
  /**
   * Running campaigns next to the promo. `key` is what the lead form sends (?campaign=… → LeadRules.Campaigns in the API).
   * endDate 'YYYY-MM-DD' or null: null = no end date, and the pages say nothing about one; once set, they show "đến DD/MM/YYYY"
   * and the campaign disappears after that day (campaignActive()).
   */
  campaigns: {
    dataMigration: { key: 'data-migration', endDate: null as string | null },
    /** The 1-year-free promo (site.promo); links carry ?promo=free-1-year, recorded as this campaign. */
    freeYear: { key: 'free-1-year', endDate: '2027-03-31' as string | null },
  },
  /** AI Agent availability (pages/Agents.tsx). 'live' = present tense, no badge; 'soon' = "Sắp ra mắt" badge + coming-soon hero line. */
  /** Default 'live'. VITE_AI_AGENTS_STATUS=soon previews the coming-soon state without editing this file. */
  aiAgents: { status: (env?.VITE_AI_AGENTS_STATUS === 'soon' ? 'soon' : 'live') as 'live' | 'soon' },
  /**
   * Partner programme (/doi-tac). Commission policy is the owner's decision: leave undefined until it is set, and the page
   * shows the generic wording from the partner content instead of numbers. Example: { referral: { vi: '…', en: '…' } }.
   */
  partner: {
    commission: undefined as PartnerCommission | undefined,
  },
  customersClaim: { vi: 'Hơn 1.000+ doanh nghiệp đã tin dùng', en: 'Trusted by 1,000+ businesses' },
  consentVersion: '2026-12-hr1',
};

/** Localised text per partner type, shown only when set. */
export type LocalText = { vi: string; en: string };
export interface PartnerCommission { referral?: LocalText; collaborator?: LocalText; reseller?: LocalText; paymentTerms?: LocalText }

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;
export const zaloHref = (z: string) => (z.startsWith('http') ? z : `https://zalo.me/${z.replace(/[^\d]/g, '')}`);

declare const __BUILD_DATE__: string;
export const buildDate: string = typeof __BUILD_DATE__ === 'string' ? __BUILD_DATE__ : new Date().toISOString().slice(0, 10);
export const promoActive = (): boolean => buildDate <= site.promo.endsOn;

export type Campaign = { key: string; endDate: string | null };
export type CampaignKey = keyof typeof site.campaigns;
export const campaignActive = (c: Campaign): boolean => !c.endDate || buildDate <= c.endDate;
/** "đến 31/03/2027" / "until 31/03/2027", or '' when the campaign has no end date. */
export const campaignUntil = (c: Campaign, locale: 'vi' | 'en'): string => {
  if (!c.endDate) return '';
  const [y, m, d] = c.endDate.split('-');
  return `${locale === 'vi' ? 'đến' : 'until'} ${d}/${m}/${y}`;
};
/** The campaign whose key a URL carries (?campaign=data-migration), if it is running. */
export const campaignByKey = (key: string | null | undefined): Campaign | undefined =>
  Object.values(site.campaigns).find(c => c.key === key && campaignActive(c));
