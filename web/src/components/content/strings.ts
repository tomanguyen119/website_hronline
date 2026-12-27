import type { Locale } from '../../i18n/routes';

/**
 * UI labels used only by the editorial pages (blog, article, customers, company). Kept here – next to the components that
 * use them – so these pages do not need changes in the shared ui.ts. VI and EN have the same keys.
 */
const vi = {
  toc: 'Mục lục',
  onThisPage: 'Trong bài này',
  share: 'Chia sẻ bài viết',
  copy: 'Sao chép liên kết',
  copied: 'Đã sao chép liên kết',
  shareOn: 'Chia sẻ lên',
  featured: 'Bài nổi bật',
  editorsPick: 'Nên đọc',
  browseTopics: 'Duyệt theo chủ đề',
  latest: 'Bài viết mới nhất',
  read: 'Đọc bài',
  articles: 'bài viết',
  backToBlog: 'Tất cả bài viết',
  inlineCtaText: 'Xem cách phân hệ {module} xử lý nội dung này trên hệ thống thật.',
  explore: 'Khám phá',
  inThisTopic: 'Trong chủ đề này',
  otherTopics: 'Chủ đề khác',
  coverNote: 'Ảnh chụp HrOnline 2.0 với dữ liệu demo',
  figure: 'Hình',
  modulesUsed: 'Phân hệ sử dụng',
  atAGlance: 'Tóm tắt',
  customer: 'Khách hàng',
  organisation: 'Đơn vị',
  allIndustries: 'Tất cả ngành',
  storiesCount: '{n} câu chuyện',
  readStory: 'Đọc câu chuyện',
  readNews: 'Đọc tin',
  company: 'Tin công ty',
  contents: 'Nội dung',
  legalContact: 'Câu hỏi về dữ liệu cá nhân?',
  legalContactText: 'Liên hệ bộ phận hỗ trợ HROnline để được giải đáp về việc thu thập và xử lý dữ liệu.',
  hotline: 'Hotline',
  thanksSteps: ['Chuyên viên xác nhận nhu cầu qua điện thoại hoặc email', 'Khảo sát nhanh quy trình nhân sự hiện tại', 'Đề xuất phạm vi, hình thức triển khai và lịch demo'],
  thanksStepsTitle: 'Điều gì diễn ra tiếp theo',
  readMore: 'Đọc thêm từ blog',
  facts: 'Thông tin nhanh',
  founded: 'Năm thành lập',
  developer: 'Đơn vị phát triển',
  deployment: 'Triển khai',
  deploymentValue: 'On Cloud · On Premise',
  aiAgents: 'AI Agent',
};
export type EditorialStrings = typeof vi;

const en: EditorialStrings = {
  toc: 'Contents',
  onThisPage: 'On this page',
  share: 'Share this article',
  copy: 'Copy link',
  copied: 'Link copied',
  shareOn: 'Share on',
  featured: 'Featured',
  editorsPick: 'Recommended',
  browseTopics: 'Browse by topic',
  latest: 'Latest articles',
  read: 'Read article',
  articles: 'articles',
  backToBlog: 'All articles',
  inlineCtaText: 'See how the {module} module handles this in the real product.',
  explore: 'Explore',
  inThisTopic: 'In this topic',
  otherTopics: 'Other topics',
  coverNote: 'HrOnline 2.0 screenshot with demo data',
  figure: 'Figure',
  modulesUsed: 'Modules used',
  atAGlance: 'At a glance',
  customer: 'Customer',
  organisation: 'Organisation',
  allIndustries: 'All industries',
  storiesCount: '{n} stories',
  readStory: 'Read the story',
  readNews: 'Read more',
  company: 'Company news',
  contents: 'Contents',
  legalContact: 'Questions about personal data?',
  legalContactText: 'Contact HROnline support for anything about how your data is collected and processed.',
  hotline: 'Hotline',
  thanksSteps: ['A consultant confirms your needs by phone or email', 'A quick review of your current HR processes', 'A proposed scope, deployment option and demo schedule'],
  thanksStepsTitle: 'What happens next',
  readMore: 'Read more on the blog',
  facts: 'Quick facts',
  founded: 'Since',
  developer: 'Developed by',
  deployment: 'Deployment',
  deploymentValue: 'On Cloud · On Premise',
  aiAgents: 'AI agents',
};

export const editorial = (locale: Locale): EditorialStrings => (locale === 'en' ? en : vi);

/** Heading anchor: lower-case ASCII (Vietnamese diacritics stripped, đ → d), words joined by "-". */
export function slugify(text: string): string {
  return text.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64) || 'muc';
}

/** Unique ids for a list of headings, in order. */
export function headingIds(texts: string[]): string[] {
  const seen = new Map<string, number>();
  return texts.map(t => {
    const base = slugify(t);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  });
}
