/* Materializa a reconstrução canônica na publicação, nunca no navegador. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const dir=path.resolve(__dirname,'../dist/dados'),out=path.join(dir,'acervo');
const sources=['contemporanea','temporadas','expansao-temporadas','regionais','artilharia-classica','jogadores','historias-futebol','variacao-temporadas','instituicoes-futebol','calendario-2044','futuro-futebol','copas-mundo','origens-futebol','historia-contemporanea','demografia-2044','nomes-esportivos','novas-competicoes','realismo-placares','ida-volta','correcao-campeao-2036','disciplina-futebol','correcao-calendario-nacoes','correcao-cronologia-disciplina','correcao-disponibilidade-arbitros','correcao-geracoes-arbitros','correcao-agenda-estadios','correcao-homonimos','serie-c','correcao-narrativas','expansao-2054','copas-2054','competicoes-2054','ida-volta-2054','disciplina-2054','ajustes-2054','serie-c-2054','demografia-2054'];
const w={},ctx=vm.createContext({window:w,console});
const hash=crypto.createHash('sha256');
for(const n of sources){const s=fs.readFileSync(path.join(dir,n+'.js'),'utf8');hash.update(s);console.log('Consolidando '+n);vm.runInContext(s,ctx,{filename:n+'.js'});}
for(const f of [__filename,path.join(dir,'../js/arquivo-futebol.js'),path.join(dir,'artes-contemporaneas.js')])hash.update(fs.readFileSync(f));
const version=hash.digest('hex').slice(0,16),d=w.VIRTUDE_CONTEMPORANEA,e=w.VIRTUDE_TEMPORADAS,r=w.VIRTUDE_REGIONAIS,p=w.VIRTUDE_JOGADORES,m=w.VIRTUDE_MUNDO;
if(e.length!==65||r.length!==780||m.cups.length!==13||d.seasons.at(-1).year!==2054)throw Error('Acervo incompleto');
if(m.cups.some(c=>c.games.length!==30))throw Error('Copa incompleta');
fs.mkdirSync(out,{recursive:true});
const files={};
function save(n,data){const file=n+'-'+version+'.json';const s=JSON.stringify(data);fs.writeFileSync(path.join(out,file),s);files[n]=file;console.log(n+': '+Buffer.byteLength(s)+' bytes');}
save('base',{VIRTUDE_CONTEMPORANEA:d,VIRTUDE_HISTORIA_CONTEMPORANEA:w.VIRTUDE_HISTORIA_CONTEMPORANEA,VIRTUDE_ORIGENS:w.VIRTUDE_ORIGENS,VIRTUDE_CLASSICOS_SOCIAIS:w.VIRTUDE_CLASSICOS_SOCIAIS,VIRTUDE_DEMOGRAFIA:w.VIRTUDE_DEMOGRAFIA,VIRTUDE_CLUB_ALIASES:w.VIRTUDE_CLUB_ALIASES});
save('pessoas',{VIRTUDE_JOGADORES:p});
save('disciplina',w.VIRTUDE_DISCIPLINA);
save('disciplina-catalogo',{club:Object.fromEntries([...d.clubs.map(c=>[c.key,{name:c.name,detail:c.city}]),...d.republics.map(n=>[n,{name:n,national:true}])]),player:Object.fromEntries(p.map(x=>[x.id,{name:x.name,detail:x.civilName||x.name}])),referee:Object.fromEntries(Object.keys(w.VIRTUDE_DISCIPLINA.referee).map(n=>[n,{name:n}]))});
save('instituicoes',{VIRTUDE_INSTITUICOES:w.VIRTUDE_INSTITUICOES,VIRTUDE_HISTORIAS:w.VIRTUDE_HISTORIAS});
save('mundo',{VIRTUDE_MUNDO:m,VIRTUDE_EXTRAS:w.VIRTUDE_EXTRAS});
fs.writeFileSync(path.join(dir,'homonimos.json'),JSON.stringify(w.VIRTUDE_EXTRAS.homonymReview,null,2));
save('realismo',w.VIRTUDE_REALISMO);
console.log('Calibração de placares: '+JSON.stringify(w.VIRTUDE_REALISMO.counts));
save('edicoes',{VIRTUDE_TEMPORADAS:e.map(x=>({...x,games:[],secondGames:[],knockout:[],players:{}})),VIRTUDE_REGIONAIS:r.map(x=>({...x,games:[]}))});
for(const x of e)save('ano-'+x.year,{edition:x,regional:r.filter(z=>z.year===x.year)});

/* Renderização estática por rota: mantém exatamente os cálculos e verbetes do
   renderizador original, sem transferir partidas irrelevantes ao cliente. */
