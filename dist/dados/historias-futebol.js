/* Camada narrativa autoral, carregada depois das súmulas e carreiras. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,P=window.VIRTUDE_JOGADORES;
const generations=[
['Russa','1990–1993','4-4-2','A geração da Oficina','Damião|César Lobo|Alberto Reis|Boris|Nivaldo|Valdo|Edmundo|Régis|Sávio|Clovis Neves|Ari','Silas|Túlio|Miro|Ademir|Joel|Caetano','Clovis Neves|Valdo','Campeã em 1992 e finalista nas quatro primeiras edições. A equipe nasceu em torno de associações de trabalhadores e de uma defesa compacta.'],
['Salvador','1994–1999','4-4-2','A escola do Comércio','Afonso|Celso|Renan Prado|Marçal|Dário|Sérgio Araújo|Renato Silva|Ricardo Machado|Daniel Lima|Jorge Gonçalves|Eduardo Gomes','Vítor Luz|Edgar|Cícero|Nélio|Rafael Pires|Dimas Reis','Jorge Gonçalves|Renato Silva','Campeã em 1995 e vice em 1994 e 1998; consolidou a rivalidade com Brilhante.'],
['Cruzeiro do Sul','1999–2002','4-3-3','A ruptura transiniana','Rômulo|Ariel Paz|Sandro Vale|Júlio Mota|Félix|Bento Vargas|Alex Serpa|Hugo Barros|Ciro Nunes|Leandro Vidal|Miro Campos','Lauro|Rui Prado|Éder|Natan|Sérgio Dias|Lino','Leandro Vidal|Alex Serpa','Primeiro campeão fora do núcleo tradicional de Milles, em 2000, e finalista em 2001.'],
['Águia','2000–2002','4-4-2','O voo de 2001','Ernesto|Davi Mota|Rogério Paes|Lúcio Reis|Marcos Vale|Gilberto Rosa|Álvaro Duarte|Raul Neves|César Maia|Jonas Pires|Délio','Osmar|Téo Luz|Fábio Reis|André Serra|Mauro|Cássio','Jonas Pires|Álvaro Duarte','Campeã de 2001 após final decidida por pênaltis contra Cruzeiro do Sul.'],
['Gavião','2003–2005','4-3-3','A revolução de Chisiague','Anselmo|Roni Dias|Hélio Prado|Jairo Serra|Caio Cruz|Silvio Moura|Paulo Cruz|Sérgio Martins|Ivo Reis|João Torres|Geraldo Luz','Dário Lopes|Nino|Vítor Maia|Renato Reis|Túlio|Nélson Paz','João Torres|Sérgio Martins','Campeã em 2004 e vice em 2005, tornou Chisiague protagonista da Liga.'],
['Atlético Nova Milles','2006–2009','4-4-2','O quadrênio dourado','Eduardo Reis|Célio Pires|Rafael Cruz|Dário Souza|Nuno Alves|Eduardo Oliveira|Cláudio Pereira|Breno Maia|Álvaro Duarte|Cláudio Carvalho|Adriano Lemos','Sérgio Prado|Léo Nunes|Nival|Caetano Dias|Félix Reis|Rui Maia','Cláudio Carvalho|Cláudio Pereira','Quatro finais consecutivas, com bicampeonato em 2007 e 2008.'],
['Sports Bergen','2007–2009','4-3-3','A geração das Colinas','Erik Moraes|Bruno Farias|Nils Prado|Ivo Martins|César Fraga|Lars Reis|Otávio Serra|Rui Bastos|Hugo Reis|André Falk|Mauro Dias','Ernesto Cruz|Nilo|Davi Torres|Téo Prado|Natan Alves|Fábio Luz','André Falk|Lars Reis','Vice em 2007 e campeão em 2009, interrompeu o domínio do Atlético Nova Milles.'],
['Universidade de Wegas','2010–2012','4-4-2','A geração universitária','Vasco Luz|Dário Campos|Teodoro|Cássio Prado|Nilo Cruz|Eduardo Maia|Mário Reis|Gil Vale|Rafael Pires|Davi Fonseca|Lucas Prado','Vítor Cruz|Natan Reis|Rui Campos|Sérgio Luz|Túlio Reis|Paulo Serra','Davi Fonseca|Mário Reis','Vice em 2010 e campeã em 2011.'],
['Ihfarilse','2012–2014','4-3-3','O triênio do Vale','Rafael Maia|João Luz|Bento Cruz|Afonso Reis|Levi Prado|Tiago Pereira|Mateus Vale|Elias Pires|Rui Nunes|Artur Monteiro|Nuno Reis','Ciro Prado|Léo Cruz|Davi Serra|Fábio Vale|Natan Paz|Mauro Reis','Artur Monteiro|Tiago Pereira','Bicampeã em 2012 e 2013, vice em 2014.'],
['Isnymelha','2013–2015','4-4-2','A primavera de Sokeria','Hugo Prado|Rafael Vale|Nilo Pires|Davi Luz|Caio Reis|Mauro Lemos|Samuel Cruz|Nuno Maia|Elias Rocha|Vítor Amaral|Fábio Esteves','Rui Torres|Téo Nunes|Lauro Cruz|Ivo Paz|César Vale|Renato Maia','Vítor Amaral|Samuel Cruz','Campeã em 2014, tornou-se símbolo esportivo de Sokeria.'],
['Misto','2015–2019','4-3-3','A segunda geração dourada','Guilherme Luz|Caio Nunes|Rafael Prado|Davi Cruz|Mauro Vale|Tiago Reis|Davi Fonseca|Nelson Reis|Ivo Duarte|Nelson Andrade|Lucas Maia','Rui Prado|Célio Cruz|Fábio Paz|Léo Reis|Natan Luz|César Maia','Nelson Andrade|Davi Fonseca','Três títulos em cinco temporadas: 2015, 2016 e 2019.'],
['Atlântico','2016–2018','4-4-2','A maré azul','Rui Luz|Caio Prado|Nuno Cruz|César Reis|Léo Vale|Elias Maia|Davi Paz|Hugo Nunes|Mário Serra|Tomás Ribeiro|Ivo Cruz','Vítor Paz|Rafael Reis|Natan Prado|Fábio Maia|Célio Luz|Téo Vale','Tomás Ribeiro|Elias Maia','Vice em 2016 e campeão em 2017.'],
['Russa','2017–2022','4-3-3','A reconstrução da Oficina','André Prado|Nilo Maia|Caio Luz|Bento Reis|Rui Cruz|Elias Vale|Ivan Campos|Samuel Prado|Léo Reis|Miguel Ferraz|Davi Maia','Ciro Nunes|Natan Cruz|Hugo Luz|Vítor Reis|Fábio Prado|Mauro Paz','Miguel Ferraz|Samuel Prado','Finalista em 2017 e campeã em 2018 e 2022.'],
['Salvador','2020–2023','4-3-3','O renascimento do Comércio','Vicente Maia|Rafael Cruz|Nilo Prado|Davi Luz|Hugo Vale|Gabriel Batista|Fernando Santos|Leandro Moura|Ciro Reis|Matias Rocha|Léo Maia','Téo Luz|Vítor Cruz|Célio Prado|Rui Reis|Natan Maia|Fábio Vale','Matias Rocha|Gabriel Batista','Três conquistas em quatro anos, 2020, 2021 e 2023.'],
['Cruzeiro do Sul','2023–2024','4-3-3','A volta da Cruz do Sul','Artur Luz|Caio Reis|Rui Prado|Davi Cruz|Nilo Vale|Marcelo Bastos|Carlos Mendes|Samuel Maia|Léo Nunes|Rodrigo Batista|Ciro Paz','Vítor Prado|Hugo Reis|Célio Luz|Natan Cruz|Rafael Maia|Téo Vale','Rodrigo Batista|Marcelo Bastos','Vice em 2023 e campeão em 2024.']
];
const careers=[
['Valdo','Volante',[['Russa',1990,1995],['Roial FC',1996,1999]],.10],
['Boris','Zagueiro',[['Russa',1990,1996]],.045],
['Sávio','Meia',[['Russa',1990,1994],['Ariba',1995,1999],['Russa',2000,2002]],.14],
['Ricardo Machado','Meia',[['Salvador',1994,1999],['Brilhante',2000,2004]],.13],
['Daniel Lima','Meia',[['Salvador',1994,1999],['Universidade de Wegas',2000,2005]],.12],
['Eduardo Gomes','Atacante',[['Salvador',1994,1999],['Cruzeiro do Sul',2000,2005]],.18],
['Leandro Vidal','Centroavante',[['Cruzeiro do Sul',1999,2004],['Asteca',2005,2008]],.28],
['Alex Serpa','Meia',[['Cruzeiro do Sul',1999,2003],['Extremancia FC',2004,2009]],.16],
['Jonas Pires','Atacante',[['Águia',1998,2004],['Atlético Nova Milles',2005,2009]],.25],
['Sérgio Martins','Meia',[['Gavião',2000,2005],['Asteca',2006,2009]],.15],
['Silvio Moura','Volante',[['Gavião',2000,2008]],.09],
['Cláudio Pereira','Meia',[['Atlético Nova Milles',2005,2010],['Novotining',2011,2015]],.16],
['Eduardo Oliveira','Volante',[['Atlético Nova Milles',2005,2009],['Milles United',2010,2014]],.09],
['André Falk','Atacante',[['Sports Bergen',2004,2011],['Ice Bergen',2012,2016]],.27],
['Lars Reis','Meia',[['Sports Bergen',2004,2013]],.16],
['Mário Reis','Meia',[['Universidade de Wegas',2006,2013],['Wegas City',2014,2018]],.16],
['Vasco Luz','Goleiro',[['Universidade de Wegas',2008,2016]],0],
['Artur Monteiro','Centroavante',[['Ihfarilse',2008,2014],['Isnymelha',2015,2018],['Valada City',2019,2021]],.28],
['Mateus Vale','Volante',[['Ihfarilse',2010,2017]],.10],
['Vítor Amaral','Atacante',[['Isnymelha',2010,2016],['Ihfarilse',2017,2020]],.26],
['Samuel Cruz','Meia',[['Isnymelha',2010,2017]],.15],
['Tiago Reis','Meia',[['Misto',2010,2019],['Atlântico',2020,2023]],.14],
['Tomás Ribeiro','Atacante',[['Atlântico',2012,2019],['Russa',2020,2024]],.25],
['Elias Maia','Meia',[['Atlântico',2013,2020]],.16],
['Miguel Ferraz','Atacante',[['Russa',2015,2023],['Roial FC',2024,2025]],.28],
['Samuel Prado','Meia',[['Russa',2015,2025]],.15],
['Matias Rocha','Centroavante',[['Salvador',2017,2025]],.27],
['Fernando Santos','Meia',[['Salvador',2018,2025]],.14],
['Marcelo Bastos','Meia',[['Cruzeiro do Sul',2020,2025]],.15],
['Carlos Mendes','Volante',[['Cruzeiro do Sul',2020,2025]],.08]
];
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
let seed=765431;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const existing=new Set(P.map(p=>p.name)),newPeople=careers.filter(x=>!existing.has(x[0])).map(([name,position,career,share],i)=>({id:slug(name),name,position,career:career.map(([club,start,end])=>({club,start,end})),debut:career[0][1],retired:career.at(-1)[2]===2025?null:career.at(-1)[2],share,hair:['short','curly','buzz','short'][i%4],skin:['#edc5a7','#b78563','#805036','#d3a181'][i%4],profile:'Integrante de uma geração histórica do futebol de Virtude.',portraitSeed:41+i}));
for(const p of newPeople)for(const c of p.career)if(!d.clubs.some(x=>x.key===c.club&&x.founded<=c.start))throw Error('Carreira '+p.name);
P.push(...newPeople);
const positions={'4-4-2':['Goleiro','Lateral direito','Zagueiro','Zagueiro','Lateral esquerdo','Volante','Meia','Meia','Meia','Atacante','Atacante'],'4-3-3':['Goleiro','Lateral direito','Zagueiro','Zagueiro','Lateral esquerdo','Volante','Meia','Meia','Ponta direita','Centroavante','Ponta esquerda']};
for(const [club,period,formation,name,starters,reserves,stars,context] of generations){const names=starters.split('|');d.historicalSquads.push({club,period,formation,name,context,representative:true,starters:names.map((n,i)=>[positions[formation][i],n]),reserves:reserves.split('|').map((n,i)=>[['Goleiro','Defensor','Defensor','Meia','Meia','Atacante'][i],n]),stars:stars.split('|').map(n=>{const p=P.find(p=>p.name===n);return {name:n,position:p?.position||'Meia',profile:p?.profile||'Destaque da geração.',skin:p?.skin,hair:p?.hair}})});}
const newByName=new Map(newPeople.map(p=>[p.name,p]));
for(const e of E){const slots=[...e.games,...e.knockout,...e.secondGames,...R.filter(x=>x.year===e.year).flatMap(x=>x.games)].flatMap(m=>m.goals.map(g=>({m,g})));for(const x of slots){const p=newByName.get(x.g.player);if(!p)continue;if(p.share&&p.career.some(c=>c.club===x.g.team&&e.year>=c.start&&e.year<=c.end)){x.g.playerId=p.id;continue;}const pool=(e.players[x.g.team]||[]).filter(n=>!P.some(p=>p.name===n));x.g.player=pool[0]||'Rafael Dias';delete x.g.playerId;}
for(const p of newPeople){const c=p.career.find(c=>e.year>=c.start&&e.year<=c.end);if(!c||!p.share)continue;const a=slots.filter(x=>x.g.team===c.club),target=Math.round(a.length*p.share);let n=a.filter(x=>x.g.playerId===p.id).length;const candidates=a.filter(x=>!x.g.playerId).map(x=>({...x,rank:rnd()})).sort((a,b)=>b.rank-a.rank);for(const x of candidates){if(n>=target)break;x.g.player=p.name;x.g.playerId=p.id;n++;}}
}
window.VIRTUDE_HISTORIAS={generations:generations.map(([club,period,formation,name,starters,reserves,stars,context])=>({club,period,name,context})),events:[]};
})();