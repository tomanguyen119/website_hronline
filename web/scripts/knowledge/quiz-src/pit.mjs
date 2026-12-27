// Thuế TNCN cho HR – docs/LEGAL_FACTS_2026-12.md section 5 (P7 and P10 are Low confidence: not used).
import { moneyItem, pit, mv, me, PERSONAL, DEPENDANT } from './common.mjs';

export const meta = {
  key: 'pit', prefix: 'pit', order: 3,
  vi: { slug: 'thue-tncn-cho-hr', title: 'Thuế TNCN cho HR', summary: 'Giảm trừ gia cảnh mới, biểu thuế 5 bậc, thu nhập được miễn, cá nhân không cư trú, kỳ khai và quyết toán theo Luật Thuế TNCN 2025.',
    pain: 'Từ kỳ tính thuế 2026, giảm trừ gia cảnh tăng, biểu thuế còn 5 bậc và tiền làm thêm giờ được miễn toàn bộ. Chỉ một công thức cũ còn sót trong file Excel là cả công ty khấu trừ sai.' },
  en: { slug: 'pit-for-hr', title: 'Personal income tax for HR', summary: 'The new family deductions, the 5-bracket table, exempt income, non-residents, filing and finalisation under the PIT Law 2025.',
    pain: 'From tax year 2026 the family deductions are higher, the table has 5 brackets and overtime pay is fully exempt. One old formula left in a spreadsheet means the whole company withholds the wrong amount.' },
};

const t = n => `${(n / 1e6).toLocaleString('vi-VN')} triệu`;
const te = n => `${(n / 1e6).toLocaleString('en-US')} million`;
// Quick-formula working shown in the explanation.
function work(ti) {
  const r = ti <= 10e6 ? [5, 0] : ti <= 30e6 ? [10, 0.5] : ti <= 60e6 ? [20, 3.5] : ti <= 100e6 ? [30, 9.5] : [35, 14.5];
  return [`${r[0]}% × ${mv(ti)}${r[1] ? ` − ${r[1].toLocaleString('vi-VN')} triệu` : ''} = ${mv(pit(ti))}.`, `${r[0]}% × ${me(ti)}${r[1] ? ` − ${r[1]} million` : ''} = ${me(pit(ti))}.`];
}
const taxItem = (ti, wrong) => {
  const [wv, we] = work(ti);
  return moneyItem('TNCN', `Thu nhập tính thuế tháng của người lao động cư trú là ${mv(ti)}. Thuế TNCN phải khấu trừ trong tháng là bao nhiêu (biểu 5 bậc)?`,
    `A resident employee’s monthly taxable income is ${me(ti)}. How much PIT must be withheld for the month (5-bracket table)?`, pit(ti), wrong, wv, we);
};
const grossItem = (gross, deps, wrong) => {
  const ins = gross * 0.105, ti = gross - ins - PERSONAL - deps * DEPENDANT;
  return moneyItem('TNCN; NQ110', `Lương gross ${mv(gross)}/tháng (cũng là tiền lương đóng bảo hiểm, dưới mức trần), ${deps} người phụ thuộc đã đăng ký, không có thu nhập miễn thuế. Thu nhập tính thuế tháng là bao nhiêu?`,
    `Gross pay is ${me(gross)} a month (also the insured salary, below the ceiling), with ${deps} registered dependant${deps === 1 ? '' : 's'} and no exempt income. What is the monthly taxable income?`,
    ti, wrong, `${mv(gross)} − bảo hiểm 10,5% (${mv(ins)}) − giảm trừ bản thân 15.500.000 − ${deps} × 6.200.000 = ${mv(ti)}.`,
    `${me(gross)} − 10.5% insurance (${me(ins)}) − personal deduction 15,500,000 − ${deps} × 6,200,000 = ${me(ti)}.`);
};

