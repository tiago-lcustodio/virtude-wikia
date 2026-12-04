/* Nomes esportivos: camada editorial posterior à geração das súmulas. */
(()=>{
const P=window.VIRTUDE_JOGADORES,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,M=window.VIRTUDE_MUNDO;
const hash=s=>[...s].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7919);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nick=['Tico','Tuca','Zico','Neco','Tatu','Pingo','Foguete','Fumaça','Pardal','Sabiá','Canário','Galo','Corvo','Lobo','Puma','Grilo','Besouro','Trovão','Relâmpago','Flecha','Faísca','Muralha','Farol','Maestro','Pistão','Trilho','Martelo','Bola','Bolota','Biscoito','Pipoca','Caju','Jambo','Pimenta','Café','Fubá','Dourado','Azulão','Brasa','Carvão','Vento','Nuvem','Canoa','Veleiro','Marujo','Nino','Naná','Didi','Dudu','Beto','Binho','Juninho','Tininho','Zezé','Jajá','Kiko','Lelé','Zeca','Teté','Téo','Tito','Tobias','Nando','Cacá','Kadu','Kiko','Magrão','Baixinho','Gigante','Sombra','Risco','Fera','Pantera','Raposa','Estrela','Cometa','Saturno','Falcão','Águia','Gavião','Tigre','Onça','Bambu','Capim','Prego','Parafuso','Rochedo','Pedreira','Mestre','Capitão','Professor','Poeta','Mago','Duque','Barão','Príncipe','Fino','Canhota','Finta','Toque','Chapa','Curva','Ponte','Túnel','Dínamo','Motor','Vapor','Norte','Sul','Leste','Oeste'];
const reserved=new Set(P.filter(p=>p.debut<2026&&!p.internationalArchive).map(p=>norm(p.name))),byId=new Map(),byOld=new Map();
const taken=new Map();function use(n,p){let k=norm(n),a=taken.get(k)||[];if(a.some(q=>q.nationality===p.nationality&&q.debut<= (p.retired||2044)&&p.debut<= (q.retired||2044)))return false;a.push(p);taken.set(k,a);return true;}
for(const p of P){const old=p.name;p.civilName=old;let name=old;
if(!(p.debut<2026&&!p.internationalArchive)&&old.includes(' ')){const parts=old.split(' '),h=hash(p.id),candidates=h%100<17?[nick[h%nick.length],nick[(h>>>8)%nick.length],parts[0],parts.at(-1)]:h%100<83?[parts[h%parts.length],parts[0],parts.at(-1),parts[1],nick[h%nick.length]]:[parts.slice(0,2).join(' '),parts.at(-1),parts[0]];
name=candidates.find(n=>!reserved.has(norm(n))&&use(n,p))||parts[0]+' '+parts.at(-1);
}else use(name,p);
p.name=name;p.sportName=name;byId.set(p.id,p);byOld.set(old,name);}
const games=E.flatMap(e=>[...e.games,...e.secondGames,...e.knockout]).concat(R.flatMap(r=>r.games),M.cups.flatMap(c=>c.games));
for(const m of games)for(const g of m.goals){const p=byId.get(g.playerId);if(p)g.player=p.name;}
for(const e of E)for(const [k,a] of Object.entries(e.players||{}))if(Array.isArray(a))e.players[k]=a.map(n=>typeof n==='string'?(byOld.get(n)||n):n);
for(const e of window.VIRTUDE_HISTORIAS.events){if(Array.isArray(e.players))e.players=e.players.map(n=>byOld.get(n)||n);for(const field of ['title','body'])if(typeof e[field]==='string')for(const [old,n] of byOld)if(old!==n&&e[field].includes(old))e[field]=e[field].split(old).join(n);}
window.VIRTUDE_NOMES_ESPORTIVOS=true;
})();