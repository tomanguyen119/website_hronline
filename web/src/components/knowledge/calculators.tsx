import { useId, useState, type ReactNode } from 'react';
import * as C from '../../knowledge/calc';
import { rates as R, type Region } from '../../knowledge/calc';
import { useKc } from './kc';

/** Interactive calculators of the tool pages. All maths is in src/knowledge/calc (tested by scripts/knowledge/test-calc.mjs). */
const T = {
  vi: {
    gross: 'Lương Gross (tổng thu nhập/tháng)', net: 'Lương Net mong muốn', insurable: 'Lương đóng bảo hiểm', insurableHint: 'Để trống = bằng lương Gross. Nhập 0 nếu không thuộc diện đóng BHXH bắt buộc.',
    region: 'Vùng lương tối thiểu', dependants: 'Số người phụ thuộc', exempt: 'Thu nhập miễn thuế trong Gross', exemptHint: 'Ví dụ: tiền làm thêm giờ, làm đêm (miễn toàn bộ theo Luật Thuế TNCN 2025).',
    resident: 'Cá nhân cư trú', nonResident: 'Không cư trú (thuế suất 20%)',
    taxable: 'Thu nhập tính thuế/tháng', monthly: 'Lương tháng (để tính đơn giá giờ)', workDays: 'Ngày công chuẩn/tháng', hoursPerDay: 'Giờ làm/ngày',
    otNormal: 'Giờ tăng ca ngày thường', otWeekly: 'Giờ tăng ca ngày nghỉ hằng tuần', otHoliday: 'Giờ tăng ca ngày lễ, Tết', otNight: 'Trong đó: giờ tăng ca ban đêm ngày thường',
    avg6: 'Bình quân tiền lương 6 tháng gần nhất', months: 'Tổng số tháng làm việc', monthsBhtn: 'Số tháng đã đóng BHTN tại doanh nghiệp', kind: 'Loại trợ cấp', severance: 'Trợ cấp thôi việc (Điều 46)', jobLoss: 'Trợ cấp mất việc làm (Điều 47)',
    monthsPaid: 'Tổng số tháng đã đóng BHTN (chưa hưởng)', years: 'Thâm niên làm việc tại doanh nghiệp (năm)', monthsYear: 'Số tháng làm việc trong năm', job: 'Điều kiện công việc', jobs: { normal: 'Bình thường (12 ngày)', heavy: 'Nặng nhọc, độc hại / chưa thành niên / khuyết tật (14 ngày)', special: 'Đặc biệt nặng nhọc, độc hại (16 ngày)' },
    children: 'Số con sinh trong một lần sinh',
    r: {
      bhxh: 'BHXH (8%)', bhyt: 'BHYT (1,5%)', bhtn: 'BHTN (1%)', insTotal: 'Bảo hiểm người lao động đóng', personal: 'Giảm trừ bản thân', dep: 'Giảm trừ người phụ thuộc',
      assessable: 'Thu nhập tính thuế', pit: 'Thuế TNCN', net: 'Lương Net thực nhận', gross: 'Lương Gross cần trả', erBhxh: 'BHXH doanh nghiệp (17,5%)', erBhyt: 'BHYT doanh nghiệp (3%)', erBhtn: 'BHTN doanh nghiệp (1%)',
      union: 'Kinh phí công đoàn (2%)', erTotal: 'Doanh nghiệp đóng', cost: 'Tổng chi phí doanh nghiệp', base: 'Lương làm căn cứ đóng', capNote: 'Trần BHXH/BHYT {a}; trần BHTN vùng {r}: {b}.',
      hourly: 'Đơn giá giờ', otTotal: 'Tổng tiền tăng ca', otHours: 'Tổng giờ tăng ca', otCap: 'Vượt 40 giờ/tháng – kiểm tra giới hạn tại Điều 107 BLLĐ 2019.',
      years: 'Thời gian tính trợ cấp (năm)', monthsPay: 'Số tháng lương được hưởng', amount: 'Số tiền trợ cấp', notEligible: 'Chưa đủ 12 tháng làm việc – không thuộc diện hưởng.',
      ueMonthly: 'Trợ cấp thất nghiệp/tháng', ueDuration: 'Số tháng được hưởng', ueTotal: 'Tổng trợ cấp', ueCapped: 'Đã áp mức trần 5 lần lương tối thiểu vùng.', ueNot: 'Chưa đủ 12 tháng đóng BHTN trong 24 tháng – không đủ điều kiện.',
      leaveFull: 'Phép năm cả năm', leaveSeniority: 'Phép thâm niên cộng thêm', leaveDays: 'Số ngày phép năm được hưởng', matMonths: 'Thời gian nghỉ', matBenefit: 'Trợ cấp thai sản', matLump: 'Trợ cấp một lần khi sinh', matTotal: 'Tổng nhận từ BHXH',
      bracket: 'Bậc {n}: {from} – {to} × {rate}',
    },
    unit: { month: 'tháng', day: 'ngày', h: 'giờ' },
  },
  en: {
    gross: 'Gross salary (total monthly pay)', net: 'Target net salary', insurable: 'Insurable salary', insurableHint: 'Leave empty = gross salary. Enter 0 if not covered by compulsory social insurance.',
    region: 'Minimum-wage region', dependants: 'Number of dependants', exempt: 'Tax-exempt income within gross', exemptHint: 'e.g. overtime and night-work pay (fully exempt under the 2025 PIT Law).',
    resident: 'Tax resident', nonResident: 'Non-resident (20% flat)',
    taxable: 'Monthly taxable income', monthly: 'Monthly salary (for the hourly rate)', workDays: 'Standard working days/month', hoursPerDay: 'Hours/day',
    otNormal: 'Overtime hours on normal days', otWeekly: 'Overtime hours on weekly rest days', otHoliday: 'Overtime hours on public holidays', otNight: 'Of which: night overtime hours on normal days',
    avg6: 'Average salary of the last 6 months', months: 'Total months worked', monthsBhtn: 'Months covered by unemployment insurance', kind: 'Allowance', severance: 'Severance allowance (Art. 46)', jobLoss: 'Job-loss allowance (Art. 47)',
    monthsPaid: 'Total months of unemployment insurance (unused)', years: 'Years of service with the employer', monthsYear: 'Months worked this year', job: 'Working conditions', jobs: { normal: 'Normal (12 days)', heavy: 'Heavy/hazardous, minors, disabled (14 days)', special: 'Especially heavy/hazardous (16 days)' },
    children: 'Children born at one birth',
    r: {
      bhxh: 'Social insurance (8%)', bhyt: 'Health insurance (1.5%)', bhtn: 'Unemployment insurance (1%)', insTotal: 'Employee insurance', personal: 'Personal deduction', dep: 'Dependant deduction',
      assessable: 'Taxable income', pit: 'Personal income tax', net: 'Net take-home pay', gross: 'Gross to pay', erBhxh: 'Employer social insurance (17.5%)', erBhyt: 'Employer health insurance (3%)', erBhtn: 'Employer unemployment insurance (1%)',
      union: 'Union fund (2%)', erTotal: 'Employer contributions', cost: 'Total employer cost', base: 'Contribution base', capNote: 'Social/health insurance ceiling {a}; unemployment ceiling for region {r}: {b}.',
      hourly: 'Hourly rate', otTotal: 'Total overtime pay', otHours: 'Total overtime hours', otCap: 'Over 40 hours a month – check the limits of Article 107 of the Labour Code.',
      years: 'Service counted (years)', monthsPay: 'Months of salary', amount: 'Allowance', notEligible: 'Less than 12 months worked – not eligible.',
      ueMonthly: 'Monthly unemployment allowance', ueDuration: 'Months of benefit', ueTotal: 'Total allowance', ueCapped: 'Capped at 5 × the regional minimum wage.', ueNot: 'Fewer than 12 months of contributions in 24 months – not eligible.',
      leaveFull: 'Full-year leave', leaveSeniority: 'Seniority days added', leaveDays: 'Annual leave entitlement', matMonths: 'Leave', matBenefit: 'Maternity benefit', matLump: 'Lump-sum birth allowance', matTotal: 'Total from social insurance',
      bracket: 'Bracket {n}: {from} – {to} × {rate}',
    },
    unit: { month: 'months', day: 'days', h: 'hours' },
  },
};

