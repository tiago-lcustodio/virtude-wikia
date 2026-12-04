/* Correção editorial 02: cronologia disciplinar.
   Preserva jogadores punidos, autoria dos gols, placares e totais de cartões. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
const changes=[];
function move(m,c,to,reason){
 if(c.minute===to)return;
 changes.push({date:m.date,division:m.division,home:m.home,away:m.away,phase:m.phase,playerId:c.playerId,player:c.player,type:c.type,from:c.minute,to,reason});
 c.minute=to;
}
for(const m of all){
 const cards=m.cards||[],goals=m.goals||[];
 for(const c of cards){
  if(!['R','YR'].includes(c.type))continue;
  const last=Math.max(0,...goals.filter(g=>g.playerId===c.playerId).map(g=>g.minute));
  const limit=m.extraTime?120:90;
  if(last>limit)throw Error('Gol fora da duração registrada: '+m.date+' '+c.playerId);
  const first=c.type==='YR'?cards.filter(a=>a.playerId===c.playerId&&a.type==='Y').sort((a,b)=>a.minute-b.minute)[0]:null;
  if(c.type==='YR'&&!first)throw Error('Segundo amarelo sem primeiro: '+m.date+' '+c.playerId);
  // Quando o gol ocorre no último minuto, manter a expulsão nesse mesmo
  // minuto, explicitamente depois do gol (resolução temporal de um minuto).
  let target=Math.max(c.minute,Math.min(limit,last+1));
  if(last===0)target=c.minute;
  if(first&&first.minute>=target){
   if(target<limit)target=first.minute+1;
   else move(m,first,target-1,'Primeiro amarelo deve preceder o segundo');
  }
  if(target>limit)throw Error('Expulsão fora da duração registrada: '+m.date);
  if(c.minute<last||(first&&first.minute>=c.minute))move(m,c,target,'Expulsão posterior ao último gol do atleta e ao primeiro amarelo');
  if(last&&c.minute===last)c.afterGoal=true;
 }
 cards.sort((a,b)=>a.minute-b.minute);
 for(const c of cards){
  if(['R','YR'].includes(c.type)&&goals.some(g=>g.playerId===c.playerId&&g.minute>c.minute))throw Error('Gol após expulsão: '+m.date+' '+c.playerId);
  if(c.type==='YR'&&!cards.some(a=>a.playerId===c.playerId&&a.type==='Y'&&a.minute<c.minute))throw Error('Ordem inválida dos amarelos: '+m.date+' '+c.playerId);
 }
}
X.disciplineCorrections={stage:2,rule:'Expulsões posteriores aos gols do próprio atleta; no último minuto, gol antes da expulsão. Identidade e quantidade dos cartões preservadas.',changes};
console.log('Correção 02: '+changes.length+' minutos de cartões ajustados.');
})();
