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
    name: 'Công ty Cổ phần Giải pháp Công nghệ Phần mềm SoftOne',
    nameEn: 'SoftOne Software Technology Solutions JSC',
    short: 'SoftOne',
    addressCountry: 'VN',
    addressLocality: 'TP. Hồ Chí Minh',
    streetAddress: 'Tầng 08, Tòa nhà Pearl Plaza, số 561A Điện Biên Phủ, Phường 25, Quận Bình Thạnh',
    foundingDate: '2016',
  },
  offices: [
    { vi: 'Trụ sở: Tầng 08, Tòa nhà Pearl Plaza, số 561A Điện Biên Phủ, Phường 25, Quận Bình Thạnh, TP. Hồ Chí Minh', en: 'Head office: 8th floor, Pearl Plaza, 561A Dien Bien Phu, Ward 25, Binh Thanh District, Ho Chi Minh City' },
    { vi: 'Văn phòng: Tầng 16, Tòa nhà S6.02, Vinhomes Grand Park, TP. Thủ Đức, TP. Hồ Chí Minh', en: 'Office: 16th floor, S6.02 building, Vinhomes Grand Park, Thu Duc City, Ho Chi Minh City' },
    { vi: 'Chi nhánh Hà Nội: Tầng 2, Tòa nhà 29T1 Hoàng Đạo Thúy, Trung Hòa, Cầu Giấy, Hà Nội', en: 'Hanoi branch: 2nd floor, 29T1 Hoang Dao Thuy, Trung Hoa, Cau Giay, Hanoi' },
  ],
  contact: {
    phone: clean(env.VITE_CONTACT_PHONE) ?? '0988 849 119', // hotline
    tel: clean(env.VITE_CONTACT_TEL) ?? '(028) 66 849 119', // switchboard
    email: clean(env.VITE_CONTACT_EMAIL) ?? 'danh.nguyen@hronline.vn',
    zalo: clean(env.VITE_CONTACT_ZALO), // phone number or full https://zalo.me/... link
    address: clean(env.VITE_CONTACT_ADDRESS),
  },
  analytics: {
    gtmId: clean(env.VITE_GTM_ID),
    ga4Id: clean(env.VITE_GA4_ID),
    metaPixelId: clean(env.VITE_META_PIXEL_ID),
  },
  /** Version of the privacy / consent text shown on the lead forms; stored with every lead. */
  consentVersion: '2026-12-hr1',
};

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;
export const zaloHref = (z: string) => (z.startsWith('http') ? z : `https://zalo.me/${z.replace(/[^\d]/g, '')}`);
