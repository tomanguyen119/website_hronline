import { BookOpen, Calculator, CalendarDays, FileText, GraduationCap, Landmark, Library, Newspaper, Telescope, type LucideIcon } from 'lucide-react';
import { pageById, type Locale } from '../i18n/routes';

/**
 * Knowledge-centre entries used by the header mega menu, the home page and the footer.
 * Some pages are built in parallel: each entry lists candidate route ids (first one that exists wins);
 * entries whose route does not exist yet are hidden, so nothing links to a 404.
 */
type Entry = { key: string; ids: string[]; Icon: LucideIcon; label: Record<Locale, string>; desc: Record<Locale, string> };
const entries: Entry[] = [
  { key: 'hub', ids: ['kc-hub'], Icon: Library,
    label: { vi: 'Kiến thức nhân sự', en: 'HR knowledge hub' }, desc: { vi: 'Toàn bộ chủ đề C&B, luật, tuyển dụng, đào tạo', en: 'C&B, labour law, hiring and training topics' } },
  { key: 'blog', ids: ['insights'], Icon: Newspaper,
    label: { vi: 'Blog', en: 'Blog' }, desc: { vi: 'Bài phân tích chuyên sâu cho người làm nhân sự', en: 'In-depth articles for HR people' } },
  { key: 'templates', ids: ['kc-templates'], Icon: FileText,
    label: { vi: 'Biểu mẫu', en: 'Templates & forms' }, desc: { vi: 'Hợp đồng, quyết định, quy chế tải về dùng ngay', en: 'Contracts, decisions and policies to download' } },
  { key: 'laws', ids: ['kc-laws'], Icon: Landmark,
    label: { vi: 'Văn bản luật', en: 'Labour law library' }, desc: { vi: 'Bộ luật, nghị định, thông tư còn hiệu lực', en: 'Codes, decrees and circulars in force' } },
  { key: 'tools', ids: ['kc-tools'], Icon: Calculator,
    label: { vi: 'Công cụ tính', en: 'HR calculators' }, desc: { vi: 'Lương gross–net, BHXH, thuế TNCN, phép năm', en: 'Gross–net, social insurance, PIT, leave' } },
  { key: 'glossary', ids: ['kc-glossary'], Icon: BookOpen,
    label: { vi: 'Từ điển nhân sự', en: 'HR glossary' }, desc: { vi: 'Thuật ngữ nhân sự giải thích dễ hiểu', en: 'HR terms explained simply' } },
  { key: 'calendar', ids: ['kc-calendar'], Icon: CalendarDays,
    label: { vi: 'Lịch pháp lý 2027', en: 'Compliance calendar 2027' }, desc: { vi: 'Hạn nộp BHXH, thuế, báo cáo lao động', en: 'Insurance, tax and labour report deadlines' } },
  { key: 'quiz', ids: ['quizzes', 'quiz', 'tests', 'knowledge:quizzes'], Icon: GraduationCap,
    label: { vi: 'Trắc nghiệm', en: 'Quizzes & assessments' }, desc: { vi: 'Kiểm tra kiến thức, nhận chứng nhận', en: 'Test yourself and earn a certificate' } },
  { key: 'future', ids: ['category:future'], Icon: Telescope,
    label: { vi: 'Tương lai ngành nhân sự', en: 'The future of HR' }, desc: { vi: 'Xu hướng, kỹ năng và vai trò HR mới', en: 'Trends, skills and new HR roles' } },
];

export type KnowledgeLink = { key: string; id: string; Icon: LucideIcon; label: string; desc: string };
export function knowledgeLinks(locale: Locale): KnowledgeLink[] {
  const out: KnowledgeLink[] = [];
  for (const e of entries) {
    const id = e.ids.find(i => pageById(i));
    if (id) out.push({ key: e.key, id, Icon: e.Icon, label: e.label[locale], desc: e.desc[locale] });
  }
  return out;
}
/** Route ids/kinds that count as "Kiến thức" for the active nav state. */
export const knowledgeKinds = ['insights', 'category', 'article', 'resources', 'knowledge', 'templates', 'template', 'laws', 'law', 'tools', 'tool', 'glossary', 'term', 'quiz', 'quizzes', 'future', 'kc-hub', 'kc-templates', 'kc-template', 'kc-laws', 'kc-law', 'kc-tools', 'kc-tool', 'kc-glossary', 'kc-calendar', 'kc-quizzes', 'kc-quiz', 'kc-quiz-result', 'kc-certificate', 'kc-verify'];
