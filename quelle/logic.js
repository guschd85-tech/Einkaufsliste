// Logos: ALDI Süd und Rossmann aus simple-icons 16.42.0, PENNY von penny.de. Marken der jeweiligen Unternehmen.
// Läden im Auswahlmenü. Neuer Laden: hier eintragen, Angebote in angebote.py ergänzen.
const STORES = {
  aldi: { name: 'ALDI Süd', home: 'https://www.aldi-sued.de/', color: '#1554d1', box: '0 0 24 24', logo: 'M18.164 10.92c-.243-.558-.558-.655-1.044-.655h-4.368l-.412 1.189a.727.727 0 0 1-.097.243h5.533c.315 0 .582.048.8.315h.049c0 .024-.437-1.02-.461-1.092zm-.898-2.135c-.243-.51-.534-.583-1.02-.583h-2.79l-.485 1.432h3.955c.364 0 .631.049.825.315h.049s-.486-1.043-.534-1.164zm-.874-2.063c-.267-.534-.534-.582-1.019-.582h-1.238l-.485 1.43h2.403c.34 0 .63.049.825.316h.048c0-.025-.485-1.02-.534-1.165zM9.355 3.519c-.68 0-.97.485-1.238 1.237L5.424 12.74h.68c.679 0 .97-.485 1.237-1.237l2.354-6.94c.194-.607.485-.947.922-.996V3.52zm4.416-.025c-.679 0-.97.486-1.237 1.238l-2.354 6.916c-.194.607-.461.947-.898.995v.049h1.213c.68 0 .971-.486 1.238-1.238l2.354-6.916c.194-.607.485-.946.922-.995v-.049zm-2.208 0c-.68 0-.97.486-1.237 1.238l-2.33 6.94c-.194.607-.461.947-.898.995v.049h1.213c.68 0 .971-.485 1.238-1.238l2.354-6.916c.194-.606.485-.946.922-.995V3.52c-.218-.025-1.213-.025-1.262-.025zm.364 16.842c-.558 0-.655-.243-.655-.825v-.923h.461v1.044c0 .267.024.388.218.388.17 0 .219-.097.219-.388v-1.044h.437v.923c0 .63-.17.825-.68.825zm.316-1.917a.217.217 0 0 1-.219-.219c0-.121.097-.242.219-.242.121 0 .218.12.218.242a.217.217 0 0 1-.218.219zm-.631 0a.217.217 0 0 1-.219-.219c0-.121.097-.242.219-.242.121 0 .218.12.218.242a.217.217 0 0 1-.218.219zm1.31 1.868v-1.699h.485c.607 0 .874.122.874.85s-.267.85-.874.85zm.558-.291c.243 0 .34-.146.34-.558 0-.388-.097-.558-.34-.558h-.097v1.116zm-3.154.34c-.267 0-.461-.049-.559-.073l.073-.316c.17.049.291.073.389.073.12 0 .266-.024.266-.17 0-.097-.12-.17-.242-.242h-.024c-.195-.122-.413-.243-.413-.51 0-.315.218-.485.63-.485.22 0 .34.024.51.073l-.072.29a.924.924 0 0 0-.364-.072c-.146 0-.243.048-.243.17 0 .097.121.17.267.242h.024c.194.122.437.243.437.51 0 .316-.218.51-.68.51zM8.36 17.569c-.049-.194-.121-.534-.17-.68H6.855c-.048.146-.12.486-.17.68H5.497c.51-1.601.728-2.257 1.31-3.688h1.457c.558 1.407.8 2.087 1.31 3.688zm-1.335-1.456h.995c-.145-.485-.412-1.31-.485-1.553-.097.219-.364 1.044-.51 1.553zm3.834 1.456c-.63 0-.97-.364-.97-.995v-2.693h1.116v2.475c0 .315.097.388.413.388h1.092l.17.825zm6.334-3.688h1.116v3.688h-1.116zm-4.077 3.688v-3.688h1.53c1.14 0 1.916.46 1.916 1.82 0 1.31-.63 1.868-1.868 1.868zm1.117-.8h.315c.68 0 .946-.316.946-1.068 0-.728-.34-1.02-.995-1.02h-.266zm5.532 4.732c0 .17-.145.29-.29.29H4.55a.295.295 0 0 1-.291-.29V2.475c0-.17.145-.291.291-.291h14.924c.17 0 .291.146.291.291zM4.065 1.626a.383.383 0 0 0-.389.388v19.948c0 .218.17.388.389.388h15.87c.219 0 .389-.17.389-.388V2.014a.383.383 0 0 0-.389-.388zM2.803 0a.808.808 0 0 0-.801.8v22.4c0 .436.364.8.8.8h18.395a.808.808 0 0 0 .801-.8V.8c0-.436-.364-.8-.8-.8zm.704.946h17.01a.54.54 0 0 1 .535.534l-.025 21.04a.539.539 0 0 1-.534.534H3.507a.539.539 0 0 1-.534-.534V1.48a.54.54 0 0 1 .534-.534z',
    url: 'https://www.aldi-sued.de/angebote' },
  penny: { name: 'PENNY', home: 'https://www.penny.de/', color: '#ffd207', box: '0 0 165 32', logo: 'M164.788 24.983c0 3.592-3.053 6.512-6.812 6.512-3.758 0-6.812-2.92-6.812-6.512 0-3.593 3.054-6.513 6.812-6.513 3.817.056 6.812 2.92 6.812 6.513 M14.095 15.158h2.525c2.877 0 4.64-1.684 4.933-3.818.293-1.852-1.057-3.817-3.759-3.817h-2.408zm127.79-4.38L147.64.45h13.214l-19.967 30.204h-13.449l6.401-8.646-7.341-20.94-4.991 29.586h-10.571l-6.519-13.98-2.349 13.98H91.497L96.607.449h10.864l6.284 13.53 2.29-13.53h23.138zM92.378.45l-5.11 30.204h-10.57l-6.519-13.98-2.35 13.98H57.26L62.369.449h10.864l6.284 13.53 2.29-13.53zM20.848 0c7.341 0 12.274 3.761 12.333 9.88L34.767.45h23.96l-1.292 7.634H44.75l-.646 3.593h11.452l-1.292 7.58H42.812l-.646 3.76h12.861l-1.292 7.636H29.657l2.76-16.337c-1.879 5.277-6.93 8.42-13.507 8.42h-6.049l-1.35 7.917H0L5.168 0z',
    url: 'https://www.penny.de/angebote' },
  rossmann: { name: 'Rossmann', home: 'https://www.rossmann.de/', color: '#c3002d', box: '0 0 24 24', logo: 'M12 0C5.391 0 0 5.391 0 12s5.391 12 12 12 12-5.391 12-12S18.609 0 12 0m0 2.088a9.93 9.93 0 0 1 7.477 3.39H16l.348-.607c.347-.783-.958-1.392-1.393-.61l-.607 1.218H4.52C6.435 3.392 9.131 2.088 12 2.088m8.434 4.695A10.07 10.07 0 0 1 21.912 12c0 4.087-2.522 7.653-6.174 9.13l-3.912-3.911q-.13-.131 0-.262l1.39-2.783c.088-.087.174-.174.26-.174h2.436c.087 0 .088.087.088.174l-.697 1.478s0 .174.088.174l.869.61c.087.087.175-.001.261-.088l.956-2.26c.087-.087.174-.174.261-.174h.87s.087 0 .087.174L18 15.652s-.001.174.086.174l.957.61c.087.087.173-.001.26-.088 0-.087 1.045-2.26 1.045-2.434.26-.609.172-1.652-1.045-1.652h-1.39a.19.19 0 0 1-.175-.174v-4.61q0-.26.262-.26zm-16.782.088s9.13.434 9.217.434.26 0 .26.174c.087.173.87 2.174.957 2.261s.087.348-.348.348H4.87a1.15 1.15 0 0 0-1.13 1.13v3.305c0 .261.086.522.173.696.261.26.696.433.783.433.087.087.174.001.174-.086v-4.261c0-.087.087-.174.174-.174H6s.173 0 .086.088c-.348.435-.434.87-.434 1.652 0 1.217.87 1.999 1.217 2.26 0 0 .087.087 0 .174S6 17.044 6 17.13q-.13.131 0 .262l4.348 4.26c-4.696-.87-8.174-4.87-8.174-9.653 0-1.913.522-3.65 1.478-5.129M9.912 14h.957s.173 0 .086.174-1.39 2.696-1.39 2.783v.174l4.52 4.435c-.52.174-1.042.173-1.564.26l-4.435-4.433c-.087-.087 0-.175 0-.262s1.48-2.87 1.566-2.957c0-.087.086-.174.26-.174',
    url: 'https://www.rossmann.de/de/angebote', manual: true }
};
// Abteilungen in der Start-Reihenfolge (Annahme, kein offizieller Lageplan)
const MARKT = [
  ['obst','Obst & Gemüse','apfel äpfel birne banane orange mandarine clementine zitrone limette traube weintrauben erdbeere erdbeeren himbeere himbeeren heidelbeeren beeren kiwi mango ananas melone avocado pfirsich nektarine pflaumen tomate tomaten gurke paprika salat rucola spinat zwiebel zwiebeln knoblauch kartoffel kartoffeln möhre möhren karotte karotten brokkoli blumenkohl kohl lauch porree sellerie zucchini aubergine kürbis pilze champignons radieschen ingwer spargel obst gemüse petersilie basilikum schnittlauch kräuter blumen süßkartoffel süßkartoffeln fenchel rosenkohl litschis'],
  ['brot','Brot & Backwaren','brot brötchen toast toastbrot baguette brezel brezeln croissant croissants kuchen wraps tortillas knäckebrot laugenstange semmel semmeln zwieback aufbackbrötchen fladenbrot'],
  ['fruehstueck','Frühstück & Kaffee','müsli cornflakes haferflocken marmelade konfitüre honig nutella nusscreme erdnussbutter kaffee kaffeebohnen espresso kaffeepads kaffeekapseln tee kräutertee früchtetee schwarztee grüntee kakao kaffeefilter fruchtaufstrich pops pads'],
  ['vorrat','Vorrat & Konserven','nudeln spaghetti penne fusilli reis milchreis mehl zucker salz pfeffer gewürz gewürze essig öl olivenöl rapsöl sonnenblumenöl tomatenmark passierte+tomaten gehackte+tomaten dosentomaten stückige+tomaten mais kichererbsen linsen bohnen kidneybohnen thunfisch ketchup senf mayonnaise mayo soße sauce sojasoße pesto brühe gemüsebrühe suppe backpulver hefe vanillezucker puddingpulver couscous bulgur oliven konserven grieß paniermehl semmelbrösel gewürzgurken kokosmilch apfelmus paprikapulver currypulver kreuzkümmel spätzle speisestärke lasagneplatten pasta erbsen thunfischfilets'],
  ['suesses','Süßes & Snacks','schokolade chips kartoffelchips flips gummibärchen kekse keks bonbons nüsse erdnüsse mandeln cashews cashewkerne studentenfutter salzstangen cracker riegel müsliriegel popcorn kaugummi süßigkeiten lebkuchen pralinen waffeln rosinen reiswaffeln pringles'],
  ['kuehl','Kühlregal','milch hafermilch butter margarine joghurt jogurt quark käse frischkäse mozzarella feta parmesan gouda sahne schmand crème+fraîche creme+fraiche saure+sahne skyr ei eier pudding buttermilch kefir tofu hummus pizzateig blätterteig tortellini gnocchi schlagsahne körniger+frischkäse kräuterquark kräuterbutter reibekäse'],
  ['fleisch','Fleisch, Wurst & Fisch','fleisch hackfleisch hack hähnchen hähnchenbrust hähnchenbrustfilet pute putenbrust steak schnitzel gulasch rind schwein wurst würstchen salsiccia chorizo bratwurst salami schinken aufschnitt leberwurst speck lachs fisch räucherlachs garnelen kassler leberkäse fleischwurst mett'],
  ['tk','Tiefkühl','eis eiscreme speiseeis pizza tiefkühlpizza pommes fischstäbchen rahmspinat eiswürfel kroketten rösti tiefkühlgemüse'],
  ['getraenke','Getränke','wasser mineralwasser sprudel saft apfelsaft orangensaft schorle apfelschorle cola limo limonade eistee bier radler wein weißwein rotwein sekt energy sirup rum wodka gin whisky glühwein'],
  ['drogerie','Drogerie & Baby','shampoo duschgel seife zahnpasta zahnbürste zahnbürsten deo creme sonnencreme handcreme rasierer wattestäbchen wattepads tampons binden windeln feuchttücher pflaster taschentücher babybrei mundspülung haarspray'],
  ['haushalt','Haushalt & Tier','toilettenpapier klopapier küchenrolle küchenpapier spülmittel spülmaschinentabs spültabs waschmittel weichspüler reiniger putzmittel müllbeutel müllsäcke schwamm schwämme alufolie frischhaltefolie backpapier gefrierbeutel servietten batterien glühbirne glühbirnen kerzen katzenfutter hundefutter katzenstreu entkalker klarspüler'],
  ['sonst','Aktionsware & Sonstiges','']
];
const DROGERIE = [
  ['r-make','Make-up & Düfte','make-up makeup foundation concealer puder rouge mascara wimperntusche lidschatten eyeliner kajal lippenstift lipgloss nagellack nagellackentferner parfum parfüm duft'],
  ['r-gesicht','Gesichtspflege','gesichtscreme tagescreme nachtcreme augencreme serum gesichtsmaske tuchmaske gesichtswasser mizellenwasser waschgel reinigungsschaum abschminktücher peeling lippenpflege labello wattepads'],
  ['r-haar','Haarpflege','shampoo trockenshampoo spülung conditioner haarkur haarspray haargel haarwachs haarschaum haarfarbe haaröl haargummis haarbürste kamm haarklammern'],
  ['r-dusche','Dusche & Körper','duschgel duschbad duschschaum badezusatz badeschaum seife flüssigseife handseife deo deospray deoroller bodylotion körperlotion körpermilch handcreme creme fußcreme sonnencreme sonnenmilch nagelfeile nagelschere pinzette'],
  ['r-zahn','Zahnpflege','zahnpasta zahncreme zahnbürste zahnbürsten aufsteckbürsten bürstenköpfe zahnseide interdentalbürsten mundspülung mundwasser haftcreme'],
  ['r-rasur','Rasur & Hygiene','rasierer rasierklingen rasierschaum rasiergel aftershave enthaarungscreme wachsstreifen tampons binden slipeinlagen menstruationstasse kondome wattestäbchen inkontinenzeinlagen'],
  ['r-baby','Baby & Kind','windeln pants feuchttücher babybrei brei milchnahrung pre-milch folgemilch babypuder babyöl wundschutzcreme schnuller babyflasche quetschies babygläschen'],
  ['r-gesund','Gesundheit','pflaster vitamine vitamin magnesium zink calcium eisen kopfschmerztabletten nasenspray hustenbonbons hustensaft halstabletten salbe fieberthermometer verband desinfektionsmittel proteinpulver kontaktlinsenmittel ohrstöpsel'],
  ['r-food','Lebensmittel & Getränke','tee kräutertee früchtetee kaffee müsli haferflocken nüsse mandeln cashewkerne riegel müsliriegel proteinriegel schokolade gummibärchen bonbons kaugummi kekse chips reiswaffeln nudeln reis linsen kichererbsen öl olivenöl kokosöl honig erdnussbutter nussmus hafermilch wasser saft wein sekt energy'],
  ['r-wasch','Waschen & Putzen','waschmittel weichspüler fleckenentferner spülmittel spülmaschinentabs spültabs klarspüler spülmaschinensalz reiniger badreiniger glasreiniger wc-reiniger allzweckreiniger entkalker putzmittel schwamm schwämme putzlappen spültücher raumduft duftkerze kerzen teelichter'],
  ['r-papier','Papier & Haushalt','toilettenpapier klopapier küchenrolle küchenpapier taschentücher kosmetiktücher servietten müllbeutel gefrierbeutel alufolie frischhaltefolie backpapier batterien glühbirne glühbirnen'],
  ['sonst','Tier, Foto & Sonstiges','katzenfutter hundefutter katzenstreu fotos bilderrahmen geschenkpapier geburtstagskarte strumpfhose socken']
];
let DEPTS, DEFAULT, KEYS, PRICE;
function setStore(id) {
  DEPTS = id === 'rossmann' ? DROGERIE : MARKT;
  DEFAULT = DEPTS.map(d => d[0]);
  KEYS = DEPTS.flatMap(([dept,,w]) => w.split(' ').filter(Boolean).map(k => [k.replaceAll('+',' '), dept]));
  PRICE = { ...PRICES.aldi, ...PRICES[id] };   // PENNY: gleiche Richtwerte wie ALDI
  memoKey = undefined;
}
const norm = s => s.toLowerCase().replace(/\s+/g,' ').trim();
const core = s => norm(norm(s).replace(/^\d+([.,]\d+)?\s*(x|kg|g|ml|l|stk|stück|packungen|packung|pck|dosen|dose|flaschen|flasche|becher|bund|kisten|kiste)?\.?\s+/,'').replace(/\s*\(.*?\)/g,''));

