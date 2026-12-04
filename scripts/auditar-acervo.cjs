/* Auditoria somente leitura. Node.js 18+. Execute: node scripts/auditar-acervo.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'dist/dados');
function load(){
 if(process.argv.includes('--built')){
  const base=path.join(dir,'acervo'),manifest=JSON.parse(fs.readFileSync(path.join(base,'manifest.json'),'utf8'));
  const get=k=>JSON.parse(fs.readFileSync(path.join(base,manifest.files[k]),'utf8'));
  const years=manifest.years.map(y=>get('ano-'+y));
  return {...get('base'),...get('pessoas'),...get('mundo'),...get('instituicoes'),VIRTUDE_TEMPORADAS:years.map(x=>x.edition),VIRTUDE_REGIONAIS:years.flatMap(x=>x.regional)};
 }
 const src=fs.readFileSync(path.join(__dirname,'consolidar-acervo.cjs'),'utf8').match(/const sources=\[(.*?)\];/s);
 if(!src)throw Error('Lista de fontes não encontrada');
 const names=[...src[1].matchAll(/'([^']+)'/g)].map(x=>x[1]),window={},ctx=vm.createContext({window,console});
 for(const n of names)vm.runInContext(fs.readFileSync(path.join(dir,n+'.js'),'utf8'),ctx,{filename:n+'.js'});
 return window;
}
function audit(w){
 const d=w.VIRTUDE_CONTEMPORANEA,E=w.VIRTUDE_TEMPORADAS,R=w.VIRTUDE_REGIONAIS,P=w.VIRTUDE_JOGADORES,M=w.VIRTUDE_MUNDO,X=w.VIRTUDE_EXTRAS;
 const labels={CAL:'Calendário',CAR:'Carreiras',DIS:'Disciplina',CLA:'Classificações',MAT:'Mata-mata',ART:'Artilharia',IDE:'Identidade',TIT:'Títulos',EST:'Estádios',ARB:'Arbitragem',DEM:'Demografia'};
 const sections=Object.fromEntries(Object.entries(labels).map(([k,label])=>[k,{label,errors:0,warnings:0,examples:[],rules:{}}]));
 function flag(k,rule,detail,warning=false){const s=sections[k];s[warning?'warnings':'errors']++;s.rules[rule]=(s.rules[rule]||0)+1;if(s.examples.length<100)s.examples.push({rule,severity:warning?'warning':'error',...detail});}
 const clubs=new Map(d.clubs.map(c=>[c.key,c])),people=new Map(),countries=new Set(d.republics),cities=new Map(d.cities.map(c=>[c.name,c])),venues=new Map(),names=new Map();
 const group=(map,k,v)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(v);};
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const seteq=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
 const range=(p,k,y)=>p.career.some(c=>c.club===k&&c.start<=y&&c.end>=y);
 for(const c of d.clubs)group(venues,c.stadium.city+'|'+c.stadium.name,c.stadium);
 for(const p of P){
  if(people.has(p.id))flag('IDE','duplicate_id',{id:p.id});people.set(p.id,p);
  if(p.civilName)group(names,norm(p.civilName),p);
  for(const c of p.career){if(!clubs.has(c.club)||c.start>c.end||clubs.get(c.club)?.founded>c.start)flag('CAR','invalid_career',{id:p.id,career:c});}
  for(let i=0;i<p.career.length;i++)for(let j=i+1;j<p.career.length;j++){const a=p.career[i],b=p.career[j];if(a.club!==b.club&&Math.max(a.start,b.start)<=Math.min(a.end,b.end))flag('CAR','overlapping_career',{id:p.id,a,b},true);}
 }
 const homonyms={groups:0,distinguished:0,pending:0};
 for(const [name,ps] of names)if(ps.length>1){
  homonyms.groups++;
  const pairs=[];for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)if(ps[i].career.some(a=>ps[j].career.some(b=>a.club===b.club&&Math.max(a.start,b.start)<=Math.min(a.end,b.end))))pairs.push([ps[i].id,ps[j].id]);
  const sameLabel=new Set(ps.map(p=>norm(p.name))).size!==ps.length;
  if(pairs.length||sameLabel){homonyms.pending++;flag('IDE','homonym_review',{name,ids:ps.map(p=>p.id),players:ps.map(p=>({id:p.id,name:p.name,career:p.career})),uncertainPairs:pairs,sameLabel},true);}
  else homonyms.distinguished++;
 }
 const all=[],add=(ms,competition,edition,intl=false)=>ms.forEach(m=>all.push({m,competition,edition,intl}));
 for(const e of E){add(e.games,'A',e.year);add(e.secondGames,'B',e.year);add(e.knockout,'A',e.year);}
 for(const r of R)add(r.games,'R:'+r.republic,r.year);
 for(const c of M.cups)add(c.games,'W',c.year,true);
 for(const c of X.cups)add(c.games,'T',c.year);
 for(const c of X.serieC||[])add(c.games,'C',c.year);
 for(const c of X.nations)add(c.games,'N',c.year,true);
 add(X.friendlies,'F',null,true);
 const days=new Map(),refDays=new Map(),refYears=new Map(),venueDays=new Map(),playerDays=new Map(),scorers=new Map(),own=new Map();
 const desc=x=>({competition:x.competition,edition:x.edition,date:x.m.date,home:x.m.home,away:x.m.away,phase:x.m.phase,score:x.m.score});
 const checkPerson=(id,k,x,event)=>{const p=people.get(id),y=+x.m.date.slice(0,4),detail={...desc(x),id,team:k,event};
  if(!p){flag('IDE','unknown_player',detail);return;}
  if(x.intl){if(p.nationality!==k)flag('CAR','wrong_nationality',detail);if(!p.career.some(c=>c.start<=y&&c.end>=y))flag('CAR','inactive_international',detail);if(!x.m.lineups?.[k]?.includes(id))flag('CAR','not_in_lineup',detail);}
  else if(!range(p,k,y))flag('CAR','wrong_club_or_year',detail);
  if(p.debut!=null&&y<p.debut||p.retired!=null&&y>p.retired)flag('CAR','outside_debut_retirement',detail);
 };
 let goals=0,cards=0,ownGoals=0;
 for(const x of all){const m=x.m,b=desc(x),y=+m.date.slice(0,4),seen=new Set();
  const parsed=new Date(m.date+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(m.date)||!Number.isFinite(+parsed)||parsed.toISOString().slice(0,10)!==m.date)flag('CAL','invalid_date',b);
  if(m.home===m.away)flag('CAL','self_match',b);
  for(const k of [m.home,m.away]){group(days,m.date+'|'+k,x);if(x.intl?!countries.has(k):!clubs.has(k))flag('IDE','unknown_team',{...b,team:k});if(!x.intl&&clubs.get(k)?.founded>y)flag('CAL','before_club_foundation',{...b,team:k});}
  if(m.referee){group(refDays,m.date+'|'+m.referee,x);group(refYears,m.referee,y);}else flag('ARB','missing_referee',b);
  if(m.stadium&&m.city)group(venueDays,m.date+'|'+m.city+'|'+m.stadium,x);
  if(!Number.isFinite(m.attendance)||!Number.isFinite(m.capacity)||m.attendance<0||m.capacity<=0||m.attendance>m.capacity)flag('EST','invalid_attendance_capacity',{...b,attendance:m.attendance,capacity:m.capacity});
  const st=venues.get(m.city+'|'+m.stadium);if(!st)flag('EST','venue_not_in_club_catalog',{...b,city:m.city,stadium:m.stadium},true);
  else if(st.some(s=>Number.isFinite(s.inaugurated))&&st.every(s=>Number.isFinite(s.inaugurated)&&s.inaugurated>y))flag('EST','before_inauguration',b);
  const gs=m.goals||[],cs=m.cards||[];goals+=gs.length;cards+=cs.length;
  for(const [i,k] of [m.home,m.away].entries())if(gs.filter(g=>g.team===k).length!==m.score[i])flag('ART','score_goal_mismatch',{...b,team:k});
  for(const g of gs){const k=g.ownGoal?(g.scorerTeam||(g.team===m.home?m.away:m.home)):g.team;
   if(![m.home,m.away].includes(g.team)||![m.home,m.away].includes(k)||g.ownGoal&&g.team===k)flag('ART','invalid_goal_team',{...b,goal:g});
   checkPerson(g.playerId,k,x,'goal');seen.add(g.playerId);
   const bucket=g.ownGoal?own:scorers;if(g.ownGoal)ownGoals++;bucket.set(g.playerId,(bucket.get(g.playerId)||0)+1);
   for(const c of cs)if(c.playerId===g.playerId&&['R','YR'].includes(c.type)&&c.minute<g.minute)flag('DIS','goal_after_red',{...b,id:g.playerId,player:g.player,redMinute:c.minute,goalMinute:g.minute});
  }
  for(const c of cs){checkPerson(c.playerId,c.team,x,'card');seen.add(c.playerId);if(c.type==='YR'&&!cs.some(a=>a.playerId===c.playerId&&a.type==='Y'&&a.minute<c.minute))flag('DIS','second_yellow_without_first',{...b,card:c});}
  for(const [k,ids] of Object.entries(m.lineups||{})){if(new Set(ids).size!==ids.length)flag('IDE','duplicate_lineup_player',{...b,team:k});if(x.intl&&ids.length!==11)flag('CAR','incomplete_lineup',{...b,team:k,size:ids.length});for(const id of ids){checkPerson(id,k,x,'lineup');seen.add(id);}}
  for(const id of seen)if(id)group(playerDays,m.date+'|'+id,x);
 }
 function collisions(map,k,rule,warning=false){for(const [key,ms] of map)if(ms.length>1)flag(k,rule,{key,matches:ms.map(desc)},warning);}
 collisions(days,'CAL','team_same_day');collisions(playerDays,'CAL','player_same_day');collisions(refDays,'ARB','referee_same_day');for(const [key,ms] of venueDays)if(ms.length>1){
 const times=ms.map(x=>{const t=x.m.kickoff;if(typeof t!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))return NaN;const [h,m]=t.split(':').map(Number);return h*60+m;}).sort((a,b)=>a-b);
 const detail={key,matches:ms.map(x=>({...desc(x),kickoff:x.m.kickoff||null}))};
 if(times.some(t=>!Number.isFinite(t)))flag('EST','venue_same_day',detail,true);
 else if(times.some((t,i)=>t+240>1440||(i>0&&t-times[i-1]<240)))flag('EST','venue_time_overlap',detail);
}
 for(const [name,ys] of refYears){const first=Math.min(...ys),last=Math.max(...ys);if(last-first>30)flag('ARB','career_over_30_years',{name,first,last,span:last-first},true);}
 function table(teams,ms,w,nat=false){const t=new Map(teams.map(k=>[k,{team:k,j:0,p:0,v:0,e:0,d:0,gp:0,gc:0}]));for(const m of ms){const a=t.get(m.home),b=t.get(m.away);if(!a||!b){flag('CLA','team_outside_table',{home:m.home,away:m.away,date:m.date});continue;}const [h,v]=m.score;a.j++;b.j++;a.gp+=h;b.gc+=h;b.gp+=v;a.gc+=v;if(h>v){a.v++;b.d++;a.p+=w;}else if(v>h){b.v++;a.d++;b.p+=w;}else{a.e++;b.e++;a.p++;b.p++;}}return [...t.values()].sort((a,b)=>b.p-a.p||(nat?0:b.v-a.v)||(b.gp-b.gc)-(a.gp-a.gc)||b.gp-a.gp||a.team.localeCompare(b.team));}
 function compare(stored,calc,detail){if(!stored)return;const keys=['j','p','v','e','d','gp','gc'];if(stored.length!==calc.length||stored.some((a,i)=>(a.team||a.club)!==calc[i]?.team||keys.some(k=>a[k]!==calc[i]?.[k])))flag('CLA','stored_table_mismatch',detail);}
 function winner(m){if(!m)return null;const [a,b]=m.score;if(a!==b)return a>b?m.home:m.away;if(m.penalties&&m.penalties[0]!==m.penalties[1])return m.penalties[0]>m.penalties[1]?m.home:m.away;return null;}
 function final(ms,c,detail){const fs=ms.filter(m=>m.phase==='Final');if(fs.length!==1){flag('MAT','final_count',{...detail,count:fs.length});return;}const f=fs[0],win=winner(f);if(!win||win!==c.champion||![f.home,f.away].includes(c.runner)||c.runner===win)flag('TIT','final_vs_champion',{...detail,champion:c.champion,runner:c.runner,actual:win});}
 function ties(ms,detail){const groups=new Map(),out=[];for(const m of ms)if(m.tieId)group(groups,m.tieId,m);
 for(const [id,arr] of groups){const [a,b]=arr.slice().sort((a,b)=>a.leg-b.leg);if(arr.length!==2||a.leg!==1||b.leg!==2||a.home!==b.away||a.away!==b.home||a.date>=b.date){flag('MAT','invalid_two_legs',{...detail,id});continue;}const h=a.score[0]+b.score[1],v=a.score[1]+b.score[0],win=h>v?a.home:v>h?a.away:b.penalties?.[0]>b.penalties?.[1]?b.home:b.penalties?.[1]>b.penalties?.[0]?b.away:null;
 if(!win||a.qualified!==win||b.qualified!==win||!a.aggregate||a.aggregate[0]!==h||a.aggregate[1]!==v||!b.aggregate||b.aggregate[0]!==v||b.aggregate[1]!==h)flag('MAT','aggregate_or_qualified',{...detail,id,expected:[h,v],winner:win});out.push({phase:a.phase,winner:win,teams:[a.home,a.away],end:b.date});}return out;}
 for(const e of E){const detail={competition:'A',year:e.year},t=table(e.teams,e.games,e.winPoints),b=table(e.secondTeams,e.secondGames,e.winPoints),tr=e.transitions,sem=e.knockout.filter(m=>/semifinal/i.test(m.phase)),participants=[...new Set(sem.flatMap(m=>[m.home,m.away]))],expected=e.groups?e.groups.flatMap(g=>t.filter(a=>g.includes(a.team)).slice(0,2).map(a=>a.team)):t.slice(0,4).map(a=>a.team);
 if(!seteq(participants,expected))flag('CLA','semifinal_qualification',{...detail,participants,expected});
 if(tr.relegated.length&&!seteq(tr.relegated,t.slice(-tr.relegated.length).map(a=>a.team)))flag('CLA','relegation',{...detail,actual:tr.relegated});
 if(tr.promoted.length&&!seteq(tr.promoted,b.slice(0,tr.promoted.length).map(a=>a.team)))flag('CLA','promotion',{...detail,actual:tr.promoted});
 if(tr.regionalDown.length&&!seteq(tr.regionalDown,b.slice(-tr.regionalDown.length).map(a=>a.team)))flag('CLA','regional_relegation',{...detail,actual:tr.regionalDown});
 const canon=d.seasons.find(s=>s.year===e.year);if(canon)final(e.knockout,canon,detail);else flag('TIT','missing_canonical_season',detail);
 const f=e.knockout.find(m=>m.phase==='Final'),ts=ties(sem,detail);if(f&&(!seteq(ts.map(t=>t.winner),[f.home,f.away])||ts.some(t=>t.end>=f.date)))flag('MAT','semifinal_to_final',detail);
 const next=E.find(n=>n.year===e.year+1);if(next&&e.year>=1994){const a=e.teams.filter(k=>!tr.relegated.includes(k)).concat(tr.promoted);if(!seteq(a,next.teams))flag('CLA','next_season_A',{...detail,expected:a,actual:next.teams});const bb=e.secondTeams.filter(k=>!tr.promoted.includes(k)&&!tr.regionalDown.includes(k)).concat(tr.relegated,tr.regionalUp);if(!seteq(bb,next.secondTeams))flag('CLA','next_season_B',{...detail,expected:bb,actual:next.secondTeams});}
 }
 for(const r of R){if(!r.games.length)continue;const detail={competition:'R',year:r.year,republic:r.republic},t=table(r.teams,r.games,r.winPoints);compare(r.table,t,detail);if(r.champion!==t[0]?.team)flag('TIT','regional_champion',detail);if(r.promoted.length&&!r.promoted.every(k=>t.slice(0,r.promoted.length).some(a=>a.team===k)))flag('CLA','regional_promotion',detail);}
 for(const c of X.serieC||[]){
 const detail={competition:'C',year:c.year},e=E.find(e=>e.year===c.year),rs=R.filter(r=>r.year===c.year),last=rs.flatMap(r=>r.games).map(m=>m.date).sort().at(-1);
 if(!e||!seteq([...c.promoted,...c.admissions],e.transitions.regionalUp))flag('CLA','serie_c_historical_access',detail);
 if(c.admissions.some(k=>rs.some(r=>r.table.some(t=>t.club===k))))flag('CLA','serie_c_institutional_admission',detail);
 if(!c.games.length){if(c.promoted.length)flag('CLA','serie_c_missing_sporting_edition',detail);continue;}
 const expected=c.year<2002?8:16;
 if(c.teams.length!==expected||new Set(c.teams).size!==expected||!seteq(c.groups.flat(),c.teams)||c.groups.some(g=>g.length!==4)||c.games.length!==(expected===16?37:17))flag('CLA','serie_c_format',detail);
 if(c.teams.some(k=>!rs.some(r=>r.table.slice(0,2).some(t=>t.club===k))||e.teams.includes(k)||e.secondTeams.includes(k)))flag('CLA','serie_c_eligibility',detail);
 const tables=c.groups.map((g,i)=>table(g,c.games.filter(m=>m.phase==='Grupos'&&m.group===i),3));tables.forEach((t,i)=>compare(c.tables[i],t,{...detail,group:i}));
 const top=tables.flatMap(t=>t.slice(0,2).map(x=>x.team)),ts=ties(c.games,detail),q=ts.filter(t=>t.phase==='Quartas de final'),semi=ts.filter(t=>t.phase==='Semifinal'),f=c.games.find(m=>m.phase==='Final');
 if(!seteq(top,(q.length?q:semi).flatMap(t=>t.teams))||q.length&&!seteq(q.map(t=>t.winner),semi.flatMap(t=>t.teams))||!f||!seteq(semi.map(t=>t.winner),[f.home,f.away]))flag('MAT','serie_c_bracket',detail);
 final(c.games,c,detail);
 if(c.promoted.length===2&&!seteq(c.promoted,[c.champion,c.runner])||c.promoted.length===1&&c.champion!==c.promoted[0])flag('CLA','serie_c_promotion',detail);
 if(c.games.some(m=>m.date<=last||+m.date.slice(0,4)!==c.year)||c.dates.some((dt,i)=>i&&Date.parse(dt)-Date.parse(c.dates[i-1])<3*86400000))flag('CAL','serie_c_window',detail);
 if(c.ranking.reduce((s,r)=>s+r.slots,0)!==expected)flag('CLA','serie_c_slot_count',detail);
 }
 for(const c of X.nations){const detail={competition:'N',year:c.year},ms=c.games.filter(m=>m.phase!=='Final'),t=table(c.teams,ms,3,true);compare(c.table,t,detail);final(c.games,c,detail);const f=c.games.find(m=>m.phase==='Final');if(f&&(!seteq([f.home,f.away],t.slice(0,2).map(a=>a.team))||ms.some(m=>m.date>=f.date)))flag('MAT','nations_final_qualification_or_date',detail);if(t.some(a=>a.j!==2*(c.teams.length-1)))flag('CLA','nations_round_count',detail);}
 for(const c of X.cups){const detail={competition:'T',year:c.year},ts=ties(c.games,detail),f=c.games.find(m=>m.phase==='Final');final(c.games,c,detail);if(c.games.length!==2*c.teams.length-3)flag('MAT','cup_match_count',detail);
 for(const t of ts){const next=ts.filter(n=>n.teams.includes(t.winner)&&n.end>t.end);if(!next.length&&(!f||![f.home,f.away].includes(t.winner)||f.date<=t.end))flag('MAT','winner_not_advanced',{...detail,tie:t});const loser=t.teams.find(k=>k!==t.winner);if(ts.some(n=>n.end>t.end&&n.teams.includes(loser))||f&&f.date>t.end&&[f.home,f.away].includes(loser))flag('MAT','eliminated_team_returned',{...detail,loser,tie:t});}}
 for(const c of M.cups){const detail={competition:'W',year:c.year},tables=c.groups.map((g,i)=>table(g,c.games.filter(m=>m.phase==='Grupos'&&m.group===i),3,true));tables.forEach((t,i)=>compare(c.tables[i],t,{...detail,group:i}));const thirds=tables.map((t,i)=>{const team=t[2].team,last=t.at(-1).team;return table(c.groups[i],c.games.filter(m=>m.phase==='Grupos'&&m.group===i&&(m.home===team||m.away===team)&&!(t.length===5&&(m.home===last||m.away===last))),3,true).find(a=>a.team===team);}).sort((a,b)=>b.p-a.p||(b.gp-b.gc)-(a.gp-a.gc)||b.gp-a.gp||a.team.localeCompare(b.team));const qualified=tables.flatMap(t=>t.slice(0,2).map(a=>a.team)).concat(thirds.slice(0,2).map(a=>a.team)),q=c.games.filter(m=>m.phase==='Quartas de final'),s=c.games.filter(m=>m.phase==='Semifinal'),f=c.games.find(m=>m.phase==='Final');if(!seteq(qualified,c.qualified)||!seteq(qualified,q.flatMap(m=>[m.home,m.away])))flag('CLA','world_qualification',detail);if(!seteq(q.map(winner),s.flatMap(m=>[m.home,m.away]))||f&&!seteq(s.map(winner),[f.home,f.away]))flag('MAT','world_bracket',detail);final(c.games,c,detail);}
 const dem=w.VIRTUDE_DEMOGRAFIA?.stats||{};for(const c of d.cities){const rows=dem[c.name];if(!rows||!Number.isFinite(c.population)){flag('DEM','missing_population_or_preferences',{city:c.name});continue;}if(Math.abs(rows.reduce((s,r)=>s+r.percent,0)-100)>1e-6||rows.reduce((s,r)=>s+r.people,0)!==c.population||rows.some(r=>r.percent<0||r.people<0))flag('DEM','population_sum',{city:c.name});for(const r of rows)if(!clubs.has(r.club)&&!['Outros clubes','Sem clube'].includes(r.club))flag('DEM','unknown_supporter_club',{city:c.name,club:r.club});for(const k of d.clubs.filter(k=>k.city===c.name))if(k.stadium.capacity>c.population)flag('DEM','stadium_larger_than_city',{city:c.name,club:k.key,capacity:k.stadium.capacity,population:c.population},true);}
 return {period:[E[0].year,E.at(-1).year],totals:{matches:all.length,players:P.length,clubs:d.clubs.length,goals,cards,ownGoals,referees:refYears.size,errors:Object.values(sections).reduce((s,r)=>s+r.errors,0),warnings:Object.values(sections).reduce((s,r)=>s+r.warnings,0)},sections,homonyms,limitations:['Até 100 exemplos por seção; contagens completas de violações, não de partidas únicas.','Carreiras anuais; homônimos com rótulos iguais ou vínculos sobrepostos no mesmo clube, estádios sem horário definido, árbitros com carreira superior a 30 anos e capacidade superior à população são alertas para revisão.','Inaugurações só são verificáveis quando o catálogo fornece o ano. A agenda editorial de estádios exige quatro horas entre partidas e encerramento da reserva até meia-noite.','Títulos canônicos e finais são confrontados; o HTML dos verbetes e totais exibidos de artilharia não são auditados nesta versão. Gols contra são contados separadamente.','Não há escalações completas de clubes; presença efetiva em campo não pode ser inferida.']};
}
if(require.main===module){try{const report=audit(load()),out=process.argv.includes('--built')?path.join(dir,'auditoria.json'):path.join(root,'auditoria.json');fs.writeFileSync(out,JSON.stringify(report,null,2));console.log(JSON.stringify(report.totals));for(const [k,s] of Object.entries(report.sections))console.log(k,s.label,s.errors+' erros',s.warnings+' alertas',JSON.stringify(s.rules));console.log('Relatório: '+out);if(process.argv.includes('--strict')&&report.totals.errors)process.exitCode=1;}catch(e){console.error(e.stack);process.exitCode=1;}}
module.exports={audit};
