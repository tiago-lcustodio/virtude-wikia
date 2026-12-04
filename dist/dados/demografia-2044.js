(()=>{
const d=window.VIRTUDE_CONTEMPORANEA;
const changes={
'Endor City':{name:'Aurora Cívica',home:['horizontal','#176b68','#f4eee1','#176b68','#f4eee1'],away:['solid','#f4eee1','','#176b68','#f4eee1'],badge:['round','AURORA','tower','#e8d6aa']},
'Vaelen United':{name:'Sete Bairros',home:['stripes','#a73c35','#f2dfb7','#20282e','#a73c35'],away:['solid','#f2dfb7','','#20282e','#f2dfb7'],badge:['shield','SETE BAIRROS','star','#f2dfb7']},
'Imperial Endor':{name:'Aureliano AC',home:['solid','#563368','#d9b65b','#563368','#563368'],away:['diag','#f2e9d2','#563368','#f2e9d2','#563368'],badge:['point','AURELIANO','crown','#d9b65b']}
};
for(const c of d.clubs){if(changes[c.key]){c.formerEditorialName=c.name;Object.assign(c,changes[c.key]);if(c.key==='Vaelen United')c.origin='Reuniu equipes de sete bairros históricos de Vaelen Endor; a estrela e as cores remetem à união das comunidades e às tradições locais.';}}
const pops=[5038471,2987316,1518429,1036728,984613,1019537,386742,572381,892614,714853,683291,614827,842563,342791,527418,286173,241896,193527,498613,537942,917364,168529,213786,463825,126473,87319,114682,152936,177438,98427,73618,62541,48327,39216,54783,189426,28763,31482,41837,113728,68742,91368,82417,352614,147839];
let seed=441973;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const fixed={
'356 Milles':[['Ariba',36.7],['Russa',33.2],['356 Milles FC',8.4],['Brilhante',3.1],['Misto',2.2],['Salvador',1.8],['Outros clubes',3.6],['Sem clube',11]],
'Leopoldina':[['Brilhante',43.1],['Salvador',35.6],['Leopoldina FC',6.8],['Ariba',2.7],['Russa',1.8],['Outros clubes',2.4],['Sem clube',7.6]],
'Wegas':[['Misto',39.8],['Novotining',19.3],['Universidade de Wegas',12.7],['Wegas City',8.4],['Ariba',4.1],['Brilhante',2.5],['Outros clubes',3.2],['Sem clube',10]],
'Nova Milles':[['Águia',25.6],['Atlético Nova Milles',22.9],['Milles United',15.8],['Ariba',10.7],['Brilhante',5.2],['Misto',4.1],['Russa',3.4],['Outros clubes',3.1],['Sem clube',9.2]],
'Vaelen Endor':[['Imperial Endor',35.8],['Vaelen United',29.4],['Endor City',23.1],['Ariba',2.4],['Brilhante',1.6],['Outros clubes',1.7],['Sem clube',6]],
'Nerevala':[['Imperial Endor',23.4],['Vaelen United',17.2],['Endor City',10.8],['Pinheiros do Vale',9.6],['Ariba',6.1],['Russa',4.9],['Outros clubes',8.3],['Sem clube',19.7]]
};
function distribute(c){if(fixed[c.name])return fixed[c.name];const local=d.clubs.filter(k=>k.city===c.name),same=d.clubs.filter(k=>k.city!==c.name&&d.cities.find(z=>z.name===k.city)?.republic===c.republic),national=['Ariba','Brilhante','Misto','Salvador','Russa'];let outside=[...same.sort((a,b)=>d.seasons.filter(s=>s.champion===b.key).length-d.seasons.filter(s=>s.champion===a.key).length).slice(0,3).map(k=>k.key),...national].filter(k=>!local.some(x=>x.key===k));outside=[...new Set(outside)].slice(0,4);let none=Math.round((8+rnd()*15)*10),other=Math.round((2+rnd()*4)*10),remain=1000-none-other,localShare=local.length?Math.round(remain*(.61+rnd()*.29)):0;
function alloc(ks,total,local){if(!ks.length)return [];let weights=ks.map(k=>{let titles=d.seasons.filter(s=>s.champion===k).length;return (.6+rnd()*1.8)*(1+Math.sqrt(titles)*.23)}),sum=weights.reduce((a,b)=>a+b,0),used=0;return ks.map((k,i)=>{let n=i===ks.length-1?total-used:Math.floor(total*weights[i]/sum);used+=n;return [k,n/10];});}
return [...alloc(local.map(k=>k.key),localShare,true),...alloc(outside,remain-localShare,false),['Outros clubes',other/10],['Sem clube',none/10]];}
const stats={};d.cities.forEach((c,i)=>{c.population=pops[i];c.populationYear=2044;let rows=distribute(c).map(([club,percent])=>({club,percent}));let counts=rows.map(x=>Math.floor(c.population*x.percent/100));let left=c.population-counts.reduce((a,b)=>a+b,0);if(Math.abs(rows.reduce((a,b)=>a+b.percent,0)-100)>1e-6)throw Error('Percentuais inválidos '+c.name);let order=rows.map((x,j)=>[j,c.population*x.percent/100-counts[j]]).sort((a,b)=>b[1]-a[1]);for(let k=0;k<left;k++)counts[order[k%order.length][0]]++;rows.forEach((x,j)=>x.people=counts[j]);stats[c.name]=rows.sort((a,b)=>b.percent-a.percent);});
window.VIRTUDE_DEMOGRAFIA={year:2044,stats,method:'Estimativa ficcional de preferência principal entre todos os residentes em 2044, incluindo pessoas sem clube. Percentuais e contingentes modelados; não representam pesquisa amostral observada. Outros clubes inclui preferências minoritárias não individualizadas.'};
const I=window.VIRTUDE_INSTITUICOES;
const aliases=Object.fromEntries(Object.entries(changes).map(([k,v])=>[k,v.name]));
const rename=s=>typeof s==='string'?Object.entries(aliases).reduce((v,[old,n])=>v.split(old).join(n),s):s;
for(const x of Object.values(window.VIRTUDE_ORIGENS||{})){x.foundation=rename(x.foundation);x.identity=rename(x.identity);}
if(window.VIRTUDE_ORIGENS?.['Vaelen United'])window.VIRTUDE_ORIGENS['Vaelen United'].foundation='Associações de sete bairros históricos reuniram suas equipes para preservar campos comunitários e disputar competições de maior escala.';
if(window.VIRTUDE_ORIGENS?.['Vaelen United'])window.VIRTUDE_ORIGENS['Vaelen United'].identity='A estrela representa a união dos bairros; as listras vermelhas e creme remetem às festas comunitárias e ao tecido urbano tradicional.';
for(const x of window.VIRTUDE_CLASSICOS_SOCIAIS||[]){x.context=rename(x.context);}
for(const x of window.VIRTUDE_HISTORIAS?.events||[]){x.title=rename(x.title);x.body=rename(x.body);}
for(const [k,v] of Object.entries(window.VIRTUDE_HISTORIAS?.contexts||{}))window.VIRTUDE_HISTORIAS.contexts[k]=rename(v);
for(const p of window.VIRTUDE_JOGADORES||[])p.profile=rename(p.profile);
for(const x of Object.values(window.VIRTUDE_HISTORIA_CONTEMPORANEA?.countries||{}))for(let i=0;i<x.length;i++)x[i]=rename(x[i]);
window.VIRTUDE_CLUB_ALIASES=aliases;
if(I){const special={'Imperial Endor':'Guarda Aureliana','Vaelen United':'União dos Sete Bairros','Endor City':'Frente da Aurora'};const motifs=['Voz da Arquibancada','Frente Popular','Bateria da Cidade','Núcleo da Bandeira','Comando da Geral','União das Ruas','Brigada da Torcida'];for(const c of d.clubs){if(!I.supporters.some(s=>s.club===c.key)){I.supporters.push({club:c.key,name:special[c.key]||motifs[Math.floor(rnd()*motifs.length)]+' '+c.name,founded:Math.min(2044,c.founded+2+Math.floor(rnd()*9)),identity:'Associação de torcedores de '+c.name+', com atuação em '+c.city+' e organização de bandeiras, cantos e deslocamentos.'});}}}
})();