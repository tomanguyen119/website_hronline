# Article product-claim sweep (v3)

Scope: all 212 articles in `web/src/content/articles/*.json`, both VI and EN. I changed only sentences about HROnline's own product. General HR, legal and hardware content was left alone. Examples are comparisons of biometric time clocks, SLA KPIs, Herzberg's "two-factor" theory, IDP as an HR practice, and the BHXH / tax portals as legal procedure. Slugs, keys, structure and block types are unchanged. The edits were made in place with no reformatting, and 53 lines changed.

## Checks
- `node scripts/validate-articles.mjs`: 212 articles checked, 0 errors. The 2 warnings were already there: word counts in high-volume-factory-hiring and training-needs-analysis.
- Re-scan of every HROnline product section, FAQ and title: 0 remaining matches.
  - The re-scan has a small allowlist that I reviewed. It covers the IDP article, which now says the IDP is written on the company's own template using HROnline data, and one generic probation-form field.

## Fixes per claim type (57 fixes in total)
| Claim type | Fixes |
|---|---|
| Face recognition, changed to GPS check-in with a photo or the phone's own biometric check; time clocks described as device-dependent setup | 6 |
| Power BI, changed to dashboard tự thiết kế | 2 |
| SSO / 2FA, changed to OTP qua email and sign-in with Google / Microsoft | 6 |
| IDP dropped as an HROnline feature | 20 |
| Direct electronic submission, changed to xuất file theo mẫu để nộp | 3 |
| Encryption of ID or bank account numbers | 0 (none found in product text) |
| ISO / SOC 2 / pentest / uptime | 0 (none found in product text) |
| AI changes, all phrased as "the agent proposes, a person decides": agent names aligned to the approved list, agent counts removed, the automatic mode removed, CV fit scoring changed to a summary against requirements, the "no chatbot" sentence changed to the Hỏi đáp nội bộ agent | 20 |
| Invented "X% time saved" metrics attributed to HROnline | 0 (the only percentages are legal rates, rule thresholds or examples labelled hypothetical) |

## Changed files (27)
360-degree-feedback, accounting-staff-kpi, ai-agents-in-hr, ai-attendance-payroll-anomalies, ai-cv-screening, choosing-hr-software, closing-social-insurance-books, competency-based-interview-questions, competency-framework, employee-self-service-mobile, fingerprint-and-face-time-clocks, how-to-write-job-descriptions, hr-analytics-dashboard, hr-chatbot, hr-software-selection-criteria, hrm-startup-sme, individual-development-plan, managing-gen-z, nine-box-talent-matrix, okr-guide, performance-review-methods, pit-finalization, responsible-ai-in-hr, succession-planning, timesheet-excel-template, training-management-software, training-needs-analysis (all `.json`).

## Left for the owner
- Several product paragraphs contain detailed feature claims that are outside this sweep's claim list, and I did not verify them. Examples: the "AI Gateway" provider list, the read-only API, and "phiếu lương có mật khẩu xem riêng".
- The general "safe rollout" steps in ai-agents-in-hr still describe assist, semi-automatic and automatic stages as generic advice.
