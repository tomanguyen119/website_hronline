import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AlertTriangle, Download, LogOut, RefreshCw, Search, Send } from 'lucide-react';
import { LogoMark } from '../components/Logo';
import { api, ApiError, CAMPAIGNS, campaignLabel, CERT_BANDS, CERT_EXAMS, type CertificateRow, CRM_SOURCES, CRM_STATUSES, type CrmConfig, type CrmOutboxRow, type CrmPing, type CrmStatus, deploymentLabel, downloadCsv, label, leadSourceLabel, PACKAGE_LABELS, packageLabel, PARTNER_OCCUPATIONS, PARTNER_STATUSES, PARTNER_TYPES, PRIORITIES, priorityOf, STATUSES, statusLabel, TYPES, typeLabel, type LeadDetail, type LeadRow, type Me, type PartnerRow } from './api';

const prioCls: Record<string, string> = { HIGH: 'bg-red-50 text-red-800 ring-red-200', MEDIUM: 'bg-amber-50 text-amber-800 ring-amber-200', LOW: 'bg-slate-50 text-slate-600 ring-slate-200' };
const PriorityBadge = ({ score }: { score?: number }) => { const p = priorityOf(score); return <span title={`Điểm ${score ?? 0}/100`} className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${prioCls[p]}`}>{PRIORITIES.find(x => x[0] === p)?.[1]} · {score ?? 0}</span>; };

const crmCls: Record<CrmStatus, string> = { SENT: 'bg-emerald-50 text-emerald-800 ring-emerald-200', PENDING: 'bg-amber-50 text-amber-800 ring-amber-200', FAILED: 'bg-red-50 text-red-800 ring-red-200', SKIPPED: 'bg-slate-50 text-slate-600 ring-slate-200' };
/** CRM sync status of a lead: Đã gửi CRM / Đang chờ / Lỗi (+ error on hover and, with `showError`, inline). */
const CrmBadge = ({ status, error, showError }: { status?: CrmStatus | null; error?: string | null; showError?: boolean }) => {
  if (!status) return null;
  return (
    <span className="inline-flex flex-col items-start gap-0.5" data-testid="crm-badge">
      <span title={error ?? undefined} className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${crmCls[status]}`}>{CRM_STATUSES.find(x => x[0] === status)?.[1] ?? status}</span>
      {showError && status !== 'SENT' && error && <span className="max-w-[260px] break-words text-[11px] text-red-700">{error}</span>}
    </span>
  );
};

const fmt = (d?: string | null) => (d ? new Date(d.endsWith('Z') ? d : d + 'Z').toLocaleString('vi-VN') : '');
const input = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20';
const btn = 'btn-gradient inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-display text-sm font-semibold text-white shadow-sm disabled:opacity-60';
const chip = (on: boolean) => `rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${on ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-ink ring-1 ring-slate-200 hover:ring-brand-300'}`;

function Login({ onDone }: { onDone: (m: Me) => void }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true);
    try { onDone(await api<Me>('/api/admin/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })); }
    catch (x) { setErr(x instanceof ApiError && x.status === 423 ? 'Tài khoản tạm khóa do đăng nhập sai nhiều lần. Thử lại sau 15 phút.' : x instanceof ApiError && x.status === 429 ? 'Quá nhiều lần thử. Vui lòng đợi.' : 'Email hoặc mật khẩu không đúng.'); }
    finally { setBusy(false); }
  }
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-gradient-dark p-4">
      <form onSubmit={submit} className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-float ring-1 ring-white/10">
        <div aria-hidden="true" className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-brand-gradient-vivid" />
        <div className="mb-6 flex items-center gap-2"><LogoMark /><h1 className="font-display text-lg font-bold">Quản lý lead HROnline</h1></div>
        {err && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{err}</p>}
        <label className="block text-sm font-semibold" htmlFor="a-email">Email</label>
        <input id="a-email" type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} className={`${input} mt-1 w-full`} />
        <label className="mt-4 block text-sm font-semibold" htmlFor="a-pass">Mật khẩu</label>
        <input id="a-pass" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className={`${input} mt-1 w-full`} />
        <button type="submit" disabled={busy} className={`${btn} mt-6 w-full justify-center`}>Đăng nhập</button>
      </form>
    </main>
  );
}