const vnd = (n: number, l: 'vi' | 'en') => `${Math.round(n).toLocaleString(l === 'vi' ? 'vi-VN' : 'en-US')} ₫`;
const sub = (s: string, m: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(m[k]));

function Field({ label, hint, children, id }: { label: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-semibold text-ink">{label}</label>
      <div className="mt-1.5">{children}</div>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[13px] leading-snug text-ink-muted">{hint}</p>}
    </div>
  );
}
const inputCls = 'block h-12 w-full rounded-xl border border-line bg-white px-4 text-[16px] text-ink shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200';
function Money({ label, value, onChange, hint, allowEmpty }: { label: string; value: number | null; onChange: (v: number | null) => void; hint?: string; allowEmpty?: boolean }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} id={id}>
      <div className="relative">
        <input id={id} inputMode="numeric" autoComplete="off" aria-describedby={hint ? `${id}-hint` : undefined} className={`${inputCls} pr-10`}
          value={value === null ? '' : value.toLocaleString('vi-VN')}
          onChange={e => { const d = e.target.value.replace(/\D/g, ''); onChange(d === '' ? (allowEmpty ? null : 0) : Math.min(Number(d), 9_999_999_999)); }} />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-ink-muted" aria-hidden="true">₫</span>
      </div>
    </Field>
  );
}
function Num({ label, value, onChange, min = 0, max = 1000, step = 1, hint }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; hint?: string }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} id={id}>
      <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} className={inputCls} value={value}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={e => onChange(Math.max(min, Math.min(max, Number(e.target.value) || 0)))} />
    </Field>
  );
}
function Select<V extends string>({ label, value, onChange, options }: { label: string; value: V; onChange: (v: V) => void; options: [V, string][] }) {
  const id = useId();
  return (
    <Field label={label} id={id}>
      <select id={id} className={inputCls} value={value} onChange={e => onChange(e.target.value as V)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </Field>
  );
}
const regionOptions = (l: 'vi' | 'en'): [Region, string][] => R.regions.map(r => [r, `${l === 'vi' ? 'Vùng' : 'Region'} ${r} – ${vnd(R.minWage(r), l)}`]);

type Row = [string, string, ('total' | 'muted' | 'note')?];
function Result({ rows, title }: { rows: Row[]; title: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white shadow-card" aria-live="polite">
      <h3 className="border-b border-line px-5 py-3 text-[15px] font-semibold text-ink">{title}</h3>
      <dl className="divide-y divide-line">
        {rows.filter(r => r[2] !== 'note').map(([k, v, s], i) => (
          <div key={i} className={`flex items-baseline justify-between gap-4 px-5 py-3 ${s === 'total' ? 'bg-brand-50' : ''}`}>
            <dt className={`text-[14.5px] ${s === 'muted' ? 'pl-3 text-ink-muted' : s === 'total' ? 'font-semibold text-ink' : 'text-ink'}`}>{k}</dt>
            <dd className={`whitespace-nowrap text-right tabular-nums ${s === 'total' ? 'text-[18px] font-bold text-brand-700' : 'text-[15px] font-medium text-ink'}`}>{v}</dd>
          </div>
        ))}
      </dl>
      {rows.filter(r => r[2] === 'note').map(([k], i) => <p key={i} className="border-t border-line px-5 py-3 text-[13.5px] leading-snug text-ink-muted">{k}</p>)}
    </div>
  );
}
const Shell = ({ inputs, result }: { inputs: ReactNode; result: ReactNode }) => (
  <div className="grid gap-6 rounded-2xl border border-line bg-canvas p-4 sm:p-6 lg:grid-cols-2">
    <form className="space-y-5" onSubmit={e => e.preventDefault()}>{inputs}</form>
    <div className="min-w-0">{result}</div>
  </div>
);

function useBase() {
  const { locale, t } = useKc();
  return { l: locale, s: T[locale], title: t.tools.result };
}

function insuranceRows(ins: C.InsuranceResult, l: 'vi' | 'en', region: Region): Row[] {
  const s = T[l].r;
  return [
    [s.base, vnd(ins.base, l)], [s.bhxh, vnd(ins.employee.bhxh, l), 'muted'], [s.bhyt, vnd(ins.employee.bhyt, l), 'muted'], [s.bhtn, vnd(ins.employee.bhtn, l), 'muted'],
    [s.insTotal, vnd(ins.employee.total, l)],
    [sub(s.capNote, { a: vnd(R.capBhxh(), l), r: region, b: vnd(R.capBhtn(region), l) }), '', 'note'],
  ];
}

function GrossNet({ reverse = false }: { reverse?: boolean }) {
  const { l, s, title } = useBase();
  const [amount, setAmount] = useState<number | null>(reverse ? 25_000_000 : 30_000_000);
  const [insurable, setInsurable] = useState<number | null>(null);
  const [dep, setDep] = useState(0);
  const [region, setRegion] = useState<Region>('I');
  const [exempt, setExempt] = useState<number | null>(0);
  const [res, setRes] = useState<'r' | 'n'>('r');
  const input = { dependants: dep, region, insurable: insurable ?? undefined, exempt: exempt ?? 0, resident: res === 'r' };
  const r = reverse ? C.netToGross(amount ?? 0, input) : C.grossToNet({ ...input, gross: amount ?? 0 });
  const rows: Row[] = [
    ...(reverse ? [[s.r.gross, vnd(r.gross, l), 'total'] as Row] : [[s.gross, vnd(r.gross, l)] as Row]),
    ...insuranceRows(r.insurance, l, region),
    ...(res === 'r' ? [[s.r.personal, vnd(R.PERSONAL_DEDUCTION, l), 'muted'] as Row, [s.r.dep, vnd(dep * R.DEPENDANT_DEDUCTION, l), 'muted'] as Row] : []),
    [s.r.assessable, vnd(r.assessable, l)], [s.r.pit, vnd(r.pit, l)],
    [s.r.net, vnd(r.net, l), reverse ? undefined : 'total'],
  ];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Money label={reverse ? s.net : s.gross} value={amount} onChange={setAmount} />
    <Money label={s.insurable} hint={s.insurableHint} value={insurable} onChange={setInsurable} allowEmpty />
    <Num label={s.dependants} value={dep} onChange={setDep} max={10} />
    <Select label={s.region} value={region} onChange={setRegion} options={regionOptions(l)} />
    <Money label={s.exempt} hint={s.exemptHint} value={exempt} onChange={setExempt} />
    <Select label={s.resident} value={res} onChange={setRes} options={[['r', s.resident], ['n', s.nonResident]]} />
  </>} />;
}

