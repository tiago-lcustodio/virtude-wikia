'use strict';
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA, $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(), fmt=n=>n.toLocaleString('pt-BR');
const options=(id,values)=>{$(id).insertAdjacentHTML('beforeend',[...new Set(values)].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(v=>'<option>'+esc(v)+'</option>').join(''));};
const republic=n=>'República '+(['Rácia','Cávia'].includes(n)?'da ':'de ')+n;
$('republics').innerHTML=d.republics.map(n=>'<span>'+esc(republic(n))+'</span>').join('');
$('metro-stats').innerHTML=d.cities.filter(c=>c.population).map(c=>'<div class="stat"><strong>'+fmt(c.population)+'</strong><small>'+esc(c.name)+'</small></div>').join('');
options('city-republic',d.cities.map(c=>c.republic));
function cities(){const q=norm($('city-search').value),r=$('city-republic').value, list=d.cities.filter(c=>norm(c.name+' '+c.description).includes(q)&&(!r||c.republic===r));$('city-count').textContent=list.length+' cidades';$('city-grid').innerHTML=list.map(c=>'<article class="city"><small>'+esc(republic(c.republic))+'</small><h3>'+esc(c.name)+'</h3><strong>'+(c.population?fmt(c.population):'500 mil – 1 milhão')+' habitantes</strong><p>'+esc(c.description)+'</p></article>').join('');}
let serial=0;
function kit(k,label){const [pattern,shirt,accent,shorts,socks]=k,id='kit-'+(++serial),shape='M28 8L42 3Q50 13 58 3L72 8L94 25L81 43L72 36V69H28V36L19 43L6 25Z';let decoration='';if(pattern==='diag')decoration='<path d="M10 3L24 -7L94 62L80 76Z" fill="'+accent+'"/>';if(pattern==='stripes')decoration=[29,45,61].map(x=>'<rect x="'+x+'" y="0" width="8" height="72" fill="'+accent+'"/>').join('');if(pattern==='band')decoration='<rect x="44" y="0" width="12" height="72" fill="'+accent+'"/>';if(pattern==='half')decoration='<rect x="50" y="0" width="50" height="72" fill="'+accent+'"/>';
return '<div class="kit"><svg viewBox="0 0 100 145" role="img" aria-label="'+esc(label)+'"><defs><clipPath id="'+id+'"><path d="'+shape+'"/></clipPath></defs><path d="'+shape+'" fill="'+shirt+'" stroke="#74828a" stroke-width="1.3"/><g clip-path="url(#'+id+')">'+decoration+'</g><path d="'+shape+'" fill="none" stroke="#74828a" stroke-width="1.3"/><path d="M42 3Q50 19 58 3" fill="none" stroke="#74828a" stroke-width="1.1"/><path d="M29 75H71L76 107H53L50 91L47 107H24Z" fill="'+shorts+'" stroke="#74828a" stroke-width="1.2"/><rect x="31" y="113" width="13" height="28" rx="2" fill="'+socks+'" stroke="#74828a"/><rect x="56" y="113" width="13" height="28" rx="2" fill="'+socks+'" stroke="#74828a"/></svg>'+esc(label)+'</div>';}
$('club-total').textContent=d.clubs.length;$('season-total').textContent=d.seasons.length;
options('club-city',d.clubs.map(c=>c.city));
function clubs(){const q=norm($('club-search').value),city=$('club-city').value,list=d.clubs.filter(c=>norm(c.name+' '+c.key).includes(q)&&(!city||c.city===city));$('club-count').textContent=list.length+' clubes';$('club-grid').innerHTML=list.map(c=>'<article class="club"><small>'+esc(c.city)+'</small><h3>'+esc(c.name)+'</h3><div class="kits">'+kit(c.home,'Uniforme 1')+kit(c.away,'Uniforme 2')+'</div></article>').join('');}
const full=key=>d.clubs.find(c=>c.key===key)?.name||key;
$('seasons').innerHTML=d.seasons.map(s=>'<tr><td>'+s.year+'</td><td><strong>'+esc(full(s.champion))+'</strong></td><td>'+esc(full(s.runner))+'</td></tr>').join('');
const tally=new Map(d.clubs.map(c=>[c.key,[0,0]]));for(const s of d.seasons){for(const [key,i] of [[s.champion,0],[s.runner,1]]){if(!tally.has(key))tally.set(key,[0,0]);tally.get(key)[i]++;}}
$('titles').innerHTML=[...tally].sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]||full(a[0]).localeCompare(full(b[0]),'pt-BR')).map(([key,[wins,seconds]])=>'<tr><td>'+esc(full(key))+'</td><td>'+wins+'</td><td>'+seconds+'</td></tr>').join('');
$('ranking').innerHTML=d.ranking.map(k=>'<li>'+esc(full(k))+'</li>').join('');
$('city-search').addEventListener('input',cities);$('city-republic').addEventListener('change',cities);$('club-search').addEventListener('input',clubs);$('club-city').addEventListener('change',clubs);cities();clubs();
})();
