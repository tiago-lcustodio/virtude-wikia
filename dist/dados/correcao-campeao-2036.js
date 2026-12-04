/* Canonical correction requested by the author: 2036 elite title.
   Applied after the two-leg reconstruction, before discipline, to preserve
   all other original season outcomes and promotion/relegation decisions. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,E=window.VIRTUDE_TEMPORADAS,X=window.VIRTUDE_EXTRAS,M=window.VIRTUDE_MUNDO,P=window.VIRTUDE_JOGADORES,L=window.VIRTUDE_HISTORIAS,F=window.VIRTUDE_FINAIS_FUTURAS;
const y=2036,champ='Novotining',old='Imperial Endor',runner='Salvador',e=E.find(e=>e.year===y),s=d.seasons.find(s=>s.year===y);
const tie=e.knockout.filter(m=>m.phase==='Semifinal'&&[m.home,m.away].includes(champ)&&[m.home,m.away].includes(old)).sort((a,b)=>a.leg-b.leg),f=e.knockout.find(m=>m.phase==='Final');
if(tie.length!==2||s.champion!==old||f.home!==old||f.away!==runner||tie[0].home!==old||tie[1].home!==champ)throw Error('Cânone de 2036 divergente');
const player=P.find(p=>p.id==='raul-sampaio');if(!player?.career.some(c=>c.club===champ&&c.start<=y&&c.end>=y))throw Error('Autor do gol de 2036 indisponível');
const goal=minute=>({team:champ,playerId:player.id,player:player.name,minute});
const [ida,volta]=tie;
// Preserve the first leg; turn the 2–2 return into 4–0 by reassigning
// the two opponent goals to an eligible Novotining player. Aggregate 4–2.
volta.goals=volta.goals.map(g=>g.team===old?goal(g.minute):g);
volta.score=[4,0];if(volta.regulation)volta.regulation=[4,0];
ida.aggregate=[2,4];volta.aggregate=[4,2];ida.qualified=volta.qualified=champ;
volta.penalties=null;volta.extraTime=false;
f.home=champ;f.goals=f.goals.map(g=>g.team===old?goal(g.minute):g);
const matches=[...e.games,...e.secondGames,...e.knockout,...X.cups.flatMap(c=>c.games),...X.nations.flatMap(c=>c.games),...X.friendlies,...M.cups.flatMap(c=>c.games)];
if(matches.some(m=>m!==f&&m.date===f.date&&[m.home,m.away].includes(champ)))throw Error('Conflito de calendário da final de 2036');
s.champion=champ;const future=F.find(s=>s.year===y);if(future)future.champion=champ;
d.ranking=d.clubs.map(c=>c.key).filter(k=>d.seasons.some(s=>s.champion===k)).sort((a,b)=>d.seasons.filter(s=>s.champion===b).length-d.seasons.filter(s=>s.champion===a).length);
const event=L.events.find(e=>e.id==='futuro-2036');if(event)Object.assign(event,{title:'A segunda conquista de Novotining',clubs:[champ,old,runner],players:[player.name],body:'Após a derrota por 2 a 0 na ida da semifinal, Novotining reagiu em Wegas com uma vitória por 4 a 0. Na final, superou o Salvador por 1 a 0, com gol de '+player.name+', e conquistou seu segundo título da elite, depois da primeira conquista de 2028.'});
for(const o of window.VIRTUDE_INSTITUICOES.officials){if(o.start<=y&&o.end>=y){o.titles=(o.titles||[]).filter(t=>t!==y);if(o.club===champ)o.titles.push(y);}}
console.log('Cânone 2036: Novotining campeão; Salvador vice; semifinal 4–2 no agregado.');
})();