function Insurance({ employer = false }: { employer?: boolean }) {
  const { l, s, title } = useBase();
  const [salary, setSalary] = useState<number | null>(20_000_000);
  const [region, setRegion] = useState<Region>('I');
  const ins = C.insurance(salary ?? 0, region);
  const rows: Row[] = [
    ...insuranceRows(ins, l, region),
    [s.r.erBhxh, vnd(ins.employer.bhxh, l), 'muted'], [s.r.erBhyt, vnd(ins.employer.bhyt, l), 'muted'], [s.r.erBhtn, vnd(ins.employer.bhtn, l), 'muted'], [s.r.union, vnd(ins.employer.union, l), 'muted'],
    [s.r.erTotal, vnd(ins.employer.total, l)],
    ...(employer ? [[s.r.cost, vnd((salary ?? 0) + ins.employer.total, l), 'total'] as Row] : [[`${s.r.insTotal} + ${s.r.erTotal}`, vnd(ins.employee.total + ins.employer.total, l), 'total'] as Row]),
  ];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Money label={employer ? s.gross : s.insurable} value={salary} onChange={setSalary} />
    <Select label={s.region} value={region} onChange={setRegion} options={regionOptions(l)} />
  </>} />;
}

function Pit() {
  const { l, s, title } = useBase();
  const [ti, setTi] = useState<number | null>(40_000_000);
  const r = C.pitProgressive(ti ?? 0);
  const rows: Row[] = [
    ...r.brackets.map((b, i) => [sub(s.r.bracket, { n: i + 1, from: vnd(b.from, l), to: vnd(b.to, l), rate: `${b.rate * 100}%` }), vnd(b.amount, l), 'muted'] as Row),
    [s.r.pit, vnd(r.tax, l), 'total'],
  ];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<Money label={s.taxable} value={ti} onChange={setTi} />} />;
}

