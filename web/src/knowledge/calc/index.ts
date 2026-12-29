/** Pure calculation functions of the HR calculators (no React, no DOM): used by the tool pages and by scripts/knowledge/test-calc.mjs. */
import * as R from './rates';
export * as rates from './rates';
export type { Region } from './rates';

const round = (n: number) => Math.round(n);

export interface InsuranceResult {
  base: number; baseBhxh: number; baseBhtn: number;
  employee: { bhxh: number; bhyt: number; bhtn: number; total: number };
  employer: { pension: number; sickness: number; accident: number; bhxh: number; bhyt: number; bhtn: number; union: number; total: number };
}
/** Compulsory contributions on an insurable salary. Ceilings: BHXH/BHYT 20 × base salary, BHTN 20 × regional minimum wage. */
export function insurance(insurable: number, region: R.Region = 'I', opts: { accidentRate?: number; unionFund?: boolean; year?: number } = {}): InsuranceResult {
  const floor = R.minWage(region, opts.year);
  const base = Math.max(insurable, 0) > 0 ? Math.max(insurable, floor) : 0;
  const baseBhxh = Math.min(base, R.capBhxh());
  const baseBhtn = Math.min(base, R.capBhtn(region, opts.year));
  const e = { bhxh: round(baseBhxh * R.employeeRates.bhxh), bhyt: round(baseBhxh * R.employeeRates.bhyt), bhtn: round(baseBhtn * R.employeeRates.bhtn) };
  const acc = opts.accidentRate ?? R.employerRates.accident;
  const pension = round(baseBhxh * R.employerRates.pension), sickness = round(baseBhxh * R.employerRates.sickness), accident = round(baseBhxh * acc);
  const er = { pension, sickness, accident, bhxh: pension + sickness + accident, bhyt: round(baseBhxh * R.employerRates.bhyt), bhtn: round(baseBhtn * R.employerRates.bhtn), union: opts.unionFund === false ? 0 : round(baseBhxh * R.UNION_FUND) };
  return { base, baseBhxh, baseBhtn, employee: { ...e, total: e.bhxh + e.bhyt + e.bhtn }, employer: { ...er, total: er.bhxh + er.bhyt + er.bhtn + er.union } };
}

export interface PitResult { taxable: number; tax: number; brackets: { from: number; to: number; rate: number; amount: number }[] }
/** Monthly PIT of a resident on monthly taxable income (thu nhập tính thuế), 5-bracket table. */
export function pitProgressive(taxable: number): PitResult {
  let prev = 0, tax = 0;
  const out: PitResult['brackets'] = [];
  for (const [upper, rate] of R.pitBrackets) {
    if (taxable <= prev) break;
    const part = Math.min(taxable, upper) - prev;
    const amount = part * rate;
    out.push({ from: prev, to: Math.min(taxable, upper), rate, amount: round(amount) });
    tax += amount;
    prev = upper;
  }
  return { taxable: Math.max(taxable, 0), tax: round(tax), brackets: out };
}

export interface NetInput {
  gross: number; dependants?: number; region?: R.Region;
  /** Salary on which insurance is paid; defaults to gross. 0 = no compulsory insurance. */
  insurable?: number;
  /** Part of gross that is PIT-exempt (overtime/night pay, exempt allowances). */
  exempt?: number; resident?: boolean;
}
export interface NetResult { gross: number; insurance: InsuranceResult; taxableIncome: number; deductions: number; assessable: number; pit: number; net: number }
export function grossToNet(i: NetInput): NetResult {
  const ins = insurance(i.insurable ?? i.gross, i.region ?? 'I', { year: R.CURRENT_YEAR });
  const taxableIncome = Math.max(i.gross - (i.exempt ?? 0), 0);
  if (i.resident === false) {
    const pit = round(taxableIncome * R.NON_RESIDENT_RATE);
    return { gross: i.gross, insurance: ins, taxableIncome, deductions: 0, assessable: taxableIncome, pit, net: i.gross - ins.employee.total - pit };
  }
  const deductions = R.PERSONAL_DEDUCTION + (i.dependants ?? 0) * R.DEPENDANT_DEDUCTION + ins.employee.total;
  const assessable = Math.max(taxableIncome - deductions, 0);
  const pit = pitProgressive(assessable).tax;
  return { gross: i.gross, insurance: ins, taxableIncome, deductions, assessable, pit, net: i.gross - ins.employee.total - pit };
}
/** Gross that yields the target net (insurance on the gross itself unless `insurable` is fixed). Binary search to the đồng. */
export function netToGross(net: number, i: Omit<NetInput, 'gross'> = {}): NetResult {
  // Smallest whole-đồng gross whose net reaches the target.
  let lo = Math.floor(net), hi = Math.ceil(net * 2) + 50_000_000;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (grossToNet({ ...i, gross: mid }).net < net) lo = mid; else hi = mid;
  }
  return grossToNet({ ...i, gross: hi });
}

export type OtKind = 'normal' | 'weekly' | 'holiday';
/** `dayOt`: on a normal day, the employee also worked overtime in the daytime before the night hours (20% then applies to the 150% rate). */
export interface OtLine { kind: OtKind; hours: number; night?: boolean; dayOt?: boolean }
/**
 * Overtime pay: hourly wage = monthly salary / (work days × hours per day). Night OT (NĐ 145/2020 Điều 57) = day OT rate + 30%
 * + 20% × the daytime rate of that day (100% on a normal day without daytime OT, 150% with it, 200% on a rest day, 300% on a holiday).
 */
