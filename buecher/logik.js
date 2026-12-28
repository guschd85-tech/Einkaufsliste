// Reine Funktionen ohne Browser, geprüft in test.js
const L = {
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),

  // Gibt eine gültige ISBN-13 zurück oder ''. Nimmt auch ISBN-10 und Schreibweisen mit Strichen.
  isbn(s) {
    s = String(s ?? '').toUpperCase().replace(/[^0-9X]/g, '');
    const ende = z => (10 - [...z].reduce((a, c, i) => a + c * (i % 2 ? 3 : 1), 0) % 10) % 10;
    if (/^\d{9}[\dX]$/.test(s)) {
      if ([...s].reduce((a, c, i) => a + (c === 'X' ? 10 : +c) * (10 - i), 0) % 11) return '';
      s = '978' + s.slice(0, 9);
      return s + ende(s);
    }
    return /^97[89]\d{10}$/.test(s) && ende(s.slice(0, 12)) === +s[12] ? s : '';
  },

  // "Bd. 3", "Band 12", "3" -> 3
  band(s) { const m = String(s ?? '').match(/\d+(?:[.,]5)?/); const n = m ? +m[0].replace(',', '.') : 0; return n > 0 && n <= 300 ? n : 0; },

  norm: s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ').trim(),

  nachname: a => { a = String(a ?? '').split(/[;&]/)[0].trim(); return a.includes(',') ? a.split(',')[0] : a.split(' ').pop(); },

  // Alle Plätze einer Reihe: vorhandene Bücher und dazwischen/danach die fehlenden Bände
  plaetze(name, buecher, info = {}) {
    const da = buecher.filter(b => L.norm(b.series) === L.norm(name)), baende = info.vols || {};
    const ende = Math.min(300, Math.floor(info.total || Math.max(0, ...da.map(b => b.vol || 0), ...Object.keys(baende).map(Number))));
    const fehlt = [];
    for (let n = 1; n <= ende; n++) if (!da.some(b => b.vol === n))
      fehlt.push({ fehlt: true, series: name, vol: n, author: da[0]?.author || '', title: '', isbn: '', ...baende[n] });
    return [...da, ...fehlt].sort((a, b) => (a.vol || 999) - (b.vol || 999) || a.title.localeCompare(b.title, 'de'));
  },

  // Regalbretter: [{name, plaetze}], sortiert nach Genre oder Reihe, darin Autor, Reihe, Band
  regale(st, art = 'genre', suche = '') {
    const gruppen = new Map();
    for (const b of st.books) {
      const k = b.series ? 'r:' + L.norm(b.series) : 'b:' + b.id;
      if (!gruppen.has(k)) gruppen.set(k, b);
    }
    const q = L.norm(suche), bretter = new Map();
    const sortiert = [...gruppen.values()].sort((a, b) =>
      L.nachname(a.author).localeCompare(L.nachname(b.author), 'de') || (a.series || a.title).localeCompare(b.series || b.title, 'de'));
    for (const b of sortiert) {
      let p = b.series ? L.plaetze(b.series, st.books, st.series[L.norm(b.series)]) : [b];
      if (q) p = p.filter(x => L.norm([x.title, x.author, x.series, x.isbn].join(' ')).includes(q));
      if (!p.length) continue;
      const brett = art === 'reihe' ? b.series || 'Einzelbände' : b.genre || 'Ohne Genre';
      bretter.set(brett, [...(bretter.get(brett) || []), ...p]);
    }
    const hinten = n => n === 'Einzelbände' || n === 'Ohne Genre';
    return [...bretter].map(([name, plaetze]) => ({ name, plaetze }))
      .sort((a, b) => hinten(a.name) - hinten(b.name) || a.name.localeCompare(b.name, 'de'));
  },

  kaufen(b, shop = 'thalia') {
    const q = encodeURIComponent(L.isbn(b.isbn) || [b.title || [b.series, b.vol && 'Band ' + b.vol].filter(Boolean).join(' '), L.nachname(b.author)].filter(Boolean).join(' '));
    return shop === 'amazon' ? 'https://www.amazon.de/s?i=stripbooks&k=' + q : 'https://www.thalia.de/suche?sq=' + q;
  },

  // ---- Deutsche Nationalbibliothek (MARC21-XML) ----
  marc(xml) {
    const klar = t => t.replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/[\u0080-\u009f]/g, '').normalize('NFC').trim();
    return [...xml.matchAll(/<record [^>]*type="Bibliographic"[^>]*>([\s\S]*?)<\/record>/g)].map(([, r]) =>
      [...r.matchAll(/<datafield tag="(\d+)"[^>]*>([\s\S]*?)<\/datafield>/g)].map(([, tag, f]) => {
        const o = { tag };
        for (const [, c, t] of f.matchAll(/<subfield code="(.)">([^<]*)/g)) o[c] ??= klar(t);
        return o;
      }));
  },

  genre(felder) {
    const w = felder.filter(f => f.tag === '653' || f.tag === '655').map(f => f.a || '');
    const g = (w.find(x => x.startsWith('(VLB-WN)')) || '').slice(9, 12), hat = r => w.some(x => r.test(x));
    const sach = felder.filter(f => f.tag === '082' || f.tag === '084').map(f => f.a || '').join(' ');
    const jugend = g[0] === '2' || (!g && (/\bK\b/.test(sach) || hat(/^(Kinder|Jugend)b/)));
    if (g.startsWith('18') || /741\.5/.test(sach)) return 'Comic & Manga';
    if (jugend) return /^2[6]/.test(g) || (!g && hat(/^Jugendb/)) ? (hat(/fantasy/i) ? 'Fantasy' : 'Jugendbuch') : 'Kinderbuch';
    if (g.startsWith('12')) return hat(/thriller/i) ? 'Thriller' : 'Krimi';
    if (g === '131') return 'Science-Fiction';
    if (g.startsWith('13')) return 'Fantasy';
    if (g === '113') return 'Historischer Roman';
    if (g.startsWith('15')) return 'Lyrik & Drama';
    if (g[0] === '1') return 'Roman';
    if (g[0] === '3') return 'Reise';
    if (/^45/.test(g)) return 'Kochen';
    if (g[0] === '4') return 'Ratgeber';
    if (g) return 'Sachbuch';
    if (hat(/thriller/i)) return 'Thriller';
    if (hat(/krimi/i)) return 'Krimi';
    if (hat(/fantasy/i)) return 'Fantasy';
    return /\bB\b|\b59\b/.test(sach) || hat(/^(Fiktionale Darstellung|Roman)/) ? 'Roman' : sach ? 'Sachbuch' : '';
  },

  // "Die Harry-Potter-Serie" -> "Harry Potter"
  reihe(s) { const m = s.trim().match(/^(?:(?:Die|Der|Das)\s+)?(.+?)[- ](?:Serie|Reihe|Saga)$/i); return (m ? m[1].replace(/-/g, ' ') : s).replace(/[\s:;,.–-]+$/, '').trim(); },

  // Ein Datensatz -> Buch. Reihe steht mal im Reihenfeld, mal nur im Titel: "Seawalkers (2). Rettung für Shari"
  buch(felder) {
    const f = t => felder.find(x => x.tag === t) || {}, alle = t => felder.filter(x => x.tag === t), t = f('245');
    const isbn = alle('020').map(x => L.isbn(x.a)).find(Boolean) || '', verlag = L.norm(f('264').b);
    let title = t.a || '', series = '', vol = 0, m;
    if ((m = title.match(/^(.*?)\s*\(([^()]*[^()\d\s])\s+(?:Bd\.?|Band)?\s*(\d{1,3})\)$/)) && m[1]) { title = m[1]; series = m[2]; vol = L.band(m[3]); }
    else if (t.p) { series = title; vol = L.band(t.n); title = t.p; }
    else if ((m = title.match(/^(.+?)\s*\((?:Bd\.?|Band)?\s*(\d{1,3})\)\s*[.:–-]?\s*(.*)$/)) || (m = title.match(/^(.+?),?\s+(?:Bd\.?|Band)\s*(\d{1,3})\s*[.:–-]?\s*(.*)$/))) { series = m[1]; vol = L.band(m[2]); title = m[3] || `${m[1]} ${m[2]}`; }
    else {
      const r = [...alle('490'), ...alle('800'), ...alle('830')].map(x => ({ n: (x.tag === '800' ? x.t : x.a) || '', v: L.band(x.v) }))
        .filter(x => x.n && !/taschenb|b[üu]cherei|bibliothek|edition|schullekt/i.test(x.n) && !(verlag && (verlag.includes(L.norm(x.n)) || L.norm(x.n).includes(verlag))));
      const b = r.find(x => x.v);
      if (b) { series = b.n; vol = b.v; }
      else if ((m = (t.b || '').match(/\b(?:Band|Bd\.) (\d{1,3})\b/)) && r[0]) { series = r[0].n; vol = L.band(m[1]); }
    }
    const a = (f('100').a || f('700').a || '').replace(/,+\s*$/, '').split(',').map(x => x.trim());
    const author = (a.length > 1 ? `${a[1]} ${a[0]}` : a[0]) || '';
    if (author && series.startsWith(author)) series = series.slice(author.length).replace(/^[\s,.:–-]+/, '');
    series = L.reihe(series);
    return {
      isbn, title: title.replace(/\s+\/\s.*$/, '').replace(/\s*[/:]\s*$/, ''), author, genre: L.genre(felder), series, vol,
      blurb: '', blurbUrl: alle('856').map(x => x.u || '').find(u => /^https:\/\/services\.dnb\.de\/plus\/idn\/\w+\/blurb\/$/.test(u)) || '',
      cover: '', jahr: (f('264').c || '').match(/\d{4}/)?.[0] || '', verlag: f('264').b || '',
      deutsch: f('041').a ? f('041').a === 'ger' : true,
      einzeln: !felder.some(x => x.tag === '653' && /^\(Produktform\)(Multiple|Other|Calendar|Game|Jigsaw)/.test(x.a || '')) && !/schuber|gesamtausgabe|\bbox\b|umschl[äa]ge|postkarten|poster|kalender|malbuch/i.test((t.a || '') + (t.b || '') + (t.p || '')),
    };
  },

  // Aus Treffern die Bände einer Reihe: neueste deutsche Ausgabe je Band
  baende(name, buecher) {
    const o = {}, sonder = b => /sonder|edition|sammel|ausgabe/i.test(b.title);
    for (const b of buecher.filter(b => b.vol && b.isbn && b.deutsch && b.einzeln && L.norm(b.series) === L.norm(name)).sort((x, y) => sonder(x) - sonder(y) || y.jahr - x.jahr))
      if (!o[b.vol]) o[b.vol] = { title: b.title, isbn: b.isbn, blurbUrl: b.blurbUrl, alt: [] };
      else {
        if (o[b.vol].alt.length < 2) o[b.vol].alt.push(b.isbn);   // andere Ausgaben, falls es zur neuesten kein Cover gibt
        o[b.vol].blurbUrl ||= b.blurbUrl;
      }
    return o;
  },

  // Mögliche Coveradressen, beste zuerst
  cover: b => [b.cover, ...[b.isbn, ...(b.alt || [])].filter(Boolean).flatMap(i => [
    `https://books.google.com/books/content?vid=ISBN${i}&printsec=frontcover&img=1&zoom=1`,
    `https://covers.openlibrary.org/b/isbn/${i}-M.jpg?default=false`]), b.foto].filter(Boolean),

  // Gesicherte Daten prüfen, bevor sie übernommen werden
  pruefen(d) {
    if (!d || !Array.isArray(d.books)) throw Error('Das ist keine Bücherregal-Sicherung.');
    const t = v => typeof v === 'string' ? v : '';
    return {
      books: d.books.filter(b => b && t(b.title)).map((b, i) => ({ id: t(b.id) || 'i' + i + Date.now(), isbn: L.isbn(b.isbn), title: b.title, author: t(b.author), genre: t(b.genre),
        series: t(b.series), vol: L.band(b.vol), blurb: t(b.blurb), foto: /^data:image\/jpeg;base64,/.test(t(b.foto)) ? b.foto : '', blurbUrl: /^https:\/\/services\.dnb\.de\//.test(t(b.blurbUrl)) ? b.blurbUrl : '', cover: /^(https:\/\/|data:image\/jpeg;base64,)/.test(t(b.cover)) ? b.cover : '' })),
      series: d.series && typeof d.series === 'object' ? d.series : {},
    };
  },
};
if (typeof module !== 'undefined') module.exports = L;
