/* Correção editorial 04: gerações independentes de árbitros.
   A primeira geração conserva o nome original; sucessores recebem nomes próprios.
   Carreiras são intervalos observados, não datas biográficas comprovadas. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO,X=window.VIRTUDE_EXTRAS,D=window.VIRTUDE_DISCIPLINA;
const all=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games),X.cups.flatMap(c=>c.games),X.nations.flatMap(c=>c.games),X.friendlies);
const year=m=>Number(m.date.slice(0,4)),division=m=>m.division||(m.lineups?.[m.home]?.length?'W':'A');
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const groups=new Map(),names=new Set(),profiles=[],changes=[];
for(const m of all){if(!m.referee)throw Error('Árbitro ausente');if(!groups.has(m.referee))groups.set(m.referee,[]);groups.get(m.referee).push(m);names.add(m.referee);}
const given=['Adriano','Alberto','Alexandre','André','Antônio','Artur','Augusto','Bernardo','Bruno','Caetano','Carlos','César','Daniel','Davi','Diego','Eduardo','Elias','Emílio','Fábio','Felipe','Fernando','Francisco','Gabriel','Geraldo','Gustavo','Henrique','Hugo','Igor','Isaac','Jorge','José','Juliano','Leonardo','Lucas','Luís','Marcelo','Marcos','Mateus','Miguel','Murilo','Nelson','Nicolas','Otávio','Paulo','Pedro','Rafael','Renato','Ricardo','Roberto','Rodrigo','Samuel','Sérgio','Silvio','Tiago','Tomás','Vicente','Vítor','Walter'];
const surnames=['Almeida','Amaral','Andrade','Azevedo','Barros','Batista','Borges','Cabral','Campos','Cardoso','Carvalho','Castro','Correia','Costa','Couto','Dias','Duarte','Esteves','Faria','Ferraz','Fonseca','Freitas','Garcia','Gomes','Lacerda','Lima','Lopes','Luz','Machado','Matos','Mendes','Monteiro','Moraes','Moreira','Moura','Nunes','Oliveira','Paz','Pereira','Pires','Prado','Ramos','Reis','Ribeiro','Rocha','Santos','Silva','Soares','Sousa','Teixeira','Torres','Vaz','Vieira'];
let seed=402044;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647},pick=a=>a[Math.floor(rnd()*a.length)];
function uniqueName(){let name;do{name=pick(given)+' '+pick(surnames)+' '+pick(surnames);}while(names.has(name)||name.split(' ').slice(-2)[0]===name.split(' ').at(-1));names.add(name);return name;}
for(const [original,ms] of [...groups].sort((a,b)=>cmp(a[0],b[0]))){
 ms.sort((a,b)=>cmp(a.date,b.date));
 const first=year(ms[0]),last=year(ms.at(-1)),span=last-first;
 // Only split histories flagged by the auditor (>30 years). Balanced
 // segments avoid a new generation consisting solely of a final season.
 const count=span>30?Math.ceil((span+1)/26):1,width=Math.ceil((span+1)/count);
 const buckets=new Map();
 for(const m of ms){const i=Math.min(count-1,Math.floor((year(m)-first)/width));if(!buckets.has(i))buckets.set(i,[]);buckets.get(i).push(m);}
 for(const [i,part] of buckets){
  const name=i===0?original:uniqueName(),start=year(part[0]),end=year(part.at(-1));
  profiles.push({name,first:start,last:end,activeAtEnd:end===2044,sourceName:original,generation:i+1,observedMatches:part.length});
  if(name!==original){changes.push({from:original,to:name,first:start,last:end,matches:part.length});for(const m of part)m.referee=name;}
 }
}
const summary={},days=new Set(),years=new Map();
for(const m of all){
 const k=m.date+'|'+m.referee;if(days.has(k))throw Error('Conflito de arbitragem '+k);days.add(k);
 const y=year(m),p=years.get(m.referee)||[y,y];p[0]=Math.min(p[0],y);p[1]=Math.max(p[1],y);years.set(m.referee,p);
 const a=summary[m.referee]||(summary[m.referee]={}),key=y+'|'+division(m),t=a[key]||(a[key]={j:0,y:0,r:0,s:0});t.j++;
 for(const c of m.cards||[]){if(c.type==='Y')t.y++;if(c.type==='YR'){t.y++;t.r++;t.s++;}if(c.type==='R')t.r++;}
}
for(const [name,[a,b]] of years)if(b-a>30)throw Error('Carreira longa '+name);
if(D)D.referee=summary;
X.refereeGenerations={stage:4,rule:'Carreiras observadas superiores a 30 anos são divididas em gerações independentes; primeira geração mantém o nome original. Sucessores são novos profissionais, não parentes presumidos.',profiles,changes};
console.log('Correção 04: '+changes.length+' novas gerações; '+profiles.length+' árbitros; '+changes.reduce((s,c)=>s+c.matches,0)+' designações reidentificadas.');
})();