const renderer=fs.readFileSync(path.join(dir,'../js/arquivo-futebol.js'),'utf8');
vm.runInContext(fs.readFileSync(path.join(dir,'artes-contemporaneas.js'),'utf8'),ctx);
const pages={},search=[];
w.VIRTUDE_BUILD_MATCHES_A_B=e.flatMap(x=>[...x.games,...x.knockout,...x.secondGames].map(m=>({...m,year:x.year})));w.VIRTUDE_BUILD_MATCHES=[...w.VIRTUDE_BUILD_MATCHES_A_B,...r.flatMap(x=>x.games.map(m=>({...m,year:x.year})))];w.VIRTUDE_BUILD_MATCHES.push(...w.VIRTUDE_EXTRAS.serieC.flatMap(c=>c.games));w.VIRTUDE_BUILD_PLAYER_GOALS=Object.fromEntries(p.map(x=>[x.id,[]]));for(const m of w.VIRTUDE_BUILD_MATCHES)for(const g of m.goals)if(w.VIRTUDE_BUILD_PLAYER_GOALS[g.playerId])w.VIRTUDE_BUILD_PLAYER_GOALS[g.playerId].push({...g,year:m.year,division:m.division});
w.VIRTUDE_BUILD_B_TABLES={};for(const x of e){const t=Object.fromEntries(x.secondTeams.map(k=>[k,{club:k,j:0,p:0,v:0,e:0,d:0,gp:0,gc:0}]));for(const m of x.secondGames){const a=t[m.home],b=t[m.away],[h,v]=m.score;a.j++;b.j++;a.gp+=h;a.gc+=v;b.gp+=v;b.gc+=h;if(h>v){a.v++;b.d++;a.p+=x.winPoints;}else if(h<v){b.v++;a.d++;b.p+=x.winPoints;}else{a.e++;b.e++;a.p++;b.p++;}}w.VIRTUDE_BUILD_B_TABLES[x.year]=Object.values(t).sort((a,b)=>b.p-a.p||b.v-a.v||(b.gp-b.gc)-(a.gp-a.gc)||b.gp-a.gp||a.club.localeCompare(b.club));}

w.VIRTUDE_BUILD_MATCHES.push(...w.VIRTUDE_EXTRAS.cups.flatMap(c=>c.games));
const pairKey=(a,b)=>JSON.stringify([a,b].sort());
const pairs=new Map();for(const g of w.VIRTUDE_BUILD_MATCHES){const k=pairKey(g.home,g.away);if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push(g);}
w.VIRTUDE_BUILD_PAIRS=Object.fromEntries(pairs);
const pairFiles={};for(const [k,ms] of pairs){const file='confrontos/'+crypto.createHash('sha256').update(k).digest('hex').slice(0,24)+'-'+version+'.json';fs.mkdirSync(path.join(out,'confrontos'),{recursive:true});fs.writeFileSync(path.join(out,file),JSON.stringify(ms.map(g=>({year:g.year,date:g.date,home:g.home,away:g.away,score:g.score,division:g.division,phase:g.phase,penalties:g.penalties||null,extraTime:!!g.extraTime,city:g.city,stadium:g.stadium,attendance:g.attendance,regional:g.division==='R'?r.find(x=>x.year===g.year&&x.teams.includes(g.home))?.republic:null}))));pairFiles[k]=file;}
save('confrontos',{clubs:d.clubs.map(c=>({key:c.key,name:c.name,city:c.city,color:c.home[1]})),pairs:pairFiles});

