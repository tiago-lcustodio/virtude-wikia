/* Correção editorial 05: agenda dos estádios, em horário local.
   Reserva quatro horas por partida, incluindo prorrogação, saída e preparação. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
const groups=new Map(),changes=[],cmp=(a,b)=>a<b?-1:a>b?1:0;
for(const m of all){const k=m.date+'|'+m.city+'|'+m.stadium;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m);}
const slots={1:['16:00'],2:['13:00','17:00'],3:['11:00','15:00','19:00'],4:['08:00','12:00','16:00','20:00']};
const unresolved=[];
for(const [key,ms] of groups){
 if(!slots[ms.length]){unresolved.push({key,count:ms.length});continue;}
 const ordered=ms.slice().sort((a,b)=>Number(a.phase==='Final')-Number(b.phase==='Final')||cmp(a.division||'',b.division||'')||cmp(a.home,b.home)||cmp(a.away,b.away));
 ordered.forEach((m,i)=>{const kickoff=slots[ms.length][i];if(m.kickoff!==kickoff&&ms.length>1)changes.push({date:m.date,city:m.city,stadium:m.stadium,home:m.home,away:m.away,from:m.kickoff||null,to:kickoff});m.kickoff=kickoff;});
}
X.venueScheduleCorrections={stage:5,rule:'Horários locais editoriais; quatro horas entre partidas no mesmo estádio. Finais preferencialmente no último horário. Mais de quatro jogos permanecem pendentes de revisão.',changes,unresolved};
console.log('Correção 05: '+changes.length+' horários em estádios compartilhados; '+unresolved.length+' grupos pendentes.');
})();
