/* Série C: reconstrução editorial independente, posterior às correções do acervo.
   Não modifica partidas, identidades ou movimentações das outras competições. */
(()=>{
const D=window.VIRTUDE_CONTEMPORANEA,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,P=window.VIRTUDE_JOGADORES,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS,S=window.VIRTUDE_DISCIPLINA;
const C=new Map(D.clubs.map(c=>[c.key,c])),cities=new Map(D.cities.map(c=>[c.name,c]));
const league=k=>{const n=cities.get(C.get(k).city).republic;return D.league.regionalAffiliations?.[n]||n;};
const cmp=(a,b)=>a.localeCompare(b,'pt-BR'),shift=(s,n)=>new Date(Date.parse(s)+n*86400000).toISOString().slice(0,10);
let seed=62002054;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647;},int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[int(0,a.length-1)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const domestic=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),X.cups.flatMap(c=>c.games));
const international=M.cups.flatMap(c=>c.games).concat(X.nations.flatMap(c=>c.games),X.friendlies);
const domesticSet=new Set(domestic),reserved=new Set(international.map(m=>m.date));for(const c of M.cups)for(let i=1;i<=31;i++)reserved.add(c.year+'-07-'+String(i).padStart(2,'0'));
const busy=new Set(),peopleBusy=new Set(),refBusy=new Set(),venueBusy=new Set(),refYears=new Map(),rosters=new Map();
const vk=s=>s.city+'|'+s.name;
for(const p of P)for(const c of p.career)for(let y=c.start;y<=c.end;y++){const k=c.club+'|'+y;if(!rosters.has(k))rosters.set(k,[]);rosters.get(k).push(p);}
for(const m of [...domestic,...international]){
 for(const k of [m.home,m.away])busy.add(m.date+'|'+k);
 for(const g of [...(m.goals||[]),...(m.cards||[])])peopleBusy.add(m.date+'|'+g.playerId);
 for(const ids of Object.values(m.lineups||{}))for(const id of ids)peopleBusy.add(m.date+'|'+id);
 refBusy.add(m.date+'|'+m.referee);venueBusy.add(m.date+'|'+m.city+'|'+m.stadium);
 const y=+m.date.slice(0,4);if(!refYears.has(y))refYears.set(y,new Set());if(m.referee&&domesticSet.has(m))refYears.get(y).add(m.referee);
}
const editions=X.serieC,allLeagues=[...new Set(R.map(r=>r.republic))];
function coefficient(y){
 const weights={A:40,B:30,T:20,C:10},parts={A:E.filter(e=>e.year<y&&e.year>=y-5).flatMap(e=>e.games),B:E.filter(e=>e.year<y&&e.year>=y-5).flatMap(e=>e.secondGames),T:X.cups.filter(c=>c.year<y&&c.year>=y-5).flatMap(c=>c.games),C:editions.filter(c=>c.year<y&&c.year>=y-5).flatMap(c=>c.games)};
 const weight=Object.keys(parts).filter(k=>parts[k].length).reduce((s,k)=>s+weights[k],0);
 const rows=allLeagues.map(league=>({league,coefficient:0,components:{},slots:0}));
 for(const [div,ms] of Object.entries(parts)){if(!ms.length)continue;const clubStats=new Map();for(const m of ms)for(let i=0;i<2;i++){const k=i?m.away:m.home,t=clubStats.get(k)||[0,0];t[0]+=m.score[i]>m.score[1-i]?3:m.score[i]===m.score[1-i]?1:0;t[1]++;clubStats.set(k,t);}
 for(const r of rows){const v=[...clubStats].filter(([k])=>league(k)===r.league).map(([k,t])=>t[0]/(3*t[1]));const mean=v.length?v.reduce((a,b)=>a+b,0)/v.length:0;r.components[div]=mean;r.coefficient+=mean*weights[div]*100/weight;}}
 return rows.sort((a,b)=>b.coefficient-a.coefficient||cmp(a.league,b.league)).map((r,i)=>({...r,rank:i+1}));
}
function standings(teams,games){const t=new Map(teams.map(k=>[k,{team:k,j:0,p:0,v:0,e:0,d:0,gp:0,gc:0}]));for(const m of games){const a=t.get(m.home),b=t.get(m.away),[h,v]=m.score;a.j++;b.j++;a.gp+=h;b.gc+=h;b.gp+=v;a.gc+=v;if(h>v){a.v++;b.d++;a.p+=3;}else if(v>h){b.v++;a.d++;b.p+=3;}else{a.e++;b.e++;a.p++;b.p++;}}return [...t.values()].sort((a,b)=>b.p-a.p||b.v-a.v||(b.gp-b.gc)-(a.gp-a.gc)||b.gp-a.gp||cmp(a.team,b.team));}
function addStat(bucket,id,y,c){const a=bucket[id]||(bucket[id]={}),t=a[y+'|C']||(a[y+'|C']={j:0,y:0,r:0,s:0});if(!c)t.j++;else if(c.type==='Y')t.y++;else if(c.type==='R')t.r++;else if(c.type==='YR'){t.y++;t.r++;t.s++;}}
function game(home,away,dt,phase,score,neutral=false){
 const y=+dt.slice(0,4),valid=s=>!Number.isFinite(s.inaugurated)||s.inaugurated<=y;
 const candidates=neutral?[...C.values()].filter(c=>c.founded<=y&&c.key!==home&&c.key!==away&&valid(c.stadium)).map(c=>c.stadium).filter(s=>!venueBusy.has(dt+'|'+vk(s))):[C.get(home).stadium].filter(valid);
 const st=neutral?pick(candidates):candidates[0];if(!st||venueBusy.has(dt+'|'+vk(st)))throw Error('Série C: estádio indisponível '+dt+' '+home);
 const refs=[...(refYears.get(y)||[])].filter(n=>!refBusy.has(dt+'|'+n)).sort(cmp);if(!refs.length)throw Error('Série C: arbitragem indisponível '+dt);
 const referee=pick(refs),m={home,away,date:dt,year:y,phase,division:'C',score,city:st.city,stadium:st.name,capacity:st.capacity,attendance:Math.min(st.capacity,Math.round(st.capacity*(.35+rnd()*.5))),referee,kickoff:'16:00',goals:[],cards:[],penalties:null,extraTime:false,neutral};
 venueBusy.add(dt+'|'+vk(st));refBusy.add(dt+'|'+referee);addStat(S.referee,referee,y);S.matches++;
 const local=new Set();
 for(const [i,k] of [home,away].entries()){
  if(busy.has(dt+'|'+k))throw Error('Série C: conflito de clube '+dt+' '+k);busy.add(dt+'|'+k);addStat(S.club,k,y);
  const roster=(rosters.get(k+'|'+y)||[]).filter(p=>!peopleBusy.has(dt+'|'+p.id)&&!local.has(p.id)),attack=roster.filter(p=>!/goleiro/i.test(p.position));
  if(score[i]&&!attack.length)throw Error('Série C: sem autor elegível '+k+' '+y);
  for(let j=0;j<score[i];j++){const p=pick(attack);m.goals.push({team:k,playerId:p.id,player:p.name,minute:int(1,90)});local.add(p.id);}
  for(const p of shuffle(roster).slice(0,int(0,4))){const card={team:k,playerId:p.id,player:p.name,type:'Y',minute:int(5,85)};m.cards.push(card);local.add(p.id);addStat(S.club,k,y,card);addStat(S.player,p.id,y,card);addStat(S.referee,referee,y,card);S.yellow++;
   if(rnd()<.035){const last=Math.max(card.minute,...m.goals.filter(g=>g.playerId===p.id).map(g=>g.minute));const red={...card,type:'YR',minute:Math.min(90,last+1)};m.cards.push(red);addStat(S.club,k,y,red);addStat(S.player,p.id,y,red);addStat(S.referee,referee,y,red);S.yellow++;S.red++;S.secondYellow++;}}
 }
 for(const id of local)peopleBusy.add(dt+'|'+id);
 m.goals.sort((a,b)=>a.minute-b.minute);m.cards.sort((a,b)=>a.minute-b.minute);return m;
}
for(const e of E.filter(e=>e.year>=2045)){
 const y=e.year,rs=R.filter(r=>r.year===y),historic=e.transitions.regionalUp,ranking=coefficient(y);
 const institution=historic.filter(k=>!rs.some(r=>r.table.some(t=>t.club===k))),sport=historic.filter(k=>!institution.includes(k));
 const ed={year:y,name:y<2002?'Torneio de Acesso':'Série C da Liga de Virtude',format:y<2002?'Regime de transição':'16 clubes · quatro grupos · mata-mata',ranking,teams:[],groups:[],tables:[],games:[],promoted:[...sport],admissions:institution,exceptions:[],champion:null,runner:null};
 editions.push(ed);
 if(!sport.length)continue;
 const target=y<2002?8:16,selected=new Set(),byLeague=new Map(rs.map(r=>[r.republic,r]));
 function admit(k,reason){if(selected.has(k))return;selected.add(k);ranking.find(r=>r.league===league(k)).slots++;if(reason)ed.exceptions.push({club:k,league:league(k),reason});}
 // Champions first, in rank order during the transitional eight-team era.
 for(const r of ranking){const c=byLeague.get(r.league)?.champion;if(c&&selected.size<target)admit(c);}
 for(const k of sport)if(!selected.has(k)){
  // Reserve the historical berth transparently, removing the lowest-ranked
  // non-historical selection if the field is already full.
  if(selected.size===target){const drop=[...selected].reverse().find(t=>!sport.includes(t));selected.delete(drop);ranking.find(r=>r.league===league(drop)).slots--;ed.exceptions.push({club:drop,league:league(drop),reason:'Vaga redistribuída no regulamento histórico de transição'});}
  const l=ranking.find(r=>r.league===league(k));admit(k,l.rank>4?'Vaga extraordinária de compatibilização histórica':'Vaga histórica de vice-campeão');
 }
 for(const r of ranking){if(selected.size>=target)break;const t=byLeague.get(r.league)?.table||[];const v=t.slice(0,2).find(a=>!selected.has(a.club));if(v)admit(v.club);}
 if(selected.size!==target)throw Error('Série C: participantes insuficientes '+y+' '+selected.size);
 ed.teams=[...selected];const ng=target/4,groups=Array.from({length:ng},()=>[]);
 groups[0].push(sport[0]);if(sport.length>1)groups[ng/2].push(sport[1]);
 for(const k of shuffle(ed.teams.filter(k=>!sport.includes(k))))groups.slice().sort((a,b)=>a.length-b.length)[0].push(k);
 ed.groups=groups;
 const last=rs.flatMap(r=>r.games).map(m=>m.date).sort().at(-1)||y+'-08-31',dates=[];
 const nDates=target===16?8:6;
 // Prefer weekly spacing. All participating clubs and their home grounds
 // must be free, even if eliminated later. Block international dates.
 const grounds=ed.teams.map(k=>vk(C.get(k).stadium));
 for(const spacing of [7,5,3]){
  dates.length=0;
  for(let dt=shift(last,3);dt<=y+'-12-28'&&dates.length<nDates;dt=shift(dt,1)){
   if(reserved.has(dt)||dates.length&&dt<shift(dates.at(-1),spacing))continue;
   if(ed.teams.some(k=>[-2,-1,0,1,2].some(n=>busy.has(shift(dt,n)+'|'+k)))||grounds.some(k=>venueBusy.has(dt+'|'+k)))continue;
   dates.push(dt);
  }
  if(dates.length===nDates)break;
 }
 if(dates.length!==nDates)throw Error('Série C: calendário insuficiente '+y);
 ed.dates=dates;
 const rr=[[[0,3],[1,2]],[[0,2],[3,1]],[[0,1],[2,3]]];
 // Avoid two home clubs sharing a stadium in the same round by reversing
 // the pairing where possible, otherwise use an available neutral ground.
 function play(a,b,dt,phase,score,neutral=false){
  if(!neutral&&venueBusy.has(dt+'|'+vk(C.get(a).stadium)))neutral=true;
  const m=game(a,b,dt,phase,score,neutral);ed.games.push(m);return m;
 }
 for(let i=0;i<groups.length;i++)for(let r=0;r<3;r++)for(const [a,b] of rr[r]){
  const h=groups[i][a],v=groups[i][b],fav=sport.includes(h)?1:sport.includes(v)?-1:0;
  const score=fav===1?[int(1,3),0]:fav===-1?[0,int(1,3)]:[int(0,3),int(0,3)];
  const m=play(h,v,dates[r],'Grupos',score);m.group=i;m.round=r+1;
 }
 ed.tables=groups.map((g,i)=>standings(g,ed.games.filter(m=>m.group===i)));
 function knockout(a,b,index,phase){
  const w=sport.includes(a)?a:sport.includes(b)?b:pick([a,b]);
  const s1=w===a?[int(1,3),0]:[0,int(1,3)],options=[];
  for(let h=0;h<=3;h++)for(let v=0;v<=3;v++){const x=s1[0]+v,z=s1[1]+h;if(w===a?x>=z:z>=x)options.push([h,v]);}
  const s2=pick(options),m=play(a,b,dates[index],phase,s1),ret=play(b,a,dates[index+1],phase,s2),agg=[s1[0]+s2[1],s1[1]+s2[0]],id='C|'+y+'|'+phase+'|'+[a,b].sort().join('|');
  Object.assign(m,{leg:1,tieId:id,aggregate:agg,qualified:w});Object.assign(ret,{leg:2,tieId:id,aggregate:[agg[1],agg[0]],qualified:w});if(agg[0]===agg[1]){ret.penalties=w===b?[5,4]:[4,5];ret.extraTime=true;}return w;
 }
 let sem;
 if(ng===4){const t=ed.tables;sem=[knockout(t[0][0].team,t[1][1].team,3,'Quartas de final'),knockout(t[1][0].team,t[0][1].team,3,'Quartas de final'),knockout(t[2][0].team,t[3][1].team,3,'Quartas de final'),knockout(t[3][0].team,t[2][1].team,3,'Quartas de final')];}
 else sem=[ed.tables[0][0].team,ed.tables[1][1].team,ed.tables[1][0].team,ed.tables[0][1].team];
 const i=ng===4?5:3,a=knockout(sem[0],sem[1],i,'Semifinal'),b=knockout(sem[2],sem[3],i,'Semifinal');
 if(!sport.every(k=>[a,b].includes(k)))throw Error('Série C: acesso histórico divergente '+y);
 const winner=sport.length===1?sport[0]:pick([a,b]),runner=winner===a?b:a;
 play(a,b,dates.at(-1),'Final',winner===a?[int(1,3),0]:[0,int(1,3)],true);
 ed.champion=winner;ed.runner=runner;
 ed.games.sort((a,b)=>cmp(a.date,b.date));
 if(ed.games.length!==(target===16?37:17))throw Error('Série C: quantidade de jogos '+y);
}
X.serieC=editions;
console.log('Série C: '+editions.filter(e=>e.games.length).length+' edições esportivas, '+editions.reduce((s,e)=>s+e.games.length,0)+' partidas, '+editions.reduce((s,e)=>s+e.admissions.length,0)+' admissões institucionais.');
})();
