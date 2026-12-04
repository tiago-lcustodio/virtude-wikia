/* Correção editorial 01: finais de Nações após a última rodada.
   Executada depois da geração de gols, cartões e árbitros para preservar o cânone. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
const finals=new Set(X.nations.flatMap(c=>c.games.filter(m=>m.phase==='Final')));
const busy=new Set(all.filter(m=>!finals.has(m)).map(m=>m.date));
const changes=[];
function shift(date,n){const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
for(const c of X.nations){
 const fs=c.games.filter(m=>m.phase==='Final'),rounds=c.games.filter(m=>m.phase!=='Final');
 if(fs.length!==1||!rounds.length)throw Error('Nações: edição inválida '+c.year);
 const f=fs[0],last=rounds.map(m=>m.date).sort().at(-1),old=f.date,year=String(c.endYear??c.year+1);
 let target=old;
 if(target<shift(last,7)||busy.has(target)){
  target=null;
  for(let n=7;n<=31;n++){const candidate=shift(last,n);if(candidate.slice(0,4)===year&&!busy.has(candidate)){target=candidate;break;}}
  if(!target)throw Error('Nações: nenhuma data livre para final '+c.year);
 }
 if(target.slice(0,4)!==year||target<shift(last,7)||busy.has(target))throw Error('Nações: data final incompatível '+c.year);
 if(target!==old){changes.push({edition:c.year,home:f.home,away:f.away,from:old,to:target,score:[...f.score]});f.date=target;if(c.final&&c.final!==f)c.final.date=target;}
 busy.add(target);c.games.sort((a,b)=>a.date.localeCompare(b.date));
}
X.calendarCorrections={stage:1,rule:'Final da Liga das Nações em data exclusivamente reservada, pelo menos sete dias após a última rodada, dentro do mesmo ano.',changes};
console.log('Correção 01: '+changes.length+' finais remanejadas; resultados e autoria preservados.');
})();