const artCatalog=w.VIRTUDE_ART.catalog();w.VIRTUDE_ART.catalog=()=>artCatalog;
const routes=[['','Arquivo histórico']];
function add(kind,value,title){const q=kind+'='+encodeURIComponent(value);routes.push([q,title]);search.push({title,q,kind,...(kind==='jogador'?{civilName:p.find(x=>x.id===value)?.civilName}: {})});}
for(const c of d.clubs)add('clube',c.key,c.name);
for(const c of d.cities)add('cidade',c.name,c.name);
for(const n of d.republics){add('pais',n,n);add('selecao',n,'Seleção de '+n);}
for(const x of p)add('jogador',x.id,x.name);
const inst=w.VIRTUDE_INSTITUICOES,all=e.flatMap(x=>[...x.games,...x.secondGames,...x.knockout]).concat(r.flatMap(x=>x.games));
const venues=new Map(d.clubs.map(c=>[c.stadium.city+'|'+c.stadium.name,c.stadium.name]));for(const g of all)venues.set(g.city+'|'+g.stadium,g.stadium);for(const [k,n] of venues)add('estadio',k,n);
for(const n of Object.keys(w.VIRTUDE_DISCIPLINA.referee))add('arbitro',n,n);
for(const n of new Set([...inst.presidents.map(x=>x.name),...inst.officials.flatMap(x=>[x.president,x.coach])]))add('dirigente',n,n);
for(const x of inst.supporters)add('torcida',x.name,x.name);
for(const x of inst.media){add('imprensa',x.name,x.name);add('jornalista',x.journalist,x.journalist);}
for(const x of w.VIRTUDE_CLASSICOS_SOCIAIS)add('classico',x.name,x.name);
for(const n of new Set(r.map(x=>x.republic)))add('federacao',n,'Liga regional de '+n);
for(const c of m.cups)add('copa',c.year,'Copa do Mundo '+c.year);
for(const [kind,arr] of [['taca',w.VIRTUDE_EXTRAS.cups],['nacoes',w.VIRTUDE_EXTRAS.nations]]){add(kind,1,kind);for(const c of arr)add(kind,c.year,kind+' '+c.year);}add('amistosos',1,'Amistosos internacionais');for(const y of new Set(w.VIRTUDE_EXTRAS.friendlies.map(m=>m.year)))add('amistosos',y,'Amistosos '+y);
for(const id of ['geral','sociedade','tecnologia','territorios','descentralizacao',...w.VIRTUDE_HISTORIA_CONTEMPORANEA.periods.map(x=>x.id)])add('historia',id,'História: '+id);
for(const k of ['copa','origens','fundacoes','movimentos','titulos','temporadas','indice','instituicoes','cronicas','regionais','almanaque'])add(k,1,k);
for(const k of ['A','B','C'])add('liga',k,'Série '+k);
add('seriec',1,'Série C e Torneio de Acesso');for(const c of w.VIRTUDE_EXTRAS.serieC){add('seriec',c.year,c.name+' '+c.year);routes.push(['serie=C&temporada='+c.year,c.name+' '+c.year]);}
for(const x of e){add('temporada',x.year,'Temporada '+x.year);if(x.secondTeams.length)routes.push(['serie=B&temporada='+x.year,'Série B '+x.year]);routes.push(['regionais=1&temporada='+x.year,'Regionais '+x.year]);routes.push(['memoraveis=1&temporada='+x.year,'Partidas memoráveis '+x.year]);}
for(const x of r)routes.push(['regional='+encodeURIComponent(x.republic)+'&temporada='+x.year,'Regional '+x.republic+' '+x.year]);
routes.push(['memoraveis=1','Partidas memoráveis']);
for(let i=1;i<=Math.ceil(p.length/48);i++)routes.push(['jogadores=1'+(i===1?'':'&pagina='+i),'Jogadores']);
for(const cat of new Set(artCatalog.map(x=>x.cat)))for(let i=1;i<=Math.ceil(artCatalog.filter(x=>x.cat===cat).length/80);i++)routes.push(['artes=1&categoria='+cat+(i===1?'':'&pagina='+i),'Artes']);routes.push(['artes=1','Artes']);
function canonical(q){return [...new URLSearchParams(q)].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');}
const compiled=new vm.Script(renderer,{filename:'arquivo-futebol.js'});ctx.URLSearchParams=URLSearchParams;
const pagesDir=path.join(out,'paginas');fs.mkdirSync(pagesDir,{recursive:true});
let count=0;
for(const [q,title] of routes){const key=canonical(q);if(Object.hasOwn(pages,key))continue;const root={innerHTML:''};ctx.document={title:'Virtude',getElementById:()=>root};ctx.location={search:q?'?'+q:''};compiled.runInContext(ctx);
if(!root.innerHTML)throw Error('Página vazia: '+q);
if(/^(taca|nacoes|amistosos|seriec)=/.test(q)&&!/<tbody[^>]*>[\s\S]*?<tr[\s>]/i.test(root.innerHTML))throw Error('Competição sem registros: '+q);
if(q==='taca=2044'&&!root.innerHTML.includes('Taça Virtude · 2044'))throw Error('Rota Taça 2044 incorreta');
if(q==='nacoes=2011'&&!root.innerHTML.includes('2011/12'))throw Error('Rota Nações 2011 incorreta');
const file='paginas/'+crypto.createHash('sha256').update(key).digest('hex').slice(0,24)+'-'+version+'.json';
fs.writeFileSync(path.join(out,file),JSON.stringify({title:ctx.document.title,html:root.innerHTML}));pages[key]=file;if(++count%250===0)console.log('Verbetes consolidados: '+count);}
save('busca',search);
console.log('Total de páginas consolidadas: '+count);

for(const q of ['taca=1','taca=2044','nacoes=1','nacoes=2011','seriec=1','seriec=2044','liga=C','temporada=2054','taca=2054','seriec=2054','copa=2052','nacoes=2053'])if(!pages[q])throw Error('Rota ausente: '+q);
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({version,files,pages,years:e.map(x=>x.year)}));
console.log('Acervo consolidado: '+version);