export function overtime(monthly: number, lines: OtLine[], workDays = 26, hoursPerDay = 8) {
  const hourly = monthly / (workDays * hoursPerDay);
  const rows = lines.map(l => {
    const day = R.overtimeRates[l.kind];
    const dayRate = l.kind === 'normal' ? (l.dayOt ? day : 1) : day;
    const mult = l.night ? day + R.overtimeRates.night + R.overtimeRates.nightOtExtra * dayRate : day;
    return { ...l, multiplier: Math.round(mult * 1000) / 1000, amount: round(hourly * mult * l.hours) };
  });
  return { hourly: round(hourly), rows, total: rows.reduce((n, r) => n + r.amount, 0), hours: lines.reduce((n, l) => n + l.hours, 0) };
}

/**
 * Working time for severance in years, rounded as NĐ 145/2020 Điều 8 khoản 3: odd months up to 6 = ½ year, more than 6 = 1 year.
 * `months` = total months worked minus months covered by unemployment insurance (and, for severance, other excluded periods).
 */
export function severanceYears(months: number) {
  const m = Math.max(months, 0);
  const whole = Math.floor(m / 12), rest = m - whole * 12;
  return whole + (rest === 0 ? 0 : rest <= 6 ? 0.5 : 1);
}
export function severance(avgSalary: number, monthsWorked: number, monthsWithBhtn: number, kind: 'severance' | 'job-loss' = 'severance') {
  const years = severanceYears(monthsWorked - monthsWithBhtn);
  if (kind === 'severance') {
    const eligible = monthsWorked >= 12;
    return { eligible, years, months: eligible ? years * R.SEVERANCE_PER_YEAR : 0, amount: eligible ? round(years * R.SEVERANCE_PER_YEAR * avgSalary) : 0 };
  }
  const eligible = monthsWorked >= 12;
  const months = eligible ? Math.max(years * R.JOB_LOSS_PER_YEAR, R.JOB_LOSS_MIN_MONTHS) : 0;
  return { eligible, years, months, amount: round(months * avgSalary) };
}

/** Unemployment allowance: 60% of the 6-month average BHTN salary, capped at 5 × regional minimum wage; 3 months for 12–36 months paid, +1 per 12. */
export function unemployment(avgSalary: number, monthsPaid: number, region: R.Region = 'I') {
  const eligible = monthsPaid >= 12;
  const cap = R.UNEMPLOYMENT_CAP_MULTIPLE * R.minWage(region);
  const monthly = Math.min(round(avgSalary * R.UNEMPLOYMENT_RATE), cap);
  const duration = !eligible ? 0 : Math.min(12, 3 + Math.max(0, Math.floor((monthsPaid - 36) / 12)));
  return { eligible, monthly: eligible ? monthly : 0, capped: avgSalary * R.UNEMPLOYMENT_RATE > cap, duration, total: eligible ? monthly * duration : 0 };
}

/** Annual leave for a year: base days + 1 per 5 full years of service; prorated for a partial year, decimals ≥ 0,5 round up. */
export function annualLeave(opts: { base?: keyof typeof R.leaveDays; yearsOfService: number; monthsThisYear?: number }) {
  const base = R.leaveDays[opts.base ?? 'normal'];
  const seniority = Math.floor(Math.max(opts.yearsOfService, 0) / R.SENIORITY_STEP_YEARS);
  const full = base + seniority;
  const m = opts.monthsThisYear ?? 12;
  const raw = m >= 12 ? full : (full / 12) * m;
  const days = m >= 12 ? full : (raw % 1 >= 0.5 ? Math.ceil(raw) : Math.floor(raw));
  return { base, seniority, full, days };
}

/** Maternity benefit for the mother: months × 100% of the 6-month average BHXH salary + lump sum of 2 × base salary per child. */
export function maternity(avgSalary: number, children = 1) {
  const months = R.MATERNITY_MONTHS + Math.max(children - 1, 0);
  const benefit = round(avgSalary * months);
  const lumpSum = R.MATERNITY_LUMP_SUM_MULTIPLE * R.BASE_SALARY * Math.max(children, 1);
  return { months, monthly: round(avgSalary), benefit, lumpSum, total: benefit + lumpSum };
}

/** Father's paid leave days (Luật BHXH 2024 Điều 53 khoản 5) and pay = avg salary / 24 × days. */
export function paternity(avgSalary: number, kind: 'normal' | 'caesarean' | 'twins' | 'twins-caesarean', extraChildren = 0) {
  const days = kind === 'normal' ? 5 : kind === 'caesarean' ? 7 : kind === 'twins' ? 10 + 3 * Math.max(extraChildren, 0) : 14;
  return { days, amount: round((avgSalary / 24) * days) };
}

/** Total monthly cost of an employee to the employer. */
export function employerCost(gross: number, insurable = gross, region: R.Region = 'I') {
  const ins = insurance(insurable, region);
  return { gross, insurance: ins, total: gross + ins.employer.total };
}
