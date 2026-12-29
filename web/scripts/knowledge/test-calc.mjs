// Worked examples for the knowledge-centre calculators (src/knowledge/calc). Run: node scripts/knowledge/test-calc.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const r = await build({ entryPoints: [path.join(root, 'src/knowledge/calc/index.ts')], bundle: true, write: false, format: 'esm', platform: 'neutral', logLevel: 'silent' });
const c = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString('base64')}`);

let fail = 0, n = 0;
const eq = (name, got, want) => { n++; if (got !== want) { fail++; console.error(`✗ ${name}: got ${got}, want ${want}`); } };

// Insurance: floor = regional minimum wage, BHXH/BHYT cap 20 × 2.530.000, BHTN cap 20 × regional minimum wage.
eq('insurance floor (3tr, vùng I → 5,7tr)', c.insurance(3_000_000, 'I').base, 5_700_000);
eq('insurance 30tr employee total', c.insurance(30_000_000).employee.total, 3_150_000);
eq('insurance 30tr employer total (21,5% + 2% KPCĐ)', c.insurance(30_000_000).employer.total, 7_050_000);
eq('cap BHXH 60tr → base 50,6tr', c.insurance(60_000_000).baseBhxh, 50_600_000);
eq('cap BHXH 60tr employee BHXH', c.insurance(60_000_000).employee.bhxh, 4_048_000);
eq('BHTN 60tr not capped in vùng I', c.insurance(60_000_000).employee.bhtn, 600_000);
eq('BHTN cap vùng IV (20 × 4,04tr)', c.insurance(100_000_000, 'IV').baseBhtn, 80_800_000);

// PIT 5 brackets.
eq('PIT 10tr', c.pitProgressive(10_000_000).tax, 500_000);
eq('PIT 30tr', c.pitProgressive(30_000_000).tax, 2_500_000);
eq('PIT 60tr', c.pitProgressive(60_000_000).tax, 8_500_000);
eq('PIT 100tr', c.pitProgressive(100_000_000).tax, 20_500_000);
eq('PIT 120tr', c.pitProgressive(120_000_000).tax, 27_500_000);

// Gross → net.
const g30 = c.grossToNet({ gross: 30_000_000 });
eq('30tr gross, 0 NPT: assessable', g30.assessable, 11_350_000);
eq('30tr gross, 0 NPT: PIT', g30.pit, 635_000);
eq('30tr gross, 0 NPT: net', g30.net, 26_215_000);
const g60 = c.grossToNet({ gross: 60_000_000, dependants: 1 });
eq('60tr gross, 1 NPT: PIT', g60.pit, 3_078_600);
eq('60tr gross, 1 NPT: net', g60.net, 51_514_400);
eq('15tr gross: no PIT', c.grossToNet({ gross: 15_000_000 }).pit, 0);
eq('exempt overtime 5tr on 30tr', c.grossToNet({ gross: 35_000_000, insurable: 30_000_000, exempt: 5_000_000 }).pit, 635_000);
eq('non-resident 20%', c.grossToNet({ gross: 50_000_000, insurable: 0, resident: false }).pit, 10_000_000);

// Net → gross round trip.
eq('net 26.215.000 → gross 30tr', c.netToGross(26_215_000).gross, 30_000_000);
eq('net 51.514.400 (1 NPT) → gross 60tr', c.netToGross(51_514_400, { dependants: 1 }).gross, 60_000_000);

// Overtime (hourly 25.000 = 5,2tr / 26 / 8).
eq('OT normal 10h', c.overtime(5_200_000, [{ kind: 'normal', hours: 10 }]).total, 375_000);
eq('OT night normal 2h (200%)', c.overtime(5_200_000, [{ kind: 'normal', hours: 2, night: true }]).total, 100_000);
eq('OT night normal after daytime OT (210%)', c.overtime(5_200_000, [{ kind: 'normal', hours: 1, night: true, dayOt: true }]).rows[0].multiplier, 2.1);
eq('OT night holiday (390%)', c.overtime(5_200_000, [{ kind: 'holiday', hours: 1, night: true }]).rows[0].multiplier, 3.9);
eq('OT holiday 8h (300%)', c.overtime(5_200_000, [{ kind: 'holiday', hours: 8 }]).total, 600_000);
eq('OT night weekly multiplier (200+30+40)', c.overtime(5_200_000, [{ kind: 'weekly', hours: 1, night: true }]).rows[0].multiplier, 2.7);

// Severance / job loss (NĐ 145/2020 Điều 8: odd months ≤ 6 = ½ year).
eq('severance 30 months, 20 with BHTN → 1 year → 0,5 month', c.severance(10_000_000, 30, 20).amount, 5_000_000);
eq('severance 90 months → 7,5 years', c.severance(10_000_000, 90, 0).years, 7.5);
eq('severance < 12 months not eligible', c.severance(10_000_000, 11, 0).amount, 0);
eq('job loss minimum 2 months', c.severance(10_000_000, 14, 0, 'job-loss').amount, 20_000_000);

// Unemployment.
eq('unemployment 10tr × 60%', c.unemployment(10_000_000, 40).monthly, 6_000_000);
eq('unemployment 40 months → 3 months', c.unemployment(10_000_000, 40).duration, 3);
eq('unemployment cap 5 × 5,7tr', c.unemployment(60_000_000, 40).monthly, 28_500_000);
eq('unemployment 120 months → 10 months', c.unemployment(10_000_000, 120).duration, 10);
eq('unemployment max 12 months', c.unemployment(10_000_000, 300).duration, 12);

// Annual leave.
eq('leave 10 years → 14 days', c.annualLeave({ yearsOfService: 10 }).days, 14);
eq('leave 7 months → 7 days', c.annualLeave({ yearsOfService: 0, monthsThisYear: 7 }).days, 7);
eq('leave heavy job 5 months (14/12×5=5,83 → 6)', c.annualLeave({ base: 'heavy', yearsOfService: 0, monthsThisYear: 5 }).days, 6);

// Maternity.
eq('maternity 10tr: 6 months benefit', c.maternity(10_000_000).benefit, 60_000_000);
eq('maternity lump sum 2 × 2,53tr', c.maternity(10_000_000).lumpSum, 5_060_000);
eq('maternity twins: 7 months', c.maternity(10_000_000, 2).months, 7);
eq('paternity caesarean 7 days of 12tr', c.paternity(12_000_000, 'caesarean').amount, 3_500_000);

console.log(fail ? `${fail}/${n} calc tests FAILED` : `${n} calc tests passed`);
process.exit(fail ? 1 : 0);
