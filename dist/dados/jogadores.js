/* Carreiras autorais. Identidade estável por jogador, independente do clube. */
(()=>{
const E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS||[],d=window.VIRTUDE_CONTEMPORANEA;
const rows=[
['Vital','Centroavante', [['Ariba',1990,1995],['Águia',1996,1999],['Ariba',2000,2002]],.30,'long','#edc5a7','Finalizador de referência, forte na área.'],
['Goto','Volante',[['Ariba',1990,2003]],.12,'long-red','#edc5a7','Organizador da saída de bola, liderança e chute de média distância.'],
['Bolinho','Atacante',[['Brilhante',1994,2000],['Salvador',2001,2005],['Brilhante',2006,2008]],.32,'short','#805036','Atacante veloz e decisivo, especialista em atacar espaços.'],
['Caro','Meia',[['Brilhante',1994,2000],['Misto',2001,2004],['Universidade de Wegas',2005,2007]],.19,'short','#edc5a7','Meia criativo, com visão de jogo e chegada à área.'],
['Clovis Neves','Atacante',[['Russa',1990,1998],['Roial FC',1999,2001],['Russa',2002,2004]],.29,'short','#b78563','Finalizador de longa carreira e ídolo da Russa.'],
['Marinho Simcity','Atacante',[['Misto',1995,2000],['Atlético Nova Milles',2001,2005],['Misto',2006,2008]],.30,'short','#a67150','Atacante móvel, protagonista da geração campeã de 1997.'],
['Gonzáles','Meia',[['Misto',1995,2000],['Atlântico',2001,2004],['Misto',2005,2009]],.18,'short','#d3a181','Armador de passes verticais e cobranças de falta.'],
['Mendez','Goleiro',[['Ariba',1990,1995],['356 Milles FC',1996,2002]],0,'short','#b68565','Goleiro da geração inaugural do Ariba.'],
['Duarte','Meia',[['Ariba',1990,1995],['Roial FC',1996,1999],['Polis EC',2000,2003]],.12],
['Nico','Ponta',[['Ariba',1990,1995],['Milles United',1996,2001]],.18],
['Tadeu','Ponta',[['Ariba',1990,1995],['Águia',1996,1998],['União FC',1999,2002]],.16],
['Oliveira','Goleiro',[['Misto',1995,2000],['Novotining',2001,2006]],0],
['Teodoro','Zagueiro',[['Misto',1995,2000],['Universidade de Wegas',2001,2005]],.035],
['Luis','Zagueiro',[['Misto',1995,2000],['Saba',2001,2004]],.035],
['Leite','Lateral direito',[['Misto',1995,2000],['Havaianas Topper',2001,2004],['Issis',2005,2007]],.05],
['Paulo','Goleiro',[['Brilhante',1994,2000],['Leopoldina FC',2001,2005]],0],
['Zanoello','Atacante',[['Brilhante',1994,2000],['Cruzeiro do Sul',2001,2004],['Asteca',2005,2008]],.19],
['Helinho','Meia',[['Brilhante',1994,2000],['Salvador',2001,2003],['Leopoldina FC',2004,2007]],.12],
['Jorge Gonçalves','Atacante',[['Salvador',1995,1999],['Gavião',2000,2004],['Salvador',2005,2008]],.23],
['Álvaro Duarte','Meia',[['Milles United',1995,1999],['Águia',2000,2003],['Atlético Nova Milles',2004,2007]],.14],
['Sérgio Araújo','Atacante',[['Salvador',1995,1999],['Brilhante',2000,2003],['Atlântico',2004,2006],['Salvador',2007,2009]],.19],
['Renato Silva','Meia',[['Salvador',1995,1999],['Ihfarilse',2000,2004],['Racia United',2005,2008]],.13],
['Tiago Carvalho','Atacante',[['Trogu FC',2000,2004],['Juu Daixo FC',2005,2007],['Cávia FC',2008,2010],['Trogu FC',2011,2013]],.20],
['João Torres','Atacante',[['Gavião',2000,2004],['Chisiague FC',2005,2008],['Gavião',2009,2012]],.22],
['Hugo Andrade','Meia',[['Asteca',2000,2004],['Cruzeiro do Sul',2005,2008],['Nacional',2009,2012]],.14],
['Rodrigo Esteves','Atacante',[['Salvador',2005,2009],['Brilhante',2010,2013],['Leopoldina FC',2014,2017]],.23],
['Cláudio Carvalho','Atacante',[['Atlético Nova Milles',2005,2009],['Águia',2010,2013],['Milles United',2014,2017]],.23],
['Ivan Campos','Meia',[['Ariba',2005,2009],['Russa',2010,2013],['Ariba',2014,2017]],.14],
['Carlos Carvalho','Zagueiro',[['Roial FC',2005,2009],['União FC',2010,2013],['Polis EC',2014,2017]],.05],
['Abel Monteiro','Atacante',[['Samarith FC',2005,2009],['Xeo Taoju FC',2010,2012],['Ayak Lulykad',2013,2015],['Atlético Taoju',2016,2017],['Samarith Athletic',2018,2019]],.19],
['Davi Fonseca','Atacante',[['Universidade de Wegas',2010,2014],['Misto',2015,2018],['Wegas City',2019,2023]],.22],
['Tiago Pereira','Meia',[['Ihfarilse',2010,2014],['Racia United',2015,2018],['Valada City',2019,2023]],.15],
['Nelson Andrade','Atacante',[['Misto',2015,2019],['Novotining',2020,2023],['Wegas City',2024,2025]],.23],
['Érico Costa','Ponta',[['Havaianas Topper',2015,2019],['Saba',2020,2022],['Issis',2023,2025]],.17],
['Fábio Esteves','Meia',[['Isnymelha',2015,2019],['Estrela Vermelha',2020,2022],['Internacional',2023,2025]],.15],
['Nelson Cardoso','Atacante',[['Gavião',2015,2019],['Tatu',2020,2022],['Tigre',2023,2025]],.20],
['Valter Castro','Atacante',[['Atlético Nova Milles',2020,2024],['Águia',2025,2025]],.21],
['Rodrigo Batista','Atacante',[['Cruzeiro do Sul',2020,2024],['Assírio',2025,2025]],.21],
['Gabriel Batista','Meia',[['Salvador',2020,2024],['Brilhante',2025,2025]],.14],
['Roberto Souza','Atacante',[['Tatu',2020,2024],['Operário Chisiague',2025,2025]],.20]
];
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
let seed=793725;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const people=rows.map(([name,position,career,share,hair,skin,profile],i)=>({id:slug(name),name,position,career:career.map(([club,start,end])=>({club,start,end})),debut:career[0][1],retired:career.at(-1)[2]===2025?null:career.at(-1)[2],share,hair:hair||['short','curly','buzz','short'][i%4],skin:skin||['#edc5a7','#b78563','#805036','#d3a181'][i%4],profile:profile||('Jogador de '+position.toLowerCase()+' com passagens por '+career.length+' etapas de carreira no futebol de Virtude.'),portraitSeed:i+1}));
for(const p of people)for(const c of p.career)if(!d.clubs.some(x=>x.key===c.club&&x.founded<=c.start))throw Error('Carreira inválida '+p.name+' '+c.club);
for(const e of E){const all=[...e.games,...e.knockout,...e.secondGames,...R.filter(x=>x.year===e.year).flatMap(x=>x.games)];const active=new Map(people.map(p=>[p.name,p.career.find(c=>e.year>=c.start&&e.year<=c.end)]));const byName=new Map(people.map(p=>[p.name,p]));const slots=all.flatMap(m=>m.goals.map(g=>({m,g})));
for(const x of slots){const p=byName.get(x.g.player);if(!p)continue;const c=active.get(p.name);if(c?.club===x.g.team&&p.share>0){x.g.playerId=p.id;continue;}const pool=(e.players[x.g.team]||[]).filter(n=>!byName.has(n));const other=slots.find(z=>z.g.team===x.g.team&&!byName.has(z.g.player));x.g.player=pool.length?pool[Math.floor(rnd()*pool.length)]:other?.g.player||'Rafael '+['Amaral','Dias','Lopes','Reis'][Math.floor(rnd()*4)];delete x.g.playerId;}
for(const p of people){const c=active.get(p.name);if(!c||!p.share)continue;const a=slots.filter(x=>x.g.team===c.club),classic=p.career[0]===c&&people.indexOf(p)<7;let target=Math.round(a.length*p.share);if(classic)target=0;let n=a.filter(x=>x.g.playerId===p.id).length;const candidates=a.filter(x=>!x.g.playerId).map(x=>({ ...x,rank:rnd()})).sort((a,b)=>b.rank-a.rank);for(const x of candidates){if(n>=target)break;x.g.player=p.name;x.g.playerId=p.id;n++;}if(e.players[c.club]&&!e.players[c.club].includes(p.name))e.players[c.club].push(p.name);}
}
window.VIRTUDE_JOGADORES=people;
})();