const assert=require('assert');
const f=require('fs').readFileSync(__dirname+'/logic.js','utf8');
const m=new Function(f+';return{classify,spoken,parse,learn,spendTable,arrange,amount,amountText,exactText,ingredients,addAmount,qty,setStore,KEYS:()=>KEYS,DEFAULT:()=>DEFAULT,orderOf,tripOf,qty,priceOf}')();
const c={'Apfelsaft':'getraenke','2x Milch':'kuehl','Hafermilch':'kuehl','Reis':'vorrat','Eis':'tk','6 Eier':'kuehl','Kartoffelchips':'suesses','Passierte Tomaten':'vorrat','Tomaten':'obst','500 g Hackfleisch':'fleisch','TK Erbsen':'tk','Eistee':'getraenke','Joghurt mit Erdbeeren':'kuehl','Erdnussbutter':'fruehstueck','Klopapier':'haushalt','Toilettenpapier 3-lagig':'haushalt','Sonnencreme':'drogerie','Olivenöl':'vorrat','Glühbirne':'haushalt','Bananen':'obst','Vollkornbrot':'brot','Katzenfutter':'haushalt','Kaffee':'fruehstueck','Crème fraîche':'kuehl','Buntstifte':'sonst'};
for(const[k,v]of Object.entries(c)){const g=m.classify(k);if(g!==v)console.log('FALSCH',k,g,'erwartet',v)}
assert.equal(m.classify('Buntstifte',{'buntstifte':'haushalt'}),'haushalt');
assert.deepEqual(m.parse('- Milch\n• Brot\n[ ] Eier\n\nmilch'),['Milch','Brot','Eier']);
assert.deepEqual(m.orderOf({}),m.DEFAULT());
const chk=(o,v)=>v.every((d,i)=>!i||o.indexOf(v[i-1])<o.indexOf(d));
let w={};
const v1=['getraenke','obst','kuehl','brot'];w=m.learn(w,v1);assert(chk(m.orderOf(w),v1));
const all=[...m.DEFAULT().slice(0,-1)].reverse();w=m.learn(m.learn(w,all),all);assert(chk(m.orderOf(w),all));
for(let n=0;n<300;n++){const r=m.DEFAULT().slice(0,-1).sort(()=>Math.random()-.5).slice(0,2+n%9);const o=m.orderOf(m.learn({},r));assert(chk(o,r),r+' / '+o);assert.equal(new Set(o).size,12)}
const P=(n,o,x)=>m.priceOf({name:n,...x},o);for(const [n,q] of [['2x Milch',2],['2 Milch',2],['6 Eier',1],['10er Eier',1],['500 g Hackfleisch',1],['3 Bananen',1],['Milch',1],['1,5 l Cola',1],['12 x Wasser',12],['1 kg Mehl',1],['2 L Milch',1]])assert.equal(m.qty(n),q,n);
assert.deepEqual(P('2x Milch'),{v:1.9,est:true});assert.deepEqual(P('Milch',{milch:1.2}),{v:1.2,est:false});assert.deepEqual(P('X Froop',{},{op:.39}),{v:.39,est:false});assert.equal(P('Buntstifte').v,null);
console.log('alle Tests ok');
m.setStore('rossmann');
for(const[k,v]of Object.entries({'Shampoo':'r-haar','Haargel':'r-haar','Zahnpasta':'r-zahn','Windeln':'r-baby','Handcreme':'r-dusche','Toilettenpapier':'r-papier','Vitamin C':'r-gesund','Kräutertee':'r-food','Deo':'r-dusche'}))if(m.classify(k)!==v)console.log('Rossmann',k,m.classify(k),'erwartet',v);
assert.equal(m.orderOf({})[0],'r-make');for(const s of['aldi','penny','rossmann']){m.setStore(s);for(const[k]of m.KEYS())assert(m.priceOf({name:k}).v>0,s+' ohne Preis: '+k)}
m.setStore('aldi');assert.equal(m.orderOf({})[0],'obst');
console.log('Läden ok');
const E=[['aldi','2026-12-01',.1],['aldi','2026-12-28',.2],['penny','2026-12-28',5],['aldi','2027-01-02',10]].map(([store,date,sum])=>({store,date,sum}));
let s=m.spendTable(E);assert.deepEqual(s.months,['2027-01','2026-12']);assert.equal(s.sum(),15.3);assert.equal(s.sum('aldi','2026-12'),.3);assert.equal(s.sum('','2026-12'),5.3);assert.equal(s.sum('rossmann'),0);
s=m.spendTable(E,'aldi','2026-12');assert.equal(s.sum(),.3);assert.equal(s.rows[0].date,'2026-12-28');assert.deepEqual(s.stores,['aldi']);
console.log('Ausgaben ok');
const A=s=>[...s].map(p=>({p})),W=(a,i,e)=>m.arrange(A(a),[...i],e).map(x=>x.p).join('');
assert.equal(W('abcd',''),'abcd');assert.equal(W('abcd','zy'),'abcd');assert.equal(W('abcd','dcba'),'dcba');assert.equal(W('abcd','dba'),'dbca');assert.equal(W('abcd','cb'),'acdb');assert.equal(W('abcd','ca',true),'cabd');
console.log('Verschieben ok');
const I=s=>m.ingredients(s).map(i=>[i.name,m.amountText(i.n,i.u)].join('|'));
assert.deepEqual(I('Für den Teig:\n1,5 kg Mehl\n500g Zucker\n½ TL Salz\n1 ½ l Milch\n2-3 Zwiebel(n), gewürfelt\n1 Dose/n Tomaten (stückig)\n2 Pck. Backpulver\n250 g\nButter\netwas Öl\n1/2 Bund Petersilie\n3 große Eier'),
 ['Mehl|1,5 kg','Zucker|500 g','Salz|0,5 TL','Milch|1,5 l','Zwiebeln|3','Tomaten|1 Dose','Backpulver|2 Packungen','Butter|250 g','Öl|','Petersilie|1 Bund','Große Eier|3']);
