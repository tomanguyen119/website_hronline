/** Client of the Certify API (api/src/HrOnlineWeb.Api/Certify). Posts only to our own API. */
const base = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/$/, '') ?? '';
const headers = { 'Content-Type': 'application/json', 'X-Requested-With': 'hronline-web' };

export type Fail = { ok: false; kind: 'network' | 'server' | 'rateLimited' | 'notFound' | 'forbidden' | 'conflict' | 'expired' | 'validation'; error?: string; fields?: Record<string, string> };
export type Res<T> = { ok: true; data: T } | Fail;

export interface StartedExam { attemptId: string; token: string; expiresAt: string; minutes: number; passPercent: number; exam: { key: string; title: string }; questions: { id: string; q: string; options: string[] }[] }
export interface Review { id: string; chosen: number | null; correct: number; explain: string; ref: string }
export interface Graded { score: number; total: number; percent: number; passed: boolean; band: string | null; passPercent: number; review: Review[]; certificate: { code: string; verifyPath: string; certificatePath: string } | null }
export interface CertificateInfo {
  code: string; fullName: string; exam: { key: string; title: { vi: string; en: string } }; score: number; total: number; percent: number; band: string;
  issuedAt: string; status: 'valid' | 'revoked'; revokedAt: string | null; locale: 'vi' | 'en'; issuer: { vi: string; en: string }; verifyPath: { vi: string; en: string };
}
export interface SubmitPayload { token: string; answers: (number | null)[]; fullName: string; email: string; consentCertificate: boolean; consentMarketing: boolean; website: string }

async function call<T>(url: string, init?: RequestInit): Promise<Res<T>> {
  let res: Response;
  try { res = await fetch(`${base}${url}`, { ...init, headers }); } catch { return { ok: false, kind: 'network' }; }
  let body: { success?: boolean; data?: T; error?: string; errors?: Record<string, string> } = {};
  try { body = await res.json(); } catch { /* empty body */ }
  if (res.ok && body.success) return { ok: true, data: body.data as T };
  const kind = ({ 400: 'validation', 403: 'forbidden', 404: 'notFound', 409: 'conflict', 410: 'expired', 429: 'rateLimited' } as const)[res.status as 400] ?? 'server';
  return { ok: false, kind, error: body.error, fields: body.errors };
}

export const startExam = (key: string, locale: 'vi' | 'en') => call<StartedExam>(`/api/certify/exams/${encodeURIComponent(key)}/start`, { method: 'POST', body: JSON.stringify({ locale }) });
export const submitExam = (id: string, p: SubmitPayload) => call<Graded>(`/api/certify/attempts/${encodeURIComponent(id)}/submit`, { method: 'POST', body: JSON.stringify(p) });
export const lookupCertificate = (code: string) => call<CertificateInfo>(`/api/certify/certificates/${encodeURIComponent(code.trim())}`);