function Overtime() {
  const { l, s, title } = useBase();
  const [m, setM] = useState<number | null>(10_400_000);
  const [days, setDays] = useState(26);
  const [hpd, setHpd] = useState(8);
  const [n, setN] = useState(10); const [w, setW] = useState(8); const [h, setH] = useState(0); const [night, setNight] = useState(0);
  const r = C.overtime(m ?? 0, [{ kind: 'normal', hours: Math.max(n - night, 0) }, { kind: 'normal', hours: Math.min(night, n), night: true }, { kind: 'weekly', hours: w }, { kind: 'holiday', hours: h }], days, hpd);
  const label = [s.otNormal, s.otNight, s.otWeekly, s.otHoliday];
  const rows: Row[] = [
    [s.r.hourly, vnd(r.hourly, l)],
    ...r.rows.map((x, i) => [`${label[i]} – ${x.hours} ${s.unit.h} × ${Math.round(x.multiplier * 100)}%`, vnd(x.amount, l), 'muted'] as Row),
    [s.r.otHours, `${r.hours} ${s.unit.h}`], [s.r.otTotal, vnd(r.total, l), 'total'],
    ...(r.hours > 40 ? [[s.r.otCap, '', 'note'] as Row] : []),
  ];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Money label={s.monthly} value={m} onChange={setM} />
    <div className="grid grid-cols-2 gap-4"><Num label={s.workDays} value={days} onChange={setDays} min={1} max={31} /><Num label={s.hoursPerDay} value={hpd} onChange={setHpd} min={1} max={12} /></div>
    <Num label={s.otNormal} value={n} onChange={setN} max={300} />
    <Num label={s.otNight} value={night} onChange={setNight} max={300} />
    <Num label={s.otWeekly} value={w} onChange={setW} max={300} />
    <Num label={s.otHoliday} value={h} onChange={setH} max={300} />
  </>} />;
}

