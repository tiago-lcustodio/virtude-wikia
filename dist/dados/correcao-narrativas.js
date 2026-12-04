/* Rebuild match narratives from final canonical match data, not early snapshots. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS,I=window.VIRTUDE_INSTITUICOES;
const names=new Map(d.clubs.map(c=>[c.key,c.name])),name=k=>names.get(k)||k;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies,(X.serieC||[]).flatMap(c=>c.games));
let changed=0;const details=[];
for(const m of all){
 const gs=(m.goals||[]).slice().sort((a,b)=>a.minute-b.minute),last=gs.at(-1),[h,a]=m.score;
 const win=h>a?m.home:a>h?m.away:m.penalties?.[0]>m.penalties?.[1]?m.home:m.penalties?.[1]>m.penalties?.[0]?m.away:null;
 const scorer=g=>g.ownGoal?(g.scorerTeam||(g.team===m.home?m.away:m.home)):g.team;
 const goal=g=>g.player+', de '+name(scorer(g))+(g.ownGoal?' (gol contra)':'')+', aos '+g.minute+' minutos';
 const score=name(m.home)+' '+h+' × '+a+' '+name(m.away);
 const result=score+(m.penalties?' ('+m.penalties.join(' a ')+' nos pênaltis)':'')+'.';
 const old=m.incidents||[],next=[];
 for(const inc of old){
  let type=inc.type,note=inc.note;
  if(type==='Gol contra')continue; // generated once per actual own goal below
  if(type==='Final histórica'||type==='Pênaltis'){
   note=result+(win?' '+name(win)+' venceu a decisão'+(m.penalties?' nos pênaltis':'')+'.':'')+(gs.length?' Gols: '+gs.map(goal).join('; ')+'.':' Nenhum gol no tempo de jogo.');
  }else if(type==='Virada'){
   let x=0,z=0,deficit=0;
   for(const g of gs){if(g.team===m.home)x++;else z++;if(win)deficit=Math.max(deficit,win===m.home?z-x:x-z);}
   if(win&&h!==a&&deficit>0)note='Virada de '+name(win)+' após ficar '+deficit+' gol'+(deficit===1?'':'s')+' atrás. '+result;
   else {type='Resultado marcante';note=result;}
  }else if(type==='Atuação individual'){
   const counts=new Map();for(const g of gs.filter(g=>!g.ownGoal)){const k=g.playerId+'|'+g.team,v=counts.get(k)||{g,n:0};v.n++;counts.set(k,v);}
   const best=[...counts.values()].sort((a,b)=>b.n-a.n)[0];
   if(best&&best.n>=2)note=best.g.player+', de '+name(best.g.team)+', marcou '+best.n+' gols. '+result;
   else {type='Resultado marcante';note=result;}
  }else if(type==='Gol decisivo'||type==='Golaço'){
   if(last&&!last.ownGoal&&type==='Golaço')note='Golaço de '+goal(last)+'! '+result;
   else if(last&&win&&last.team===win&&Math.abs(h-a)===1&&last.minute>=85&&!last.ownGoal)note='Gol decisivo de '+goal(last)+'! '+result;
   else {type='Resultado marcante';note=result+(last?' Último gol: '+goal(last)+'.':'');}
  }
  next.push({...inc,type,note});
 }
 for(const g of gs.filter(g=>g.ownGoal))next.push({type:'Gol contra',note:'Gol contra! '+g.player+', de '+name(scorer(g))+', desviou a bola para a própria rede aos '+g.minute+' minutos, beneficiando '+name(g.team)+'.'});
 if(JSON.stringify(old)!==JSON.stringify(next))changed++;
 if(old.length||next.length)m.incidents=next;
 for(const i of next)details.push({year:+m.date.slice(0,4),division:m.division,home:m.home,away:m.away,date:m.date,type:i.type,note:i.note});
}
I.details=details.sort((a,b)=>a.date.localeCompare(b.date)||a.division.localeCompare(b.division));
X.narrativeCorrections={matchesChanged:changed,details:details.length,rule:'Incidentes e índice de partidas memoráveis reconstruídos das súmulas finais; crônicas independentes preservadas.'};
console.log('Narrativas: '+changed+' partidas ajustadas, '+details.length+' registros sincronizados.');
})();
