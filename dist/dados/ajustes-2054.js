/* New decade only: preserve previous archival corrections. */
(()=>{
const w=window,D=w.VIRTUDE_CONTEMPORANEA,E=w.VIRTUDE_TEMPORADAS,R=w.VIRTUDE_REGIONAIS,M=w.VIRTUDE_MUNDO,X=w.VIRTUDE_EXTRAS,S=w.VIRTUDE_DISCIPLINA,I=w.VIRTUDE_INSTITUICOES;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies).filter(m=>+m.date.slice(0,4)>=2045);
const shift=(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10),days=new Set(all.map(m=>m.date));
for(const c of X.nations.filter(c=>c.year>=2045)){const f=c.final;let dt=shift(f.date,1);while(days.has(dt))dt=shift(dt,1);f.date=dt;days.add(dt);}
const referees=Array.from({length:100},(_,i)=>['Adriano','Bernardo','César','Daniel','Eduardo','Fernando','Gustavo','Henrique','Ivan','Jorge'][i%10]+' '+['Aguiar','Barreto','Cordeiro','Dourado','Esteves','Figueiredo','Guedes','Lacerda','Menezes','Queirós'][Math.floor(i/10)]+' Neto');
const used=new Map(),venues=new Map();
for(const [n,rows] of Object.entries(S.referee)){for(const k of Object.keys(rows))if(+k.split('|')[0]>=2045)delete rows[k];if(!Object.keys(rows).length)delete S.referee[n];}
for(const m of all){
 const y=+m.date.slice(0,4);m.year=y;
 if(!m.division)m.division='W';
 const r=used.get(m.date)||0;if(r>=referees.length)throw Error('Árbitros insuficientes '+m.date);m.referee=referees[r];used.set(m.date,r+1);
 const bucket=S.referee[m.referee]||(S.referee[m.referee]={}),t=bucket[y+'|'+m.division]||(bucket[y+'|'+m.division]={j:0,y:0,r:0,s:0});t.j++;
 for(const c of m.cards||[]){if(c.type==='Y'||c.type==='YR')t.y++;if(c.type==='R'||c.type==='YR'){t.r++;const last=Math.max(0,...m.goals.filter(g=>g.playerId===c.playerId).map(g=>g.minute));c.minute=Math.max(c.minute,last);if(c.minute===last)c.afterGoal=true;}if(c.type==='YR'){t.s++;const first=m.cards.find(a=>a.playerId===c.playerId&&a.type==='Y');if(first&&first.minute>=c.minute)first.minute=c.minute-1;}}
 m.cards.sort((a,b)=>a.minute-b.minute);
 const k=m.date+'|'+m.city+'|'+m.stadium;if(!venues.has(k))venues.set(k,[]);venues.get(k).push(m);
 if(m.phase==='Final'&&m.division==='A'){m.incidents=[{type:'Final histórica',note:D.clubs.find(c=>c.key===m.home).name+' conquistou a Série A de '+y+'.'}];I.details.push({year:y,division:'A',home:m.home,away:m.away,date:m.date,...m.incidents[0]});}
}
for(const ms of venues.values()){const slots={1:['16:00'],2:['13:00','17:00'],3:['11:00','15:00','19:00'],4:['08:00','12:00','16:00','20:00']}[ms.length];if(!slots)throw Error('Estádio sem horário '+ms[0].date);ms.forEach((m,i)=>m.kickoff=slots[i]);}
for(const c of X.nations.filter(c=>c.year>=2045))c.games.sort((a,b)=>a.date.localeCompare(b.date));
})();