function Severance() {
  const { l, s, title } = useBase();
  const [avg, setAvg] = useState<number | null>(15_000_000);
  const [months, setMonths] = useState(80);
  const [bhtn, setBhtn] = useState(0);
  const [kind, setKind] = useState<'severance' | 'job-loss'>('severance');
  const r = C.severance(avg ?? 0, months, Math.min(bhtn, months), kind);
  const rows: Row[] = r.eligible
    ? [[s.r.years, r.years.toLocaleString(l === 'vi' ? 'vi-VN' : 'en-US')], [s.r.monthsPay, r.months.toLocaleString(l === 'vi' ? 'vi-VN' : 'en-US')], [s.r.amount, vnd(r.amount, l), 'total']]
    : [[s.r.notEligible, '', 'note']];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Select label={s.kind} value={kind} onChange={setKind} options={[['severance', s.severance], ['job-loss', s.jobLoss]]} />
    <Money label={s.avg6} value={avg} onChange={setAvg} />
    <Num label={s.months} value={months} onChange={setMonths} max={600} />
    <Num label={s.monthsBhtn} value={bhtn} onChange={setBhtn} max={600} />
  </>} />;
}

function Unemployment() {
  const { l, s, title } = useBase();
  const [avg, setAvg] = useState<number | null>(12_000_000);
  const [months, setMonths] = useState(48);
  const [region, setRegion] = useState<Region>('I');
  const r = C.unemployment(avg ?? 0, months, region);
  const rows: Row[] = r.eligible
    ? [[s.r.ueMonthly, vnd(r.monthly, l)], [s.r.ueDuration, `${r.duration} ${s.unit.month}`], [s.r.ueTotal, vnd(r.total, l), 'total'], ...(r.capped ? [[s.r.ueCapped, '', 'note'] as Row] : [])]
    : [[s.r.ueNot, '', 'note']];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Money label={s.avg6} value={avg} onChange={setAvg} />
    <Num label={s.monthsPaid} value={months} onChange={setMonths} max={600} />
    <Select label={s.region} value={region} onChange={setRegion} options={regionOptions(l)} />
  </>} />;
}

function AnnualLeave() {
  const { s, title } = useBase();
  const [years, setYears] = useState(6);
  const [m, setM] = useState(12);
  const [job, setJob] = useState<'normal' | 'heavy' | 'special'>('normal');
  const r = C.annualLeave({ base: job, yearsOfService: years, monthsThisYear: m });
  const rows: Row[] = [[s.r.leaveFull, `${r.base} ${s.unit.day}`], [s.r.leaveSeniority, `${r.seniority} ${s.unit.day}`], [s.r.leaveDays, `${r.days} ${s.unit.day}`, 'total']];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Select label={s.job} value={job} onChange={setJob} options={[['normal', s.jobs.normal], ['heavy', s.jobs.heavy], ['special', s.jobs.special]]} />
    <Num label={s.years} value={years} onChange={setYears} max={50} />
    <Num label={s.monthsYear} value={m} onChange={setM} min={1} max={12} />
  </>} />;
}

function Maternity() {
  const { l, s, title } = useBase();
  const [avg, setAvg] = useState<number | null>(12_000_000);
  const [kids, setKids] = useState(1);
  const r = C.maternity(avg ?? 0, kids);
  const rows: Row[] = [[s.r.matMonths, `${r.months} ${s.unit.month}`], [s.r.matBenefit, vnd(r.benefit, l)], [s.r.matLump, vnd(r.lumpSum, l)], [s.r.matTotal, vnd(r.total, l), 'total']];
  return <Shell result={<Result title={title} rows={rows} />} inputs={<>
    <Money label={s.avg6} value={avg} onChange={setAvg} />
    <Num label={s.children} value={kids} onChange={setKids} min={1} max={5} />
  </>} />;
}

export const calculators: Record<string, () => JSX.Element> = {
  'gross-net': () => <GrossNet />, 'net-gross': () => <GrossNet reverse />, insurance: () => <Insurance />, 'employer-cost': () => <Insurance employer />,
  pit: () => <Pit />, overtime: () => <Overtime />, severance: () => <Severance />, unemployment: () => <Unemployment />,
  'annual-leave': () => <AnnualLeave />, maternity: () => <Maternity />,
};
