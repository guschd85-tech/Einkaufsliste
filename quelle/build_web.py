#!/usr/bin/env python3
"""Baut aus page.html + logic.js + web.js ../index.html. Aufruf im Ordner quelle/."""
import json, re
s = open('page.html').read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
s = re.sub(r'<meta name="claude:search".*?>\n', '', s)
a = s.index('<script type="module">const h=self.claude'); s = s[:a] + s[s.index('</script>', a)+9:]
r('content="width=device-width,initial-scale=1">', '''content="width=device-width,initial-scale=1">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Einkauf"><meta name="theme-color" content="#1554d1"><meta name="referrer" content="no-referrer">
<link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png">''')
r('<p>sortiert nach deinem Weg</p>', '''<div class="hr"><p>sortiert nach deinem Weg</p><button id="shopen"><svg id="shic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7 12 2.8 16.5 7M6 11H5v10h14V11h-1"/></svg>Teilen</button></div>''')
r('/* Ausgaben;', '''.hr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 14px}.hr p{margin:0}#shopen{flex:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 16px;background:#1b1533;color:#fff}header #shic{position:static;width:19px;height:19px;color:#fff}
#share h3{margin-top:22px}#share p{margin:4px 0 10px}#share{max-height:88dvh;overflow-y:auto}
/* Ausgaben;''')
r('<dialog id="stat"', '''<dialog id="share" aria-labelledby="shh"><div class="sh"><h2 id="shh">Teilen</h2><button id="shx" aria-label="Schließen">×</button></div>
<h3>App mit gemeinsamer Liste</h3>
<div id="shon" hidden><p>Ihr seht dieselbe Liste, Häkchen und Ausgaben. Wer den Link hat, kann alles lesen und ändern.</p><button class="p" id="shlink">Link zur Liste teilen</button></div>
<div id="shoff"><p>Dafür braucht die App einmalig eine eigene kostenlose Firebase-Datenbank. Danach reicht ein Link.</p><label for="shurl">Adresse der Datenbank</label><input id="shurl" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="https://….firebasedatabase.app"><div class="row"><button class="p" id="shgo">Verbinden</button></div></div>
<h3>Nur die App</h3><p>Die andere Person bekommt die App mit eigener, leerer Liste.</p><button id="shapp">Link zur App teilen</button>
<p class="note" id="shmsg" role="status"></p>
<button class="x" id="shend" hidden>Verknüpfung auf diesem Gerät lösen</button></dialog>
<dialog id="stat"''')
r("'#'+v===location.hash)", "v===location.hash.slice(1).split('~')[0])")
r("const on=a.hash==='#'+v;$('v-'+a.hash.slice(1)).hidden=!on", "const n=a.hash.slice(1).split('~')[0],on=n===v;$('v-'+n).hidden=!on")
r("db=await (window.claude", "await window.webReady;db=await (window.claude")
offers = json.load(open('../angebote.json'))
js = json.dumps(offers, ensure_ascii=False, separators=(',', ':'))
r('<script>{\n/*LOGIC*/', '<script>const OFFERS=' + js.replace('<', '\\u003c') + ';\n' + open('web.js').read() + '</script>\n<script>{\n' + open('logic.js').read())
open('../index.html', 'w').write(s)
