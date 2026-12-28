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
r('</section></main>', ''' <h2>Gemeinsam nutzen</h2>
 <div id="shoff"><p>Verbinde eine eigene kostenlose Firebase-Datenbank, dann teilst du die Liste per Link. Ohne Verbindung bleibt alles auf diesem Gerät.</p><label for="shurl">Adresse der Datenbank</label><input id="shurl" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="https://….firebasedatabase.app"><div class="row"><button class="p" id="shgo">Verbinden</button></div></div>
 <div id="shon" hidden><p>Diese Liste ist gemeinsam. Wer den Link hat, kann sie lesen und ändern.</p><div class="row"><button class="p" id="shlink">Link teilen</button><button class="x" id="shend">Verknüpfung lösen</button></div></div>
 <p class="note" id="shmsg" role="status"></p>
</section></main>''')
r("'#'+v===location.hash)", "v===location.hash.slice(1).split('~')[0])")
r("const on=a.hash==='#'+v;$('v-'+a.hash.slice(1)).hidden=!on", "const n=a.hash.slice(1).split('~')[0],on=n===v;$('v-'+n).hidden=!on")
r("db=await (window.claude", "await window.webReady;db=await (window.claude")
offers = json.load(open('../angebote.json'))
js = json.dumps(offers, ensure_ascii=False, separators=(',', ':'))
r('<script>{\n/*LOGIC*/', '<script>const OFFERS=' + js.replace('<', '\\u003c') + ';\n' + open('web.js').read() + '</script>\n<script>{\n' + open('logic.js').read())
open('../index.html', 'w').write(s)
