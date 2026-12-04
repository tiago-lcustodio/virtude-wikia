(()=>{
const root=document.getElementById('archive-content'),q=new URLSearchParams(location.search),base='dados/acervo/';
for(const k of [...q.keys()])if(/^utm_/i.test(k)||['fbclid','gclid','msclkid','ref','source'].includes(k.toLowerCase()))q.delete(k);
let stage='manifesto';
function status(t){root.textContent=t;root.setAttribute('aria-busy','true');}
async function json(url){const r=await fetch(url,{cache:url.includes('manifest.json')?'no-store':'default'});if(!r.ok)throw Error('HTTP '+r.status+' · '+url);return r.json();}
function script(src){return new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>bad(Error('Falha ao carregar '+src));document.head.append(s);});}
let renderingError=null;function capture(e){renderingError=e.error||Error(e.message||'Erro de renderização');}
(async()=>{
try{
status('Carregando o arquivo histórico de Virtude…');
const m=await json(base+'manifest.json?loader=7'),get=n=>json(base+m.files[n]);
if(q.has('disciplina')){stage='arquivo disciplinar';await script('js/disciplina.js?v=1');await window.VIRTUDE_DISCIPLINA_PAGE(root,m,base,q);root.removeAttribute('aria-busy');return;}
if(q.has('confrontos')){stage='central de confrontos';await script('js/confrontos.js?v=2');await window.VIRTUDE_CONFRONTOS(root,m,base,q);root.removeAttribute('aria-busy');return;}
const key=[...q].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
const extraRoute=['taca','nacoes','amistosos'].find(k=>q.has(k));
if(m.pages?.[key]){
stage='verbete consolidado';const page=await json(base+m.pages[key]);if(extraRoute&&(!page.html||!/<tbody[^>]*>[\s\S]*?<tr[\s>]/i.test(page.html)))throw Error('Verbete consolidado sem registros: '+key+' · acervo '+m.version);document.title=page.title;root.innerHTML=page.html;root.removeAttribute('aria-busy');if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target){for(let x=target.parentElement;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;target.scrollIntoView();}}return;
}
stage='dados básicos';Object.assign(window,await get('base'));
const simple=q.has('historia'),worldOnly=['copa','selecao','taca','nacoes','amistosos'].some(k=>q.has(k)),indexOnly=!q.toString(),playersOnly=q.has('jogadores'),needsAll=!simple&&!worldOnly&&!indexOnly&&!playersOnly;
const requested=Number(q.get('temporada')),single=needsAll&&Number.isInteger(requested)&&m.years.includes(requested)&&(q.has('regional')||q.has('serie')||(!q.has('memoraveis')&&!q.has('regionais')&&[...q.keys()].every(k=>k==='temporada')));
stage='catálogos';
const categories=['edicoes','instituicoes'];if(!simple&&!indexOnly)categories.push('pessoas');if(!simple)categories.push('mundo');
await Promise.all(categories.map(async n=>Object.assign(window,await get(n))));
if(m.files.disciplina)window.VIRTUDE_DISCIPLINA=await get('disciplina');
if(extraRoute&&!(window.VIRTUDE_EXTRAS?.[extraRoute==='taca'?'cups':extraRoute==='nacoes'?'nations':'friendlies']?.length))throw Error('Competições adicionais ausentes do acervo');
if(needsAll){stage='partidas';const years=single?[requested]:m.years;let done=0;const packs=[];for(let i=0;i<years.length;i+=6){const a=await Promise.all(years.slice(i,i+6).map(y=>get('ano-'+y)));packs.push(...a);done+=a.length;status('Carregando partidas… '+done+' / '+years.length+' temporadas');}
const byYear=new Map(packs.map(x=>[x.edition.year,x]));window.VIRTUDE_TEMPORADAS=window.VIRTUDE_TEMPORADAS.map(e=>byYear.get(e.year)?.edition||e);const regional=new Map(packs.flatMap(x=>x.regional.map(r=>[r.year+'|'+r.republic,r])));window.VIRTUDE_REGIONAIS=window.VIRTUDE_REGIONAIS.map(r=>regional.get(r.year+'|'+r.republic)||r);}
stage='renderização';status('Montando o verbete…');await script('dados/artes-contemporaneas.js?v=7');window.addEventListener('error',capture);await script('js/arquivo-futebol.js?v=23');window.removeEventListener('error',capture);if(renderingError)throw renderingError;root.removeAttribute('aria-busy');
}catch(e){window.removeEventListener('error',capture);console.error('Arquivo de Virtude:',stage,e);root.removeAttribute('aria-busy');root.replaceChildren();const h=document.createElement('h2'),p=document.createElement('p'),detail=document.createElement('pre'),retry=document.createElement('button');h.textContent='Não foi possível abrir o arquivo';p.textContent='Falha na etapa: '+stage+'. Tente novamente após a publicação terminar.';detail.textContent=String(e.message||e);detail.style.whiteSpace='pre-wrap';retry.textContent='Tentar novamente';retry.onclick=()=>location.reload();root.append(h,p,detail,retry);}
})();
})();