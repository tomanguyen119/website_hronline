// Admin API client. Session = HttpOnly cookie set by the API; nothing sensitive is kept in JS/localStorage.
export class ApiError extends Error { constructor(public status: number, public body: unknown) { super(`HTTP ${status}`); } }

export async function api<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init, credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'hronline-admin', ...(init.headers || {}) },
  });
  let body: unknown = null;
  try { body = await res.json(); } catch { /* empty */ }
  if (!res.ok) throw new ApiError(res.status, body);
  return (body as { data: T }).data;
}

export interface Me { id: number; email: string; name: string; role: string }
export interface LeadRow {
  id: number; code: string; type: string; status: string; fullName: string; companyName?: string; phone?: string; email?: string; industry?: string;
  modules?: string; package?: string; leadSource?: string; resource?: string; campaign?: string | null; score?: number; overdue?: boolean; locale: string; utmSource?: string; utmCampaign?: string; createdAt: string; assignedToId?: number; assignedToName?: string;
  crmStatus?: CrmStatus | null; crmError?: string | null; crmSentAt?: string | null;
}
export interface LeadDetail {
  lead: LeadRow & Record<string, string | number | null | undefined>;
  activities: { id: number; type: string; note?: string; fromStatus?: string; toStatus?: string; createdAt: string; actorName?: string }[];
  emails: { kind: string; status: string; attempts: number; createdAt: string; sentAt?: string }[];
  crm?: { id: number; endpoint: string; externalRef: string; status: CrmStatus; attempts: number; lastError?: string | null; crmLeadCode?: string | null; nextAttemptAt: string; sentAt?: string | null }[];
}
export const STATUSES: [string, string][] = [
  ['NEW', 'Mới'], ['CONTACTED', 'Đã liên hệ'], ['QUALIFIED', 'Đủ điều kiện'], ['DEMO_SCHEDULED', 'Đã hẹn demo'], ['PROPOSAL_SENT', 'Đã gửi đề xuất'],
  ['NEGOTIATION', 'Đàm phán'], ['WON', 'Thành công'], ['LOST', 'Thất bại'],
];
export const statusLabel = (s: string) => STATUSES.find(x => x[0] === s)?.[1] ?? s;

export const TYPES: [string, string][] = [['CONSULTATION', 'Tư vấn'], ['DEMO', 'Demo'], ['QUOTE', 'Báo giá'], ['CALLBACK', 'Gọi lại'], ['RESOURCE', 'Tải tài liệu']];
export const typeLabel = (t: string) => TYPES.find(x => x[0] === t)?.[1] ?? t;
/** Package codes (LeadRules.Packages) with admin labels. Pre-split codes (STARTER…) are kept for older leads. */
export const PACKAGE_LABELS: [string, string][] = [
  ['CLOUD_STARTER', 'On Cloud · Khởi đầu'], ['CLOUD_STANDARD', 'On Cloud · Tiêu chuẩn'], ['CLOUD_PROFESSIONAL', 'On Cloud · Chuyên nghiệp'], ['CLOUD_ENTERPRISE', 'On Cloud · Doanh nghiệp'],
  ['ONPREM_STANDARD', 'On Premise · Tiêu chuẩn'], ['ONPREM_PROFESSIONAL', 'On Premise · Chuyên nghiệp'], ['ONPREM_ENTERPRISE', 'On Premise · Doanh nghiệp'], ['ONPREM_CUSTOM', 'On Premise · Tuỳ chỉnh'],
  ['UNSURE', 'Chưa chắc'],
  ['STARTER', 'Cũ · Starter (≈ On Cloud Khởi đầu)'], ['BUSINESS', 'Cũ · Business (≈ On Cloud Tiêu chuẩn)'], ['PROFESSIONAL', 'Cũ · Professional (≈ On Cloud Chuyên nghiệp)'], ['ENTERPRISE', 'Cũ · Enterprise (≈ On Cloud Doanh nghiệp)'],
];
export const PACKAGES = PACKAGE_LABELS.map(x => x[0]);
export const packageLabel = (p?: string | null) => (p ? PACKAGE_LABELS.find(x => x[0] === p)?.[1] ?? p : '');
export const deploymentLabel = (d?: string | null) => (d === 'SAAS' ? 'On Cloud' : d === 'ONPREM' ? 'On Premise' : d === 'UNSURE' ? 'Cần tư vấn' : d ?? '');
/** Lead campaigns (API LeadRules.Campaigns, web site.campaigns). free-1-year: ended promotion, kept so older leads keep their label. */
export const CAMPAIGNS: [string, string][] = [['data-migration', 'Chuyển đổi dữ liệu miễn phí'], ['free-1-year', 'Miễn phí 1 năm (đã kết thúc)']];
export const campaignLabel = (k?: string | null) => (k ? CAMPAIGNS.find(x => x[0] === k)?.[1] ?? k : '');
export const leadSourceLabel = (s?: string | null) => (s === 'PRICING_PAGE' ? 'Pricing Page' : s === 'PARTNER' ? 'Đăng ký đối tác' : s ?? '');

