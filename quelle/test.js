const assert=require('assert');
const f=require('fs').readFileSync(__dirname+'/logic.js','utf8');
const m=new Function(f+';return{classify,parse,learn,spendTable,arrange,setStore,KEYS:()=>KEYS,DEFAULT:()=>DEFAULT,orderOf,tripOf,qty,priceOf}')();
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
