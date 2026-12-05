/* Population and supporter estimates for the 2054 contemporary snapshot.
   Retain the 2044 baseline separately. Deterministic editorial projections. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,old=window.VIRTUDE_DEMOGRAFIA;
if(!old||old.year!==2044)throw Error('Base demográfica de 2044 ausente');
const stats={},baseline={},growth={};
const emerging={'356 Milles FC':8,'Leopoldina FC':7,'Xeo Taoju FC':8,'Valada City':5,'Nobilith FC':5};
for(const c of d.cities){
 const previous=c.population;if(!Number.isFinite(previous))continue;
 const hash=[...c.name].reduce((a,x)=>(a*31+x.charCodeAt(0))>>>0,2054);
 // Moderate annual growth; slightly faster for smaller urban centers.
 const rate=(previous>=1000000?.005:previous>=300000?.008:.011)+(hash%7-3)*.001;
 c.population=Math.round(previous*Math.pow(1+rate,10));c.populationYear=2054;
 baseline[c.name]=previous;growth[c.name]=rate;
 const rows=(old.stats[c.name]||[]).map(x=>({club:x.club,percent:x.percent}));
 for(const [key,gain] of Object.entries(emerging)){
  if(d.clubs.find(k=>k.key===key)?.city!==c.name)continue;
  let target=rows.find(r=>r.club===key);if(!target){target={club:key,percent:0};rows.push(target);}
  const donors=rows.filter(r=>r!==target&&r.club!=='Sem clube');const pool=donors.reduce((s,r)=>s+r.percent,0),delta=Math.min(gain,pool*.2);
  if(pool>0){for(const r of donors)r.percent-=delta*r.percent/pool;target.percent+=delta;}
 }
 const total=rows.reduce((s,r)=>s+r.percent,0);if(!total)throw Error('Preferências ausentes '+c.name);
 const units=rows.map(r=>r.percent/total*1000),rounded=units.map(Math.floor);
 let rest=1000-rounded.reduce((a,b)=>a+b,0);const order=units.map((v,i)=>[i,v-rounded[i]]).sort((a,b)=>b[1]-a[1]);
 for(let i=0;i<rest;i++)rounded[order[i][0]]++;
 const exact=rounded.map(n=>c.population*n/1000),people=exact.map(Math.floor),rank=exact.map((v,i)=>[i,v-people[i]]).sort((a,b)=>b[1]-a[1]);
 rest=c.population-people.reduce((a,b)=>a+b,0);for(let i=0;i<rest;i++)people[rank[i][0]]++;
 stats[c.name]=rows.map((r,i)=>({club:r.club,percent:rounded[i]/10,people:people[i]})).sort((a,b)=>b.percent-a.percent);
 if(people.reduce((a,b)=>a+b,0)!==c.population||rounded.reduce((a,b)=>a+b,0)!==1000)throw Error('Demografia inconsistente '+c.name);
}
d.present=2054;window.VIRTUDE_DEMOGRAFIA={year:2054,stats,baseline2044:baseline,annualGrowth:growth,method:'Projeção ficcional de 2054 a partir das estimativas de 2044, com crescimento composto anual variável por porte urbano e cidade. Preferências clubísticas atualizadas editorialmente para refletir a ascensão das novas potências locais; percentuais e contingentes modelados, não pesquisas amostrais observadas. Inclui residentes sem clube.'};
})();