/* Variação determinística das fases classificatórias, sem alterar a história decisiva. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,P=window.VIRTUDE_JOGADORES;
let seed=391729;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647},pick=a=>a[Math.floor(rnd()*a.length)];
const table=(teams,games,w)=>{const t=Object.fromEntries(teams.map(k=>[k,{club:k,j:0,p:0,v:0,e:0,d:0,gp:0,gc:0}]));for(const m of games){const a=t[m.home],b=t[m.away],[x,y]=m.score;a.j++;b.j++;a.gp+=x;a.gc+=y;b.gp+=y;b.gc+=x;if(x>y){a.v++;b.d++;a.p+=w}else if(y>x){b.v++;a.d++;b.p+=w}else{a.e++;b.e++;a.p++;b.p++;}}return Object.values(t).sort((a,b)=>b.p-a.p||b.v-a.v||(b.gp-b.gc)-(a.gp-a.gc)||b.gp-a.gp||a.club.localeCompare(b.club));};
const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const first=(t,n)=>t.slice(0,n).map(x=>x.club),last=(t,n)=>n?t.slice(-n).map(x=>x.club):[];
const stats=[];
function vary(e,teams,games,div,reg){
if(!games.length)return;
const old=table(teams,games,e.winPoints),groups=div==='A'&&e.groups?e.groups:[teams],before=groups.map(g=>old.filter(x=>g.includes(x.club))),n=div==='A'?(e.groups?2:4):div==='B'?Math.min(2,teams.length):Math.max(1,reg.promoted.length);
const down=div==='A'?e.transitions.relegated:div==='B'?e.transitions.regionalDown:[],top=before.map(t=>first(t,n)),bottom=last(old,down.length);
const valid=t=>{if(!eq(last(t,down.length),bottom))return false;if(div!=='A'&&t[0].club!==old[0].club)return false;return groups.every((g,i)=>{const k=first(t.filter(x=>g.includes(x.club)),n);return div==='A'?k.every((x,j)=>x===top[i][j]):eq(k,top[i]);});};
// Cada grupo recebe um perfil independente; também variamos a distância até o terceiro/quarto e a distribuição da tabela inteira.
const modes=before.map(()=>{const u=rnd();return u<.27?'fotofinish':u<.57?'apertada':u<.80?'equilibrada':u<.94?'aberta':'dominante';});
const mode=modes.join(' / ');
const targets=before.map((t,i)=>{const max=t[0].j*e.winPoints,ratio={fotofinish:[0,.035],apertada:[.035,.09],equilibrada:[.09,.17],aberta:[.17,.28],dominante:[.28,.43]}[modes[i]],gap=Math.round(max*(ratio[0]+rnd()*(ratio[1]-ratio[0]))),tight=['fotofinish','apertada'].includes(modes[i]),third=Math.min(max,gap+Math.round(max*(tight?.035+rnd()*.11:.06+rnd()*.17))),fourth=Math.min(max,third+Math.round(max*(tight?.025+rnd()*.09:.04+rnd()*.13))),spread=Math.min(max,Math.max(fourth,Math.round(max*(.26+rnd()*.38))));return {gap,third,fourth,spread};});
const cost=t=>groups.reduce((z,g,i)=>{const q=t.filter(x=>g.includes(x.club)),v=targets[i],gap=k=>q[0].p-(q[k]?.p??q[0].p);return z+Math.abs(gap(1)-v.gap)*1.7+(q.length>2?Math.abs(gap(2)-v.third)*.8:0)+(q.length>3?Math.abs(gap(3)-v.fourth)*.55:0)+(q.length>4?Math.abs(gap(q.length-1)-v.spread)*.35:0);},0);
const original=games.map(m=>m.score.slice()),drawRate=.19+rnd()*.14,goalRate=2.15+rnd()*1.05;
function sample(m){const u=rnd();if(u<.025){const v=pick([4,5,6,7]);return rnd()<.63?[v,pick([0,0,1,2])]:[pick([0,0,1,2]),v];}if(u<drawRate){const v=pick([0,0,0,1,1,1,2,2,3]);return [v,v];}const h=rnd()<.57,win=pick(goalRate<2.65?[1,1,1,2,2,3,3,4]:[1,2,2,3,3,4,4,5]),lose=pick(Array.from({length:win},(_,i)=>i));return h?[win,lose]:[lose,win];}
let t=old,loss=cost(t),accepted=0;
for(let i=0;i<Math.min(3600,Math.max(650,games.length*23));i++){const m=pick(games),prev=m.score,next=sample(m);if(prev[0]===next[0]&&prev[1]===next[1])continue;m.score=next;const q=table(teams,games,e.winPoints);if(!valid(q)){m.score=prev;continue;}const c=cost(q),temp=i<games.length*4?2.2:i<games.length*12?1.1:.28;if(c<=loss||rnd()<Math.exp((loss-c)/temp)){t=q;loss=c;accepted++;}else m.score=prev;}
if(!valid(t))throw Error('História alterada '+e.year+div);
const people=new Map(P.map(p=>[p.name,p])),pools=new Map();
for(const k of teams){const active=P.filter(p=>p.share>0&&p.career.some(c=>c.club===k&&c.start<=e.year&&c.end>=e.year)),oldGoals=games.flatMap(m=>m.goals.filter(g=>g.team===k)),names=[...new Set([...oldGoals.filter(g=>!g.playerId&&!people.has(g.player)).map(g=>g.player),...(e.players[k]||[]).filter(n=>!people.has(n))])];pools.set(k,{active,names:names.length?names:['Rafael Dias']});}
for(let i=0;i<games.length;i++){const m=games[i];if(m.score[0]===original[i][0]&&m.score[1]===original[i][1])continue;const gs=[];for(const [k,idx] of [[m.home,0],[m.away,1]]){const prev=m.goals.filter(g=>g.team===k),pool=pools.get(k);for(let j=0;j<m.score[idx];j++){if(j<prev.length){gs.push(prev[j]);continue;}let z=rnd(),p=null;for(const x of pool.active){z-=x.share;if(z<0){p=x;break;}}gs.push({team:k,player:p?p.name:pick(pool.names),...(p?{playerId:p.id}:{}),minute:1+Math.floor(rnd()*90)});}}m.goals=gs.sort((a,b)=>a.minute-b.minute);if(Math.abs(m.score[0]-m.score[1])>=5)m.note='Goleada inesperada! Uma atuação marcante na temporada.';else if(m.score[0]===0&&m.score[1]===0&&rnd()<.25)m.note='Defesas firmes e poucas chances claras: o placar ficou em branco.';}
if(reg)reg.table=t;
stats.push({year:e.year,division:div,region:reg?.republic,mode,accepted,before:before.map(q=>q[0].p-(q[1]?.p??q[0].p)),after:groups.map(g=>{const q=t.filter(x=>g.includes(x.club));return q[0].p-(q[1]?.p??q[0].p);})});
}
for(const e of E){if(e.year===1990)continue;vary(e,e.teams,e.games,'A');vary(e,e.secondTeams,e.secondGames,'B');for(const x of R.filter(x=>x.year===e.year))vary(e,x.teams,x.games,'R',x);}
window.VIRTUDE_VARIACAO=stats;
})();