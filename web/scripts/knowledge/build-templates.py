"""Build downloadable .docx/.xlsx files for every HR template.

Reads src/knowledge/templates/*.json and writes public/bieu-mau/<key>-<vi|en>.<docx|xlsx>.
Placeholder data only. Run from web/:  python3 scripts/knowledge/build-templates.py
Requires python-docx and openpyxl.
"""
import glob, json, os
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'src/knowledge/templates')
OUT = os.path.join(ROOT, 'public/bieu-mau')
PRIMARY = '2878C8'
MOTTO = {'vi': ('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM', 'Độc lập – Tự do – Hạnh phúc'),
         'en': ('SOCIALIST REPUBLIC OF VIETNAM', 'Independence – Freedom – Happiness')}
FOOT = {'vi': 'Mẫu tham khảo từ HROnline (hronline.vn). Điều chỉnh theo thực tế doanh nghiệp và văn bản pháp luật hiện hành.',
        'en': 'Reference template from HROnline (hronline.vn). Adapt it to your company and current law.'}
SIGN_HINT = {'vi': '(Ký, ghi rõ họ tên)', 'en': '(Signature, full name)'}


def para(doc, text, bold=False, size=11, align=None, italic=False):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold, r.italic, r.font.size = bold, italic, Pt(size)
    if align: p.alignment = align
    return p


def build_docx(t, loc, path):
    d = t[loc]['doc']
    doc = Document()
    st = doc.styles['Normal']; st.font.name = 'Times New Roman'; st.font.size = Pt(12)
    m1, m2 = MOTTO[loc]
    para(doc, m1, bold=True, size=12, align=WD_ALIGN_PARAGRAPH.CENTER)
    para(doc, m2, bold=True, size=12, align=WD_ALIGN_PARAGRAPH.CENTER)
    para(doc, '———', align=WD_ALIGN_PARAGRAPH.CENTER)
    para(doc, d['title'], bold=True, size=15, align=WD_ALIGN_PARAGRAPH.CENTER)
    if d.get('subtitle'): para(doc, d['subtitle'], italic=True, align=WD_ALIGN_PARAGRAPH.CENTER)
    for b in d['blocks']:
        if b.get('h'): para(doc, b['h'], bold=True, size=12)
        for p in b.get('p') or []: para(doc, p)
        for f in b.get('fields') or []: para(doc, f'{f}: ' + '.' * 60)
        if b.get('table'):
            cols, rows = b['table']['cols'], b['table']['rows']
            tb = doc.add_table(rows=1 + len(rows), cols=len(cols)); tb.style = 'Table Grid'
            for i, c in enumerate(cols):
                cell = tb.rows[0].cells[i]; cell.text = ''; r = cell.paragraphs[0].add_run(str(c)); r.bold = True
            for ri, row in enumerate(rows, 1):
                for i, v in enumerate(row): tb.rows[ri].cells[i].text = str(v)
            doc.add_paragraph()
        if b.get('sign'):
            names = [s for s in b['sign']]
            tb = doc.add_table(rows=2, cols=len(names))
            for i, s in enumerate(names):
                c = tb.rows[0].cells[i]; c.text = ''; r = c.paragraphs[0].add_run(s); r.bold = True
                c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
                if s:
                    c2 = tb.rows[1].cells[i]; c2.text = ''; r2 = c2.paragraphs[0].add_run(SIGN_HINT[loc]); r2.italic = True
                    c2.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
    doc.add_paragraph()
    f = para(doc, FOOT[loc], italic=True, size=9); f.runs[0].font.color.rgb = RGBColor(0x64, 0x74, 0x8B)
    doc.core_properties.title = d['title']; doc.core_properties.author = 'HROnline'
    doc.save(path)


def build_xlsx(t, loc, path):
    s = t[loc]['sheet']
    wb = Workbook(); ws = wb.active; ws.title = s['name'][:31]
    thin = Side(style='thin', color='CBD5E1'); border = Border(left=thin, right=thin, top=thin, bottom=thin)
    ws.cell(row=1, column=1, value=t[loc]['title']).font = Font(bold=True, size=14, color=PRIMARY)
    ws.append([])
    ws.append(s['cols'])
    for c in ws[3]:
        c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor=PRIMARY)
        c.alignment = Alignment(wrap_text=True, vertical='center'); c.border = border
    for row in s['rows']:
        ws.append(row)
        for c in ws[ws.max_row]:
            c.border = border
            if isinstance(c.value, (int, float)) and abs(c.value) >= 1000: c.number_format = '#,##0'
    widths = s.get('widths') or []
    for i, col in enumerate(s['cols'], 1):
        ws.column_dimensions[get_column_letter(i)].width = widths[i - 1] if i <= len(widths) else max(10, min(32, len(str(col)) + 4))
    ws.freeze_panes = 'A4'
    r = ws.max_row + 2
    for n in (s.get('notes') or []) + [FOOT[loc]]:
        ws.cell(row=r, column=1, value=n).font = Font(italic=True, size=9, color='64748B'); r += 1
    wb.properties.creator = 'HROnline'
    wb.save(path)


def main():
    os.makedirs(OUT, exist_ok=True)
    n = 0
    for p in sorted(glob.glob(os.path.join(SRC, '*.json'))):
        t = json.load(open(p, encoding='utf-8'))
        for loc in ('vi', 'en'):
            path = os.path.join(OUT, f"{t['key']}-{loc}.{t['format']}")
            if t['format'] == 'docx':
                if not t[loc].get('doc'): raise SystemExit(f"{t['key']}: missing doc ({loc})")
                build_docx(t, loc, path)
            else:
                if not t[loc].get('sheet'): raise SystemExit(f"{t['key']}: missing sheet ({loc})")
                build_xlsx(t, loc, path)
            n += 1
    print(n, 'files written to', os.path.relpath(OUT, ROOT))


if __name__ == '__main__':
    main()
