"""Builds docs/seo-url-inventory.csv and docs/seo-redirect-map.csv from the crawl of the old hronline.vn
(tools/seo/legacy-crawl-2026-12-20.json: every URL from sitemap.xml + every link of the blog/category listings, all pages)
and the new routing table (web/src/i18n/routes.ts + docs/article-plan.tsv). Also writes the server rules
deploy/nginx/hronline-redirects.conf and deploy/windows/redirects.config (IIS rewriteMap).
Rules: a legacy URL that is a page of the new site is KEPT (same path); otherwise 301 to the closest page on the same topic
(never mass-redirect to the home page); clearly unrelated/expired pages (domain sales) get 410.
Run: python3 tools/seo/build_redirect_map.py"""
import csv, json, re, os
from urllib.parse import unquote
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
crawl = json.load(open(os.path.join(root, 'tools/seo/legacy-crawl-2026-12-20.json')))
routes = open(os.path.join(root, 'web/src/i18n/routes.ts')).read()
plan = [l.rstrip('\n').split('\t') for l in open(os.path.join(root, 'docs/article-plan.tsv')) if l.strip() and not l.startswith('#')]

def block(name):
    m = re.search(name + r"[^=]*= \{(.*?)\n\};", routes, re.S); return m.group(1)
new = {}  # lowercase vi path -> (path, kind)
for k, vi in re.findall(r"'?([\w.-]+)'?: \['([^']+)', '[^']+'\]", block('const solutionSlugs')): new[vi.lower()] = (vi, 'module')
for k, vi in re.findall(r"'?([\w.-]+)'?: \['([^']+)', '[^']+'\]", block('const industrySlugs')): new['/' + vi.lower()] = ('/' + vi, 'industry')
for k, vi in re.findall(r"'?([\w.-]+)'?: \['([^']+)', '[^']+'\]", block('const storySlugs')): new['/' + vi.lower()] = ('/' + vi, 'customer story')
for k, vi in re.findall(r"'?([\w.-]+)'?: \['([^']+)', '[^']+'\]", block('const categorySlugs')): new[vi.lower()] = (vi, 'blog category')
for row in plan: new['/' + row[1].lower()] = ('/' + row[1], 'article')
for p in ['/', '/san-pham', '/tinh-nang', '/agentic-ai', '/giai-phap', '/bang-gia', '/Chuyen-doi-so', '/gioi-thieu', '/lien-he', '/dat-lich-demo', '/blog', '/chinh-sach-bao-mat-a1138', '/tai-lieu', '/bao-mat-he-thong']:
    new[p.lower()] = (p, 'page')
