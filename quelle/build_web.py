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
<link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png">
<!-- Manifest nur auf Android: iOS würde start_url statt der Adresse mit der gemeinsamen Liste ins Icon übernehmen -->
<script>if(/Android/.test(navigator.userAgent)){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.append(l)}</script>''')
r('/* Ausgaben;', '''#share h3{margin-top:22px}#share p{margin:4px 0 10px}
#help details{margin:10px 0}#help ul{margin:0;padding-left:20px;list-style:disc}#help ol{margin:0;padding-left:24px;list-style:decimal}#help li{display:list-item;margin:0 0 14px;padding-left:4px}#help ul li{margin-bottom:8px}#help li::marker{font-weight:700}#help li>:is(button,a.bt){margin-top:8px}
a.bt{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:16px;background:var(--ink);color:var(--bg);font-weight:600;text-decoration:none}
#help pre{margin:8px 0 0;padding:12px;border-radius:12px;background:var(--field);font-size:11px;line-height:1.4;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}
/* Ausgaben;''')
r('<dialog id="stat"', '''<dialog id="share" aria-labelledby="shh"><div class="sh"><h2 id="shh">Teilen</h2><button id="shx" aria-label="Schließen">×</button></div>
<h3>App mit gemeinsamer Liste</h3>
<div id="shon" hidden><p>Ihr seht dieselben Listen, Häkchen, Ausgaben und Rezepte. Wer den Link hat, kann alles lesen und ändern.</p><button class="p" id="shlink">Link zur Liste teilen</button></div>
<div id="shoff"><p>Dafür braucht die App einmalig eine eigene kostenlose Firebase-Datenbank. Danach reicht ein Link.</p><button id="shhelp">Anleitung öffnen</button><label for="shurl">Adresse der Datenbank</label><input id="shurl" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="https://….firebasedatabase.app"><div class="row"><button class="p" id="shgo">Verbinden</button></div></div>
<h3>Nur die App</h3><p>Die andere Person bekommt die App mit eigener, leerer Liste.</p><button id="shapp">Link zur App teilen</button>
<p class="note" id="shmsg" role="status"></p>
<button class="x" id="shend" hidden>Verknüpfung auf diesem Gerät lösen</button></dialog>
<dialog id="help" tabindex="-1" aria-labelledby="hph"><div class="sh"><h2 id="hph">Hilfe</h2><button id="hpx" aria-label="Schließen">×</button></div>
<details id="hpfb"><summary>Gemeinsame Liste einrichten</summary><div><p>Nur <b>eine</b> Person macht das, nur <b>einmal</b>. Es ist kostenlos, du brauchst ein Google-Konto. Die Liste liegt dann in deiner eigenen Datenbank bei Google.</p>
<ol><li><b>Firebase öffnen</b> und mit Google anmelden.<br><a class="bt" href="https://console.firebase.google.com" target="_blank" rel="noopener">Firebase öffnen</a></li>
<li><b>Projekt erstellen:</b> Namen eingeben, zum Beispiel „Einkauf“. Google Analytics ausschalten. Weiter bis fertig.</li>
<li><b>Datenbank anlegen:</b> Im Menü ☰ auf „Databases &amp; Storage“, dann „Realtime Database“, dann „Datenbank erstellen“.<br><small>Nicht „Firestore“, das ist etwas anderes.</small></li>
<li><b>Zwei Fragen:</b> Standort „Belgien (europe-west1)“, dann „Gesperrter Modus“.</li>
<li><b>Code einfügen:</b> Hier kopieren. In Firebase oben auf „Regeln“, dort alles löschen, einfügen, „Veröffentlichen“.<pre id="hprules">RULES</pre><button class="p" id="hpcopy">Code kopieren</button></li>
<li><b>Adresse kopieren:</b> In Firebase oben auf „Daten“. Die Adresse beginnt mit https:// und endet meist auf firebasedatabase.app.</li>
<li><b>Adresse in der App einfügen</b> und „Verbinden“ tippen. Fertig!<br><button class="p" id="hpgo">Adresse einfügen</button></li></ol>
<p class="note">Zeigt Firebase Englisch? Regeln = Rules, Daten = Data, Gesperrter Modus = Locked mode, Veröffentlichen = Publish.</p></div></details>
<details><summary>Partner einladen</summary><div><ol><li>Menü → <b>Teilen</b> → „Link zur Liste teilen“.</li><li>Link per Nachricht schicken.</li><li>Dein Partner öffnet den Link. Fertig, er braucht kein Konto.</li></ol><p class="note">Wer den Link hat, kann alles sehen und ändern. Schick ihn nur Leuten, denen du vertraust.</p></div></details>
<details><summary>App auf den Home-Bildschirm</summary><div><p><b>iPhone</b></p><ol><li>Link in <b>Safari</b> öffnen.</li><li>Unten auf das Teilen-Symbol tippen, manchmal steckt es hinter ⋯.</li><li>„Zum Home-Bildschirm“ → „Hinzufügen“.</li></ol><p><b>Android</b></p><ol><li>Link in <b>Chrome</b> öffnen.</li><li>Oben rechts auf ⋮ tippen.</li><li>„Zum Startbildschirm hinzufügen“ oder „App installieren“.</li></ol><p class="note">Ihr nutzt eine gemeinsame Liste? Dann den Link zur Liste öffnen, nicht den Link zur App.</p></div></details>
<details><summary>Verbinden klappt nicht?</summary><div><ol><li>Ist die Adresse vollständig kopiert?</li><li>Ist der Code unter „Regeln“ eingefügt <b>und veröffentlicht</b>?</li><li>Hast du „Realtime Database“ angelegt, nicht „Firestore“?</li><li>Hast du Internet?</li></ol></div></details>
<details><summary>Über die App</summary><div><p><b>Für alle, die im Supermarkt nur schnell Milch holen wollten und seitdem vermisst werden.</b></p><p>Du verläufst dich zwischen Nudeln und Klopapier? Die App merkt sich deinen Weg. Zurück zur vergessenen Butter musst du trotzdem selbst laufen.</p><ul><li><b>Listen</b> für ALDI Süd, PENNY und Rossmann, dazu eigene Listen</li>
<li><b>Laufweg:</b> sortiert nach deinem Weg durch den Markt und lernt mit</li>
<li><b>Preise:</b> geschätzte Preise und Gesamtsumme</li>
<li><b>Favoriten:</b> was du ständig kaufst, mit einem Tipp auf der richtigen Liste</li>
<li><b>Angebote</b> der Woche von ALDI Süd und PENNY, mit einem Tipp auf der Liste</li>
<li><b>Rezepte:</b> 30 Gerichte mit Zubereitung, Zutaten mit einem Tipp auf die Liste, eigene möglich</li>
<li><b>Ausgaben</b> pro Markt und Monat</li>
<li><b>Sprache:</b> Artikel einsprechen, über die Spracherkennung deines Handys</li>
<li><b>Gemeinsam:</b> auf Wunsch eine Liste für mehrere Handys, sofort abgeglichen</li>
<li><b>Kostenlos,</b> ohne Werbung und ohne Anmeldung</li>
<li><b>Deine Listen</b> bleiben auf deinem Gerät. Nur eine gemeinsame Liste liegt in der Firebase-Datenbank dessen, der sie eingerichtet hat.</li></ul>
<p class="note">Private App, nicht von den Märkten. Preise und Angebote ohne Gewähr.</p></div></details></dialog>
<dialog id="stat"'''.replace('RULES', open('../datenbank-regeln.json').read().strip()))
r("'#'+v===location.hash)", "v===location.hash.slice(1).split('~')[0])")
r("const on=a.hash==='#'+v;$('v-'+a.hash.slice(1)).hidden=!on", "const n=a.hash.slice(1).split('~')[0],on=n===v;$('v-'+n).hidden=!on")
r("db=await (window.claude", "await window.webReady;db=await (window.claude")
offers = json.load(open('../angebote.json'))
js = json.dumps(offers, ensure_ascii=False, separators=(',', ':'))
r('<script>{\n/*LOGIC*/', '<script>const OFFERS=' + js.replace('<', '\\u003c') + ';\n' + open('web.js').read() + '</script>\n<script>{\n' + open('logic.js').read() + open('rezepte.js').read())
open('../index.html', 'w').write(s)
