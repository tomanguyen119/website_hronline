import json, os
OUT = os.path.join(os.path.dirname(__file__), '../../../src/knowledge/templates')
UPDATED = '2026-12-27'
F = lambda q, a: {'q': q, 'a': a}
R = lambda r, t: {'ref': r, 'text': t}
FD = lambda n, t: {'name': n, 'note': t}
def H(h, *p, fields=None, table=None, sign=None):
    b = {'h': h} if h else {}
    if p: b['p'] = list(p)
    if fields: b['fields'] = fields
    if table: b['table'] = {'cols': table[0], 'rows': table[1]}
    if sign: b['sign'] = sign
    return b
def TX(slug, title, summary, pain, purpose, legal, fields, mistakes, faq, doc=None, sheet=None):
    d = dict(slug=slug, title=title, summary=summary, pain=pain, purpose=purpose, legal=legal, fields=fields, mistakes=mistakes, faq=faq)
    if doc: d['doc'] = doc
    if sheet: d['sheet'] = sheet
    return d
def DOC(title, *blocks, subtitle=None):
    d = {'title': title, 'blocks': list(blocks)}
    if subtitle: d['subtitle'] = subtitle
    return d
def SHEET(name, cols, rows, notes=None, widths=None):
    d = {'name': name, 'cols': cols, 'rows': rows}
    if notes: d['notes'] = notes
    if widths: d['widths'] = widths
    return d
def save(items):
    os.makedirs(OUT, exist_ok=True)
    for t in items:
        t.setdefault('updated', UPDATED)
        json.dump(t, open(os.path.join(OUT, t['key'] + '.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(len(items), 'templates')
def tpl(key, group, fmt, order, laws=(), tools=(), articles=(), popular=False, vi=None, en=None):
    d = dict(key=key, group=group, format=fmt, order=order, laws=list(laws), tools=list(tools), articles=list(articles), vi=vi, en=en)
    if popular: d['popular'] = True
    return d
SIGN_VI = ['NGƯỜI LAO ĐỘNG', 'NGƯỜI SỬ DỤNG LAO ĐỘNG']
SIGN_EN = ['EMPLOYEE', 'EMPLOYER']