export const practice = [
  ['NQ110', 'Từ kỳ tính thuế 2026, mức giảm trừ gia cảnh cho bản thân người nộp thuế là bao nhiêu?', ['15.500.000 đ/tháng', '11.000.000 đ/tháng', '13.000.000 đ/tháng', '18.000.000 đ/tháng'], 'Nghị quyết 110/2025/UBTVQH15: 15,5 triệu đồng/tháng (186 triệu đồng/năm).',
    'From tax year 2026, what is the personal deduction for the taxpayer?', ['VND 15,500,000 a month', 'VND 11,000,000 a month', 'VND 13,000,000 a month', 'VND 18,000,000 a month'], 'Resolution 110/2025/UBTVQH15: VND 15.5 million a month (186 million a year).'],
  ['NQ110', 'Từ kỳ tính thuế 2026, mức giảm trừ cho mỗi người phụ thuộc là bao nhiêu?', ['6.200.000 đ/tháng', '4.400.000 đ/tháng', '5.000.000 đ/tháng', '7.500.000 đ/tháng'], 'Nghị quyết 110/2025/UBTVQH15: 6,2 triệu đồng/tháng cho mỗi người phụ thuộc.',
    'From tax year 2026, what is the deduction per dependant?', ['VND 6,200,000 a month', 'VND 4,400,000 a month', 'VND 5,000,000 a month', 'VND 7,500,000 a month'], 'Resolution 110/2025/UBTVQH15: VND 6.2 million a month per dependant.'],
  ['NQ110', 'Mức giảm trừ gia cảnh mới được áp dụng từ khi nào?', ['Từ kỳ tính thuế năm 2026 (01/01/2026)', 'Từ 01/7/2026', 'Từ 01/01/2027', 'Từ 01/7/2025'], 'Nghị quyết 110/2025 áp dụng mức mới từ kỳ tính thuế năm 2026.',
    'From when do the new family deductions apply?', ['From tax year 2026 (1 January 2026)', 'From 1 July 2026', 'From 1 January 2027', 'From 1 July 2025'], 'Resolution 110/2025 applies the new amounts from tax year 2026.'],
  ['TNCN', 'Biểu thuế lũy tiến từng phần áp dụng cho thu nhập từ tiền lương, tiền công theo Luật Thuế TNCN 2025 có bao nhiêu bậc?', ['5 bậc', '7 bậc', '6 bậc', '4 bậc'], 'Luật 109/2025/QH15 rút gọn biểu thuế từ 7 bậc xuống 5 bậc: 5%, 10%, 20%, 30%, 35%.',
    'How many brackets does the progressive table for employment income have under the PIT Law 2025?', ['5 brackets', '7 brackets', '6 brackets', '4 brackets'], 'Law 109/2025/QH15 cut the table from 7 to 5 brackets: 5%, 10%, 20%, 30%, 35%.'],
  ['TNCN', 'Thuế suất cao nhất của biểu lũy tiến áp dụng cho phần thu nhập tính thuế tháng nào?', ['Trên 100 triệu đồng, thuế suất 35%', 'Trên 80 triệu đồng, thuế suất 35%', 'Trên 100 triệu đồng, thuế suất 30%', 'Trên 60 triệu đồng, thuế suất 35%'], 'Bậc 5: phần thu nhập tính thuế tháng trên 100 triệu đồng chịu thuế suất 35%.',
    'Which part of monthly taxable income is taxed at the top rate?', ['Above VND 100 million, at 35%', 'Above VND 80 million, at 35%', 'Above VND 100 million, at 30%', 'Above VND 60 million, at 35%'], 'Bracket 5: the part of monthly taxable income above VND 100 million is taxed at 35%.'],
  ['TNCN', 'Bậc thuế đầu tiên của biểu lũy tiến mới áp dụng cho phần thu nhập tính thuế tháng nào?', ['Đến 10 triệu đồng, thuế suất 5%', 'Đến 5 triệu đồng, thuế suất 5%', 'Đến 10 triệu đồng, thuế suất 10%', 'Đến 15 triệu đồng, thuế suất 5%'], 'Bậc 1 của biểu 5 bậc: đến 10 triệu đồng, 5%.',
    'What does the first bracket of the new table cover?', ['Up to VND 10 million, at 5%', 'Up to VND 5 million, at 5%', 'Up to VND 10 million, at 10%', 'Up to VND 15 million, at 5%'], 'Bracket 1 of the 5-bracket table: up to VND 10 million at 5%.'],
  ['TNCN', 'Cá nhân không cư trú có thu nhập từ tiền lương phát sinh tại Việt Nam chịu thuế như thế nào?', ['Thuế suất toàn phần 20% trên thu nhập', 'Biểu lũy tiến 5 bậc sau giảm trừ', 'Thuế suất 10% trên thu nhập', 'Không phải nộp thuế'], 'Cá nhân không cư trú: 20% trên thu nhập từ tiền lương, tiền công phát sinh tại Việt Nam, không được giảm trừ gia cảnh.',
    'How is a non-resident’s Vietnam-sourced employment income taxed?', ['A flat 20% on the income', 'The 5-bracket table after deductions', 'A flat 10%', 'It is not taxed'], 'Non-residents: 20% on Vietnam-sourced employment income, with no family deductions.'],
  ['TNCN 4.8; ND253', 'Từ kỳ tính thuế 2026, tiền lương làm thêm giờ (trong giới hạn luật định) được xử lý thế nào khi tính thuế TNCN?', ['Được miễn thuế toàn bộ', 'Chỉ miễn phần cao hơn tiền lương giờ làm bình thường', 'Chịu thuế toàn bộ', 'Miễn 50%'], 'Luật 109/2025 Điều 4 khoản 8: miễn toàn bộ tiền lương làm thêm giờ, làm việc ban đêm; luật cũ chỉ miễn phần chênh lệch.',
    'From tax year 2026, how is overtime pay (within the legal limits) treated for PIT?', ['Fully exempt', 'Only the premium over normal pay is exempt', 'Fully taxable', '50% exempt'], 'Law 109/2025 Article 4(8): overtime and night-work pay are fully exempt; the old law exempted only the premium.'],
  ['TNCN', 'Khoản nào được trừ ra khỏi thu nhập chịu thuế khi xác định thu nhập tính thuế từ tiền lương?', ['Các khoản BHXH, BHYT, BHTN bắt buộc người lao động đóng', 'Thưởng Tết', 'Phụ cấp chức vụ', 'Lương tháng 13'], 'Phần bảo hiểm bắt buộc người lao động đóng được trừ trước khi tính thuế, cùng với giảm trừ gia cảnh.',
    'Which amount is deducted from taxable employment income when computing income subject to tax?', ['The employee’s compulsory social, health and unemployment insurance', 'The Tết bonus', 'The position allowance', 'The 13th-month salary'], 'The employee’s compulsory insurance is deducted before tax, together with the family deductions.'],
  ['TT89', 'Từ 01/7/2026, tổ chức trả thu nhập khai thuế TNCN khấu trừ từ tiền lương theo kỳ nào?', ['Theo quý', 'Theo tháng', 'Theo năm', 'Theo từng lần chi trả'], 'Từ 01/7/2026 bỏ khai tháng; tổ chức trả thu nhập khai theo quý, hạn nộp là ngày cuối cùng của tháng đầu quý sau.',
    'From 1 July 2026, how often does a payer file PIT withheld from salaries?', ['Quarterly', 'Monthly', 'Yearly', 'For every payment'], 'Monthly filing was abolished from 1 July 2026; payers file quarterly, due on the last day of the first month of the next quarter.'],
  ['QLT', 'Hạn tổ chức trả thu nhập quyết toán thuế TNCN năm 2026 là ngày nào?', ['31/3/2027', '30/4/2027', '31/1/2027', '31/12/2026'], 'Tổ chức quyết toán chậm nhất ngày cuối cùng của tháng thứ 3 kể từ khi kết thúc năm: 31/3/2027.',
    'What is the deadline for a payer’s 2026 PIT finalisation?', ['31 March 2027', '30 April 2027', '31 January 2027', '31 December 2026'], 'Organisations finalise by the last day of the third month after year end: 31 March 2027.'],
  taxItem(8e6, [0.8e6, 0.3e6, 1.2e6]),
  taxItem(20e6, [2e6, 1e6, 1.9e6]),
  grossItem(30e6, 1, [30e6 - 15.5e6 - 6.2e6, 30e6 - 3.15e6 - 15.5e6, 30e6 - 3.15e6 - 11e6 - 4.4e6]),
  ['TNCN', 'Công thức tính nhanh thuế cho bậc 3 (thu nhập tính thuế tháng trên 30 đến 60 triệu đồng) là gì?', ['20% × thu nhập tính thuế − 3,5 triệu đồng', '20% × thu nhập tính thuế − 1,5 triệu đồng', '20% × thu nhập tính thuế', '15% × thu nhập tính thuế − 2 triệu đồng'], 'Thuế đến 30 triệu là 2,5 triệu; 20% × 30 triệu = 6 triệu, nên trừ 3,5 triệu để ra cùng kết quả.',
    'What is the quick formula for bracket 3 (monthly taxable income above 30 and up to 60 million)?', ['20% × taxable income − VND 3.5 million', '20% × taxable income − VND 1.5 million', '20% × taxable income', '15% × taxable income − VND 2 million'], 'Tax up to 30 million is 2.5 million; 20% × 30 million = 6 million, so 3.5 million is subtracted to match.'],
  ['TNCN', 'Luật Thuế TNCN 2025 (109/2025/QH15) có hiệu lực từ ngày nào?', ['01/7/2026 (quy định về tiền lương của cá nhân cư trú áp dụng từ kỳ tính thuế 2026)', '01/01/2026 cho mọi quy định', '01/01/2027', '10/12/2025'], 'Luật được thông qua ngày 10/12/2025, hiệu lực 01/7/2026; quy định về thu nhập từ tiền lương của cá nhân cư trú áp dụng từ kỳ tính thuế 2026.',
    'From when is the PIT Law 2025 (109/2025/QH15) in force?', ['1 July 2026 (employment-income rules for residents apply from tax year 2026)', '1 January 2026 for every provision', '1 January 2027', '10 December 2025'], 'Passed on 10 December 2025 and in force from 1 July 2026; the rules on residents’ employment income apply from tax year 2026.'],
];

