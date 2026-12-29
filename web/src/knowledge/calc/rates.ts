/**
 * Every legal number the calculators use, in one place. Source of truth: docs/LEGAL_FACTS_2026-12.md (row ids in comments).
 * When a rate changes, change it here and in LEGAL_FACTS, then run `node scripts/knowledge/test-calc.mjs`.
 */
export const RATES_VERSION = '2027-01-01';

export type Region = 'I' | 'II' | 'III' | 'IV';
export const regions: Region[] = ['I', 'II', 'III', 'IV'];

/** W1, W2 – regional minimum wage per month / per hour. */
export const minWageByYear: Record<number, { month: Record<Region, number>; hour: Record<Region, number>; ref: string }> = {
  2026: { month: { I: 5_310_000, II: 4_730_000, III: 4_140_000, IV: 3_700_000 }, hour: { I: 25_500, II: 22_700, III: 20_000, IV: 17_800 }, ref: 'NĐ 293/2025/NĐ-CP' },
  2027: { month: { I: 5_700_000, II: 5_080_000, III: 4_450_000, IV: 4_040_000 }, hour: { I: 27_400, II: 24_400, III: 21_400, IV: 19_400 }, ref: 'NĐ 399/2026/NĐ-CP' },
};
export const CURRENT_YEAR = 2027;
export const minWage = (region: Region, year = CURRENT_YEAR) => (minWageByYear[year] ?? minWageByYear[CURRENT_YEAR]).month[region];

/** W5 – base salary (lương cơ sở), also the BHXH reference level until one is set separately (I7). */
export const BASE_SALARY = 2_530_000;

/** I1, I2, I4, I5 – contribution rates. */
export const employeeRates = { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 } as const;
export const employerRates = { pension: 0.14, sickness: 0.03, accident: 0.005, bhyt: 0.03, bhtn: 0.01 } as const;
export const UNION_FUND = 0.02;
export const UNION_DUES = 0.005;
/** I7, I8 – ceilings: BHXH/BHYT 20 × reference level; BHTN 20 × regional minimum wage. */
export const CAP_MULTIPLE = 20;
export const capBhxh = () => CAP_MULTIPLE * BASE_SALARY;
export const capBhtn = (region: Region, year = CURRENT_YEAR) => CAP_MULTIPLE * minWage(region, year);

/** P1–P5, P9 – personal income tax on employment income (residents: progressive; non-residents: flat). */
export const PERSONAL_DEDUCTION = 15_500_000;
export const DEPENDANT_DEDUCTION = 6_200_000;
/** [upper bound of the bracket (monthly taxable income), rate] */
export const pitBrackets: [number, number][] = [[10_000_000, 0.05], [30_000_000, 0.1], [60_000_000, 0.2], [100_000_000, 0.3], [Infinity, 0.35]];
export const NON_RESIDENT_RATE = 0.2;

/** T4, T5, T6 – overtime multipliers (of the normal hourly wage). */
export const overtimeRates = { normal: 1.5, weekly: 2, holiday: 3, night: 0.3, nightOtExtra: 0.2 } as const;

/** T8, T9 – annual leave. */
export const leaveDays = { normal: 12, heavy: 14, special: 16 } as const;
export const SENIORITY_STEP_YEARS = 5;

/** C6, C7 – severance and job-loss allowance. */
export const SEVERANCE_PER_YEAR = 0.5;
export const JOB_LOSS_PER_YEAR = 1;
export const JOB_LOSS_MIN_MONTHS = 2;

/** M1–M5 – maternity. */
export const MATERNITY_MONTHS = 6;
export const MATERNITY_LUMP_SUM_MULTIPLE = 2;

/** U2, U3 – unemployment allowance. */
export const UNEMPLOYMENT_RATE = 0.6;
export const UNEMPLOYMENT_CAP_MULTIPLE = 5;
