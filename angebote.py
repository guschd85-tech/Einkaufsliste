#!/usr/bin/env python3
"""Lädt die Angebote der laufenden Woche von ALDI SÜD und PENNY nach angebote.json.

Fällt ein Laden aus, bleibt sein alter Stand erhalten und das Skript endet mit Fehler.
Rossmann fehlt bewusst: Die Seite sperrt automatische Abrufe (robots.txt und Bot-Prüfung).
"""
import datetime as D, html, json, re, subprocess, sys, time
U = 'https://www.aldi-sued.de/angebote'
def load(u):
    for i in range(3):
        r = subprocess.run(['curl','-fsSL','-m','40',u], capture_output=True, text=True)
        if not r.returncode: return r.stdout
        time.sleep(3)
    raise RuntimeError(f'Fehler bei {u}: {r.stderr}')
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
def aldi():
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
        out[d] = {'store': 'aldi', 'from': d, 'to': str(sun), 'fetched': str(today), 'items': items}
        print(d, 'Seiten', last, 'Artikel', len(items), 'ohne Preis', skipped, 'mit Altpreis', sum('old' in i for i in items))
    return list(out.values())

# Penny-Kategorien, die eine Abteilung der App eindeutig festlegen; alles andere ordnet die App nach Namen ein
PENNY = {'obst-und-gemuese': 'obst', 'kuehlregal': 'kuehl', 'milprima': 'kuehl', 'suessigkeiten-und-snacks': 'suesses',
         'fleisch-und-wurst': 'fleisch', 'getraenke': 'getraenke', 'drogerie-und-haushalt': 'drogerie'}
TAGE = ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag']
def penny():
    s = load('https://www.penny.de/angebote'); s = s[s.index('class="week-offers '):]
    # Nächste Woche weglassen, falls sie schon mit auf der Seite steht
    if (n := s.find('class="week-offers ', 10)) > 0: s = s[:n]
    out, seen = {}, set()
    for part in re.split(r'<section\s+id="ab-', s)[1:]:
        m = re.match(r'([a-z]+)--([a-z0-9-]+)"', part)
        if not m or m[1] not in TAGE: continue
        d = str(mon + D.timedelta(TAGE.index(m[1])))
        for href, t in re.findall(r'class="offer-tile__link"\s+href="([^"]+)"[^>]*>(.*?)</a>', part, re.S):
            t = re.sub(r'\s+', ' ', txt(t)); p = re.match(r'(.+?), Angebotspreis (\d+\.\d\d) ?€', t)
            if not p or href in seen: continue
            seen.add(href)
            o = {'name': p[1], 'info': '', 'price': float(p[2])}
            dept = PENNY.get(m[2]) or ('sonst' if 'data-category-type="nonfood"' in part[:400] or m[2].startswith('pflanzen') else None)
            if dept == 'drogerie' and re.search(r'fairy|finish|spül|wasch|tabs|reiniger|papier|whiskas|felix|futter|vollnahrung', p[1], re.I): dept = 'haushalt'
            if dept: o['dept'] = dept
            out.setdefault(d, {'store': 'penny', 'from': d, 'to': str(sun), 'fetched': str(today), 'items': []})['items'].append(o)
    return list(out.values())

if __name__ == '__main__':
    try: alt = json.load(open('angebote.json'))
    except FileNotFoundError: alt = []
    neu, fehler = [], []
    for name, f in (('aldi', aldi), ('penny', penny)):
        try:
            l = [o for o in f() if o['items']]
            if sum(len(o['items']) for o in l) < 10: raise RuntimeError('zu wenige Angebote, Seitenaufbau prüfen')
            print(name, {o['from']: len(o['items']) for o in l})
        except Exception as e:
            fehler.append(f'{name}: {e}'); l = [o for o in alt if o.get('store', 'aldi') == name]
        neu += l
    json.dump(neu, open('angebote.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    if fehler: sys.exit('\n'.join(fehler))