art = {r[2]: '/' + r[1] for r in plan}
M = lambda key: art[key]
# ordered topic rules for legacy URLs that are not pages of the new site: (regex on slug, target, reason)
rules = [
  (r'^tinh-nang-cham-cong$', '/tinh-nang-cham-cong.html', 'same module page, canonical .html URL'),
  (r'^tinh-nang-(nhan-su|tien-luong|tuyen-dung|danh-gia|don-tu|tai-san|truyen-thong-noi-bo|lich-bieu|tai-lieu|quy-trinh-duyet|quan-ly-cong-viec)$', lambda m: f'/tinh-nang-{m.group(1)}.html', 'same module page, canonical .html URL'),
  (r'^tinh-nang-dao-tao$', '/quan-ly-dao-tao.html', 'training module page'),
  (r'^tinh-nang-bao-hiem$', '/tinh-nang-bao-hiem-thue.html', 'insurance & PIT module page'),
  (r'^tinh-nang-cong-viec$', '/tinh-nang-quan-ly-cong-viec.html', 'task module page'),
  (r'^quan-ly-ca$', '/quan-ly-ca.html', 'same page, canonical .html URL'),
  (r'^giai-phap-phan-mem-nhan-su-nganh-fnb\.html$', '/giai-phap-phan-mem-nhan-su-nganh-FnB', 'same industry page without .html'),
  (r'^(giai-phap-phan-mem-nhan-su-[a-z-]+)\.html$', lambda m: '/' + m.group(1), 'same industry page without .html'),
  (r'^mau-hop-dong-lao-dong-2026-chuan-bo-luat-lao-dong-tai-mien-phi-word-pdf$', M('employment-contract-template'), 'duplicate slug of the same article'),
  (r'^hien-dai-hoa-quan-ly-dao-tao-pi-group-tim-kiem-giai-phap-cung-hronline-$', '/hien-dai-hoa-quan-ly-dao-tao-pi-group-tim-kiem-giai-phap-cung-hronline', 'duplicate slug of the same story'),
  (r'^(premium-domains|register-domain)\.html$', None, 'domain-sales page unrelated to HROnline: 410 Gone'),
  (r'^so-sanh-hronline-vs-', M('choosing-hr-software'), 'comparison topic → HR software selection guide'),
  (r'^(dang-ky-dung-thu|phan-mem-quan-ly-nhan-su-demo)$', '/dat-lich-demo', 'trial/demo request page'),
  (r'^(mua-phan-mem-quan-ly-nhan-su|gia-phan-mem)', '/bang-gia', 'pricing page'),
  (r'okr', M('okr-implementation-mistakes'), 'OKR article'),
  (r'kpi.*(kinh-doanh)|kinh-doanh.*kpi', M('sales-kpi'), 'sales KPI article'),
  (r'kpi.*san-xuat', M('manufacturing-kpi'), 'manufacturing KPI article'),
  (r'kpi.*du-an', M('project-management-kpi'), 'project KPI article'),
  (r'kpi.*cuoi-nam', M('year-end-kpi-evaluation'), 'year-end KPI article'),
  (r'^(phan-mem|cong-cu|he-thong).*kpi', '/tinh-nang-danh-gia.html', 'KPI software → performance module'),
  (r'kpi', M('kpi-guide'), 'KPI guide'),
  (r'gps|dinh-vi', M('gps-attendance'), 'GPS attendance article'),
  (r'cham-cong.*tinh-luong|tinh-luong.*cham-cong', M('attendance-payroll-integration'), 'attendance + payroll article'),
  (r'^phan-mem-cham-cong', '/tinh-nang-cham-cong.html', 'attendance module page'),
  (r'cham-cong', M('attendance-methods'), 'attendance methods article'),
  (r'xoay-ca|tim-nguoi', '/quan-ly-ca.html', 'shift module page'),
  (r'(tien-luong|tinh-luong).*excel|excel', M('hr-excel-vs-software'), 'Excel vs HR software article'),
  (r'mien-phi', M('free-hr-software-small-business'), 'free HR software article'),
  (r'tinh-luong|tien-luong', M('payroll-software-guide'), 'payroll software guide'),
  (r'phong-van', M('interviewing-skills'), 'interview article'),
  (r'tuyen-dung|ung-vien', M('recruitment-software-ats'), 'recruitment article'),
  (r'dao-tao', M('training-management-software'), 'training article'),
  (r'danh-gia', M('performance-review-methods'), 'performance review article'),
  (r'ho-so-nhan-su|thong-tin-nhan-vien', M('employee-records-software'), 'employee records article'),
  (r'so-do-nhan-su', M('org-chart-software'), 'org chart article'),
  (r'tu-xa|lam-viec-tai-nha|work-from-home|lam-viec-online', M('remote-employee-management'), 'remote work article'),
  (r'cong-viec', M('task-management-software'), 'task management article'),
  (r'ban-hang|thi-truong|giao-hang|kinh-doanh', M('field-sales-staff-management'), 'field staff article'),
  (r'benh-vien|y-te', '/giai-phap-phan-mem-nhan-su-nganh-y-te', 'healthcare industry page'),
  (r'khach-san|du-lich', '/giai-phap-phan-mem-nhan-su-nganh-khach-san', 'hospitality industry page'),
  (r'nha-hang|quan-cafe|coffee|fb|f-b|gemini', '/giai-phap-phan-mem-nhan-su-nganh-FnB', 'F&B industry page'),
  (r'may-mac', '/giai-phap-phan-mem-nhan-su-nganh-san-xuat', 'manufacturing industry page'),
  (r'ban-le|sieu-thi|walmart|tesco', '/giai-phap-phan-mem-nhan-su-nganh-ban-le', 'retail industry page'),
  (r'bat-dong-san', '/giai-phap-phan-mem-nhan-su-nganh-bat-dong-san', 'real-estate industry page'),
  (r'truyen-thong-noi-bo', M('internal-communications-process'), 'internal communications article'),
  (r'van-hoa', M('healthy-organizational-culture'), 'culture article'),
  (r'gan-ket|burnout|gen-z', M('employee-engagement-models'), 'engagement article'),
  (r'thuong-hieu-nha-tuyen-dung', M('employer-branding'), 'employer branding article'),
  (r'chuyen-doi-so|so-hoa|4-0|40', M('hr-digital-transformation'), 'HR digital transformation article'),
  (r'ai-|tu-dong-hoa|phan-tich-du-lieu', M('ai-automation-hr'), 'AI & automation article'),
  (r'lua-chon|uu-nhuoc|yeu-cau-cua-phan-mem|nhung-luu-y', M('choosing-hr-software'), 'selection guide'),
  (r'huong-dan|tong-quan|gioi-thieu-phan-mem|cung-doanh-nghiep', '/san-pham', 'product overview'),
  (r'hrm|hris', M('what-is-hrm'), 'HRM article'),
  (r'phan-mem-(quan-ly-)?nhan-(su|vien)|ung-dung-quan-ly-nhan-vien|web-quan-ly-nhan-su', M('what-is-hr-software'), 'HR software explainer'),
  (r'quan-tri|quan-ly-nhan-su|lanh-dao|nha-quan-ly', M('management-vs-administration'), 'management article'),
]
rows, redirects = [], []
for u, d in sorted(crawl.items()):
    path = unquote(u.replace('https://hronline.vn', '')) or '/'
    slug = path.strip('/')
    h1 = ' | '.join(v for t, v in (d.get('h') or []) if t == 'h1')
    rec = dict(url=u, status=d['status'], title=d.get('title', ''), meta_description=(d.get('meta') or {}).get('description', ''), h1=h1,
               canonical=d.get('canonical', ''), words=d.get('words', 0))
    hit = new.get(path.lower())
    if hit:
        rec.update(decision='KEEP' if hit[0] == path else 'KEEP (case)', new_url=hit[0], page_type=hit[1])
        if hit[0] != path: redirects.append((path, hit[0], '301', 'case variant of the kept URL'))
    else:
        for rx, target, reason in rules:
            m = re.search(rx, slug)
            if m:
                t = target(m) if callable(target) else target
                if t is None:
                    rec.update(decision='410', new_url='', page_type='retired'); redirects.append((path, '', '410', reason))
                else:
                    rec.update(decision='301', new_url=t, page_type='redirect'); redirects.append((path, t, '301', reason))
                break
        else:
            rec.update(decision='301', new_url='/blog', page_type='redirect')
            redirects.append((path, '/blog', '301', 'off-topic legacy post (no HR equivalent) → knowledge centre hub'))
    rows.append(rec)