function Detail({ id, users, onChanged }: { id: number; users: { id: number; name: string }[]; onChanged: () => void }) {
  const [d, setD] = useState<LeadDetail | null>(null);
  const [note, setNote] = useState(''); const [type, setType] = useState('CALL'); const [err, setErr] = useState('');
  useEffect(() => { setD(null); api<LeadDetail>(`/api/admin/leads/${id}`).then(setD).catch(() => setErr('Không tải được lead.')); }, [id]);
  if (!d) return <p className="p-6 text-sm text-ink-muted">{err || 'Đang tải…'}</p>;
  const L = d.lead;
  const patch = async (body: object) => { try { setD(await api<LeadDetail>(`/api/admin/leads/${id}`, { method: 'PATCH', body: JSON.stringify(body) })); onChanged(); } catch { setErr('Cập nhật thất bại.'); } };
  const addActivity = async (e: FormEvent) => {
    e.preventDefault(); if (!note.trim()) return;
    try { setD(await api<LeadDetail>(`/api/admin/leads/${id}/activities`, { method: 'POST', body: JSON.stringify({ type, note }) })); setNote(''); } catch { setErr('Không lưu được hoạt động.'); }
  };
  const rows: [string, unknown][] = [
    ['Loại yêu cầu', typeLabel(String(L.type))], ['Điểm ưu tiên', `${L.score ?? 0}/100 (${PRIORITIES.find(x => x[0] === priorityOf(Number(L.score)))?.[1]})`], ['Tài liệu', L.resource], ['Chiến dịch', campaignLabel(L.campaign as string)], ['Gói quan tâm', packageLabel(L.package as string)], ['Triển khai', deploymentLabel(L.deployment as string)], ['Số chi nhánh', L.branches], ['Nguồn lead', leadSourceLabel(L.leadSource as string)],
    ['Doanh nghiệp', L.companyName], ['Chức vụ', L.jobTitle], ['Điện thoại', L.phone], ['Email', L.email], ['Ngành', L.industry], ['Quy mô', L.companySize],
    ['Phân hệ', L.modules], ['Liên hệ lúc', L.contactTime], ['Ngày demo', L.preferredDate], ['Ngôn ngữ', L.locale],
    ['Trang gửi', L.sourcePage], ['Landing page', L.landingPage], ['Referrer', L.referrer], ['UTM', [L.utmSource, L.utmMedium, L.utmCampaign, L.utmTerm, L.utmContent].filter(Boolean).join(' / ')],
    ['Đồng ý', `${L.consentVersion} · ${fmt(L.consentAt as string)}`], ['Tạo lúc', fmt(L.createdAt)],
  ];
  return (
    <div className="space-y-6 p-6">
      <div>
        <p className="font-mono text-sm text-brand-700">{L.code} · {typeLabel(String(L.type))}</p>
        <h2 className="font-display text-xl font-bold">{L.fullName}</h2>
      </div>
      {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{err}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Trạng thái
          <select value={L.status} onChange={e => patch({ status: e.target.value })} className={`${input} mt-1 block w-full`}>{STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
        <label className="text-sm font-semibold">Người phụ trách
          <select value={L.assignedToId ?? ''} onChange={e => patch(e.target.value ? { assignedToId: Number(e.target.value) } : { unassign: true })} className={`${input} mt-1 block w-full`}>
            <option value="">— Chưa giao —</option>{users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </label>
      </div>
      <dl className="grid grid-cols-[140px_1fr] gap-x-4 gap-y-1.5 text-sm">
        {rows.filter(([, v]) => v).map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-muted">{k}</dt><dd className="break-words">{String(v)}</dd></div>)}
      </dl>
      {L.requirements && <div><h3 className="text-sm font-semibold">Nhu cầu</h3><p className="mt-1 whitespace-pre-wrap rounded-lg bg-canvas p-3 text-sm">{String(L.requirements)}</p></div>}
      <form onSubmit={addActivity} className="rounded-xl border border-brand-100 bg-brand-50/40 p-4">
        <h3 className="text-sm font-semibold">Ghi nhận liên hệ</h3>
        <div className="mt-2 flex gap-2">
          <select value={type} onChange={e => setType(e.target.value)} className={input} aria-label="Loại hoạt động">
            <option value="CALL">Cuộc gọi</option><option value="EMAIL">Email</option><option value="MEETING">Cuộc họp</option><option value="NOTE">Ghi chú</option>
          </select>
          <input value={note} onChange={e => setNote(e.target.value)} maxLength={2000} placeholder="Nội dung…" className={`${input} min-w-0 flex-1`} aria-label="Nội dung" />
          <button type="submit" className={btn}>Lưu</button>
        </div>
      </form>
      <div>
        <h3 className="text-sm font-semibold">Lịch sử</h3>
        <ol className="mt-2 space-y-2">
          {d.activities.map(a => (
            <li key={a.id} className="rounded-lg border-l-4 border-accent-500 bg-canvas px-3 py-2 text-sm">
              <span className="font-semibold">{a.type === 'STATUS_CHANGE' ? `${statusLabel(a.fromStatus!)} → ${statusLabel(a.toStatus!)}` : a.type}</span>
              {a.note && <span> · {a.note}</span>}
              <span className="block text-xs text-ink-muted">{fmt(a.createdAt)}{a.actorName ? ` · ${a.actorName}` : ''}</span>
            </li>
          ))}
        </ol>
      </div>
      {d.emails.length > 0 && <p className="text-xs text-ink-muted">Email: {d.emails.map(e => `${e.kind} ${e.status}`).join(' · ')}</p>}
      {d.crm && d.crm.length > 0 && (
        <div className="text-xs text-ink-muted" data-testid="lead-crm">
          <span className="font-semibold text-ink">Đồng bộ CRM: </span>
          {d.crm.map(x => <span key={x.id} className="mr-2 inline-flex items-center gap-1"><CrmBadge status={x.status} error={x.lastError} /> {x.endpoint} · {x.externalRef}{x.crmLeadCode ? ` · ${x.crmLeadCode}` : ''}{x.status === 'PENDING' && x.attempts > 0 ? ` · ${x.attempts} lần thử` : ''}{x.status !== 'SENT' && x.lastError ? ` · ${x.lastError}` : ''}</span>)}
        </div>
      )}
    </div>
  );
}

export function AdminApp() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [status, setStatus] = useState(''); const [q, setQ] = useState(''); const [page, setPage] = useState(1);
  const [type, setType] = useState(''); const [pkg, setPkg] = useState(''); const [prio, setPrio] = useState(''); const [overdue, setOverdue] = useState(false);
  const [campaign, setCampaign] = useState('');
  const [exportErr, setExportErr] = useState('');
  const [data, setData] = useState<{ total: number; pageSize: number; items: LeadRow[]; counts: { status: string; count: number }[]; overdue: number } | null>(null);
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [tab, setTab] = useState<'leads' | 'partners' | 'certificates' | 'crm'>('leads');

  useEffect(() => { api<Me>('/api/admin/auth/me').then(setMe).catch(() => setMe(null)); }, []);
  const load = useCallback(() => {
    const p = filters(); p.set('page', String(page)); p.set('pageSize', '25');
    api<typeof data>(`/api/admin/leads?${p}`).then(setData).catch(e => { if (e instanceof ApiError && e.status === 401) setMe(null); });
  }, [page, status, q, type, pkg, prio, overdue, campaign]);
  function filters() {
    const p = new URLSearchParams();
    if (status) p.set('status', status); if (q.trim()) p.set('q', q.trim()); if (type) p.set('type', type);
    if (pkg) p.set('package', pkg); if (prio) p.set('priority', prio); if (overdue) p.set('overdue', 'true'); if (campaign) p.set('campaign', campaign);
    return p;
  }
  const exportCsv = async () => {
    setExportErr('');
    try { await downloadCsv(filters()); } catch (e) { setExportErr(e instanceof ApiError && e.status === 403 ? 'Chỉ quản trị viên (ADMIN) được xuất CSV.' : 'Không xuất được CSV.'); }
  };
  useEffect(() => { if (me) { load(); api<{ id: number; name: string }[]>('/api/admin/users').then(setUsers).catch(() => {}); } }, [me, load]);

  if (me === undefined) return null;
  if (me === null) return <Login onDone={setMe} />;
  const logout = async () => { await api('/api/admin/auth/logout', { method: 'POST' }).catch(() => {}); setMe(null); };
  const count = (s: string) => data?.counts.find(c => c.status === s)?.count ?? 0;

  return (
    <div className="min-h-screen bg-canvas">
      <header className="relative flex items-center justify-between bg-navy px-6 py-3 text-white">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-gradient-vivid" />
        <div className="flex items-center gap-4"><span className="flex items-center gap-2"><LogoMark className="h-7 w-7" inverted /><span className="font-display font-bold tracking-tight">Quản lý lead</span></span>
          <nav aria-label="Khu vực quản lý" className="flex gap-1 text-sm">
            {([['leads', 'Lead'], ['partners', 'Đối tác'], ['certificates', 'Chứng nhận'], ...(me.role === 'ADMIN' ? [['crm', 'Đồng bộ CRM']] as const : [])] as const).map(([k, l]) => <button key={k} type="button" aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)} data-testid={`tab-${k}`} className={`rounded-lg px-3 py-1.5 font-semibold ${tab === k ? 'bg-white text-navy' : 'text-white ring-1 ring-white/25 hover:bg-white/10'}`}>{l}</button>)}
          </nav></div>
        <div className="flex items-center gap-3 text-sm"><span className="text-slate-300">{me.name}</span><button onClick={logout} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-white ring-1 ring-white/25 hover:bg-white/10"><LogOut className="h-4 w-4" />Đăng xuất</button></div>
      </header>
      {tab === 'crm' && me.role === 'ADMIN' ? <CrmAdmin onUnauthorized={() => setMe(null)} /> : tab === 'certificates' ? <CertificatesAdmin me={me} onUnauthorized={() => setMe(null)} /> : tab === 'partners' ? <PartnersAdmin onUnauthorized={() => setMe(null)} /> : (
      <div className="grid lg:grid-cols-[1fr_480px]">
        <section className="p-6">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { setStatus(''); setPage(1); }} className={chip(status === '')}>Tất cả</button>
            {STATUSES.map(([v, l]) => <button key={v} onClick={() => { setStatus(v); setPage(1); }} className={chip(status === v)}>{l} ({count(v)})</button>)}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <select value={type} onChange={e => { setType(e.target.value); setPage(1); }} className={input} aria-label="Loại yêu cầu"><option value="">Mọi loại yêu cầu</option>{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <select value={pkg} onChange={e => { setPkg(e.target.value); setPage(1); }} className={input} aria-label="Gói"><option value="">Mọi gói</option>{PACKAGE_LABELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <select value={prio} onChange={e => { setPrio(e.target.value); setPage(1); }} className={input} aria-label="Mức ưu tiên"><option value="">Mọi mức ưu tiên</option>{PRIORITIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <select value={campaign} onChange={e => { setCampaign(e.target.value); setPage(1); }} className={input} aria-label="Chiến dịch" data-testid="filter-campaign"><option value="">Mọi chiến dịch</option>{CAMPAIGNS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <button type="button" onClick={() => { setOverdue(o => !o); setPage(1); }} aria-pressed={overdue} data-testid="filter-overdue"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold ${overdue ? 'bg-red-600 text-white' : 'bg-white text-red-700 ring-1 ring-red-200'}`}>
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />Quá 24h chưa xử lý ({data?.overdue ?? 0})
            </button>
            {me.role === 'ADMIN' && <button type="button" onClick={exportCsv} className={`${btn} ml-auto`} data-testid="export-csv"><Download className="h-4 w-4" aria-hidden="true" />Xuất CSV</button>}
          </div>
          {exportErr && <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{exportErr}</p>}
          <form onSubmit={e => { e.preventDefault(); setPage(1); load(); }} className="mt-4 flex gap-2">
            <div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-soft" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm mã, tên, doanh nghiệp, email, điện thoại" className={`${input} w-full pl-9`} aria-label="Tìm kiếm" /></div>
            <button type="submit" className={btn}><RefreshCw className="h-4 w-4" />Tải lại</button>
          </form>
          <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow-card ring-1 ring-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-50 font-display text-xs uppercase tracking-wide text-brand-800"><tr><th className="px-3 py-2">Mã</th><th className="px-3 py-2">Khách hàng</th><th className="px-3 py-2">Yêu cầu / phân hệ</th><th className="px-3 py-2">Ưu tiên</th><th className="px-3 py-2">Trạng thái</th><th className="px-3 py-2">Phụ trách</th><th className="px-3 py-2">CRM</th><th className="px-3 py-2">Ngày</th></tr></thead>
              <tbody>
                {data?.items.map(l => (
                  <tr key={l.id} onClick={() => setSel(l.id)} className={`cursor-pointer border-t border-slate-100 hover:bg-brand-50 ${sel === l.id ? 'bg-brand-50' : ''}`}>
                    <td className="px-3 py-2 font-mono text-xs"><button className="font-semibold text-brand-700 underline-offset-2 hover:underline" onClick={() => setSel(l.id)}>{l.code}</button></td>
                    <td className="px-3 py-2"><span className="font-semibold">{l.fullName}</span><span className="block text-xs text-ink-muted">{l.companyName ?? l.phone}</span></td>
                    <td className="px-3 py-2 text-xs"><span className={`mb-0.5 block font-semibold ${l.type === 'QUOTE' ? 'text-accent-700' : 'text-ink'}`}>{typeLabel(l.type)}{l.leadSource === 'PARTNER' ? ' · Đối tác' : ''}{l.package ? ` · ${packageLabel(l.package)}` : ''}{l.resource ? ` · ${l.resource}` : ''}</span>{l.campaign && <span className="mb-0.5 block w-fit rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-800 ring-1 ring-brand-100" data-testid="campaign-badge">{campaignLabel(l.campaign)}</span>}{l.modules}</td>
                    <td className="px-3 py-2"><PriorityBadge score={l.score} /></td>
                    <td className="px-3 py-2">{statusLabel(l.status)}{l.overdue && <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-red-700" data-testid="overdue-flag"><AlertTriangle className="h-3 w-3" aria-hidden="true" />Quá 24h</span>}</td>
                    <td className="px-3 py-2 text-xs">{l.assignedToName ?? '—'}</td>
                    <td className="px-3 py-2"><CrmBadge status={l.crmStatus} error={l.crmError} showError /></td>
                    <td className="px-3 py-2 text-xs">{fmt(l.createdAt)}</td>
                  </tr>
                ))}
                {data && data.items.length === 0 && <tr><td colSpan={8} className="px-3 py-8 text-center text-ink-muted">Không có lead.</td></tr>}
              </tbody>
            </table>
          </div>
          {data && data.total > data.pageSize && (
            <div className="mt-3 flex items-center gap-3 text-sm">
              <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="rounded border px-2 py-1 disabled:opacity-40">‹</button>
              <span>Trang {page} / {Math.ceil(data.total / data.pageSize)}</span>
              <button disabled={page >= Math.ceil(data.total / data.pageSize)} onClick={() => setPage(p => p + 1)} className="rounded border px-2 py-1 disabled:opacity-40">›</button>
            </div>
          )}
        </section>
        <aside className="border-l border-slate-200 bg-white lg:min-h-[calc(100vh-3.25rem)]">{sel ? <Detail id={sel} users={users} onChanged={load} /> : <p className="p-6 text-sm text-ink-muted">Chọn một lead để xem chi tiết.</p>}</aside>
      </div>
      )}
    </div>
  );
}

/** "Đối tác" tab: partner programme applications (GET /api/admin/partners, POST /api/admin/partners/{id}/status). */
function PartnersAdmin({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [type, setType] = useState(''); const [status, setStatus] = useState(''); const [page, setPage] = useState(1);
  const [data, setData] = useState<{ total: number; pageSize: number; items: PartnerRow[]; counts: { status: string; count: number }[] } | null>(null);
  const [sel, setSel] = useState<PartnerRow | null>(null);
  const [next, setNext] = useState(''); const [note, setNote] = useState(''); const [msg, setMsg] = useState('');
  const load = useCallback(() => {
    const p = new URLSearchParams({ page: String(page), pageSize: '25' });
    if (type) p.set('type', type); if (status) p.set('status', status);
    api<typeof data>(`/api/admin/partners?${p}`).then(d => { setData(d); setSel(s => (s ? d?.items.find(x => x.id === s.id) ?? s : s)); }).catch(e => { if (e instanceof ApiError && e.status === 401) onUnauthorized(); });
  }, [type, status, page, onUnauthorized]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { setNext(sel?.status ?? ''); setNote(''); setMsg(''); }, [sel?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const count = (s: string) => data?.counts.find(c => c.status === s)?.count ?? 0;
  const save = async (e: FormEvent) => {
    e.preventDefault(); if (!sel || !next) return;
    try { await api(`/api/admin/partners/${sel.id}/status`, { method: 'POST', body: JSON.stringify({ status: next, note: note.trim() || undefined }) }); setMsg('Đã lưu.'); setNote(''); load(); }
    catch { setMsg('Không lưu được trạng thái.'); }
  };
  const rows: [string, unknown][] = sel ? [
    ['Hình thức', label(PARTNER_TYPES, sel.type)], ['Trạng thái', label(PARTNER_STATUSES, sel.status)], ['Điện thoại', sel.phone], ['Email', sel.email], ['Tỉnh / thành', sel.province],
    ['Doanh nghiệp', sel.companyName], ['Mã số thuế', sel.taxCode], ['Nghề nghiệp', PARTNER_OCCUPATIONS[sel.occupation] ?? sel.occupation], ['Kinh nghiệm', sel.experience],
    ['KH dự kiến / năm', sel.expectedCustomers], ['Mục tiêu', sel.targets], ['Nguồn', sel.source], ['Lead CRM', sel.leadCode], ['Ngôn ngữ', sel.locale], ['Gửi lúc', fmt(sel.createdAt)],
    ['Ghi chú trạng thái', sel.statusNote], ['Cập nhật', sel.statusChangedAt ? `${fmt(sel.statusChangedAt)}${sel.statusChangedBy ? ` · ${sel.statusChangedBy}` : ''}` : ''],
  ] : [];
  return (
    <div className="grid lg:grid-cols-[1fr_440px]" data-testid="partners-admin">
      <section className="p-6">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => { setStatus(''); setPage(1); }} className={chip(status === '')}>Tất cả</button>
          {PARTNER_STATUSES.map(([v, l]) => <button key={v} onClick={() => { setStatus(v); setPage(1); }} className={chip(status === v)}>{l} ({count(v)})</button>)}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <select value={type} onChange={e => { setType(e.target.value); setPage(1); }} className={input} aria-label="Hình thức đối tác"><option value="">Mọi hình thức</option>{PARTNER_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          <button type="button" onClick={load} className={btn}><RefreshCw className="h-4 w-4" />Tải lại</button>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow-card ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-50 font-display text-xs uppercase tracking-wide text-brand-800"><tr><th className="px-3 py-2">Mã</th><th className="px-3 py-2">Người đăng ký</th><th className="px-3 py-2">Hình thức</th><th className="px-3 py-2">Tỉnh / thành</th><th className="px-3 py-2">Trạng thái</th><th className="px-3 py-2">Ngày</th></tr></thead>
            <tbody>
              {data?.items.map(p => (
                <tr key={p.id} onClick={() => setSel(p)} className={`cursor-pointer border-t border-slate-100 hover:bg-brand-50 ${sel?.id === p.id ? 'bg-brand-50' : ''}`}>
                  <td className="px-3 py-2 font-mono text-xs"><button className="font-semibold text-brand-700 underline-offset-2 hover:underline" onClick={() => setSel(p)}>{p.code}</button></td>
                  <td className="px-3 py-2"><span className="font-semibold">{p.fullName}</span><span className="block text-xs text-ink-muted">{p.companyName ?? p.phone}</span></td>
                  <td className="px-3 py-2 text-xs">{label(PARTNER_TYPES, p.type)}</td>
                  <td className="px-3 py-2 text-xs">{p.province}</td>
                  <td className="px-3 py-2">{label(PARTNER_STATUSES, p.status)}</td>
                  <td className="px-3 py-2 text-xs">{fmt(p.createdAt)}</td>
                </tr>
              ))}
              {data && data.items.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-ink-muted">Chưa có đăng ký đối tác.</td></tr>}
            </tbody>
          </table>
        </div>
        {data && data.total > data.pageSize && (
          <div className="mt-3 flex items-center gap-3 text-sm">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="rounded border px-2 py-1 disabled:opacity-40">‹</button>
            <span>Trang {page} / {Math.ceil(data.total / data.pageSize)}</span>
            <button disabled={page >= Math.ceil(data.total / data.pageSize)} onClick={() => setPage(p => p + 1)} className="rounded border px-2 py-1 disabled:opacity-40">›</button>
          </div>
        )}
      </section>
      <aside className="border-l border-slate-200 bg-white lg:min-h-[calc(100vh-3.25rem)]">
        {!sel ? <p className="p-6 text-sm text-ink-muted">Chọn một đăng ký để xem chi tiết.</p> : (
          <div className="space-y-6 p-6">
            <div><p className="font-mono text-sm text-brand-700">{sel.code} · {label(PARTNER_TYPES, sel.type)}</p><h2 className="font-display text-xl font-bold">{sel.fullName}</h2></div>
            <form onSubmit={save} className="rounded-xl border border-brand-100 bg-brand-50/40 p-4">
              <h3 className="text-sm font-semibold">Cập nhật trạng thái</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                <select value={next} onChange={e => setNext(e.target.value)} className={input} aria-label="Trạng thái mới">{PARTNER_STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
                <input value={note} onChange={e => setNote(e.target.value)} maxLength={2000} placeholder="Ghi chú…" className={`${input} min-w-0 flex-1`} aria-label="Ghi chú" />
                <button type="submit" className={btn}>Lưu</button>
              </div>
              {msg && <p role="status" className="mt-2 text-sm text-ink-muted">{msg}</p>}
            </form>
            <dl className="grid grid-cols-[140px_1fr] gap-x-4 gap-y-1.5 text-sm">
              {rows.filter(([, v]) => v).map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-muted">{k}</dt><dd className="break-words">{String(v)}</dd></div>)}
            </dl>
            {sel.note && <div><h3 className="text-sm font-semibold">Ghi chú của người đăng ký</h3><p className="mt-1 whitespace-pre-wrap rounded-lg bg-canvas p-3 text-sm">{sel.note}</p></div>}
          </div>
        )}
      </aside>
    </div>
  );
}

/** "Chứng nhận" tab: certificates issued by the assessment system; ADMIN can revoke one with a reason. E-mails are never stored in clear. */
function CertificatesAdmin({ me, onUnauthorized }: { me: Me; onUnauthorized: () => void }) {
  const [q, setQ] = useState(''); const [status, setStatus] = useState(''); const [exam, setExam] = useState(''); const [page, setPage] = useState(1);
  const [data, setData] = useState<{ total: number; pageSize: number; items: CertificateRow[] } | null>(null);
  const [sel, setSel] = useState<CertificateRow | null>(null);
  const [reason, setReason] = useState(''); const [msg, setMsg] = useState('');
  const load = useCallback(() => {
    const p = new URLSearchParams({ page: String(page), pageSize: '25' });
    if (q.trim()) p.set('q', q.trim()); if (status) p.set('status', status); if (exam) p.set('exam', exam);
    api<typeof data>(`/api/admin/certificates?${p}`).then(d => { setData(d); setSel(s => (s ? d?.items.find(x => x.code === s.code) ?? s : s)); }).catch(e => { if (e instanceof ApiError && e.status === 401) onUnauthorized(); });
  }, [q, status, exam, page, onUnauthorized]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { setReason(''); setMsg(''); }, [sel?.code]);
  const revoke = async (e: FormEvent) => {
    e.preventDefault(); if (!sel) return;
    if (reason.trim().length < 3) { setMsg('Nhập lý do thu hồi (ít nhất 3 ký tự).'); return; }
    if (!window.confirm(`Thu hồi chứng nhận ${sel.code}? Trang xác thực sẽ hiển thị "Đã thu hồi".`)) return;
    try { await api(`/api/admin/certificates/${sel.code}/revoke`, { method: 'POST', body: JSON.stringify({ reason: reason.trim() }) }); setMsg('Đã thu hồi.'); load(); }
    catch (err) { setMsg(err instanceof ApiError && err.status === 403 ? 'Chỉ quản trị viên (ADMIN) được thu hồi.' : err instanceof ApiError && err.status === 409 ? 'Chứng nhận đã bị thu hồi trước đó.' : 'Không thu hồi được.'); }
  };
  const examName = (k: string) => CERT_EXAMS.find(x => x[0] === k)?.[1] ?? k;
  const rows: [string, unknown][] = sel ? [
    ['Bài đánh giá', examName(sel.examKey)], ['Điểm', `${sel.score}/${sel.total} (${sel.percent}%)`], ['Xếp loại', CERT_BANDS[sel.band] ?? sel.band], ['Ngôn ngữ', sel.locale],
    ['Ngày cấp', fmt(sel.issuedAt)], ['Trạng thái', sel.status === 'VALID' ? 'Hợp lệ' : 'Đã thu hồi'], ['Có lead (đồng ý nhận tin)', sel.hasLead ? 'Có' : 'Không'],
    ['Thu hồi lúc', fmt(sel.revokedAt)], ['Lý do thu hồi', sel.revokedReason], ['Người thu hồi', sel.revokedBy],
  ] : [];
  return (
    <div className="grid lg:grid-cols-[1fr_440px]" data-testid="certificates-admin">
      <section className="p-6">
        <form className="flex flex-wrap items-center gap-2 text-sm" onSubmit={e => { e.preventDefault(); setPage(1); load(); }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Mã hoặc họ tên…" className={`${input} min-w-[220px]`} aria-label="Tìm chứng nhận" />
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }} className={input} aria-label="Trạng thái"><option value="">Mọi trạng thái</option><option value="VALID">Hợp lệ</option><option value="REVOKED">Đã thu hồi</option></select>
          <select value={exam} onChange={e => { setExam(e.target.value); setPage(1); }} className={input} aria-label="Bài đánh giá"><option value="">Mọi bài</option>{CERT_EXAMS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          <button type="submit" className={btn}><Search className="h-4 w-4" />Tìm</button>
        </form>
        <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow-card ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-50 font-display text-xs uppercase tracking-wide text-brand-800"><tr><th className="px-3 py-2">Mã</th><th className="px-3 py-2">Họ tên</th><th className="px-3 py-2">Bài</th><th className="px-3 py-2">Điểm</th><th className="px-3 py-2">Trạng thái</th><th className="px-3 py-2">Ngày cấp</th></tr></thead>
            <tbody>
              {data?.items.map(c => (
                <tr key={c.code} onClick={() => setSel(c)} className={`cursor-pointer border-t border-slate-100 hover:bg-brand-50 ${sel?.code === c.code ? 'bg-brand-50' : ''}`}>
                  <td className="px-3 py-2 font-mono text-xs"><button className="font-semibold text-brand-700 underline-offset-2 hover:underline" onClick={() => setSel(c)}>{c.code}</button></td>
                  <td className="px-3 py-2 font-semibold">{c.fullName}</td>
                  <td className="px-3 py-2 text-xs">{examName(c.examKey)}</td>
                  <td className="px-3 py-2 text-xs">{c.percent}% · {CERT_BANDS[c.band] ?? c.band}</td>
                  <td className="px-3 py-2">{c.status === 'VALID' ? 'Hợp lệ' : <span className="font-semibold text-red-700">Đã thu hồi</span>}</td>
                  <td className="px-3 py-2 text-xs">{fmt(c.issuedAt)}</td>
                </tr>
              ))}
              {data && data.items.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-ink-muted">Chưa có chứng nhận.</td></tr>}
            </tbody>
          </table>
        </div>
        {data && data.total > data.pageSize && (
          <div className="mt-3 flex items-center gap-3 text-sm">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="rounded border px-2 py-1 disabled:opacity-40">‹</button>
            <span>Trang {page} / {Math.ceil(data.total / data.pageSize)}</span>
            <button disabled={page >= Math.ceil(data.total / data.pageSize)} onClick={() => setPage(p => p + 1)} className="rounded border px-2 py-1 disabled:opacity-40">›</button>
          </div>
        )}
      </section>
      <aside className="border-l border-slate-200 bg-white lg:min-h-[calc(100vh-3.25rem)]">
        {!sel ? <p className="p-6 text-sm text-ink-muted">Chọn một chứng nhận để xem chi tiết.</p> : (
          <div className="space-y-6 p-6">
            <div><p className="font-mono text-sm text-brand-700">{sel.code}</p><h2 className="font-display text-xl font-bold">{sel.fullName}</h2>
              <a className="text-sm font-semibold text-brand-700 underline" href={`/xac-thuc-chung-nhan?ma=${sel.code}`} target="_blank" rel="noopener noreferrer">Mở trang xác thực</a></div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">{rows.filter(r => r[1]).map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-muted">{k}</dt><dd className="break-words">{String(v)}</dd></div>)}</dl>
            {sel.status === 'VALID' && (me.role === 'ADMIN' ? (
              <form onSubmit={revoke} className="rounded-xl border border-red-200 bg-red-50/50 p-4">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-red-800"><AlertTriangle className="h-4 w-4" />Thu hồi chứng nhận</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input value={reason} onChange={e => setReason(e.target.value)} maxLength={300} placeholder="Lý do (bắt buộc)…" className={`${input} min-w-0 flex-1`} aria-label="Lý do thu hồi" />
                  <button type="submit" className="inline-flex items-center rounded-lg bg-red-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-red-800">Thu hồi</button>
                </div>
              </form>
            ) : <p className="text-sm text-ink-muted">Chỉ quản trị viên (ADMIN) được thu hồi chứng nhận.</p>)}
            {msg && <p role="status" className="text-sm text-ink-muted">{msg}</p>}
          </div>
        )}
      </aside>
    </div>
  );
}

/** "Đồng bộ CRM" tab (ADMIN): xFlow CRM outbox with filters, retry of failed items and a connection check. */
function CrmAdmin({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [status, setStatus] = useState(''); const [source, setSource] = useState(''); const [q, setQ] = useState(''); const [page, setPage] = useState(1);
  const [data, setData] = useState<{ total: number; pageSize: number; items: CrmOutboxRow[]; counts: { status: string; count: number }[]; config: CrmConfig } | null>(null);
  const [msg, setMsg] = useState(''); const [ping, setPing] = useState<CrmPing | null>(null); const [pinging, setPinging] = useState(false);
  const load = useCallback(() => {
    const p = new URLSearchParams({ page: String(page), pageSize: '25' });
    if (status) p.set('status', status); if (source) p.set('source', source); if (q.trim()) p.set('q', q.trim());
    api<typeof data>(`/api/admin/crm/outbox?${p}`).then(setData).catch(e => { if (e instanceof ApiError && e.status === 401) onUnauthorized(); else setMsg('Không tải được hàng đợi CRM.'); });
  }, [status, source, q, page, onUnauthorized]);
  useEffect(() => { load(); }, [load]);
  const count = (s: string) => data?.counts.find(c => c.status === s)?.count ?? 0;
  const retry = async (id: number) => {
    setMsg('');
    try { await api(`/api/admin/crm/outbox/${id}/retry`, { method: 'POST' }); setMsg(`Đã đưa mục #${id} vào hàng chờ gửi lại.`); load(); }
    catch (e) { setMsg(e instanceof ApiError && e.status === 409 ? 'Chỉ gửi lại được mục đang lỗi.' : 'Không gửi lại được.'); }
  };
  const doPing = async () => {
    setPinging(true); setPing(null);
    try { setPing(await api<CrmPing>('/api/admin/crm/ping', { method: 'POST' })); } catch { setPing({ ok: false, enabled: false, configured: false, error: 'Không gọi được API.' }); }
    finally { setPinging(false); }
  };
  const cfg = data?.config;
  return (
    <section className="p-6" data-testid="crm-admin">
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 text-sm shadow-card ring-1 ring-slate-200">
        <span className="font-semibold">Kết nối CRM:</span>
        {cfg && (cfg.active
          ? <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[12px] font-semibold text-emerald-800 ring-1 ring-emerald-200">Đang bật · {cfg.host}</span>
          : <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[12px] font-semibold text-amber-800 ring-1 ring-amber-200">{cfg.reason === 'disabled' ? 'Đang tắt (XFLOW_CRM_ENABLED)' : 'Chưa cấu hình key'} – lead vẫn lưu và chờ gửi</span>)}
        <button type="button" onClick={doPing} disabled={pinging} className={`${btn} ml-auto`} data-testid="crm-ping"><Send className="h-4 w-4" aria-hidden="true" />{pinging ? 'Đang kiểm tra…' : 'Ping CRM'}</button>
        {ping && <p role="status" className={`w-full text-[13px] ${ping.ok ? 'text-emerald-800' : 'text-red-700'}`}>
          {ping.ok ? `Kết nối tốt (HTTP ${ping.httpStatus}, ${ping.latencyMs} ms${ping.response?.application ? ` · ứng dụng ${String(ping.response.application)}` : ''}).` : `Lỗi: ${ping.error ?? `HTTP ${ping.httpStatus}`}`}
        </p>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => { setStatus(''); setPage(1); }} className={chip(status === '')}>Tất cả</button>
        {CRM_STATUSES.map(([v, l]) => <button key={v} onClick={() => { setStatus(v); setPage(1); }} className={chip(status === v)}>{l} ({count(v)})</button>)}
      </div>
      <form className="mt-4 flex flex-wrap items-center gap-2 text-sm" onSubmit={e => { e.preventDefault(); setPage(1); load(); }}>
        <select value={source} onChange={e => { setSource(e.target.value); setPage(1); }} className={input} aria-label="Nguồn"><option value="">Mọi nguồn</option>{CRM_SOURCES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Mã lead, tên, externalRef…" className={`${input} min-w-[220px]`} aria-label="Tìm trong hàng đợi CRM" />
        <button type="submit" className={btn}><RefreshCw className="h-4 w-4" />Tải lại</button>
      </form>
      {msg && <p role="status" className="mt-2 text-sm text-ink-muted">{msg}</p>}
      <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow-card ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-50 font-display text-xs uppercase tracking-wide text-brand-800"><tr><th className="px-3 py-2">#</th><th className="px-3 py-2">Nguồn</th><th className="px-3 py-2">Endpoint</th><th className="px-3 py-2">Trạng thái</th><th className="px-3 py-2">Lần thử</th><th className="px-3 py-2">Lỗi gần nhất</th><th className="px-3 py-2">Thời gian</th><th className="px-3 py-2"></th></tr></thead>
          <tbody>
            {data?.items.map(x => (
              <tr key={x.id} className="border-t border-slate-100 align-top">
                <td className="px-3 py-2 font-mono text-xs">{x.id}</td>
                <td className="px-3 py-2"><span className="font-semibold">{x.fullName ?? '—'}</span><span className="block font-mono text-[11px] text-ink-muted">{x.leadCode ?? ''} · {x.externalRef}</span></td>
                <td className="px-3 py-2 text-xs">{x.endpoint}{x.crmLeadCode && <span className="block font-mono text-[11px] text-ink-muted">CRM: {x.crmLeadCode}</span>}</td>
                <td className="px-3 py-2"><CrmBadge status={x.status} /></td>
                <td className="px-3 py-2 text-xs">{x.attempts}{x.status === 'PENDING' && <span className="block text-[11px] text-ink-muted">lần tới: {fmt(x.nextAttemptAt)}</span>}</td>
                <td className="max-w-[320px] break-words px-3 py-2 text-xs text-red-700">{x.lastHttpStatus ? `[${x.lastHttpStatus}] ` : ''}{x.lastError}</td>
                <td className="px-3 py-2 text-xs">{fmt(x.createdAt)}{x.sentAt && <span className="block text-[11px] text-emerald-800">gửi: {fmt(x.sentAt)}</span>}</td>
                <td className="px-3 py-2">{x.status === 'FAILED' && <button type="button" onClick={() => retry(x.id)} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50" data-testid="crm-retry">Gửi lại</button>}</td>
              </tr>
            ))}
            {data && data.items.length === 0 && <tr><td colSpan={8} className="px-3 py-8 text-center text-ink-muted">Hàng đợi trống.</td></tr>}
          </tbody>
        </table>
      </div>
      {data && data.total > data.pageSize && (
        <div className="mt-3 flex items-center gap-3 text-sm">
          <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="rounded border px-2 py-1 disabled:opacity-40">‹</button>
          <span>Trang {page} / {Math.ceil(data.total / data.pageSize)}</span>
          <button disabled={page >= Math.ceil(data.total / data.pageSize)} onClick={() => setPage(p => p + 1)} className="rounded border px-2 py-1 disabled:opacity-40">›</button>
        </div>
      )}
    </section>
  );
}