// Deutsche Komposita: das hinterste Wort entscheidet (Apfelsaft = Getränk), sonst der längste Treffer
function classify(name, words = {}) {
  const n = core(name);
  if (words[n]) return words[n];
  if (/(^|\s)tk(\s|-|$)|tiefk|tiefgek/.test(n)) return 'tk';
  return keyOf(n)?.[1] ?? 'sonst';
}
function keyOf(n) {
  const t = n.split(/ mit | für | ohne | aus /)[0];
  let best = null;
  for (const e of KEYS) {
    const k = e[0], i = t.lastIndexOf(k);
    if (i < 0) continue;
    if (k.length <= 3 && !t.split(/[^a-zäöüßéèî]+/).includes(k)) continue;
    const end = i + k.length;
    if (!best || end > best[0] || (end === best[0] && k.length > best[1])) best = [end, k.length, e];
  }
  return best?.[2];
}
function parse(text) {
  const seen = new Set();
  return text.split(/\r?\n/).map(l => l.replace(/^\s*(?:[-*•◦–]\s*)?(?:\[[ xX]?\]\s*)?/,'').trim().slice(0,120))
    .filter(l => l && !seen.has(norm(l)) && seen.add(norm(l)));
}
// Gesprochenes in einzelne Artikel zerlegen: „zwei Milch, Brot und ein halbes Kilo Hack“
const ZAHL = { zwei:2, drei:3, vier:4, fünf:5, sechs:6, sieben:7, acht:8, neun:9, zehn:10, elf:11, zwölf:12 };
const EINHEIT = 'kg|g|gramm|kilo|l|liter|ml|packung(?:en)?|päckchen|dosen?|flaschen?|becher|bund|kisten?|gl[aä]s(?:er)?|tüten?|beutel|tafeln?|netz|stück';
function spoken(text) {
  const known = new Set(KEYS.map(k => k[0])), out = [], isKnown = w => known.has(w?.toLowerCase());
  const t = text.replace(/(?<!\d)[,.;!?]|[,.;!?](?!\d)/g,'\n').replace(/\s+(?:und|sowie|dann|außerdem|komma)(?=\s)/gi,'\n');
  for (let part of t.split('\n')) {
    let old; part = part.trim();
    do { old = part; part = part
      .replace(/^(?:und|dann|bitte|noch|auch|außerdem|komma|(?:ich|wir) (?:brauchen?|möchten?|wollen?|will|kaufen?)|setze?|schreibe?|packe?|füge)(?:\s+|$)/i,'')
      .replace(/(?:^|\s+)(?:bitte|hinzu|hinzufügen|dazu|kaufen|(?:mit )?auf die (?:einkaufs)?liste(?: setzen| schreiben)?)$/i,'').trim();
    } while (part !== old);
    part = part.replace(/(^|\s)(?:ein(?:en?)? )?halbe[sn]? (?:kilo|kg)(?=\s)/gi,'$1500 g').replace(/(^|\s)(?:ein(?:en?)? )?halbe[rn]? liter(?=\s)/gi,'$1500 ml')
      .replace(/(^|\s)(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)(?=\s)/gi,(_,b,z) => b + ZAHL[z.toLowerCase()])
      .replace(new RegExp(`(^|\\s)ein(?:en?)? (?=(?:${EINHEIT})\\s)`,'gi'),'$11 ').replace(/(^|\s)(?:ein(?:en?)?|etwas)\s+/gi,'$1')
      .replace(/(\d) kilo(?=\s)/gi,'$1 kg');
    // iOS setzt oft keine Kommas: zwischen zwei bekannten Artikeln trennen („Milch Brot 2 Butter“)
    const w = part.split(/\s+/).filter(Boolean); let cur = [];
    w.forEach((x, i) => {
      const n = /^\d/.test(x) ? (new RegExp(`^(?:${EINHEIT})$`,'i').test(w[i+1]) ? w[i+2] : w[i+1]) : x;
      if (i && isKnown(w[i-1]) && isKnown(n)) { out.push(cur.join(' ')); cur = []; }
      cur.push(x);
    });
    out.push(cur.join(' '));
  }
  return parse(out.map(x => x && x[0].toUpperCase() + x.slice(1)).join('\n'));
}
// wins['a>b'] = wie oft a vor b besucht wurde; ältere Einkäufe verlieren an Gewicht
function learn(wins, visited) {
  const out = {};
  for (const [k,v] of Object.entries(wins)) if (v*.7 > .05) out[k] = v*.7;
  visited.forEach((a,i) => visited.slice(i+1).forEach(b => { const k = a+'>'+b; out[k] = (out[k]||0)+1; }));
  return out;
}
// Exakt die Reihenfolge mit den wenigsten Widersprüchen (dynamisch über Teilmengen, 2^12).
// Die Startreihenfolge entscheidet nur, wo noch nichts gelernt ist.
let memoKey, memoOrder;
function orderOf(wins = {}) {
  const key = JSON.stringify(wins);
  if (key === memoKey) return memoOrder;
  const n = DEFAULT.length, full = 1<<n;
  const bad = DEFAULT.map((a,i) => DEFAULT.map((b,j) => (wins[b+'>'+a]||0) + (j<i ? .001 : 0)));
  const cost = new Float64Array(full).fill(Infinity), last = new Int8Array(full); cost[0] = 0;
  for (let m=0; m<full; m++) for (let i=0; i<n; i++) if (!(m>>i&1)) {
    let c = cost[m];
    for (let j=0; j<n; j++) if (j!==i && !(m>>j&1)) c += bad[i][j];
    if (c < cost[m|1<<i] - 1e-9) { cost[m|1<<i] = c; last[m|1<<i] = i; }
  }
  const o = [];
  for (let m=full-1; m; m ^= 1<<last[m]) o.unshift(DEFAULT[last[m]]);
  memoKey = key;
  return memoOrder = o;
}
function tripOf(items) {
  const c = items.filter(i => i.at).sort((a,b) => a.at-b.at);
  return { visited: [...new Set(c.map(i => i.dept))].filter(d => d !== 'sonst'), ms: c.length ? c.at(-1).at - c[0].at : 0 };
}
// Angebotsnamen: Sorte nach dem Komma ignorieren (Froop, Erdbeere), Marken und Sonderfälle zuerst
const OFFER = [
  ['sonst',/gardenline|weco|casalux|home creation|crofton|novitesse|up2fashion/],
  ['tk',/piccolinis|pizza/],
  ['getraenke',/likör|vodka|asbach|aquavit|jim beam|pitú|passoa|xuxu|underberg|martini|colada/],
  ['kuehl',/froop|monte|babybel|bresso|brotaufstrich|quarkig|ayran|käse/],
  ['suesses',/lachgummi|saltletts|nachos|funny frisch|pretzels/],
  ['fleisch',/pulled pork|salame|braten/],['vorrat',/tacos/],['haushalt',/wc[ -]?frisch|fleckenspray|einmalhandschuhe/]
];
function offerDept(name, words = {}) {
  if (words[core(name)]) return words[core(name)];
  const head = norm(name).split(/,\s/)[0];
  if (DEPTS === DROGERIE) return classify(head, words);
  return OFFER.find(([,r]) => r.test(head))?.[0] ?? classify(head, words);
}