export const bank = [
  taxItem(5e6, [0.5e6, 0.15e6, 0.35e6]),
  taxItem(9e6, [0.9e6, 0.4e6, 0.27e6]),
  taxItem(12e6, [1.2e6, 0.6e6, 0.75e6]),
  taxItem(25e6, [2.5e6, 1.25e6, 1.5e6]),
  taxItem(40e6, [8e6, 3.5e6, 4e6]),
  taxItem(50e6, [10e6, 5e6, 7e6]),
  taxItem(70e6, [21e6, 14e6, 10.5e6]),
  taxItem(90e6, [27e6, 18e6, 20.5e6]),
  taxItem(120e6, [42e6, 36e6, 22.5e6]),
  taxItem(150e6, [52.5e6, 45e6, 30e6]),
  grossItem(25e6, 0, [25e6 - 15.5e6, 25e6 - 2.625e6, 25e6 - 2.625e6 - 11e6]),
  grossItem(40e6, 2, [40e6 - 15.5e6 - 12.4e6, 40e6 - 4.2e6 - 15.5e6 - 6.2e6, 40e6 - 4.2e6 - 11e6 - 8.8e6]),
  grossItem(35e6, 1, [35e6 - 15.5e6 - 6.2e6, 35e6 - 3.675e6 - 15.5e6, 35e6 - 3.675e6 - 11e6 - 4.4e6]),
  grossItem(50e6, 3, [50e6 - 15.5e6 - 18.6e6, 50e6 - 5.25e6 - 15.5e6 - 12.4e6, 50e6 - 5.25e6 - 11e6 - 13.2e6]),
  moneyItem('TNCN', 'Cá nhân không cư trú nhận tiền lương 50.000.000 đ/tháng cho công việc tại Việt Nam. Thuế TNCN phải khấu trừ là bao nhiêu?', 'A non-resident receives VND 50,000,000 a month for work in Vietnam. How much PIT must be withheld?',
    10e6, [5e6, 6.5e6, 17.5e6], 'Cá nhân không cư trú: 50.000.000 × 20% = 10.000.000 đ, không trừ gia cảnh.', 'Non-resident: 50,000,000 × 20% = VND 10,000,000, with no family deductions.'),
  ['TNCN', 'Thu nhập tính thuế tháng 45 triệu đồng thuộc bậc thuế có thuế suất nào?', ['20%', '10%', '30%', '25%'], 'Bậc 3 gồm phần trên 30 đến 60 triệu đồng, thuế suất 20%.',
    'Monthly taxable income of VND 45 million falls in which bracket rate?', ['20%', '10%', '30%', '25%'], 'Bracket 3 covers the part above 30 and up to 60 million, at 20%.'],
  ['TNCN', 'Thu nhập tính thuế tháng 65 triệu đồng thuộc bậc thuế có thuế suất nào?', ['30%', '20%', '35%', '25%'], 'Bậc 4 gồm phần trên 60 đến 100 triệu đồng, thuế suất 30%.',
    'Monthly taxable income of VND 65 million falls in which bracket rate?', ['30%', '20%', '35%', '25%'], 'Bracket 4 covers the part above 60 and up to 100 million, at 30%.'],
  ['TNCN', 'Công thức tính nhanh cho bậc 2 (trên 10 đến 30 triệu đồng) là gì?', ['10% × thu nhập tính thuế − 0,5 triệu đồng', '10% × thu nhập tính thuế − 0,25 triệu đồng', '10% × thu nhập tính thuế', '10% × thu nhập tính thuế − 1 triệu đồng'], 'Thuế 10 triệu đầu là 0,5 triệu; 10% × 10 triệu = 1 triệu nên trừ 0,5 triệu.',
    'What is the quick formula for bracket 2 (above 10 and up to 30 million)?', ['10% × taxable income − VND 0.5 million', '10% × taxable income − VND 0.25 million', '10% × taxable income', '10% × taxable income − VND 1 million'], 'Tax on the first 10 million is 0.5 million; 10% × 10 million = 1 million, so 0.5 million is subtracted.'],
  ['TNCN', 'Công thức tính nhanh cho bậc 4 (trên 60 đến 100 triệu đồng) là gì?', ['30% × thu nhập tính thuế − 9,5 triệu đồng', '30% × thu nhập tính thuế − 5,85 triệu đồng', '30% × thu nhập tính thuế − 3,5 triệu đồng', '30% × thu nhập tính thuế'], 'Thuế đến 60 triệu là 8,5 triệu; 30% × 60 triệu = 18 triệu, nên trừ 9,5 triệu.',
    'What is the quick formula for bracket 4 (above 60 and up to 100 million)?', ['30% × taxable income − VND 9.5 million', '30% × taxable income − VND 5.85 million', '30% × taxable income − VND 3.5 million', '30% × taxable income'], 'Tax up to 60 million is 8.5 million; 30% × 60 million = 18 million, so 9.5 million is subtracted.'],
  ['TNCN', 'Công thức tính nhanh cho bậc 5 (trên 100 triệu đồng) là gì?', ['35% × thu nhập tính thuế − 14,5 triệu đồng', '35% × thu nhập tính thuế − 9,85 triệu đồng', '35% × thu nhập tính thuế − 9,5 triệu đồng', '35% × thu nhập tính thuế'], 'Thuế đến 100 triệu là 20,5 triệu; 35% × 100 triệu = 35 triệu, nên trừ 14,5 triệu.',
    'What is the quick formula for bracket 5 (above 100 million)?', ['35% × taxable income − VND 14.5 million', '35% × taxable income − VND 9.85 million', '35% × taxable income − VND 9.5 million', '35% × taxable income'], 'Tax up to 100 million is 20.5 million; 35% × 100 million = 35 million, so 14.5 million is subtracted.'],
  ['TNCN', 'Bậc thuế 30% của biểu mới áp dụng cho phần thu nhập tính thuế tháng nào?', ['Trên 60 đến 100 triệu đồng', 'Trên 52 đến 80 triệu đồng', 'Trên 30 đến 60 triệu đồng', 'Trên 80 đến 120 triệu đồng'], 'Biểu 5 bậc: ≤10 (5%), 10–30 (10%), 30–60 (20%), 60–100 (30%), >100 (35%).',
    'Which part of monthly taxable income does the 30% bracket cover in the new table?', ['Above 60 and up to 100 million', 'Above 52 and up to 80 million', 'Above 30 and up to 60 million', 'Above 80 and up to 120 million'], '5 brackets: ≤10 (5%), 10–30 (10%), 30–60 (20%), 60–100 (30%), >100 (35%).'],
  ['NQ110', 'Giảm trừ gia cảnh cho bản thân người nộp thuế tính theo năm là bao nhiêu?', ['186 triệu đồng', '132 triệu đồng', '155 triệu đồng', '200 triệu đồng'], '15,5 triệu × 12 tháng = 186 triệu đồng/năm.',
    'What is the personal deduction per year?', ['VND 186 million', 'VND 132 million', 'VND 155 million', 'VND 200 million'], '15.5 million × 12 months = VND 186 million a year.'],
  ['NQ110', 'Người nộp thuế có 2 người phụ thuộc được giảm trừ cho người phụ thuộc tổng cộng bao nhiêu mỗi tháng?', ['12.400.000 đ', '8.800.000 đ', '6.200.000 đ', '15.500.000 đ'], '2 × 6.200.000 = 12.400.000 đ/tháng.',
    'A taxpayer with 2 dependants gets what total dependant deduction per month?', ['VND 12,400,000', 'VND 8,800,000', 'VND 6,200,000', 'VND 15,500,000'], '2 × 6,200,000 = VND 12,400,000 a month.'],
  ['TNCN 4.8; ND253', 'Từ kỳ tính thuế 2026, tiền lương trả cho giờ làm việc ban đêm được xử lý thế nào khi tính thuế TNCN?', ['Được miễn thuế toàn bộ', 'Chịu thuế toàn bộ', 'Chỉ miễn phần trả thêm 30%', 'Chịu thuế suất 10% cố định'], 'Luật 109/2025 miễn toàn bộ tiền lương làm việc ban đêm và làm thêm giờ.',
    'From tax year 2026, how is pay for night work treated for PIT?', ['Fully exempt', 'Fully taxable', 'Only the 30% premium is exempt', 'Taxed at a flat 10%'], 'Law 109/2025 fully exempts pay for night work and overtime.'],
  ['TT89', 'Theo kỳ khai quý mới, hạn nộp tờ khai thuế TNCN quý III/2026 là ngày nào?', ['31/10/2026', '20/10/2026', '30/9/2026', '30/11/2026'], 'Hạn khai quý là ngày cuối cùng của tháng đầu tiên của quý tiếp theo: quý III → 31/10/2026.',
    'Under the new quarterly filing, when is the PIT return for Q3 2026 due?', ['31 October 2026', '20 October 2026', '30 September 2026', '30 November 2026'], 'Quarterly returns are due on the last day of the first month of the next quarter: Q3 → 31 October 2026.'],
  ['QLT', 'Cá nhân tự quyết toán thuế TNCN năm 2026 phải nộp hồ sơ chậm nhất ngày nào?', ['30/4/2027 (lùi sang ngày làm việc tiếp theo nếu trùng ngày nghỉ)', '31/3/2027', '31/5/2027', '31/12/2027'], 'Cá nhân trực tiếp quyết toán chậm nhất ngày cuối cùng của tháng thứ 4 kể từ khi kết thúc năm.',
    'By when must an individual file their own 2026 PIT finalisation?', ['30 April 2027 (next working day if it is a holiday)', '31 March 2027', '31 May 2027', '31 December 2027'], 'Individuals finalise by the last day of the fourth month after year end.'],
  ['TT89', 'Mẫu giấy ủy quyền quyết toán thuế TNCN theo Thông tư 89/2026/TT-BTC là mẫu nào?', ['Mẫu 08/UQ-QTT-TNCN', 'Mẫu 02/QTT-TNCN', 'Mẫu 05/KK-TNCN', 'Mẫu 20/ĐK-TCT'], 'Thông tư 89/2026/TT-BTC Phụ lục I: Mẫu 08/UQ-QTT-TNCN là giấy ủy quyền quyết toán.',
    'Which form is the PIT finalisation authorisation under Circular 89/2026/TT-BTC?', ['Form 08/UQ-QTT-TNCN', 'Form 02/QTT-TNCN', 'Form 05/KK-TNCN', 'Form 20/ĐK-TCT'], 'Circular 89/2026/TT-BTC Appendix I: Form 08/UQ-QTT-TNCN is the finalisation authorisation.'],
  ['TNCN', 'Biểu thuế lũy tiến áp dụng cho tiền lương trước Luật Thuế TNCN 2025 có bao nhiêu bậc?', ['7 bậc', '5 bậc', '6 bậc', '8 bậc'], 'Biểu cũ có 7 bậc (5% đến 35%); luật mới còn 5 bậc.',
    'How many brackets did the progressive table for salaries have before the PIT Law 2025?', ['7 brackets', '5 brackets', '6 brackets', '8 brackets'], 'The old table had 7 brackets (5% to 35%); the new law has 5.'],
  ['TNCN', 'Phần thu nhập tính thuế tháng từ trên 10 đến 30 triệu đồng chịu thuế suất bao nhiêu?', ['10%', '5%', '15%', '20%'], 'Bậc 2 của biểu 5 bậc: 10%.',
    'What rate applies to the part of monthly taxable income above 10 and up to 30 million?', ['10%', '5%', '15%', '20%'], 'Bracket 2 of the 5-bracket table: 10%.'],
  ['TNCN', 'Người lao động cư trú chỉ có thu nhập tiền lương, sau khi trừ bảo hiểm và giảm trừ gia cảnh thì thu nhập tính thuế bằng 0. Thuế TNCN phải khấu trừ là bao nhiêu?', ['Không phải khấu trừ', '5% trên tổng thu nhập', '10% trên tổng thu nhập', 'Mức tối thiểu 100.000 đ'], 'Thuế chỉ tính trên thu nhập tính thuế dương; bằng 0 thì không phát sinh thuế.',
    'A resident with only salary income has zero taxable income after insurance and family deductions. How much PIT is withheld?', ['Nothing', '5% of total income', '10% of total income', 'A VND 100,000 minimum'], 'Tax applies only to positive taxable income; zero means no tax.'],
  ['TNCN', 'Thuế suất 20% đối với cá nhân không cư trú tính trên khoản nào?', ['Tổng thu nhập từ tiền lương, tiền công phát sinh tại Việt Nam', 'Thu nhập sau giảm trừ gia cảnh', 'Phần thu nhập vượt 100 triệu đồng', 'Thu nhập sau khi trừ 15,5 triệu đồng'], 'Cá nhân không cư trú không được giảm trừ gia cảnh; thuế 20% tính trên thu nhập chịu thuế phát sinh tại Việt Nam.',
    'For a non-resident, what is the 20% rate applied to?', ['Total Vietnam-sourced employment income', 'Income after family deductions', 'Only the part above 100 million', 'Income after subtracting 15.5 million'], 'Non-residents get no family deductions; the 20% applies to their Vietnam-sourced taxable income.'],
  ['TNCN; NQ110', 'Một người có 1 người phụ thuộc. Tổng giảm trừ gia cảnh mỗi tháng (bản thân và người phụ thuộc) là bao nhiêu?', ['21.700.000 đ', '15.400.000 đ', '15.500.000 đ', '20.000.000 đ'], '15.500.000 + 6.200.000 = 21.700.000 đ.',
    'A taxpayer has one dependant. What is the total monthly family deduction (self plus dependant)?', ['VND 21,700,000', 'VND 15,400,000', 'VND 15,500,000', 'VND 20,000,000'], '15,500,000 + 6,200,000 = VND 21,700,000.'],
  ['TT89', 'Từ 01/7/2026, tổ chức trả thu nhập còn phải nộp tờ khai thuế TNCN khấu trừ từ tiền lương theo tháng không?', ['Không, chuyển sang khai theo quý', 'Có, vẫn khai theo tháng', 'Chỉ khai theo năm', 'Chỉ khai khi có người nghỉ việc'], 'Thông tư 89/2026/TT-BTC bỏ kỳ khai tháng đối với thuế TNCN từ tiền lương; tổ chức khai theo quý.',
    'From 1 July 2026, must a payer still file monthly PIT returns for salaries?', ['No, it files quarterly', 'Yes, still monthly', 'Only yearly', 'Only when someone leaves'], 'Circular 89/2026/TT-BTC removed monthly filing for PIT on salaries; payers file quarterly.'],
  moneyItem('TNCN; NQ110', 'Lương gross 20.000.000 đ/tháng (cũng là lương đóng bảo hiểm), không có người phụ thuộc. Thuế TNCN tháng là bao nhiêu?', 'Gross pay is VND 20,000,000 a month (also the insured salary) with no dependants. What is the monthly PIT?',
    pit(20e6 - 2.1e6 - PERSONAL), [pit(20e6 - PERSONAL), pit(20e6 - 2.1e6 - 11e6), 0], `20.000.000 − 2.100.000 (10,5%) − 15.500.000 = 2.400.000 đ thu nhập tính thuế; × 5% = ${mv(pit(2.4e6))}.`,
    `20,000,000 − 2,100,000 (10.5%) − 15,500,000 = VND 2,400,000 taxable; × 5% = ${me(pit(2.4e6))}.`),
  moneyItem('TNCN; NQ110', 'Lương gross 60.000.000 đ/tháng; bảo hiểm bắt buộc người lao động đóng 5.407.000 đ; 2 người phụ thuộc. Thu nhập tính thuế tháng là bao nhiêu?', 'Gross pay is VND 60,000,000 a month; the employee’s compulsory insurance is VND 5,407,000; 2 dependants. What is the monthly taxable income?',
    60e6 - 5.407e6 - 15.5e6 - 12.4e6, [60e6 - 15.5e6 - 12.4e6, 60e6 - 5.407e6 - 15.5e6 - 6.2e6, 60e6 - 6.3e6 - 15.5e6 - 12.4e6], '60.000.000 − 5.407.000 − 15.500.000 − 12.400.000 = 26.693.000 đ.', '60,000,000 − 5,407,000 − 15,500,000 − 12,400,000 = VND 26,693,000.'),
  ['TNCN; NQ110', 'Khi tính thu nhập tính thuế từ tiền lương, thứ tự đúng là gì?', ['Thu nhập chịu thuế − bảo hiểm bắt buộc − giảm trừ gia cảnh', 'Tổng thu nhập × thuế suất − giảm trừ gia cảnh', 'Thu nhập chịu thuế − giảm trừ gia cảnh, rồi cộng bảo hiểm', 'Lương cơ bản − giảm trừ bản thân'], 'Thu nhập tính thuế = thu nhập chịu thuế − các khoản bảo hiểm bắt buộc − giảm trừ gia cảnh (và các khoản giảm trừ khác nếu có).',
    'What is the correct order when computing taxable income from salary?', ['Assessable income − compulsory insurance − family deductions', 'Total income × rate − family deductions', 'Assessable income − family deductions, then add insurance', 'Basic wage − personal deduction'], 'Taxable income = assessable income − compulsory insurance − family deductions (and any other allowed deductions).'],
  moneyItem('TNCN', 'Thu nhập tính thuế tháng là 30.000.000 đ. Thuế TNCN theo biểu 5 bậc là bao nhiêu?', 'Monthly taxable income is VND 30,000,000. What is the PIT under the 5-bracket table?',
    2.5e6, [3e6, 1.5e6, 6e6], '10 triệu × 5% + 20 triệu × 10% = 2.500.000 đ.', '10 million × 5% + 20 million × 10% = VND 2,500,000.'),
  moneyItem('TNCN', 'Thu nhập tính thuế tháng là 100.000.000 đ. Thuế TNCN theo biểu 5 bậc là bao nhiêu?', 'Monthly taxable income is VND 100,000,000. What is the PIT under the 5-bracket table?',
    20.5e6, [30e6, 35e6, 18e6], '0,5 + 2 + 6 + 12 = 20,5 triệu đồng (hoặc 30% × 100 − 9,5).', '0.5 + 2 + 6 + 12 = VND 20.5 million (or 30% × 100 − 9.5).'),
  taxItem(60e6, [12e6, 18e6, 6e6]),
  taxItem(15e6, [1.5e6, 0.75e6, 0.5e6]),
  ['NQ110', 'Người nộp thuế có 2 người phụ thuộc. Tổng giảm trừ gia cảnh mỗi tháng là bao nhiêu?', ['27.900.000 đ', '24.300.000 đ', '21.700.000 đ', '31.000.000 đ'], '15.500.000 + 2 × 6.200.000 = 27.900.000 đ.',
    'A taxpayer has 2 dependants. What is the total monthly family deduction?', ['VND 27,900,000', 'VND 24,300,000', 'VND 21,700,000', 'VND 31,000,000'], '15,500,000 + 2 × 6,200,000 = VND 27,900,000.'],
];