/** Partner programme applications (/api/admin/partners). */
export interface PartnerRow {
  id: number; code: string; type: string; status: string; fullName: string; phone: string; email: string; province: string; companyName?: string; taxCode?: string;
  occupation: string; experience?: string; expectedCustomers?: string; targets?: string; source?: string; note?: string; statusNote?: string; locale: string;
  createdAt: string; statusChangedAt?: string; statusChangedBy?: string; leadId?: number; leadCode?: string;
}
export const PARTNER_TYPES: [string, string][] = [['REFERRAL', 'Giới thiệu khách hàng'], ['COLLABORATOR', 'Cộng tác viên'], ['RESELLER', 'Đại lý / Đối tác triển khai']];
export const PARTNER_STATUSES: [string, string][] = [['NEW', 'Mới'], ['CONTACTED', 'Đã liên hệ'], ['APPROVED', 'Đã duyệt'], ['REJECTED', 'Từ chối']];
export const PARTNER_OCCUPATIONS: Record<string, string> = { HR: 'Nhân sự', ACCOUNTING: 'Kế toán', CONSULTING: 'Tư vấn', IT: 'Phần mềm / IT', OTHER: 'Khác' };
export const label = (list: [string, string][], v?: string | null) => (v ? list.find(x => x[0] === v)?.[1] ?? v : '');
/** Same thresholds as AdminEndpoints.ScoreSql. */
export const priorityOf = (score = 0) => (score >= 50 ? 'HIGH' : score >= 25 ? 'MEDIUM' : 'LOW');
export const PRIORITIES: [string, string][] = [['HIGH', 'Ưu tiên cao'], ['MEDIUM', 'Trung bình'], ['LOW', 'Thấp']];

/** CSV export (ADMIN only on the server). Fetched with the CSRF header, then saved as a file. */
export async function downloadCsv(query: URLSearchParams) {
  const res = await fetch(`/api/admin/leads/export?${query}`, { credentials: 'same-origin', headers: { 'X-Requested-With': 'hronline-admin' } });
  if (!res.ok) throw new ApiError(res.status, null);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `hronline-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Certificates issued by the assessment system (GET /api/admin/certificates, POST …/{code}/revoke – ADMIN only). */
export interface CertificateRow {
  code: string; fullName: string; examKey: string; score: number; total: number; percent: number; band: string; locale: string;
  status: 'VALID' | 'REVOKED'; issuedAt: string; revokedAt?: string | null; revokedReason?: string | null; revokedBy?: string | null; hasLead: boolean;
}
export const CERT_EXAMS: [string, string][] = [['labour-law', 'Luật lao động 2026'], ['insurance', 'BHXH – BHYT – BHTN'], ['pit', 'Thuế TNCN cho HR'], ['cb', 'Tiền lương & C&B'], ['recruitment', 'Tuyển dụng & hội nhập']];
export const CERT_BANDS: Record<string, string> = { 'xuat-sac': 'Xuất sắc', 'vung-vang': 'Vững vàng' };

/** xFlow CRM sync (web.CrmOutbox). List / retry / ping: /api/admin/crm/* – ADMIN only. */
export type CrmStatus = 'PENDING' | 'SENT' | 'FAILED' | 'SKIPPED';
export const CRM_STATUSES: [CrmStatus, string][] = [['SENT', 'Đã gửi CRM'], ['PENDING', 'Đang chờ'], ['FAILED', 'Lỗi'], ['SKIPPED', 'Bỏ qua']];
export const CRM_SOURCES: [string, string][] = [['LEAD', 'Lead'], ['PARTNER', 'Đối tác'], ['CERTIFY', 'Chứng nhận']];
export interface CrmOutboxRow {
  id: number; sourceKind: string; sourceId: string; leadId?: number | null; leadCode?: string | null; fullName?: string | null; endpoint: string; externalRef: string;
  status: CrmStatus; attempts: number; nextAttemptAt: string; lastHttpStatus?: number | null; lastError?: string | null; crmRequestId?: number | null; crmLeadCode?: string | null;
  createdAt: string; updatedAt: string; sentAt?: string | null;
}
export interface CrmConfig { enabled: boolean; configured: boolean; active: boolean; reason?: string | null; host?: string | null }
export interface CrmPing { ok: boolean; enabled: boolean; configured: boolean; httpStatus?: number; latencyMs?: number; response?: Record<string, unknown> | null; error?: string | null }
