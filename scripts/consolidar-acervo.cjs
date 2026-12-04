/* Materializa a reconstrução canônica na publicação, nunca no navegador. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const dir=path.resolve(__dirname,'../dist/dados'),out=path.join(dir,'acervo');
const sources=['contemporanea','temporadas','expansao-temporadas','regionais','artilharia-classica','jogadores','historias-futebol','variacao-temporadas','instituicoes-futebol','calendario-2044','futuro-futebol','copas-mundo','origens-futebol','historia-contemporanea','demografia-2044'];
const w={},ctx=vm.createContext({window:w,console});
const hash=crypto.createHash('sha256');
for(const n of sources){const s=fs.readFileSync(path.join(dir,n+'.js'),'utf8');hash.update(s);console.log('Consolidando '+n);vm.runInContext(s,ctx,{filename:n+'.js'});}
const version=hash.digest('hex').slice(0,16),d=w.VIRTUDE_CONTEMPORANEA,e=w.VIRTUDE_TEMPORADAS,r=w.VIRTUDE_REGIONAIS,p=w.VIRTUDE_JOGADORES,m=w.VIRTUDE_MUNDO;
if(e.length!==55||r.length!==660||m.cups.length!==11||d.seasons.at(-1).year!==2044)throw Error('Acervo incompleto');
if(m.cups.some(c=>c.games.length!==30))throw Error('Copa incompleta');
fs.mkdirSync(out,{recursive:true});
const files={};
function save(n,data){const file=n+'-'+version+'.json';const s=JSON.stringify(data);fs.writeFileSync(path.join(out,file),s);files[n]=file;console.log(n+': '+Buffer.byteLength(s)+' bytes');}
save('base',{VIRTUDE_CONTEMPORANEA:d,VIRTUDE_HISTORIA_CONTEMPORANEA:w.VIRTUDE_HISTORIA_CONTEMPORANEA,VIRTUDE_ORIGENS:w.VIRTUDE_ORIGENS,VIRTUDE_CLASSICOS_SOCIAIS:w.VIRTUDE_CLASSICOS_SOCIAIS,VIRTUDE_DEMOGRAFIA:w.VIRTUDE_DEMOGRAFIA,VIRTUDE_CLUB_ALIASES:w.VIRTUDE_CLUB_ALIASES});
save('pessoas',{VIRTUDE_JOGADORES:p});
save('instituicoes',{VIRTUDE_INSTITUICOES:w.VIRTUDE_INSTITUICOES,VIRTUDE_HISTORIAS:w.VIRTUDE_HISTORIAS});
save('mundo',{VIRTUDE_MUNDO:m});
save('edicoes',{VIRTUDE_TEMPORADAS:e.map(x=>({...x,games:[],secondGames:[],knockout:[],players:{}})),VIRTUDE_REGIONAIS:r.map(x=>({...x,games:[]}))});
for(const x of e)save('ano-'+x.year,{edition:x,regional:r.filter(z=>z.year===x.year)});
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({version,files,years:e.map(x=>x.year)}));
console.log('Acervo consolidado: '+version);