// Richtpreise je Stichwort in Euro, Stand 28.12.2026: meist Eigenmarken von aldi-sued.de;
// frisches Obst/Gemüse und wenige online nicht gelistete Artikel sind geschätzt
const PRICES = { aldi: {"paprikapulver": 0.99, "currypulver": 0.99, "kreuzkümmel": 0.99, "spätzle": 1.99, "salsiccia": 3.99, "chorizo": 2.49, "litschis": 1.49, "fruchtaufstrich": 1.29, "pops": 2.49, "pads": 2.39, "pasta": 0.79, "erbsen": 0.99, "thunfischfilets": 1.29, "pringles": 1.99, "apfel": 1.99, "äpfel": 1.99, "birne": 1.99, "orange": 1.99, "clementine": 1.99, "weintrauben": 1.99, "traube": 1.99, "nektarine": 1.99, "pfirsich": 1.99, "pflaumen": 1.99, "tomate": 1.99, "tomaten": 1.99, "kartoffel": 1.99, "kartoffeln": 1.99, "paprika": 1.99, "salat": 1.99, "obst": 1.99, "gemüse": 1.99, "aubergine": 1.99, "zucchini": 1.99, "lauch": 1.99, "porree": 1.99, "brokkoli": 1.99, "blumenkohl": 1.99, "pilze": 1.99, "champignons": 1.99, "kürbis": 1.99, "fenchel": 1.99, "melone": 1.99, "süßkartoffel": 1.99, "süßkartoffeln": 1.99, "rosenkohl": 1.99, "banane": 1.49, "mandarine": 1.49, "zitrone": 1.49, "knoblauch": 1.49, "zwiebel": 1.49, "zwiebeln": 1.49, "kohl": 1.49, "sellerie": 1.49, "ananas": 1.49, "ingwer": 1.49, "spinat": 1.49, "rucola": 1.49, "karotte": 1.49, "karotten": 1.49, "möhre": 1.49, "möhren": 1.49, "erdbeere": 2.49, "erdbeeren": 2.49, "himbeere": 2.49, "himbeeren": 2.49, "heidelbeeren": 2.49, "beeren": 2.49, "gurke": 0.79, "limette": 0.79, "radieschen": 0.79, "kiwi": 0.79, "petersilie": 0.79, "schnittlauch": 0.79, "mango": 0.99, "avocado": 0.99, "basilikum": 0.99, "kräuter": 0.99, "spargel": 3.99, "blumen": 3.99, "brot": 1.19, "baguette": 1.19, "fladenbrot": 1.19, "brötchen": 0.99, "toast": 0.99, "toastbrot": 0.99, "aufbackbrötchen": 0.99, "zwieback": 0.99, "semmel": 0.99, "semmeln": 0.99, "brezel": 0.39, "laugenstange": 0.39, "brezeln": 0.89, "croissant": 0.49, "croissants": 1.29, "knäckebrot": 1.29, "kuchen": 1.89, "wraps": 1.59, "tortillas": 1.59, "müsli": 1.69, "cornflakes": 1.29, "marmelade": 1.29, "konfitüre": 1.29, "haferflocken": 0.85, "honig": 2.49, "nutella": 3.99, "nusscreme": 1.7, "erdnussbutter": 1.7, "kaffee": 4.99, "kaffeebohnen": 7.99, "espresso": 3.79, "kaffeekapseln": 3.79, "kaffeepads": 2.39, "tee": 0.99, "schwarztee": 0.99, "grüntee": 0.99, "früchtetee": 0.99, "kräutertee": 1.19, "kakao": 2.49, "kaffeefilter": 0.95, "backpapier": 0.95, "nudeln": 0.59, "penne": 0.59, "fusilli": 0.59, "spaghetti": 0.59, "mehl": 0.59, "reis": 1.39, "milchreis": 0.39, "vanillezucker": 0.39, "zucker": 0.99, "gewürz": 0.99, "gewürze": 0.99, "lasagneplatten": 0.99, "puddingpulver": 0.99, "couscous": 0.99, "bulgur": 0.99, "bohnen": 0.99, "gemüsebrühe": 0.99, "brühe": 0.99, "grieß": 0.99, "dosentomaten": 0.99, "salz": 0.39, "pfeffer": 0.85, "mais": 0.85, "essig": 1.29, "sonnenblumenöl": 1.29, "thunfisch": 1.29, "linsen": 1.29, "rapsöl": 1.39, "öl": 1.39, "sauce": 1.39, "soße": 1.39, "sojasoße": 1.39, "olivenöl": 4.99, "tomatenmark": 0.89, "ketchup": 0.89, "passierte tomaten": 0.65, "gehackte tomaten": 0.65, "stückige tomaten": 0.65, "kichererbsen": 0.79, "speisestärke": 0.79, "senf": 0.79, "kidneybohnen": 0.69, "mayonnaise": 1.69, "mayo": 1.69, "pesto": 1.99, "suppe": 1.35, "backpulver": 0.45, "hefe": 0.49, "oliven": 1.19, "kokosmilch": 1.19, "konserven": 0.95, "paniermehl": 1.49, "semmelbrösel": 1.49, "gewürzgurken": 1.79, "apfelmus": 0.75, "schokolade": 1.29, "cracker": 1.29, "cashews": 1.29, "süßigkeiten": 1.29, "chips": 1.19, "kartoffelchips": 1.19, "flips": 0.79, "gummibärchen": 0.79, "bonbons": 0.79, "kekse": 1.39, "keks": 1.39, "waffeln": 1.39, "nüsse": 2.49, "cashewkerne": 2.49, "pralinen": 2.49, "erdnüsse": 0.69, "salzstangen": 0.69, "mandeln": 1.25, "studentenfutter": 1.69, "lebkuchen": 1.69, "riegel": 1.59, "müsliriegel": 1.59, "popcorn": 0.99, "rosinen": 0.99, "reiswaffeln": 0.99, "kaugummi": 1.55, "milch": 0.95, "hafermilch": 0.9, "butter": 0.99, "frischkäse": 0.99, "margarine": 0.79, "schmand": 0.79, "joghurt": 0.89, "jogurt": 0.89, "mozzarella": 0.89, "pudding": 0.89, "schlagsahne": 0.89, "sahne": 0.89, "crème fraîche": 0.89, "creme fraiche": 0.89, "quark": 0.69, "käse": 1.99, "kräuterbutter": 1.99, "feta": 1.59, "parmesan": 2.99, "gouda": 1.65, "saure sahne": 0.59, "skyr": 1.49, "tortellini": 1.49, "gnocchi": 1.49, "ei": 2.99, "eier": 2.99, "buttermilch": 0.89, "kefir": 0.89, "tofu": 2.29, "hummus": 0.79, "pizzateig": 0.99, "blätterteig": 0.99, "körniger frischkäse": 1.29, "reibekäse": 1.29, "kräuterquark": 1.29, "fleisch": 4.99, "hackfleisch": 4.99, "hack": 4.99, "hähnchen": 4.99, "hähnchenbrust": 4.99, "hähnchenbrustfilet": 4.99, "pute": 5.59, "putenbrust": 2.39, "steak": 5.99, "rind": 5.99, "schnitzel": 4.49, "schwein": 4.49, "kassler": 4.49, "gulasch": 7.79, "wurst": 1.29, "aufschnitt": 1.29, "leberwurst": 1.29, "würstchen": 1.99, "mett": 1.99, "bratwurst": 2.79, "fleischwurst": 2.79, "salami": 1.79, "schinken": 1.59, "speck": 1.59, "lachs": 3.99, "garnelen": 3.99, "fisch": 3.99, "räucherlachs": 4.29, "leberkäse": 3.79, "eis": 2.49, "eiscreme": 2.49, "speiseeis": 2.49, "pizza": 2.99, "tiefkühlpizza": 2.99, "fischstäbchen": 2.99, "pommes": 1.69, "kroketten": 1.69, "tiefkühlgemüse": 1.69, "rahmspinat": 0.89, "eiswürfel": 1.29, "rösti": 2.29, "wasser": 0.29, "mineralwasser": 0.29, "sprudel": 0.29, "saft": 1.29, "apfelsaft": 1.29, "orangensaft": 2.45, "schorle": 0.79, "apfelschorle": 0.79, "eistee": 0.79, "cola": 0.49, "limo": 0.49, "limonade": 0.49, "bier": 0.49, "radler": 0.49, "energy": 0.49, "wein": 2.49, "weißwein": 2.49, "rotwein": 2.49, "sirup": 2.49, "sekt": 2.75, "rum": 6.99, "wodka": 6.99, "gin": 6.99, "whisky": 7.99, "glühwein": 1.99, "shampoo": 1.35, "duschgel": 0.69, "seife": 0.65, "schwamm": 0.65, "schwämme": 0.65, "zahnpasta": 1.75, "zahnbürste": 0.99, "zahnbürsten": 0.99, "wattestäbchen": 0.99, "wattepads": 0.99, "deo": 0.75, "creme": 1.25, "handcreme": 1.25, "sonnencreme": 3.99, "rasierer": 3.99, "tampons": 2.75, "binden": 1.49, "windeln": 4.19, "feuchttücher": 0.95, "spülmittel": 0.95, "pflaster": 1.29, "babybrei": 1.29, "servietten": 1.29, "taschentücher": 0.85, "reiniger": 0.85, "putzmittel": 0.85, "mundspülung": 1.99, "kerzen": 1.99, "glühbirne": 1.99, "glühbirnen": 1.99, "haarspray": 1.15, "gefrierbeutel": 1.15, "müllbeutel": 1.15, "müllsäcke": 1.15, "toilettenpapier": 3.75, "klopapier": 3.75, "küchenrolle": 2.65, "küchenpapier": 2.65, "spülmaschinentabs": 6.49, "spültabs": 6.49, "waschmittel": 4.69, "weichspüler": 2.19, "alufolie": 2.89, "frischhaltefolie": 0.79, "batterien": 2.99, "katzenfutter": 0.35, "hundefutter": 0.79, "katzenstreu": 3.95, "entkalker": 1.49, "klarspüler": 1.49},
  // von Hand geschätzt (Eigenmarken-Niveau), Rossmann lässt keinen Abruf zu; Rest kommt aus aldi
  rossmann: {"make-up": 4.49, "makeup": 4.49, "foundation": 4.49, "concealer": 4.49, "puder": 4.49, "rouge": 4.49, "serum": 4.49, "mascara": 3.99, "wimperntusche": 3.99, "lidschatten": 3.99, "lippenstift": 3.99, "haarfarbe": 3.99, "rasierklingen": 3.99, "eyeliner": 2.49, "kajal": 2.49, "lipgloss": 2.49, "tagescreme": 2.49, "nachtcreme": 2.49, "gesichtscreme": 2.49, "augencreme": 2.49, "peeling": 2.49, "haaröl": 2.49, "nagelschere": 2.49, "nagellack": 1.99, "mizellenwasser": 1.99, "gesichtswasser": 1.99, "waschgel": 1.99, "reinigungsschaum": 1.99, "bodylotion": 1.99, "körperlotion": 1.99, "körpermilch": 1.99, "haarkur": 1.99, "nagellackentferner": 1.29, "lippenpflege": 1.29, "labello": 1.29, "abschminktücher": 1.29, "haarwachs": 1.29, "haargel": 1.29, "haarschaum": 1.29, "badezusatz": 1.29, "badeschaum": 1.29, "fußcreme": 1.29, "parfum": 14.99, "parfüm": 14.99, "duft": 14.99, "milchnahrung": 14.99, "pre-milch": 14.99, "folgemilch": 14.99, "proteinpulver": 14.99, "gesichtsmaske": 0.95, "tuchmaske": 0.95, "spülung": 0.95, "conditioner": 0.95, "duschbad": 0.95, "duschschaum": 0.95, "flüssigseife": 0.95, "handseife": 0.95, "zahncreme": 0.95, "trockenshampoo": 1.75, "raumduft": 1.75, "geschenkpapier": 1.75, "geburtstagskarte": 1.75, "nagelfeile": 1.75, "pinzette": 1.75, "kamm": 1.75, "haargummis": 1.75, "haarklammern": 1.75, "haarbürste": 3.49, "sonnenmilch": 3.49, "wachsstreifen": 3.49, "enthaarungscreme": 3.49, "aftershave": 3.49, "bürstenköpfe": 3.49, "aufsteckbürsten": 3.49, "wundschutzcreme": 3.49, "schnuller": 3.49, "duftkerze": 3.49, "deospray": 0.75, "deoroller": 0.75, "zahnseide": 1.49, "mundwasser": 1.49, "rasierschaum": 1.49, "rasiergel": 1.49, "slipeinlagen": 1.49, "babypuder": 1.49, "babyöl": 1.49, "wc-reiniger": 1.49, "badreiniger": 1.49, "glasreiniger": 1.49, "allzweckreiniger": 1.49, "putzlappen": 1.49, "spültücher": 1.49, "spülmaschinensalz": 1.49, "teelichter": 1.49, "interdentalbürsten": 2.95, "haftcreme": 2.95, "kondome": 2.95, "babyflasche": 2.95, "salbe": 2.95, "ohrstöpsel": 2.95, "verband": 2.95, "desinfektionsmittel": 2.95, "fleckenentferner": 2.95, "nussmus": 2.95, "kokosöl": 2.95, "menstruationstasse": 9.99, "fieberthermometer": 9.99, "inkontinenzeinlagen": 4.99, "pants": 4.99, "kontaktlinsenmittel": 4.99, "halstabletten": 4.99, "kopfschmerztabletten": 4.99, "hustensaft": 4.99, "bilderrahmen": 4.99, "quetschies": 0.99, "babygläschen": 0.99, "brei": 0.99, "kosmetiktücher": 0.99, "hustenbonbons": 0.99, "vitamine": 2.75, "vitamin": 2.75, "magnesium": 2.75, "zink": 2.75, "calcium": 2.75, "eisen": 2.75, "nasenspray": 2.75, "proteinriegel": 1.59, "strumpfhose": 2.99, "socken": 2.99, "fotos": 2.99}
};
setStore('aldi');
// "2x Milch" und "2 Milch" zählen doppelt; "6 Eier", "3 Bananen", "500 g Hack" sind eine Packung
function qty(name) {
  const p = norm(name).match(/\((\d{1,2}) (dosen|packungen|becher|flaschen|gläser)\)$/);  // Mengen aus Rezepten
  if (p) return +p[1];
  const m = norm(name).match(/^(\d{1,2})\s*(x\s*)?(?=[^\d\s.,])/);
  if (!m || (!m[2] && (/^\d+\s*(kg|g|ml|l|liter|er)(\s|$|-)/.test(norm(name)) || /(^|\s)eier/.test(norm(name)) || classify(name) === 'obst'))) return 1;
  return Math.max(1, +m[1]);
}
const estimate = name => PRICE[keyOf(core(name))?.[0]] ?? (classify(name) === 'tk' ? 1.99 : null);
// Reihenfolge: eigener Preis, Angebotspreis, Richtwert. v = null: unbekannt
function priceOf(i, own = {}, offerPrice = null) {
  const o = i.op ?? offerPrice, m = own[core(i.name)], e = m ?? o ?? estimate(i.name);
  return { v: e == null ? null : Math.round(e*qty(i.name)*100)/100, est: m == null && o == null };
}

