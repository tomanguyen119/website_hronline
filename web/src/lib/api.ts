import type { Attribution } from './attribution';

export interface LeadPayload extends Attribution {
  type: 'CONSULTATION' | 'DEMO' | 'QUOTE' | 'CALLBACK' | 'RESOURCE';
  fullName: string; companyName?: string; jobTitle?: string; phone?: string; email?: string;
  industry?: string; companySize?: string; branches?: string; deployment?: 'SAAS' | 'ONPREM' | 'UNSURE'; modules?: string[];
  requirements?: string; contactTime?: string; preferredDate?: string; resource?: string;
  consent: boolean; consentVersion: string; locale: 'vi' | 'en'; sourcePage: string;
  website: string; // honeypot – must stay empty
  elapsedMs: number; // time spent on the form (anti-bot)
  package?: string; leadSource: 'WEBSITE' | 'PRICING_PAGE';
  /** site.campaigns[…].key, e.g. 'data-migration' (API LeadRules.Campaigns). */
  campaign?: string;
}
export type LeadResult = { ok: true; code: string } | { ok: false; kind: 'validation' | 'rateLimited' | 'server' | 'network'; fields?: Record<string, string> };

const base = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/$/, '') ?? '';

export async function submitLead(p: LeadPayload): Promise<LeadResult> {
  let res: Response;
  try {
    res = await fetch(`${base}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'hronline-web' }, body: JSON.stringify(p) });
  } catch { return { ok: false, kind: 'network' }; }
  if (res.status === 429) return { ok: false, kind: 'rateLimited' };
  let body: { success?: boolean; data?: { code: string }; errors?: Record<string, string> } = {};
  try { body = await res.json(); } catch { /* ignore */ }
  if (res.ok && body.success && body.data?.code) return { ok: true, code: body.data.code };
  if (res.status === 400) return { ok: false, kind: 'validation', fields: body.errors };
  return { ok: false, kind: 'server' };
}

/** Partner programme application (/doi-tac → POST /api/partners/apply). */
export interface PartnerPayload extends Attribution {
  type: 'REFERRAL' | 'COLLABORATOR' | 'RESELLER';
  fullName: string; phone: string; email: string; province: string;
  companyName?: string; taxCode?: string; occupation: string; experience?: string; expectedCustomers?: string; targets?: string; source?: string; note?: string;
  consent: boolean; consentVersion: string; locale: 'vi' | 'en'; sourcePage: string;
  website: string; // honeypot – must stay empty
  elapsedMs: number;
}

export async function submitPartner(p: PartnerPayload): Promise<LeadResult> {
  let res: Response;
  try {
    res = await fetch(`${base}/api/partners/apply`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'hronline-web' }, body: JSON.stringify(p) });
  } catch { return { ok: false, kind: 'network' }; }
  if (res.status === 429) return { ok: false, kind: 'rateLimited' };
  let body: { success?: boolean; data?: { code: string }; errors?: Record<string, string> } = {};
  try { body = await res.json(); } catch { /* ignore */ }
  if (res.ok && body.success && body.data?.code) return { ok: true, code: body.data.code };
  if (res.status === 400) return { ok: false, kind: 'validation', fields: body.errors };
  return { ok: false, kind: 'server' };
}
