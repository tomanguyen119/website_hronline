# V3 cornerstone guides (cẩm nang): report

12 guides in `web/src/content/articles/`, published 2026-12-27. VI and EN have the same block order. Each has an FAQ of 7–8 questions, `related` keys that exist, covers rendered (`npm run articles:covers`), and one module-level "Thực hiện trên HrOnline" section. Validator: 212 articles, 0 errors and 0 warnings. `tsc --noEmit` is clean. Nothing was committed.

Hub: `pages/Knowledge.tsx` has no guide section (pillars / popular / latest only), so no hub edit was made. Templates and calculators are named by exact title in the text, because the renderer has no inline links.

| # | Key | VI slug | VI / EN words | Main legal refs |
|---|---|---|---|---|
| 1 | payroll-vietnam-guide | cam-nang-tinh-luong-tu-a-z-cho-doanh-nghiep | 4307 / 3010 | BLLĐ Đ90,93,95,97,98,102,104,105,107,112,113,115,127; NĐ 399/2026; NĐ 145 Đ57,59–62; Luật BHXH 2024 Đ31,33–34,39–41; Luật 109/2025; NQ 110/2025; TT 89/2026 |
| 2 | social-insurance-guide | cam-nang-bhxh-tu-a-z-theo-luat-bhxh-2024 | 3677 / 2536 | Luật BHXH 2024 Đ2,7,31,33–34,39–41,50–59,64,95; Luật Việc làm 2025 Đ33–34,38–39; Luật Công đoàn Đ29–30; NĐ 158/2025; NĐ 161/2026; NĐ 58/2020; BLLĐ Đ48,137,169 |
| 3 | pit-employee-guide | cam-nang-thue-tncn-tien-luong-va-quyet-toan-nam | 3525 / 2464 | Luật 109/2025 Đ4 k8; NQ 110/2025; NĐ 253/2026 Đ70; TT 89/2026; Luật QLT (deadlines) |
| 4 | labour-contract-guide | cam-nang-hop-dong-lao-dong-va-phu-luc-theo-bo-luat-lao-dong-2019 | 3558 / 2249 | BLLĐ Đ13,14,16,17,20–22,24–27,29–36,42,45,46,48,62,125,151; NĐ 337/2025; NĐ 145 Đ8; NĐ 393/2026 |
| 5 | discipline-dismissal-guide | cam-nang-xu-ly-ky-luat-lao-dong-va-sa-thai-dung-luat | 3595 / 2368 | BLLĐ Đ36,37,41,46,102,118–129,137; NĐ 145 Đ70,84–85 |
| 6 | work-rules-guide | cam-nang-xay-dung-va-dang-ky-noi-quy-lao-dong | 3613 / 2252 | BLLĐ Đ118–121,124,125,127,129–130; NĐ 145 Đ69,84–85; NĐ 12/2022; Luật 91/2025 |
| 7 | recruitment-process-guide | cam-nang-tuyen-dung-tu-a-z-quy-trinh-tron-goi | 3533 / 2277 | BLLĐ Đ8,11,17,25–27,151; NĐ 158/2025; Luật 91/2025; NĐ 393/2026 |
| 8 | onboarding-offboarding-guide | cam-nang-onboarding-offboarding-checklist-tron-bo | 3522 / 2351 | BLLĐ Đ16,17,27,35,36,42,46–48,113,125,129–130; NĐ 145 Đ66; Luật ATVSLĐ 2015; NĐ 158/2025; Luật 91/2025 |
| 9 | shift-attendance-design-guide | cam-nang-thiet-ke-ca-lam-viec-va-cham-cong-nha-may-ban-le | 3508 / 2472 | BLLĐ Đ32,98,105–112,127,137; NĐ 145 Đ57,59–62; Luật 109/2025; Luật 91/2025 |
| 10 | performance-system-guide | cam-nang-xay-dung-he-thong-kpi-okr-tung-buoc | 3512 / 2311 | BLLĐ Đ36 k1a, 93, 104, 124; Luật BHXH 2024 Đ31 |
| 11 | salary-structure-3p-guide | cam-nang-thiet-ke-cau-truc-luong-3p | 3521 / 2383 | BLLĐ Đ33, 90, 93, 104; NĐ 399/2026; Luật BHXH 2024 Đ31 |
| 12 | hr-digital-roadmap-guide | cam-nang-lo-trinh-chuyen-doi-so-nhan-su-cho-sme | 3533 / 2335 | BLLĐ Đ14, 95 k3, 122; Luật 20/2023; NĐ 337/2025; Luật 91/2025 |

## Uncertain facts for legal review

Each item is flagged in the text with a "law" callout or a hedging sentence.

- BHXH ceiling of 50.6M (20 × reference level) and the BHTN cap (20 × regional minimum): Medium.
- NĐ 399/2026 regional minimum wages from 01/01/2027: Medium (guides 1 and 11).
- Quarterly PIT filing threshold under TT 89/2026: Medium. Check that the 10% withholding threshold for payments of 5M or more still applies: Low.
- PIT exemption for untaken-leave pay: Low (not applied). PIT exemption for overtime beyond the legal limit: Medium.
- BHXH registration deadline of 30 days and the exact article number; the 14-working-day no-contribution rule; maternity contribution months: these were not checked against the 2024 law text.
- Article number in Luật 109/2025 for the 183-day residency rule; dependant income threshold; conditions for authorised finalisation (Mẫu 08/UQ-QTT-TNCN) for tax year 2026.
- Whether severance and job-loss allowance are non-taxable under NĐ 253/2026: unverified.
- NĐ 145 Đ70 procedure when the employee is absent from the hearing; BLLĐ Đ126 periods for removing discipline; NĐ 145 Đ8 rounding of half years.
- The authority that receives work-rules registration after the 2025 reorganisation, and how branches file.
- Whether biometric attendance data counts as sensitive data under Luật 91/2025, and what the implementing decree says.
- Details of NĐ 393/2026: Medium.
- Luật ATVSLĐ 2015: the article on safety training is not cited.
- NĐ 337/2025: how vendor platforms connect to the national e-contract platform (operating by 01/7/2026 at the latest): Medium.
- Electronic minutes for disciplinary hearings (BLLĐ Đ122): recommend legal advice.
- No mandatory minimum gap between pay steps after 2021 (guide 11): recommend checking against current guidance.
- "Frequently fails to complete work" (BLLĐ Đ36 k1a): depends on the company's policy and on dispute practice.
