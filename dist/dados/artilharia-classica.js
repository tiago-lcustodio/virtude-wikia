/* Recalibração autoral de artilharia: não altera placares, datas, minutos ou divisões. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS||[];
const profiles=[
{club:'Ariba',start:1990,end:1995,players:[['Vital',.43],['Goto',.19]]},
{club:'Russa',start:1990,end:1998,players:[['Clovis Neves',.51]]},
{club:'Brilhante',start:1994,end:2000,players:[['Bolinho',.43],['Caro',.23]]},
{club:'Misto',start:1995,end:2000,players:[['Marinho Simcity',.44],['Gonzáles',.24]]}
];
let seed=827193;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
for(const e of E){
const matches=[...e.games,...e.knockout,...e.secondGames,...R.filter(x=>x.year===e.year).flatMap(x=>x.games)];
for(const p of profiles.filter(p=>e.year>=p.start&&e.year<=p.end)){
const slots=matches.flatMap(m=>m.goals.filter(g=>g.team===p.club).map(g=>({m,g})));
if(!slots.length)continue;
const names=p.players.map(x=>x[0]);
const used=new Set();
// Preserve existing goals of the stars, especially the historical 1990 final.
for(const [name,share] of p.players){
let own=slots.filter(x=>x.g.player===name);for(const x of own)used.add(x);
}
// Choose only goals currently assigned to other players; keep a diverse supporting cast.
for(const [name,share] of p.players){
const target=Math.max(Math.round(slots.length*share),slots.length>=5?1:0);
let count=slots.filter(x=>x.g.player===name).length;
const byMatch=new Map();for(const x of slots.filter(x=>x.g.player===name))byMatch.set(x.m,(byMatch.get(x.m)||0)+1);
const candidates=slots.filter(x=>!used.has(x)&&!names.includes(x.g.player)&&!(e.year===1990&&x.m.phase==='Final')).map(x=>({...x,rank:rnd()+(x.m.phase==='Final'?.24:x.m.phase==='Semifinal'?.12:0)})).sort((a,b)=>b.rank-a.rank);
for(const limit of [2,3,Infinity]){
for(const x of candidates){if(count>=target)break;if(names.includes(x.g.player)||(byMatch.get(x.m)||0)>=limit)continue;x.g.player=name;count++;byMatch.set(x.m,(byMatch.get(x.m)||0)+1);}
if(count>=target)break;
}
if(e.players[p.club]&&!e.players[p.club].includes(name))e.players[p.club].push(name);
}
}
}
})();