// Ausgaben: list = [{store, date: 'JJJJ-MM-TT', sum}], leerer Filter = alle. In Cent gerechnet.
function spendTable(list, store = '', month = '') {
  const rows = list.filter(x => (!store || x.store === store) && (!month || x.date.startsWith(month)));
  return {
    rows: [...rows].sort((a,b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0),
    months: [...new Set(rows.map(x => x.date.slice(0,7)))].sort().reverse(),
    stores: Object.keys(STORES).filter(s => !store || s === store),
    sum: (s, m) => rows.reduce((c,x) => c + ((!s || x.store === s) && (!m || x.date.startsWith(m)) ? Math.round(x.sum*100) : 0), 0) / 100
  };
}

// Von Hand verschobene Reihenfolge: ids zuerst. Neue Artikel landen hinter ihrem Vorgänger der automatischen Reihenfolge, mit end = true am Schluss.
function arrange(auto, ids, end) {
  const pos = new Map(ids.map((p,i) => [p,i])), out = auto.filter(i => pos.has(i.p)).sort((a,b) => pos.get(a.p) - pos.get(b.p));
  if (!out.length) return auto;
  auto.forEach((i,k) => { if (!pos.has(i.p)) out.splice(end ? out.length : k ? out.indexOf(auto[k-1]) + 1 : 0, 0, i); });
  return out;
}

// Rezepte: Mengen lesen, umrechnen und in Artikelnamen wie "Mehl (500 g)" schreiben. g und ml sind die Grundeinheiten.
const UNIT = { g:'g', gramm:'g', kg:'kg', ml:'ml', l:'l', liter:'l', el:'EL', esslöffel:'EL', tl:'TL', teelöffel:'TL', stück:'', stk:'', st:'' };
const PLURAL = { Dose:'Dosen', Packung:'Packungen', Glas:'Gläser', Flasche:'Flaschen', Becher:'Becher', Bund:'Bund', Zehe:'Zehen', Stange:'Stangen', Scheibe:'Scheiben', Würfel:'Würfel', Prise:'Prisen', Tasse:'Tassen' };
for (const [s,p] of Object.entries(PLURAL)) UNIT[s.toLowerCase()] = UNIT[p.toLowerCase()] = s;
for (const p of ['pck','pkg','päckchen','pack']) UNIT[p] = 'Packung';
const FRAC = { '½':.5, '¼':.25, '¾':.75, '⅓':1/3, '⅔':2/3 };
// "1,5 kg Mehl" → {n: 1500, u: 'g', rest: 'Mehl'}; ohne Menge ist n null
function amount(s) {
  s = s.trim().replace(/^(ca\.?|etwa|evtl\.?|etwas|n\. ?b\.)\s+/i,'');
  const m = s.match(/^(?:(\d+)\s*\/\s*(\d+)|(\d+(?:[.,]\d+)?)?\s*([½¼¾⅓⅔])?)(?:\s*[-–]\s*(\d+(?:[.,]\d+)?))?\s*/), num = x => +x.replace(',','.');
  if (!m[0].trim() || !/[\d½¼¾⅓⅔]/.test(m[0])) return { n: null, u: '', rest: s };
  let n = m[5] ? num(m[5]) : m[1] ? m[1]/(+m[2]||1) : (m[3] ? num(m[3]) : 0) + (FRAC[m[4]] || 0), rest = s.slice(m[0].length);
  const t = rest.match(/^\S+/)?.[0] ?? '', u = UNIT[t.toLowerCase().replace(/(\/\w+|\(\w+\)|\.)$/,'')];
  if (u !== undefined) rest = rest.slice(t.length).trim();
  return u === 'kg' ? { n: n*1000, u: 'g', rest } : u === 'l' ? { n: n*1000, u: 'ml', rest } : { n, u: u ?? '', rest };
}
// Zum Einkaufen: Stück und Packungen immer aufrunden
function amountText(n, u) {
  if (n == null) return '';
  const de = x => String(Math.round(x*100)/100).replace('.',',');
  if (u === 'g' || u === 'ml') { n = n >= 50 ? Math.round(n/5)*5 : Math.max(1, Math.round(n)); return n >= 1000 ? de(n/1000) + (u === 'g' ? ' kg' : ' l') : n + ' ' + u; }
  if (u === 'EL' || u === 'TL') return de(Math.max(.5, Math.round(n*2)/2)) + ' ' + u;
  n = Math.max(1, Math.ceil(n - .05)); return u ? n + ' ' + (n > 1 ? PLURAL[u] : u) : String(n);
}
// Ohne Aufrunden, für das Bearbeiten
function exactText(n, u) {
  if (n == null) return '';
  const big = (u === 'g' || u === 'ml') && n >= 1000 && n % 10 === 0, x = String(Math.round((big ? n/1000 : n)*100)/100).replace('.',',');
  return (x + ' ' + (big ? (u === 'g' ? 'kg' : 'l') : u && n > 1 ? PLURAL[u] ?? u : u)).trim();
}
const HOME = /^(salz|pfeffer|salz (und|&|\+) pfeffer|(oliven|raps|sonnenblumen)?öl|wasser|paprikapulver)$/i;
function ingredients(text) {
  const out = []; let held = '';
  for (const line of text.split(/[\n|]/)) {
    const s = (held + ' ' + line.replace(/^\s*[-*•◦]\s*/,'')).trim(); held = '';
    if (!s || /:$/.test(s)) continue;
    const a = amount(s); if (!a.rest) { held = s; continue; }   // Menge und Zutat in getrennten Zeilen
    const name = a.rest.replace(/(\p{L})\(([a-zäöü]{1,3})\)/gu,'$1$2').replace(/\s*\(.*?\)/g,'').split(',')[0].replace(/[()]/g,'').trim().slice(0,80);
    if (name) out.push({ n: a.n, u: a.u, name: name[0].toUpperCase() + name.slice(1), home: HOME.test(name) });
  }
  return out.slice(0,60);
}
// Menge zu einem vorhandenen Artikel zählen; was sich nicht rechnen lässt, bleibt unverändert
function addAmount(name, n, u) {
  if (n == null) return name;
  const m = name.match(/^(.*?)\s*\(([^()]*)\)$/);
  if (!m) return /^\d/.test(name) ? name : `${name} (${amountText(n,u)})`;
  const parts = m[2].split(' + ').map(amount); if (parts.some(p => p.n == null || p.rest)) return name;
  const same = parts.find(p => p.u === u); if (same) same.n += n; else parts.push({ n, u });
  return `${m[1]} (${parts.map(p => amountText(p.n,p.u)).join(' + ')})`;
}
