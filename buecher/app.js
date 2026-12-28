const $ = id => document.getElementById(id), e = L.esc;
const KEY = 'buecherregal';
let st = { books: [], series: {} };
try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
let art = localStorage.getItem(KEY + '-art') || 'genre', zeige = [], offen = new Set(), stopp = null, lauf = 0;

function speichern() {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { melden('Speicher voll: Änderung nicht gesichert.'); }
  zeichnen();
}
let toastZeit;
function melden(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastZeit); toastZeit = setTimeout(() => $('toast').hidden = true, 3500); }

// ---- Regal ----
const FARBEN = ['#7a2f2a', '#2f4f73', '#7b5a1e', '#4d3a63', '#34603f', '#8a4a2b', '#285e66', '#6b2f4f'];
const farbe = b => FARBEN[[...L.norm(b.series || b.title)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % FARBEN.length];
const name = b => b.title || `Band ${b.vol}`;
// Findet sich kein Cover, bleibt der gestaltete Einband mit Titel sichtbar
const gut = new Map();   // Quellenliste -> gefundene Adresse, damit beim Neuzeichnen nichts flackert
const bild = b => { const q = L.cover(b), k = q.join(' '); return !q.length || gut.get(k) === '' ? '' : `<img src="${e(gut.get(k) || q[0])}" data-q="${e(k)}" data-i="0" alt="" loading="lazy"${gut.has(k) ? ' class="da"' : ''}>`; };
function naechstes(img) {
  const q = img.dataset.q.split(' '), i = ++img.dataset.i;
  if (q[i]) img.src = q[i]; else { gut.set(img.dataset.q, ''); img.remove(); }
}
document.addEventListener('error', ev => { if (ev.target.dataset?.q) naechstes(ev.target); }, true);
document.addEventListener('load', ev => {
  const m = ev.target; if (!m.dataset?.q) return;
  if (m.src.includes('books.google') && m.naturalWidth === 128 && [170, 184].includes(m.naturalHeight)) return naechstes(m);   // Googles zwei Platzhalterbilder
  gut.set(m.dataset.q, m.src); m.classList.add('da');
}, true);
const deckel = b => `<span class="deckel" style="--c:${farbe(b)}"><b lang="de">${e(name(b))}</b>${bild(b)}${b.vol ? `<span class="nr">${b.vol}</span>` : ''}</span>`;

function zeichnen() {
  const regale = L.regale(st, art, $('suche').value);
  zeige = [];
  const kachel = b => { zeige.push(b); return `<button class="buch${b.fehlt ? ' fehlt' : ''}" data-b="${zeige.length - 1}" aria-label="${e(name(b) + (b.vol ? `, ${b.series} Band ${b.vol}` : '') + (b.fehlt ? ', fehlt' : ''))}">${deckel(b)}</button>`; };
  $('regale').innerHTML = regale.map(r => {
    // Lange Reihen: höchstens 12 Lücken am Stück zeigen, Rest auf Tipp
    const teile = [], zahl = {};
    for (const b of r.plaetze) {
      const k = L.norm(b.series);
      if (b.fehlt && !offen.has(k)) { zahl[k] = (zahl[k] || 0) + 1; if (zahl[k] === 13) teile.push(k); if (zahl[k] > 12) continue; }
      teile.push([kachel(b)]);
    }
    const html = teile.map(k => Array.isArray(k) ? k[0] : `<button class="buch mehr" data-mehr="${e(k)}"><span class="deckel">${zahl[k] - 12} weitere zeigen</span></button>`).join('');
    const da = r.plaetze.filter(b => !b.fehlt).length, fehlt = r.plaetze.length - da;
    return `<section><h2>${e(r.name)}<small>${da} da${fehlt ? `, ${fehlt} fehlen` : ''}</small></h2><div class="regal">${html}</div></section>`;
  }).join('') || (st.books.length ? '<p class="leer">Nichts gefunden.</p>' : '<div class="leer"><h2>Dein Regal ist noch leer</h2><p>Scanne den Strichcode auf der Rückseite eines Buchs. Titel, Cover, Genre und Reihe kommen von selbst dazu.</p></div>');
  const fehlt = L.regale(st).flatMap(r => r.plaetze).filter(b => b.fehlt).length;
  $('zahl').textContent = st.books.length ? `${st.books.length} ${st.books.length === 1 ? 'Buch' : 'Bücher'}${fehlt ? `, ${fehlt} fehlen in deinen Reihen` : ''}` : '';
  document.querySelectorAll('[data-art]').forEach(b => b.setAttribute('aria-pressed', b.dataset.art === art));
}

// ---- Deutsche Nationalbibliothek ----
async function dnb(query, start = 1, max = 100) {
  const r = await fetch('https://services.dnb.de/sru/dnb?' + new URLSearchParams({ version: '1.1', operation: 'searchRetrieve', recordSchema: 'MARC21-xml', maximumRecords: max, startRecord: start, query }));
  if (!r.ok) throw Error('DNB ' + r.status);
  const xml = await r.text();
  return { zahl: +(xml.match(/<numberOfRecords>(\d+)/)?.[1] || 0), buecher: L.marc(xml).map(L.buch).filter(b => b.title) };
}
const cql = s => '"' + String(s).replace(/["\\*?^]/g, ' ').trim() + '"';

async function nachIsbn(isbn) {
  const b = (await dnb('num=' + isbn, 1, 5)).buecher[0];
  if (b) return ergaenzen({ ...b, isbn });
  const o = Object.values(await (await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&jscmd=data&format=json`)).json())[0];
  return o && { isbn, title: o.title, author: o.authors?.[0]?.name || '', genre: '', series: '', vol: 0, blurb: '', blurbUrl: '', cover: o.cover?.medium || '' };
}
// Ältere Datensätze nennen oft keine Reihe: aus anderen Ausgaben desselben Buchs übernehmen
async function ergaenzen(b) {
  if (b.series && b.genre && b.blurbUrl || !b.author) return b;
  try {
    const gleich = (await dnb(`tit=${cql(b.title)} and per=${cql(L.nachname(b.author))} and mat=books`, 1, 50)).buecher.filter(x => x.deutsch && x.einzeln && L.norm(x.title) === L.norm(b.title));
    const r = gleich.find(x => x.vol);
    if (!b.vol && r) { b.series = r.series; b.vol = r.vol; }
    b.genre = b.genre && b.genre !== 'Sachbuch' ? b.genre : gleich.map(x => x.genre).find(g => g && g !== 'Sachbuch') || b.genre;
    if (b.genre === 'Jugendbuch' && gleich.some(x => x.genre === 'Fantasy')) b.genre = 'Fantasy';
    b.blurbUrl ||= gleich.find(x => x.blurbUrl)?.blurbUrl || '';
  } catch {}
  return b;
}
async function nachText(text) {
  let w = [...new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])].filter(x => x.length > 2 || /^\d+$/.test(x)).slice(0, 6);
  const alle = w, frage = async w => {
    const t = (await dnb(w.map(x => 'woe=' + x).join(' and ') + ' and mat=books', 1, 40)).buecher.filter(b => b.deutsch && b.isbn && b.einzeln), da = new Set();
    return t.filter(b => { const k = L.norm(b.title + b.author); return !da.has(k) && da.add(k); }).map(b => [b, alle.filter(x => (' ' + L.norm(b.title + ' ' + b.author) + ' ').includes(' ' + L.norm(x) + ' ')).length]).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 15);
  };
  // Fotos liefern auch Falsches: erst alle Wörter, dann jedes einmal weglassen, dann von hinten kürzen
  while (w.length) {
    const t = await frage(w);
    if (t.length) return t;
    if (w.length > 2) {
      const r = (await Promise.all(w.map((_, i) => frage(w.filter((_, j) => j !== i))))).filter(x => x.length).sort((a, b) => a.length - b.length)[0];
      if (r) return r;
    }
    w = w.slice(0, w.length > 2 ? -2 : -1);
  }
  return [];
}
async function reiheLaden(series, author) {
  const k = L.norm(series);
  if (!k) return;
  try {
    const q = `tit=${cql(series)}${author ? ' and per=' + cql(L.nachname(author)) : ''} and mat=books and spr=ger`;
    const eins = await dnb(q), alle = eins.buecher;
    for (let s = 101; s <= Math.min(eins.zahl, 500); s += 100) alle.push(...(await dnb(q, s)).buecher);
    st.series[k] = { ...st.series[k], vols: L.baende(series, alle), stand: Date.now() };
    speichern();
  } catch {}
}

// ---- Blätter ----
function blatt(titel, html) {
  stopp?.(); stopp = null; lauf++;
  $('blatt').innerHTML = `<div class="zeile"><h2>${e(titel)}</h2><button class="rund" data-tu="zu" aria-label="Schließen"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>${html}`;
  if (!$('d').open) $('d').showModal();
  $('d').scrollTop = 0;
}
$('d').addEventListener('close', () => { stopp?.(); stopp = null; lauf++; $('blatt').innerHTML = ''; });
$('d').addEventListener('click', ev => { if (ev.target === $('d')) $('d').close(); });

let jetzt = null, treffer = [], eigenesCover = '';
const klappentext = b => b.blurb ? `<p class="text">${e(b.blurb)}</p>`
  : b.blurbUrl && navigator.onLine ? `<iframe src="${e(b.blurbUrl)}" title="Klappentext" sandbox="allow-popups" referrerpolicy="no-referrer"></iframe>`
  : `<p class="leise">${b.blurbUrl ? 'Zum Laden brauchst du Internet.' : 'Kein Klappentext gefunden.' + (b.fehlt ? '' : ' Unter „Bearbeiten“ kannst du ihn eintragen oder abfotografieren.')}</p>`;
function detail(b) {
  jetzt = b;
  blatt(name(b), `<div class="kopf">${deckel(b)}<div><p>${e(b.author)}</p>${b.series ? `<p>${e(b.series)}${b.vol ? `, Band ${b.vol}` : ''}</p>` : ''}${b.genre ? `<p>${e(b.genre)}</p>` : ''}${b.isbn ? `<p class="leise">ISBN ${b.isbn}</p>` : ''}${b.fehlt ? '<p><b>Fehlt in deinem Regal</b></p>' : ''}</div></div>
  ${b.fehlt ? `<a class="knopf voll" target="_blank" rel="noopener" href="${e(L.kaufen(b))}">Bei Thalia ansehen</a><a class="knopf" target="_blank" rel="noopener" href="${e(L.kaufen(b, 'amazon'))}">Bei Amazon ansehen</a><button class="knopf" data-tu="habich">Habe ich schon</button>` : ''}
  <h3>Klappentext</h3>${klappentext(b)}
  ${b.fehlt ? '' : '<div class="zwei"><button class="knopf" data-tu="bearbeiten">Bearbeiten</button><button class="knopf weg" data-tu="loeschen">Entfernen</button></div>'}`);
}

function hinzu(text = '', meldung = '') {
  eigenesCover = '';
  blatt('Buch hinzufügen', `<button class="knopf voll" data-tu="scan">Strichcode scannen</button>
  <button class="knopf" data-tu="foto">Buch fotografieren</button>
  <form class="frage" data-form="suche"><input id="frage" value="${e(text)}" placeholder="ISBN oder Titel" aria-label="ISBN oder Titel" autocomplete="off" enterkeyhint="search"><button class="knopf">Suchen</button></form>
  <p id="meldung" role="status">${e(meldung)}</p><div id="treffer"></div>
  <button class="knopf" data-tu="leer">Von Hand eintragen</button>`);
}
const sag = t => { if ($('meldung')) $('meldung').textContent = t; };

async function suchen(text) {
  const n = ++lauf, isbn = L.isbn(text);
  if (!text.trim()) return sag('Gib eine ISBN oder einen Titel ein.');
  if (!isbn && /^[\d\sXx-]{10,}$/.test(text)) return sag('Diese ISBN stimmt nicht. Prüfe die Ziffern.');
  $('treffer').innerHTML = ''; sag('Suche läuft …');
  try {
    if (isbn) {
      const b = await nachIsbn(isbn);
      if (n !== lauf) return;
      return b ? formular(b) : sag('Zu dieser ISBN gibt es keinen Eintrag. Suche nach dem Titel oder trage das Buch von Hand ein.');
    }
    const t = await nachText(text);
    if (n !== lauf) return;
    treffer = t;
    sag(t.length ? 'Welches Buch ist es?' : 'Nichts gefunden. Ändere den Text oder trage das Buch von Hand ein.');
    $('treffer').innerHTML = t.map((b, i) => `<button class="treffer" data-t="${i}">${deckel({ ...b, vol: 0 })}<span><b>${e(b.title)}</b><span class="leise">${e([b.author, b.series && b.vol ? `${b.series} ${b.vol}` : '', b.jahr].filter(Boolean).join(', '))}</span></span></button>`).join('');
  } catch { if (n === lauf) sag('Die Buchdatenbank ist gerade nicht erreichbar. Prüfe dein Internet und versuche es noch einmal.'); }
}

function formular(b) {
  jetzt = b;
  const schon = !b.id && st.books.find(x => x.isbn && x.isbn === b.isbn), genres = [...new Set([...st.books.map(x => x.genre), 'Biografie', 'Comic & Manga', 'Fantasy', 'Historischer Roman', 'Horror', 'Jugendbuch', 'Kinderbuch', 'Kochen', 'Krimi', 'Liebesroman', 'Ratgeber', 'Reise', 'Roman', 'Sachbuch', 'Science-Fiction', 'Thriller'])].filter(Boolean).sort((x, y) => x.localeCompare(y, 'de'));
  const reihe = st.books.find(x => b.series && L.norm(x.series) === L.norm(b.series)), i = st.series[L.norm(b.series)] || {};
  const feld = (n, t, w, mehr = '') => `<label>${t}<input name="${n}" value="${e(w || '')}" ${mehr}></label>`;
  blatt(b.id ? 'Buch bearbeiten' : b.title ? 'Buch gefunden' : 'Neues Buch', `<form data-form="buch">
  ${schon ? '<p><b>Dieses Buch steht schon in deinem Regal.</b></p>' : ''}
  ${b.title ? `<div class="kopf">${deckel(b)}<div><p><b>${e(b.title)}</b></p><p>${e(b.author)}</p></div></div>` : ''}
  <button class="knopf voll">${b.id ? 'Speichern' : 'Ins Regal stellen'}</button>
  ${feld('title', 'Titel', b.title, 'required')}${feld('author', 'Autor', b.author)}
  ${feld('genre', 'Genre', reihe?.genre || b.genre, 'list="genres"')}<datalist id="genres">${genres.map(g => `<option value="${e(g)}">`).join('')}</datalist>
  ${feld('series', 'Reihe', reihe?.series || b.series)}
  <div class="zwei">${feld('vol', 'Band', b.vol, 'inputmode="decimal"')}${feld('total', 'Bände insgesamt', i.total, 'inputmode="numeric" placeholder="automatisch"')}</div>
  ${feld('isbn', 'ISBN', b.isbn, 'inputmode="numeric"')}
  <label>Eigener Klappentext<textarea name="blurb" rows="4">${e(b.blurb)}</textarea></label>
  <button type="button" class="knopf" data-tu="textfoto">Klappentext abfotografieren</button><button type="button" class="knopf" data-tu="coverfoto">Cover fotografieren</button><p id="meldung" role="status"></p></form>`);
}

function sichern(b) {
  if (b.id) st.books = st.books.map(x => x.id === b.id ? b : x);
  else st.books.push(b = { ...b, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) });
  // Eine Reihe steht immer zusammen: gleiches Genre für alle Bände
  if (b.series) for (const x of st.books) if (L.norm(x.series) === L.norm(b.series)) { x.genre = b.genre; x.series = b.series; }
  speichern();
  if (b.series && !st.series[L.norm(b.series)]?.stand) reiheLaden(b.series, b.author);
  navigator.storage?.persist?.();
}
const rein = ({ id, isbn, title, author, genre, series, vol, blurb, blurbUrl, cover, foto }) => ({ id, isbn, title, author, genre, series, vol, blurb: blurb || '', blurbUrl: blurbUrl || '', cover: cover || '', foto: foto || '' });

// ---- Kamera und Foto ----
const nachladen = src => new Promise((ok, nein) => { if (document.querySelector(`script[src="${src}"]`)?.fertig) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => { s.fertig = true; ok(); }; s.onerror = () => { s.remove(); nein(Error(src)); }; document.head.append(s); });
async function leser() {
  await nachladen('lib/zxing.min.js');
  return new ZXing.BrowserMultiFormatReader(new Map([[ZXing.DecodeHintType.POSSIBLE_FORMATS, [ZXing.BarcodeFormat.EAN_13]], [ZXing.DecodeHintType.TRY_HARDER, true]]), 120);
}
async function scannen() {
  blatt('Strichcode scannen', '<video id="kamera" playsinline muted></video><p id="meldung" role="status">Halte den Strichcode auf der Rückseite vor die Kamera.</p><button class="knopf" data-tu="hinzu">ISBN eintippen</button>');
  const n = lauf;
  try {
    const l = await leser();
    if (n !== lauf) return;
    stopp = () => l.reset();
    await l.decodeFromConstraints({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } }, $('kamera'), r => {
      if (!r || n !== lauf) return;
      const isbn = L.isbn(r.getText());
      if (!isbn) return sag('Das ist kein Buch-Strichcode. Er beginnt mit 978 oder 979.');
      navigator.vibrate?.(60);
      hinzu(isbn); suchen(isbn);
    });
    if (n !== lauf) l.reset();
  } catch (err) {
    if (n === lauf) hinzu('', err.name === 'NotAllowedError' ? 'Die Kamera ist gesperrt. Erlaube sie in den Einstellungen des Browsers oder tippe die ISBN ein.' : 'Die Kamera startet nicht. Tippe die ISBN ein oder mach ein Foto.');
  }
}
function fotoWaehlen(dann) { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => i.files[0] && dann(i.files[0]); i.click(); }
async function skaliert(datei, groesse = 1600) {
  const url = URL.createObjectURL(datei);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const f = groesse / Math.max(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas');
    c.width = img.naturalWidth * f; c.height = img.naturalHeight * f;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally { URL.revokeObjectURL(url); }
}
async function texterkennung(canvas, cover) {
  await nachladen('https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js');
  const w = await Tesseract.createWorker('deu');
  const lesen = async art => { await w.setParameters({ tessedit_pageseg_mode: art }); return (await w.recognize(canvas, {}, { text: true, blocks: true })).data; };
  try {
    const d = await lesen('3');
    if (!cover) return d;
    const v = await lesen('11');   // zweiter Durchgang für verstreute Schrift, wie sie auf Covern üblich ist
    return { text: d.text + '\n' + v.text, blocks: [...d.blocks || [], ...v.blocks || []] };
  } finally { w.terminate(); }
}
async function fotoErkennen(datei) {
  const n = ++lauf;
  sag('Foto wird gelesen …');
  try {
    const c = await skaliert(datei);
    let isbn = '';
    try { const l = await leser(); isbn = L.isbn(l.decodeBitmap(new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.HTMLCanvasElementLuminanceSource(c)))).getText()); } catch {}
    if (n !== lauf) return;
    if (!isbn) {
      sag('Text auf dem Buch wird gelesen. Beim ersten Mal dauert das etwas länger …');
      const d = await texterkennung(c, true);
      if (n !== lauf) return;
      isbn = (d.text.match(/97[89][\d\s-]{10,16}/g) || []).map(L.isbn).find(Boolean) || '';
      // Größte Schrift zuerst: das sind Titel und Autor
      const text = (d.blocks || []).flatMap(b => b.paragraphs).flatMap(p => p.lines).map(z => ({ w: z.words.filter(w => w.confidence > 80 && /\p{L}{3}|^\d{3,}$/u.test(w.text)).map(w => w.text).join(' '), h: z.bbox.y1 - z.bbox.y0 })).filter(z => z.w).sort((a, b) => b.h - a.h).slice(0, 6).map(z => z.w).join(' ');
      const wort = [...new Set(text.split(' '))].join(' ');
      if (!isbn && !wort) return sag('Auf dem Foto ist kein Text zu erkennen. Fotografiere das Cover gerade und bei gutem Licht oder scanne den Strichcode.');
      $('frage').value = isbn || wort; eigenesCover = (await skaliert(datei, 260)).toDataURL('image/jpeg', .75);
    } else $('frage').value = isbn;
    suchen($('frage').value);
  } catch { if (n === lauf) sag('Das Foto lässt sich nicht lesen. Prüfe dein Internet oder scanne den Strichcode.'); }
}

// ---- Bedienung ----
const TU = {
  zu: () => $('d').close(),
  hinzu: () => hinzu(),
  scan: scannen,
  foto: () => fotoWaehlen(fotoErkennen),
  leer: () => formular({ title: '', author: '', genre: '', series: '', vol: 0, isbn: L.isbn($('frage').value), blurb: '' }),
  bearbeiten: () => formular(jetzt),
  habich() {
    const b = jetzt, r = st.books.find(x => L.norm(x.series) === L.norm(b.series));
    sichern(rein({ ...b, title: b.title || `${b.series} ${b.vol}`, genre: r?.genre || '', series: r?.series || b.series }));
    $('d').close(); melden('Steht jetzt im Regal.');
  },
  loeschen() {
    if (!confirm(`„${jetzt.title}“ aus dem Regal entfernen?`)) return;
    st.books = st.books.filter(x => x.id !== jetzt.id); speichern(); $('d').close();
  },
  textfoto: () => fotoWaehlen(async f => {
    const n = lauf; sag('Text wird gelesen. Beim ersten Mal dauert das etwas länger …');
    try { const d = await texterkennung(await skaliert(f)); if (n !== lauf) return; document.querySelector('[name=blurb]').value = d.text.replace(/-\n(?=\p{Ll})/gu, '').replace(/([^\n])\n(?!\n)/g, '$1 ').trim(); sag('Prüfe den Text und speichere dann.'); }
    catch { if (n === lauf) sag('Der Text lässt sich nicht lesen. Versuche es mit einem neuen Foto.'); }
  }),
  coverfoto: () => fotoWaehlen(async f => {
    try { document.querySelector('[data-form=buch]').dataset.cover = (await skaliert(f, 260)).toDataURL('image/jpeg', .75); sag('Cover übernommen. Speichere jetzt das Buch.'); }
    catch { sag('Das Foto lässt sich nicht lesen.'); }
  }),
  sicherung() {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' }));
    a.download = `buecherregal-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9999);
  },
  laden() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => {
      try {
        const neu = L.pruefen(JSON.parse(await i.files[0].text()));
        if (st.books.length && !confirm(`Dein Regal mit ${st.books.length} Büchern durch die Sicherung mit ${neu.books.length} Büchern ersetzen?`)) return;
        st = neu; speichern(); $('d').close(); melden('Sicherung geladen.');
      } catch { melden('Diese Datei ist keine Bücherregal-Sicherung.'); }
    };
    i.click();
  },
  async reihen() {
    $('d').close(); melden('Reihen werden aktualisiert …');
    for (const [, b] of new Map(st.books.filter(b => b.series).map(b => [L.norm(b.series), b]))) await reiheLaden(b.series, b.author);
    melden('Reihen sind aktuell.');
  },
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tu) TU[d.tu]();
  else if (d.b) detail(zeige[d.b]);
  else if (d.mehr) { offen.add(d.mehr); zeichnen(); }
  else if (d.art) { art = d.art; localStorage.setItem(KEY + '-art', art); zeichnen(); }
  else if (d.t) { const n = ++lauf; sag('Buch wird geladen …'); ergaenzen({ ...treffer[d.t], foto: eigenesCover }).then(x => n === lauf && formular(x)); }
});
document.addEventListener('submit', ev => {
  ev.preventDefault();
  if (ev.target.dataset.form === 'suche') { document.activeElement?.blur(); return suchen($('frage').value); }
  const f = Object.fromEntries(new FormData(ev.target)), isbn = L.isbn(f.isbn);
  if (f.isbn.trim() && !isbn) return sag('Diese ISBN stimmt nicht. Prüfe die Ziffern oder lass das Feld leer.');
  const neu = !jetzt.id, k = L.norm(f.series);
  const b = { ...rein(jetzt), cover: ev.target.dataset.cover || jetzt.cover || '', title: f.title.trim(), author: f.author.trim(), genre: f.genre.trim(), series: f.series.trim(), vol: L.band(f.vol), isbn, blurb: f.blurb.trim() };
  if (k) st.series[k] = { ...st.series[k], total: Math.min(300, parseInt(f.total) || 0) };
  sichern(b);
  if (neu) hinzu('', `„${b.title}“ steht im Regal. Gleich das nächste?`); else $('d').close();
});
$('plus').onclick = () => hinzu();
$('menue').onclick = () => blatt('Einstellungen', `<p class="leise">Deine Bücher liegen nur auf diesem Gerät. Sichere sie ab und zu als Datei.</p>
  <button class="knopf" data-tu="sicherung">Sicherung speichern</button><button class="knopf" data-tu="laden">Sicherung laden</button><button class="knopf" data-tu="reihen">Nach neuen Bänden suchen</button>
  <p class="leise">Buchdaten, Cover und Klappentexte: Deutsche Nationalbibliothek, Google Books, Open Library. Fotos werden auf deinem Gerät ausgewertet.</p>`);
$('suche').oninput = zeichnen;
zeichnen();
// Derselbe Service Worker wie die Einkaufsliste, sein Bereich umfasst diese Seite
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(() => {});
