/* Visual system: approved raster assets override explicitly provisional vector illustrations. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA;
const slug=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const manifest={
  "cities/nova-milles": {
    "path": "assets/contemporary/cities/nova-milles.webp",
    "name": "Nova Milles",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "5458fadcd2514affe35057d17f17971613c88687b973df0004593362a5d2a8e5",
    "source": "a_detailed_oil_painting_style_cityscape_of_a_large.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "cities/356-milles": {
    "path": "assets/contemporary/cities/356-milles.webp",
    "name": "356 Milles",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "f0ee2076d138626c6c10f1f8e32ce602ceaed5cae9d5d5b5ab09159d589f9597",
    "source": "a_detailed_cinematic_painted_cityscape_of_an_indus.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "cities/roial": {
    "path": "assets/contemporary/cities/roial.webp",
    "name": "Roial",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "eb37bbdaa623f6ec85c933d0f191b93227eb58ec30324005f381ae76bb1c1332",
    "source": "a_detailed_oil_painting_style_panoramic_cityscape.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "cities/wegas": {
    "path": "assets/contemporary/cities/wegas.webp",
    "name": "Wegas",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "a0ea99d3315a0345cd98fad07b90b29583da45aed3fbfc8df24419124cd3f9ec",
    "source": "a_detailed_painted_oil_style_cityscape_at_sunset_d.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "cities/ihfarilse": {
    "path": "assets/contemporary/cities/ihfarilse.webp",
    "name": "Ihfarilse",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "91f6b971d27d100b5c3a077dbcd317c1511dcdaf0c9b6288c7aa53dfd5905087",
    "source": "a_detailed_painterly_oil_style_landscape_cityscap.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "cities/isnymelha": {
    "path": "assets/contemporary/cities/isnymelha.webp",
    "name": "Isnymelha",
    "lot": 1,
    "width": 1672,
    "height": 941,
    "sha256": "3b403373fca192b9ba1c18c8c2f6c8c3589050de7c47d53ce5d6fdba4dd10bce",
    "source": "a_detailed_oil_painting_style_cityscape_of_a_grand.png",
    "notes": "Panorama editorial; arquitetura representativa."
  },
  "players/vital": {
    "path": "assets/contemporary/players/vital.webp",
    "name": "Vital",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "411dc776de5c53e5845a808a62282778d601f24ab1a53efa1959cb14ad550a03",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/goto": {
    "path": "assets/contemporary/players/goto.webp",
    "name": "Goto",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "331385eb806352868682d2a89df49b4c663edd625b3af1022d5a564aabb5df65",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/bolinho": {
    "path": "assets/contemporary/players/bolinho.webp",
    "name": "Bolinho",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "58a4fc260664c5217fc8e52a22bd71ab61a34537b9059f5b293bbc434077722b",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/caro": {
    "path": "assets/contemporary/players/caro.webp",
    "name": "Caro",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "bfa73889e358e2bffd25c3bfc2b16d9a7a65028b1dc04d82520a57086099e51b",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/clovis-neves": {
    "path": "assets/contemporary/players/clovis-neves.webp",
    "name": "Clovis Neves",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "3a09bd2ea24e2b5e37e24bd6a0d60328c7e59759f4eb245e111fc1050574cfe0",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/marinho-simcity": {
    "path": "assets/contemporary/players/marinho-simcity.webp",
    "name": "Marinho Simcity",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "8b331f02216ece452ff6ebd53762e1e693745e39c2efe29d5ddbdd87ab176cf0",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "players/gonzales": {
    "path": "assets/contemporary/players/gonzales.webp",
    "name": "Gonzáles",
    "lot": 2,
    "width": 360,
    "height": 480,
    "sha256": "07f3a2c315a4c7d70d37c22deb8fcaa2468e28431bbcc1d8fb9ce9d886add845",
    "source": "a_painted_oil_style_portrait_collage_of_seven_male.png",
    "notes": "Recorte individual da prancha; tons do uniforme aproximados artisticamente."
  },
  "stadiums/356-milles-estadio-dos-trilhos": {
    "path": "assets/contemporary/stadiums/356-milles-estadio-dos-trilhos.webp",
    "name": "356 Milles | Estádio dos Trilhos",
    "lot": 3,
    "width": 1672,
    "height": 941,
    "sha256": "2fdd4ed0ab2ce7beab7bfa7b8de5b4c475f3cdb6d4e75fd72816e42c50cd1578",
    "source": "a_detailed_painted_illustrated_aerial_cityscape_a.png",
    "notes": "Pintura individual original."
  },
  "stadiums/leopoldina-estadio-das-chamines": {
    "path": "assets/contemporary/stadiums/leopoldina-estadio-das-chamines.webp",
    "name": "Leopoldina | Estádio das Chaminés",
    "lot": 3,
    "width": 834,
    "height": 197,
    "sha256": "f799dcf3b9746c5289273781b6eae6b527d21cbab0bbffc398827c83f611d95c",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/leopoldina-estadio-do-comercio": {
    "path": "assets/contemporary/stadiums/leopoldina-estadio-do-comercio.webp",
    "name": "Leopoldina | Estádio do Comércio",
    "lot": 3,
    "width": 834,
    "height": 197,
    "sha256": "ad1c6efd3506a359878e2f090b427cf148e08c3b1de2bd042eaeab1e071fb546",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/wegas-estadio-mar-estreito": {
    "path": "assets/contemporary/stadiums/wegas-estadio-mar-estreito.webp",
    "name": "Wegas | Estádio Mar Estreito",
    "lot": 3,
    "width": 834,
    "height": 170,
    "sha256": "d8e6b7e929281556fced98daa6e71af8caf146d7ce63caecd090d757dcfca058",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/356-milles-arena-da-oficina": {
    "path": "assets/contemporary/stadiums/356-milles-arena-da-oficina.webp",
    "name": "356 Milles | Arena da Oficina",
    "lot": 3,
    "width": 834,
    "height": 170,
    "sha256": "a22fdd68a4d0a79b2210ed779582ee49fd98640dfe26543b151394a6d65048df",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/wegas-estadio-universitario": {
    "path": "assets/contemporary/stadiums/wegas-estadio-universitario.webp",
    "name": "Wegas | Estádio Universitário",
    "lot": 3,
    "width": 834,
    "height": 168,
    "sha256": "4aa133806c9d1b1fd942c2976b88d1a0a8ffb2883f131d8b40ca93fc5f26a68a",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/extremancia-estadio-da-cruz-do-sul": {
    "path": "assets/contemporary/stadiums/extremancia-estadio-da-cruz-do-sul.webp",
    "name": "Extremancia | Estádio da Cruz do Sul",
    "lot": 3,
    "width": 834,
    "height": 185,
    "sha256": "a1d189a9ca479ed255b1e37244be488cc26f4bc2ee383196ea771f88d2c86fc4",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/nova-milles-estadio-nova-aurora": {
    "path": "assets/contemporary/stadiums/nova-milles-estadio-nova-aurora.webp",
    "name": "Nova Milles | Estádio Nova Aurora",
    "lot": 3,
    "width": 834,
    "height": 185,
    "sha256": "5e424a2ac9ff5ad2a505d808accb4ae10d3eb24c1d9e24b6e3771b02a03a065a",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/cidade-de-chisiague-estadio-do-gaviao": {
    "path": "assets/contemporary/stadiums/cidade-de-chisiague-estadio-do-gaviao.webp",
    "name": "Cidade de Chisiague | Estádio do Gavião",
    "lot": 3,
    "width": 834,
    "height": 208,
    "sha256": "d61982d2653503f1b0b6b28af063c06d5f8c5fdacb79cb4b887da2d66b8ae604",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  },
  "stadiums/nova-milles-estadio-da-aguia": {
    "path": "assets/contemporary/stadiums/nova-milles-estadio-da-aguia.webp",
    "name": "Nova Milles | Estádio da Águia",
    "lot": 3,
    "width": 834,
    "height": 208,
    "sha256": "c2b3a7c3c91fe6761fe2780f8bcd0b6b74207d0bede98a7b1dbeb1117bdcefb2",
    "source": "a_detailed_montage_illustration_a_grid_collage_of.png",
    "notes": "Recorte panorâmico de prancha sem legendas, associação editorial pelo contexto visual; proporção original preservada."
  }
}; // Only verified, approved files belong here.
const ratios={cities:'16:9',countries:'16:9',stadiums:'16:9',players:'3:4',officials:'3:4',referees:'3:4',journalists:'3:4',matches:'16:9',supporters:'3:2',media:'3:4',crests:'1:1',kits:'3:4'};
const hash=s=>[...String(s)].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7919);
const prefix='Ilustração editorial semirrealista, pintura digital documental, textura discreta, proporções naturais, iluminação plausível, paleta natural moderadamente dessaturada. Entidade inteiramente ficcional de Virtude. ';
const specs={cities:'Panorama urbano arquitetônico; respeitar descrição e contexto geográfico.',countries:'Paisagem territorial representativa, sem inventar fronteiras.',stadiums:'Vista aérea oblíqua de estádio e entorno urbano, respeitar capacidade.',players:'Retrato de busto com uniforme oficial e características físicas estabelecidas.',officials:'Retrato institucional; traje social para dirigente ou esportivo para técnico.',referees:'Retrato editorial de árbitro, sem inventar biografia.',journalists:'Retrato editorial de jornalista.',matches:'Pintura esportiva documental do momento histórico descrito, respeitar época e súmula.',supporters:'Bandeira gráfica autoral, respeitar nome e cores.',media:'Capa conceitual de imprensa, tipografia compatível com a época.',crests:'Escudo vetorial conforme geometria, símbolos e cores do catálogo.',kits:'Uniforme técnico vetorial: camisa, calção e meias, cores e padrão oficiais.'};
function vector(cat,name,meta={}){
const seed=hash(cat+name),rand=i=>((hash(seed+'|'+i)%10000)/10000),col=meta.color||'#426c72',id='art-'+slug(cat+'-'+name),portrait=['players','officials','referees','journalists'].includes(cat),wide=!portrait&&cat!=='media';
const W=portrait||cat==='media'?300:640,H=portrait||cat==='media'?400:cat==='supporters'?426:360;
let body='';
if(portrait){
const skin=meta.skin||['#d9af8b','#a97958','#80543f','#e2c2a5'][seed%4],hair=meta.hair==='long-red'?'#a44a2e':['#302b28','#4a4038','#77665a','#252929'][seed%4],long=String(meta.hair||'').startsWith('long'),shirt=meta.color||'#334651',accent=meta.accent||shirt;
body='<circle cx="150" cy="155" r="117" fill="#dce0d6"/>'+(long?'<path d="M73 156Q50 41 150 43Q250 42 227 156L240 270H60Z" fill="'+hair+'"/>':'')+'<path d="M18 400V326Q25 273 111 249H189Q275 273 282 326V400Z" fill="'+shirt+'"/>'+(meta.pattern==='stripes'?'<path d="M65 270H90V400H65ZM133 260H158V400H133ZM201 270H226V400H201Z" fill="'+accent+'"/>':'')+'<path d="M117 221H183V265Q150 286 117 265Z" fill="'+skin+'"/><ellipse cx="150" cy="151" rx="'+(62+seed%8)+'" ry="88" fill="'+skin+'"/><path d="M87 137Q62 53 150 51Q232 52 213 136L193 109Q148 120 104 101Z" fill="'+hair+'"/><path d="M109 148L132 145M168 145L191 148" stroke="'+hair+'" stroke-width="5" fill="none"/><ellipse cx="121" cy="160" rx="6" ry="4" fill="#332e29"/><ellipse cx="179" cy="160" rx="6" ry="4" fill="#332e29"/><path d="M150 162L143 193H157M131 216Q150 225 169 216" stroke="#765647" stroke-width="3" fill="none"/><path d="M112 255Q150 289 188 255" stroke="#e8e7df" stroke-width="6" fill="none"/>';
}else if(cat==='stadiums'||cat==='matches'){
body='<path d="M0 135L180 76L360 116L640 54V360H0Z" fill="#a6b4aa"/>';
for(let i=0;i<15;i++){const x=rand(i)*640,y=80+rand(i+33)*100;body+='<rect x="'+x+'" y="'+y+'" width="'+(20+rand(i+66)*60)+'" height="35" fill="#8d9996"/>';}
body+='<ellipse cx="320" cy="215" rx="280" ry="130" fill="#6e7c80"/><ellipse cx="320" cy="205" rx="253" ry="110" fill="#c8cecb"/><ellipse cx="320" cy="205" rx="209" ry="84" fill="'+col+'"/><rect x="180" y="147" width="280" height="116" rx="3" fill="#466f51"/><path d="M320 147V263" stroke="#e6eee1" stroke-width="2"/><circle cx="320" cy="205" r="22" stroke="#e6eee1" stroke-width="2" fill="none"/><rect x="185" y="152" width="270" height="106" fill="none" stroke="#e6eee1"/>';
if(cat==='matches')for(let i=0;i<12;i++){const x=195+rand(i)*250,y=160+rand(i+40)*88;body+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#e8d8c2"/><path d="M'+(x-4)+' '+(y+5)+'h8v12h-8z" fill="'+(i%2?col:'#f0e8d9')+'"/>';}
}else if(cat==='supporters'){body='<path d="M0 0H640V426H0Z" fill="'+col+'"/><path d="M0 360L640 65V145L0 440Z" fill="#f0e8d8" opacity=".7"/><circle cx="320" cy="213" r="100" fill="#223b44" stroke="#f0e8d8" stroke-width="5"/><path d="M320 125L345 187L412 190L361 233L378 298L320 261L262 298L279 233L228 190L295 187Z" fill="#e6cc90"/>'; }
else if(cat==='media'){body='<rect x="17" y="17" width="266" height="366" fill="#f2eee3" stroke="#7c8a88"/><text x="150" y="45" text-anchor="middle" font-size="15" fill="#263b45" font-weight="bold">'+esc(name.slice(0,28))+'</text><path d="M28 55H272" stroke="#263b45" stroke-width="3"/><rect x="28" y="70" width="244" height="140" fill="'+col+'"/><ellipse cx="150" cy="146" rx="95" ry="48" fill="#b6c5b8"/><rect x="95" y="116" width="110" height="60" fill="#48694d"/>';for(let i=0;i<12;i++)body+='<path d="M28 '+(225+i*12)+'H'+(200+rand(i)*70)+'" stroke="#a1a49a" stroke-width="3"/>';}
else{const type=meta.type||'',water=['port','river','beach','coast'].includes(type);body='<path d="M0 180L96 91L180 153L295 68L410 137L530 83L640 165V360H0Z" fill="#a5b6ae"/><path d="M0 205L155 150L280 192L440 135L640 192V360H0Z" fill="#849b94"/>';for(let i=0;i<34;i++){const x=i*21-18,h=25+rand(i)*110,y=253-h,w=17+rand(i+50)*24;body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+['#5c777c','#768b8c','#87928b','#b3b4a3','#6a8180'][i%5]+'"/>';for(let z=0;z<Math.floor(h/13);z++)body+='<path d="M'+(x+5)+' '+(y+7+z*13)+'h'+Math.max(4,w-10)+'" stroke="#d8d9c9" stroke-width="3" opacity=".65"/>';}body+='<path d="M0 260H640V360H0Z" fill="'+(water?'#719aa3':'#a2aa9a')+'"/><path d="M0 310L640 270M0 330L640 290" stroke="#dce1d4" stroke-width="2" opacity=".6"/>';}
return '<svg class="vc-art" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Ilustração vetorial provisória de '+esc(name)+'"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="#dbe4e0"/><stop offset="1" stop-color="#b9c7c0"/></linearGradient></defs><rect width="'+W+'" height="'+H+'" fill="url(#'+id+')"/>'+body+'</svg>';
}
function art(cat,name,meta={}){const key=cat+'/'+slug(name),entry=manifest[key];return '<figure class="vc-figure vc-'+cat+'">'+(entry?'<img loading="lazy" src="'+esc(entry.path)+'" alt="'+esc(name)+'">':vector(cat,name,meta))+'<figcaption>'+esc(name)+' · '+(entry?'Ilustração editorial':'Ilustração vetorial provisória')+'</figcaption></figure>';}
function catalog(){const p=window.VIRTUDE_JOGADORES||[],I=window.VIRTUDE_INSTITUICOES||{},E=window.VIRTUDE_TEMPORADAS||[],rows=[];const add=(cat,name,meta={})=>{const key=cat+'/'+slug(name);if(rows.some(x=>x.key===key))return;rows.push({cat,name,key,ratio:ratios[cat],status:manifest[key]?'Aprovada':['crests','kits'].includes(cat)?'Vetor existente':'Provisória',path:'assets/contemporary/'+key+'.webp',prompt:prefix+specs[cat]+' '+name+'. '+(meta.context||'')+' Formato '+ratios[cat]+'. Sem marcas reais.'});};
for(const c of d.cities)add('cities',c.name,{context:c.description});for(const n of d.republics)add('countries',n,{context:d.cities.filter(c=>c.republic===n).map(c=>c.name).join(', ')});for(const c of d.clubs){add('stadiums',c.stadium.city+' | '+c.stadium.name,{context:'Capacidade '+c.stadium.capacity+'; mandante '+c.name});add('crests',c.name,{context:JSON.stringify(c.badge)});for(const [k,v] of [['titular',c.home],['reserva',c.away]])add('kits',c.name+' '+k,{context:JSON.stringify(v)});}
for(const x of p){const c=d.clubs.find(c=>c.key===x.career[0].club);add('players',x.name,{context:x.position+'; estreia '+x.debut+'; pele '+x.skin+'; cabelo '+x.hair+'; uniforme '+JSON.stringify(c?.home)});}
for(const x of I.presidents||[])add('officials',x.name,{context:'Presidência da Liga, '+x.start+'–'+x.end});for(const x of I.officials||[]){add('officials',x.president,{context:'Presidente de '+x.club+' '+x.start+'–'+x.end});add('officials',x.coach,{context:'Técnico de '+x.club+' '+x.start+'–'+x.end});}
for(const x of I.supporters||[])add('supporters',x.name,{context:x.club+'; '+x.identity});for(const x of I.media||[]){add('media',x.name,{context:'Fundado em '+x.founded+'; '+x.description});add('journalists',x.journalist,{context:x.name});}
const matches=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]);for(const x of window.VIRTUDE_REGIONAIS||[])matches.push(...x.games);for(const n of new Set(matches.map(m=>m.referee)))add('referees',n);for(const e of E){const m=e.knockout.at(-1);add('matches',e.year+' final',{context:m.home+' '+m.score.join('–')+' '+m.away+'; '+m.stadium+'; '+m.goals.map(g=>g.player+' '+g.minute).join(', ')});}
return rows;}
window.VIRTUDE_ART={art,catalog,manifest,slug};
})();