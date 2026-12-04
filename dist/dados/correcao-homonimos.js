/* Correção editorial 06: homônimos e nomes esportivos.
   IDs e nomes civis são imutáveis. Casos de trajetória sobreposta no mesmo clube
   permanecem pendentes; não se presume que sejam a mesma pessoa. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,P=window.VIRTUDE_JOGADORES,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const clubs=new Map(d.clubs.map(c=>[c.key,c])),byId=new Map(P.map(p=>[p.id,p])),groups=new Map(),used=new Map(),changes=[],review=[];
function add(map,key,p){if(!map.has(key))map.set(key,new Set());map.get(key).add(p.id);}
for(const p of P){if(p.civilName){const k=norm(p.civilName);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p);}add(used,norm(p.name),p);}
const overlaps=(a,b)=>a.career.some(x=>b.career.some(y=>x.club===y.club&&Math.max(x.start,y.start)<=Math.min(x.end,y.end)));
const original=new Map(P.map(p=>[p.id,p.name]));
function available(n,p){return !used.has(norm(n))||[...used.get(norm(n))].every(id=>id===p.id);}
function rename(p,n){const old=p.name;if(old===n)return;used.get(norm(old))?.delete(p.id);add(used,norm(n),p);p.name=n;p.sportName=n;changes.push({id:p.id,civilName:p.civilName,from:old,to:n,club:p.career[0]?.club,debut:p.debut});}
for(const [key,ps] of [...groups].sort((a,b)=>cmp(a[0],b[0]))){
 if(ps.length<2)continue;
 ps.sort((a,b)=>Number(!!a.archiveReconstructed||!!a.internationalArchive)-Number(!!b.archiveReconstructed||!!b.internationalArchive)||(a.debut??9999)-(b.debut??9999)||cmp(a.id,b.id));
 const uncertain=[];
 for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)if(overlaps(ps[i],ps[j]))uncertain.push([ps[i].id,ps[j].id]);
 const labels=new Set();
 for(let i=0;i<ps.length;i++){
  const p=ps[i],base=p.name,club=clubs.get(p.career[0]?.club),city=club?.city,nat=p.nationality,year=p.debut??p.career[0]?.start;
  // Retain existing distinct sports names, especially historical names.
  if(!labels.has(norm(base))){labels.add(norm(base));continue;}
  const civil=p.civilName,short=civil.split(/\s+/)[0],last=civil.split(/\s+/).at(-1),stem=base===short&&short!==last?short:base;
  const options=[city&&stem+' de '+city,nat&&stem+' de '+nat,club&&stem+' ('+club.name+')',city&&short+' '+last+' de '+city,stem+' '+year].filter(Boolean);
  let n=options.find(n=>!labels.has(norm(n))&&available(n,p));
  if(!n){let j=2;do{n=stem+' '+year+' ('+j+++')';}while(labels.has(norm(n))||!available(n,p));}
  rename(p,n);labels.add(norm(n));
 }
 review.push({civilName:ps[0].civilName,status:uncertain.length?'pending_identity_review':'distinct_archive_trajectories',uncertainPairs:uncertain,players:ps.map(p=>({id:p.id,name:p.name,civilName:p.civilName,nationality:p.nationality,debut:p.debut,retired:p.retired,career:p.career}))});
}
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
for(const m of all)for(const event of [...(m.goals||[]),...(m.cards||[])]){const p=byId.get(event.playerId);if(p)event.player=p.name;}
const rosterIndex=new Map();
for(const p of P)for(const c of p.career)for(let y=c.start;y<=c.end;y++)for(const n of new Set([original.get(p.id),p.civilName].filter(Boolean)))add(rosterIndex,c.club+'|'+y+'|'+norm(n),p);
let rosterUpdates=0;
for(const e of E)for(const [club,arr] of Object.entries(e.players||{}))if(Array.isArray(arr))e.players[club]=arr.map(n=>{if(typeof n!=='string')return n;const ids=rosterIndex.get(club+'|'+e.year+'|'+norm(n));if(ids?.size!==1)return n;const p=byId.get([...ids][0]);if(original.get(p.id)!==p.name){rosterUpdates++;return p.name;}return n;});
X.homonymReview={stage:6,rule:'Nomes civis preservados; nomes esportivos distintos dentro de cada grupo. Sobreposição no mesmo clube e ano exige revisão de identidade; IDs nunca são fundidos.',groups:review,changes,rosterUpdates};
console.log('Correção 06: '+review.length+' grupos; '+changes.length+' apelidos ajustados; '+review.filter(g=>g.uncertainPairs.length).length+' grupos pendentes.');
})();