for t in set(r[1] for r in redirects if r[1]):
    assert t.lower() in new, f'redirect target {t} is not a page of the new site'
os.makedirs(os.path.join(root, 'docs'), exist_ok=True)
with open(os.path.join(root, 'docs/seo-url-inventory.csv'), 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.DictWriter(f, fieldnames=['url', 'status', 'decision', 'new_url', 'page_type', 'title', 'meta_description', 'h1', 'canonical', 'words']); w.writeheader(); w.writerows(rows)
with open(os.path.join(root, 'docs/seo-redirect-map.csv'), 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f); w.writerow(['Old URL', 'New URL', 'Redirect Type', 'Reason'])
    for o, n, t, r in redirects: w.writerow(['https://hronline.vn' + o, ('https://hronline.vn' + n) if n else '', t, r])
# nginx: exact-match map (included in the server block), 410 list
with open(os.path.join(root, 'deploy/nginx/hronline-redirects.conf'), 'w') as f:
    f.write('# GENERATED by tools/seo/build_redirect_map.py – legacy hronline.vn URLs. Include inside the https server block.\n')
    f.write('# (map is in http{}: see hronline-redirects-map.conf)\nif ($hronline_legacy_redirect) { return 301 $hronline_legacy_redirect; }\n')
    for o, n, t, r in redirects:
        if t == '410': f.write(f'location = {o} {{ return 410; }}\n')
with open(os.path.join(root, 'deploy/nginx/hronline-redirects-map.conf'), 'w') as f:
    f.write('# GENERATED by tools/seo/build_redirect_map.py. Include in http{} (e.g. /etc/nginx/conf.d/).\nmap $uri $hronline_legacy_redirect {\n  default "";\n')
    for o, n, t, r in redirects:
        if t == '301': f.write(f'  "{o}" "https://hronline.vn{n}";\n')
    f.write('}\n')
with open(os.path.join(root, 'deploy/windows/redirects.config'), 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="utf-8"?>\n<!-- GENERATED by tools/seo/build_redirect_map.py – legacy hronline.vn URLs (301). Referenced by web.config (rewriteMaps configSource). -->\n<rewriteMaps>\n  <rewriteMap name="LegacyRedirects" defaultValue="">\n')
    for o, n, t, r in redirects:
        if t == '301': f.write(f'    <add key="{o.lower()}" value="/{n.lstrip("/")}" />\n')
    f.write('  </rewriteMap>\n  <rewriteMap name="LegacyGone" defaultValue="">\n')
    for o, n, t, r in redirects:
        if t == '410': f.write(f'    <add key="{o.lower()}" value="410" />\n')
    f.write('  </rewriteMap>\n</rewriteMaps>\n')
from collections import Counter
print(len(rows), 'legacy URLs:', dict(Counter(r['decision'] for r in rows)), '| targets of /blog fallback:', sum(1 for r in redirects if r[1] == '/blog'))
