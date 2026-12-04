/* Correção editorial 03: disponibilidade diária da arbitragem.
   Mantém partidas, datas, placares, gols e cartões; altera apenas designações conflitantes. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS,D=window.VIRTUDE_DISCIPLINA;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
const division=m=>m.division||(m.lineups?.[m.home]?.length?'W':'A');
const year=m=>Number(m.date.slice(0,4));
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const byDay=new Map(),profiles=new Map(),changes=[];
function group(map,k,v){if(!map.has(k))map.set(k,[]);map.get(k).push(v);}
function profile(name){if(!profiles.has(name))profiles.set(name,{first:Infinity,last:-Infinity,years:new Map(),divisions:new Set()});return profiles.get(name);}
for(const m of all){
 group(byDay,m.date,m);
 if(!m.referee)continue;
 const p=profile(m.referee),y=year(m);
 p.first=Math.min(p.first,y);p.last=Math.max(p.last,y);p.divisions.add(division(m));
 if(!p.years.has(y))p.years.set(y,new Map());
 const counts=p.years.get(y),div=division(m);counts.set(div,(counts.get(div)||0)+1);
}
const priority=m=>m.phase==='Final'?0:/semifinal|quartas|oitavas/i.test(m.phase||'')?1:m.incidents?.length?2:3;
const ordered=[...profiles.keys()].sort(cmp),names=new Set(ordered);
let reserve=0;
for(const [date,ms] of [...byDay].sort((a,b)=>cmp(a[0],b[0]))){
 const used=new Set(),pending=[];
 // Reserve all uncontested original appointments before choosing replacements.
 for(const m of ms.slice().sort((a,b)=>priority(a)-priority(b)||cmp(division(a),division(b))||cmp(a.home,b.home)||cmp(a.away,b.away))){
  if(m.referee&&!used.has(m.referee)){used.add(m.referee);continue;}
  pending.push(m);
 }
 for(const m of pending){
  const y=year(m),div=division(m),old=m.referee;
  const candidates=ordered.filter(n=>!used.has(n)&&profiles.get(n).years.get(y)?.has(div));
  // Prefer proven same-season/same-competition referees; if none are
  // available, use a new reserve rather than assigning an inactive official.
  candidates.sort((a,b)=>(profiles.get(b).years.get(y).get(div)-profiles.get(a).years.get(y).get(div))||cmp(a,b));
  let name=candidates[0];
  if(!name){do{name='Árbitro reserva '+y+'-'+String(++reserve).padStart(3,'0');}while(names.has(name));names.add(name);ordered.push(name);const p=profile(name);p.first=p.last=y;p.divisions.add(div);p.years.set(y,new Map([[div,1]]));}
  m.referee=name;used.add(name);
  changes.push({date,division:div,home:m.home,away:m.away,phase:m.phase,from:old||null,to:name});
 }
}
// Keep discipline aggregates synchronized with the corrected match records.
const summary={};
function bucket(name,key){const a=summary[name]||(summary[name]={});return a[key]||(a[key]={j:0,y:0,r:0,s:0});}
const checks=new Map();
for(const m of all){
 const k=m.date+'|'+m.referee;if(checks.has(k))throw Error('Árbitro duplicado: '+k);checks.set(k,true);
 const t=bucket(m.referee,year(m)+'|'+division(m));t.j++;
 for(const c of m.cards||[]){if(c.type==='Y')t.y++;if(c.type==='YR'){t.y++;t.r++;t.s++;}if(c.type==='R')t.r++;}
}
if(D)D.referee=summary;
X.refereeCorrections={stage:3,rule:'Uma partida por árbitro por data; prioridade às finais e partidas históricas; substitutos com registros na mesma temporada e competição.',changes,newReserves:reserve};
console.log('Correção 03: '+changes.length+' designações corrigidas; '+reserve+' reservas criados.');
})();