assert.deepEqual(m.ingredients('Salz|Öl|2 EL Olivenöl|Zucker').map(i=>i.home),[true,true,true,false]);
assert.equal(m.addAmount('Mehl (800 g)',400,'g'),'Mehl (1,2 kg)');assert.equal(m.addAmount('Mehl (1,2 kg)',400,'g'),'Mehl (1,6 kg)');assert.equal(m.addAmount('Milch',200,'ml'),'Milch (200 ml)');assert.equal(m.addAmount('2x Milch',200,'ml'),'2x Milch');assert.equal(m.addAmount('Tomaten (2)',250,'g'),'Tomaten (2 + 250 g)');assert.equal(m.addAmount('Milch (die gute)',1,''),'Milch (die gute)');
m.setStore('aldi');assert.equal(m.qty('Gehackte Tomaten (2 Dosen)'),2);assert.equal(m.qty('Zwiebeln (4)'),1);
const RZ=new Function(require('fs').readFileSync(__dirname+'/rezepte.js','utf8')+';return REZEPTE')();assert.equal(Object.keys(RZ).length,30);
for(const [n,s] of Object.entries(RZ)){const z=m.ingredients(s);assert.equal(z.length,s.split('|').length,n);for(const i of z){assert.notEqual(m.classify(i.name),'sonst',n+': '+i.name);assert(m.priceOf({name:i.name}).v!==null,n+': kein Preis für '+i.name)}}
for(const s of Object.values(RZ))for(const f of[1/4,3/4,1.5])for(const i of m.ingredients(s)){const x=i.n==null?null:i.n*f,y=m.amount(m.exactText(x,i.u));if(x!=null){assert.equal(y.u,i.u);assert.equal(m.amountText(y.n/f,y.u),m.amountText(i.n,i.u),i.name+f)}}
assert.equal(m.classify('Salsiccia'),'fleisch');
console.log('Rezepte ok');

const S=(t,...x)=>assert.deepEqual(m.spoken(t),x,t);
S('Milch, Brot und Eier.','Milch','Brot','Eier');S('Milch Brot Butter','Milch','Brot','Butter');S('Milch zwei Butter','Milch','2 Butter');
S('Ich brauche noch zwei Milch und eine Packung Nudeln bitte','2 Milch','1 Packung Nudeln');S('ein halbes Kilo Hackfleisch','500 g Hackfleisch');S('1,5 Liter Cola','1,5 Liter Cola');
S('Setze Milch und Käse auf die Einkaufsliste','Milch','Käse');S('gehackte Tomaten und passierte Tomaten','Gehackte Tomaten','Passierte Tomaten');S('drei Kilo Kartoffeln','3 kg Kartoffeln');
S('Butter Komma Mehl','Butter','Mehl');S('eine Gurke','Gurke');S('6 Eier milch Milch','6 Eier','Milch');S('und bitte');S('');S('Hundeleckerli weich','Hundeleckerli weich');S('Joghurt mit Erdbeeren','Joghurt mit Erdbeeren');
console.log('Sprache ok');
const ZB=new Function(require('fs').readFileSync(__dirname+'/rezepte.js','utf8')+';return ZUBEREITUNG')();assert.deepEqual(Object.keys(ZB),Object.keys(RZ));
for(const[n,z]of Object.entries(ZB)){const l=z.split('|');assert(l.length>=3&&l.length<=5&&l.every(x=>/^[A-ZÄÖÜ0-9].*[.]$/.test(x)&&x.length<230),n)}
console.log('Zubereitung ok');
