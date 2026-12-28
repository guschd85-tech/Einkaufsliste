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
r('<h1>Einkaufsliste</h1><select id="store" aria-label="Liste wählen"></select>', '''<h1>Einkaufsliste</h1><div class="hd"><details id="menu"><summary aria-label="Menü"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></summary><div><button id="mlist">Listen</button><button id="mrez">Rezepte</button><button id="mstat">Ausgaben</button><button id="shopen">Teilen</button></div></details><select id="store" aria-label="Liste wählen"></select></div>''')
r('/* Ausgaben;', '''header .w{z-index:4}.hd{display:flex;align-items:center;gap:12px}
#menu{position:relative;margin:0;padding:0;background:none}#menu summary{padding:0;min-height:0;list-style:none;width:46px;height:46px;display:grid;place-items:center;border-radius:16px;background:#1b1533;color:#fff;cursor:pointer}#menu summary::-webkit-details-marker{display:none}#menu svg{position:static;width:24px;height:24px;color:#fff}
#menu div{position:absolute;left:0;top:54px;width:210px;padding:6px;border-radius:20px;background:var(--bg);box-shadow:0 10px 34px #0007}#menu div button{display:block;width:100%;text-align:left;background:none;color:var(--ink)}#menu div button:active{background:var(--soft)}
#share h3{margin-top:22px}#share p{margin:4px 0 10px}#share{max-height:88dvh;overflow-y:auto}
/* Ausgaben;''')
r('<dialog id="stat"', '''<dialog id="share" aria-labelledby="shh"><div class="sh"><h2 id="shh">Teilen</h2><button id="shx" aria-label="Schließen">×</button></div>
<h3>App mit gemeinsamer Liste</h3>
<div id="shon" hidden><p>Ihr seht dieselben Listen, Häkchen, Ausgaben und Rezepte. Wer den Link hat, kann alles lesen und ändern.</p><button class="p" id="shlink">Link zur Liste teilen</button></div>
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
r('<script>{\n/*LOGIC*/', '<script>const OFFERS=' + js.replace('<', '\\u003c') + ';\n' + open('web.js').read() + '</script>\n<script>{\n' + open('logic.js').read() + open('rezepte.js').read())
open('../index.html', 'w').write(s)
