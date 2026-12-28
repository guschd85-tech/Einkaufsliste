#!/usr/bin/env python3
"""Lädt die ALDI-SÜD-Angebote der laufenden Woche und schreibt je Starttag angebote-JJJJ-MM-TT.json."""
import datetime as D, html, json, re, subprocess, sys, time
U = 'https://www.aldi-sued.de/angebote'
def load(u):
    for i in range(3):
        r = subprocess.run(['curl','-fsSL','-m','40',u], capture_output=True, text=True)
        if not r.returncode: return r.stdout
        time.sleep(3)
    sys.exit(f'Fehler bei {u}: {r.stderr}')
def txt(s): return html.unescape(re.sub(r'<!--.*?-->|<[^>]+>', '', s, flags=re.S)).replace('\xa0',' ').strip()
def field(t, n):
    m = re.search(r'data-test="product-tile__%s"[^>]*>(.*?)</div>' % n, t, re.S); return txt(m[1]) if m else ''
def join(b, n): return n if not b or n.lower().startswith(b.lower()) else f'{b} {n}'
def num(s): return float(s.replace('.','').replace(',','.'))
def tiles(s):
    for t in re.split(r'<div id="product-tile-', s)[1:]:
        pid = t[:t.index('"')]
        p = re.search(r'data-test="product-tile__price"(.*?)</a>', t, re.S)
        now = p and re.search(r'base-price__regular[^>]*>(.*?)€', p[1], re.S)
        if not now or not re.search(r'\d+,\d\d', txt(now[1])): yield pid, None; continue
        old = re.search(r'base-price__(?:was|old|strike|previous)[^>]*>(.*?)€', p[1], re.S)
        o = {'name': join(field(t,'brandname'), field(t,'name')),
             'info': ' '.join(x for x in (field(t,'unit-of-measurement'), field(t,'comparison-price')) if x),
             'price': num(re.search(r'[\d.]*\d,\d\d', txt(now[1]))[0])}
        if old and (m := re.search(r'[\d.]*\d,\d\d', txt(old[1]))): o['old'] = num(m[0])
        if m := re.search(r'base-price__deposit[^>]*>(.*?)</', p[1], re.S): o['info'] = (o['info'] + ' ' + txt(m[1])).strip()
        yield pid, o
today = D.date.today(); mon = today - D.timedelta(today.weekday()); sun = mon + D.timedelta(6)
days = sorted({d for d in re.findall(r'/angebote/(\d{4}-\d\d-\d\d)', load(U)) if str(mon) <= d <= str(sun)})
out, seen = {}, set()
for d in days:
    items, page, last, skipped = [], 1, 1, 0
    while page <= last and page < 40:
        s = load(f'{U}/{d}' + (f'?page={page}' if page > 1 else ''))
        last = max([last] + [int(x) for x in re.findall(r'[?&]page=(\d+)', s)])
        for pid, o in tiles(s):
            if pid in seen: continue
            seen.add(pid)
            if o: items.append(o)
            else: skipped += 1
        page += 1; time.sleep(.5)
    out[d] = {'from': d, 'to': str(sun), 'fetched': str(today), 'items': items}
    print(d, 'Seiten', last, 'Artikel', len(items), 'ohne Preis', skipped, 'mit Altpreis', sum('old' in i for i in items))
if not any(o['items'] for o in out.values()): sys.exit('Keine Angebote gefunden, Seitenaufbau prüfen.')
for d, o in out.items(): json.dump(o, open(f'angebote-{d}.json','w'), ensure_ascii=False)
