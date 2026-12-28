// Ersetzt die Claude-Datenbank: lokal im Browser oder gemeinsam über eine eigene Firebase Realtime Database (REST).
{
const LS={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const OKCONF=/^[a-z0-9-]+(\.[a-z0-9-]+)*\.(firebaseio\.com|firebasedatabase\.app)~[A-Za-z0-9_-]{20,64}$/;
const root=c=>{const[h,k]=c.split('~');return `https://${h}/lists/${k}`};
const subs=[];let T=LS.get('ek-tree')||{},conf=LS.get('ek-conf'),ready=false,es;
if(!OKCONF.test(conf||''))conf=null;
const emit=()=>{for(const[c,f]of subs)if(c!=='offers')f({docs:Object.keys(T).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.slice(c.length+1),data:()=>T[k]})),metadata:{fromCache:false}})};
// Dokumente als JSON-Text speichern: Firebase verbietet . # $ [ ] / in Schlüsseln und verwirft null
const send=async(c,k,v)=>{const r=await fetch(`${root(c)}/${k}.json`,v===null?{method:'DELETE'}:{method:'PUT',body:JSON.stringify(JSON.stringify(v))});if(!r.ok)throw Error('HTTP '+r.status)};
function apply(path,data){
  const p=path.split('/').filter(Boolean),put=(k,v)=>{if(v==null)delete T[k];else try{T[k]=JSON.parse(v)}catch{}};
  if(!p.length)T={};else if(p.length===1)for(const k in T)if(k.startsWith(p[0]+'/'))delete T[k];
  if(p.length===2)put(p.join('/'),data);
  else for(const[a,b]of Object.entries(p.length?{[p[0]]:data||{}}:data||{}))for(const[i,v]of Object.entries(b||{}))put(a+'/'+i,v);
}
function listen(){
  es?.close();es=new EventSource(root(conf)+'.json');
  es.addEventListener('put',e=>{const m=JSON.parse(e.data);apply(m.path,m.data);ready=true;emit()});
  es.addEventListener('patch',e=>{const m=JSON.parse(e.data);for(const[k,v]of Object.entries(m.data||{}))apply(m.path+'/'+k,v);emit()});
  es.onerror=()=>subs.forEach(([,,err])=>err?.());
}
const setT=(k,v)=>{const n={...T};if(v===null)delete n[k];else n[k]=v;if(!conf)LS.set('ek-tree',n);T=n;emit()};
const db={
  doc:k=>({set:async v=>{if(conf)await send(conf,k,v);setT(k,v)},delete:async()=>{if(conf)await send(conf,k,null);setT(k,null)}}),
  collection:c=>({onSnapshot(f,err){
    if(c==='offers'){const s=l=>f({docs:l.map(o=>({data:()=>o})),metadata:{}});s(OFFERS);
      fetch('angebote.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(s).catch(()=>{});return}
    subs.push([c,f,err]);if(!conf||ready)emit()}})
};
window.claude={use:async n=>n==='db'?db:null};
// Beitritt und Wechsel: erst hochladen, dann umschalten, damit nichts verloren geht
async function move(c,keep){
  const all={...T};for(const[k,v]of Object.entries(LS.get('ek-pend')||{}))if(v===null)delete all[k];else all[k]=v;
  for(const k in all)if(keep(k,all[k]))await send(c,k,all[k]);
  LS.set('ek-conf',c);LS.set('ek-pend',{});LS.set('ek-base',{});localStorage.removeItem('ek-tree');
}
const linked=location.hash.slice(1).split('~').slice(1).join('~');
window.webReady=(async()=>{
  if(linked&&linked!==conf&&OKCONF.test(linked)){
    const mine=Object.keys(T).some(k=>/^(items|spend|eigene|rezepte|fav)\//.test(k))||conf;
    if(!mine||confirm(conf?'Zu dieser anderen gemeinsamen Liste wechseln?':'Der gemeinsamen Liste beitreten? Deine Listen, Rezepte und Ausgaben kommen mit dazu.'))
      try{await move(linked,(k,v)=>!conf&&!v.weg&&/^(items|spend|eigene|rezepte|fav)\//.test(k));conf=linked;T={}}catch{alert('Beitreten hat nicht geklappt. Internet prüfen und Link erneut öffnen.')}
  }
  if(conf){listen();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&es.readyState===2)listen()})}
  // Verknüpfung in der Adresse halten: iOS übernimmt sie so in das Home-Bildschirm-Symbol
  for(const a of document.querySelectorAll('nav a')){const v=a.hash.slice(1).split('~')[0];a.hash=v+(conf?'~'+conf:'')}
  history.replaceState(null,'','#'+(location.hash.slice(1).split('~')[0]||'liste')+(conf?'~'+conf:''));
  const $=i=>document.getElementById(i),msg=t=>$('shmsg').textContent=t;
  $('shoff').hidden=!!conf;$('shon').hidden=$('shend').hidden=!conf;
  const menu=$('menu');menu.onclick=e=>{if(e.target.closest('button'))menu.open=false};
  document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstChild.focus()}});
  $('shopen').onclick=()=>{msg('');$('share').showModal()};$('shx').onclick=()=>$('share').close();
  const hilfe=auf=>{for(const d of $('help').querySelectorAll('details'))d.open=auf===d.id;$('hpcopy').textContent='Code kopieren';$('help').showModal()};
  $('mhelp').onclick=()=>hilfe();$('hpx').onclick=()=>$('help').close();
  $('shhelp').onclick=()=>{$('share').close();hilfe('hpfb')};
  $('hpgo').onclick=()=>{$('help').close();msg(conf?'Du bist schon verbunden. Du kannst die Liste direkt teilen.':'');$('share').showModal();if(!conf)$('shurl').focus()};
  $('hpcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('hprules').textContent);$('hpcopy').textContent='Kopiert ✓'}catch{getSelection().selectAllChildren($('hprules'));$('hpcopy').textContent='Markiert, jetzt „Kopieren“ tippen'}};
  try{if(sessionStorage.getItem('ek-share')){sessionStorage.removeItem('ek-share');$('share').showModal();msg('Verbunden. Jetzt kannst du die Liste teilen.')}}catch{}
  $('shgo').onclick=async()=>{
    const h=$('shurl').value.trim().toLowerCase().replace(/^https:\/\//,'').replace(/\/.*$/,'');
    const c=h+'~'+btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g,'-').replace(/\//g,'_');
    if(!OKCONF.test(c))return msg('Das ist keine Firebase-Datenbank-Adresse. Sie endet auf firebasedatabase.app oder firebaseio.com.');
    msg('Verbinde …');
    try{await send(c,'state/ping',{t:Date.now()});await move(c,()=>true)}catch{return msg('Keine Verbindung. Adresse und Datenbank-Regeln prüfen.')}
    try{sessionStorage.setItem('ek-share','1')}catch{}location.hash='liste~'+c;location.reload()};
  const teile=async(title,hash)=>{const url=location.href.split('#')[0]+hash;
    try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);msg('Link kopiert.')}}catch(e){if(e.name!=='AbortError')msg(url)}};
  $('shlink').onclick=()=>teile('Gemeinsame Einkaufsliste','#liste~'+conf);
  $('shapp').onclick=()=>teile('Einkaufsliste','');
  $('shend').onclick=()=>{if(!ready)return msg('Erst verbinden lassen, sonst fehlen Artikel.');if(!confirm('Verknüpfung auf diesem Gerät lösen? Eine Kopie der Liste bleibt hier.'))return;
    LS.set('ek-tree',T);localStorage.removeItem('ek-conf');LS.set('ek-base',{});location.hash='liste';location.reload()};
  if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
}
