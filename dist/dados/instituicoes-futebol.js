/* Instituições e memória das partidas. Camada posterior à consolidação das carreiras. */
(()=>{
const d=window.VIRTUDE_CONTEMPORANEA,E=window.VIRTUDE_TEMPORADAS,R=window.VIRTUDE_REGIONAIS,L=window.VIRTUDE_HISTORIAS;
const presidents=[
['Álvaro Mendonça',1990,1994,'Pacto fundador e expansão da divisão única.'],
['Helena Vasques',1995,2000,'Criação da Série B, profissionalização administrativa e consolidação da pirâmide.'],
['Otávio Serrano',2001,2008,'Contratos comerciais coletivos e debate sobre distribuição de receitas.'],
['Marta Vilar',2009,2016,'Licenciamento dos clubes, transparência e representação das federações.'],
['Renato Alencar',2017,2022,'Direitos de transmissão, disciplina financeira e modernização da arbitragem.'],
['Lúcia Valença',2023,2025,'Integração regional, revisão das receitas e diálogo com as torcidas.']
].map(([name,start,end,description])=>({name,start,end,description}));
const rows=[
['Ariba','Antônio Ferraz','Marcos Saldanha',1990,1995,'Locomotiva Popular',1991,'Tradição ferroviária; defesa de ingressos populares.'],
['Russa','Elisa Montenegro','Raul Mendonça',1990,1993,'Comando da Oficina',1990,'Associativismo industrial e participação de sócios.'],
['Brilhante','Augusto Nardini','Celso Valente',1994,2000,'Chaminé em Festa',1993,'Pressão por títulos e equilíbrio entre folha salarial e receitas.'],
['Salvador','Beatriz Almeida','Vicente Machado',1994,1999,'Bancada do Comércio',1992,'Representação dos bairros comerciais e cobrança por transparência.'],
['Misto','Rogério Paiva','Armando Silveira',1995,2000,'Maré de Wegas',1993,'Formação de jovens e defesa da identidade local.'],
['Cruzeiro do Sul','Miguel Barreto','Hélio Vargas',1999,2002,'Cruz do Sul Popular',1998,'Representatividade de Transinia e distribuição de receitas.'],
['Águia','Lídia Tavares','Renato Nogueira',2000,2002,'Asas da Capital',1994,'Investimento técnico e preços acessíveis.'],
['Gavião','Duarte Lemos','Sérgio Valadares',2003,2005,'Bando do Gavião',1995,'Identidade de Chisiague e infraestrutura esportiva.'],
['Atlético Nova Milles','Carlos Belmonte','Ademar Couto',2006,2009,'Aurora Atleticana',1996,'Fiscalização dos grandes investimentos e das dívidas.'],
['Sports Bergen','Ernesto Falk','Nivaldo Brant',2007,2009,'Voz das Colinas',1996,'Gestão cautelosa e valorização da formação local.'],
['Universidade de Wegas','Teresa Azevedo','Paulo Seabra',2010,2012,'Arquibancada Acadêmica',1997,'Separação entre orçamento acadêmico e profissional.'],
['Ihfarilse','Rafael Siqueira','Vítor Salgado',2012,2014,'Guardiões do Vale',1997,'Retenção de craques e participação regional.'],
['Isnymelha','Miriam Andrade','Hugo Valente',2013,2015,'Estádio em Voz',1998,'Orgulho cultural e autonomia esportiva.'],
['Atlântico','Nélio Ribeiro','Dário Monteiro',2016,2018,'Maré Popular',1997,'Cultura de Atlante e acesso aos jogos.'],
['Ayak Lulykad','Amina Saril','Téo Nassar',2013,2015,'Duas Fozes',2004,'Preservação da identidade da cidade-estado.'],
['Novotining','Célia Moraes','Bento Assis',2008,2011,'Luzes da Arquibancada',1996,'Governança associativa e cobrança por conquistas.'],
['Roial FC','Artur Gama','Roberto Farias',2020,2023,'Frente Metalúrgica',1992,'Formação e representação dos trabalhadores.']
].map(([club,president,coach,start,end,supporters,foundation,identity])=>({club,president,coach,start,end,supporters,foundation,identity}));
const cycles=[
['Ariba','César Amaral','Luís Fontes',2022,2025],['Russa','Mônica Reis','Álvaro Bastos',2017,2022],['Salvador','Raquel Duarte','Jorge Lacerda',2020,2023],['Misto','Eduardo Nunes','Fábio Varela',2015,2019],['Cruzeiro do Sul','Laura Vidal','André Sampaio',2023,2024],['Brilhante','Gilberto Faria','Davi Muniz',2005,2008]
].map(([club,president,coach,start,end])=>({club,president,coach,start,end}));
const officials=[...rows,...cycles].map(x=>({club:x.club,president:x.president,coach:x.coach,start:x.start,end:x.end,titles:d.seasons.filter(s=>s.year>=x.start&&s.year<=x.end&&s.champion===x.club).map(s=>s.year)}));
const media=[
['Correio de Milles','356 Milles',1990,'Jornal impresso; cobertura da rivalidade Ariba–Russa.','Lúcio Figueira'],
['Diário de Wegas','Wegas',1990,'Jornal generalista com caderno de futebol e formação de jovens.','Sofia Arantes'],
['Gazeta de Chisiague','Cidade de Chisiague',1993,'Cobertura local, políticas esportivas e infraestrutura.','Nuno Teixeira'],
['Jornal das Colinas','Bergen',1994,'Imprensa regional, finanças e futebol de formação.','Erika Paes'],
['Tribuna do Comércio','Leopoldina',1994,'Mercado de atletas, rivalidade e contas dos clubes.','Helena Prado'],
['Rádio do Vale','Ihfarilse',1995,'Transmissões e debates com torcedores de Rácia.','João Ventura'],
['Rede Esportiva de Virtude','Nova Milles',2001,'Transmissão supranacional, programas de análise e entrevistas.','Marta Cunha'],
['Voz de Sokeria','Isnymelha',1996,'Cobertura nacional e autonomia federativa.','Rui Valente'],
['Correio de Extremancia','Extremancia',1997,'Futebol de Transinia e disputas por representação.','Ana Serpa'],
['Canal da Arquibancada','Wegas',2014,'Plataforma digital de debates, análises e entrevistas.','Bruno Reis']
].map(([name,city,founded,description,journalist])=>({name,city,founded,description,journalist}));
const crises=[
[1994,'O pacto das duas divisões','Regulamento',['Ariba','Russa','Brilhante','Salvador'],[],'Álvaro Mendonça convocou uma assembleia sobre a expansão da Liga. Clubes menores temiam perder receitas com a redução da elite; o compromisso instituiu a segunda divisão em 1995.'],
[2000,'O conselho das federações','Instituições',['Cruzeiro do Sul','Ariba','Gavião'],[],'Na gestão de Helena Vasques, a consolidação de duas divisões supranacionais levou à criação de um conselho consultivo das federações. Ayak seria representada na esfera esportiva por Quinder, sem alteração de soberania.'],
[2006,'O debate da televisão','Imprensa e dinheiro',['Atlético Nova Milles','Brilhante','Sports Bergen'],[],'Otávio Serrano negociou um pacote coletivo de transmissão com a Rede Esportiva de Virtude. A divisão de receitas por audiência foi criticada por associações de clubes menores; adotou-se uma parcela igualitária no acordo seguinte.'],
[2009,'A reação das federações menores','Instituições',['Sports Bergen','Atlético Nova Milles'],[],'A posse de Marta Vilar coincidiu com cobranças por representação das federações fora de Milles. O conselho instituiu audiências periódicas sobre calendário e distribuição de receitas.'],
[2011,'As contas da Universidade','Governança',['Universidade de Wegas'],['Davi Fonseca'],'A presidente Teresa Azevedo defendeu contas separadas para futebol profissional e atividades acadêmicas. O técnico Paulo Seabra preservou o grupo durante a discussão, que ganhou espaço no Diário de Wegas.'],
[2015,'A crise dos ingressos','Torcidas',['Ariba','Russa','Misto'],[],'Representantes da Locomotiva Popular, Comando da Oficina e Maré de Wegas apresentaram uma proposta conjunta de setores populares. A Liga recomendou transparência na definição de preços, sem impor tarifa única.'],
[2018,'A comissão de arbitragem','Arbitragem',['Russa','Salvador'],[],'Renato Alencar anunciou uma comissão técnica independente para revisar reclamações e publicar orientações sobre interpretação das regras. As decisões de campo das partidas encerradas permaneceram válidas.'],
[2020,'O impasse dos contratos','Finanças',['Salvador','Brilhante','Atlético Nova Milles'],[],'A Liga discutiu atrasos contratuais e exigências de licenciamento. O debate separou as garantias salariais dos atletas das receitas comerciais futuras, com período de adaptação para os clubes.'],
[2023,'O fórum da base regional','Instituições',['Ayak Lulykad','Samarith FC','Quinder United','Acadêmica'],[],'Lúcia Valença reuniu representantes das ligas regionais para discutir formação, arbitragem e custos de deslocamento. Não houve alteração nas vagas históricas de acesso.'],
[2025,'A assembleia da memória','Torcidas e imprensa',['Ariba','Russa'],['Vital','Goto','Clovis Neves'],'Na semana da final, a Liga e os clubes promoveram uma homenagem às primeiras gerações. A cobertura do Correio de Milles contrapôs nostalgia e cobranças atuais por governança e ingressos acessíveis.']
].map(([year,title,type,clubs,players,body],i)=>({id:'institucional-'+(i+1),year,title,type,clubs,players,body}));
L.events.push(...crises);
const details=[];
let seed=487139;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const full=k=>d.clubs.find(c=>c.key===k)?.name||k;
const curated={
1990:'O gol de Goto aos 76 minutos selou a primeira conquista da história da Liga. A torcida do Ariba fez a festa até o apito final.',
1991:'Virada importante! Vital marcou duas vezes, aos 32 e 54 minutos, depois de Sávio abrir o placar para a Russa.',
1994:'Virada na final! Bolinho marcou duas vezes e Zanoello também balançou as redes após o Salvador sair na frente.',
1995:'Eduardo Gomes decidiu aos 103 minutos. O gol na prorrogação fez a torcida do Salvador explodir em comemoração.',
1996:'Dobradinha de Bolinho! O segundo gol, aos 89 minutos, encerrou as esperanças de reação do Misto.',
1998:'Virada relâmpago: Jorge Gonçalves abriu o placar aos 12; Bolinho respondeu aos 15 e virou aos 22 minutos.',
1999:'Que final! O Ariba buscou o empate depois de estar perdendo por 2 a 0. Caro decidiu aos 108 minutos, na prorrogação.',
2000:'O gol de Marcelo Freitas aos 85 minutos quebrou a resistência do Brilhante e garantiu o título transiniano.',
2001:'O Águia escapou da derrota com o empate de Leonardo Rocha aos 85 minutos e conquistou a taça nos pênaltis.',
2004:'Jorge Barros decidiu aos 107 minutos. O banco do Gavião inteiro comemorou junto à linha lateral.',
2006:'Cláudio Carvalho empatou aos 77, mas Diego Castro marcou aos 114 e devolveu o título ao Brilhante.',
2008:'Cláudio Pereira salvou o Atlético aos 85 minutos; a decisão seguiu para os pênaltis.',
2009:'Sérgio Rocha marcou duas vezes, inclusive o gol decisivo aos 99 minutos. A festa de Bergen começou ainda na prorrogação.',
2013:'Quatro gols em apenas onze minutos, entre os 38 e 49. A decisão foi para os pênaltis depois do empate em 2 a 2.',
2016:'Virada na prorrogação! Ricardo Garcia marcou os dois gols do Misto, aos 55 e 113 minutos.',
2017:'Tomás Ribeiro abriu o placar logo aos dois minutos. Miguel Ferraz empatou, e o Atlântico venceu nos pênaltis.',
2020:'Quatro gols entre os 68 e 73 minutos! A final de Leopoldina foi decidida nos pênaltis após uma sequência frenética.',
2022:'Igor Silva decidiu aos 110 minutos, após o empate tardio do Roial FC aos 85.',
2023:'Matias Rocha abriu vantagem com dois gols, o Cruzeiro empatou e Fernando Santos decidiu aos 80 minutos.',
2024:'Golaço de Marcelo Bastos aos 81 minutos! O chute de fora da área fez a torcida do Cruzeiro do Sul comemorar o fim de 24 anos sem título.',
2025:'Dois gols em dois minutos: Eduardo Ribeiro aos 76 e Elias Duarte aos 78. O clássico voltou a ser decidido nos pênaltis.'
};
function annotate(m,y,force=false){
const gs=m.goals.slice().sort((a,b)=>a.minute-b.minute),win=m.score[0]>m.score[1]?m.home:m.score[1]>m.score[0]?m.away:null;
let h=0,a=0,deficit=0,comeback=false;for(const g of gs){if(g.team===m.home)h++;else a++;if(win){let diff=win===m.home?h-a:a-h;deficit=Math.max(deficit,-diff);if(diff>0&&deficit)comeback=true;}}
const last=gs.at(-1),counts=new Map();for(const g of gs)counts.set(g.team+'|'+g.player,(counts.get(g.team+'|'+g.player)||0)+1);const hat=[...counts].find(([k,n])=>n>=3);
let type='',note='';
if(force&&curated[y]){type='Final histórica';note=curated[y];}
else if(comeback&&win&&(force||deficit>=2||rnd()<.19)){type='Virada';note='Virada importante! '+full(win)+' reagiu após ficar '+(deficit===1?'um gol':' '+deficit+' gols')+' atrás no placar e venceu por '+m.score.join(' a ')+'.';}
else if(hat&&(force||rnd()<.22)){type='Atuação individual';let [team,player]=hat[0].split('|');note=player+' marcou '+hat[1]+' gols para '+full(team)+' e foi o grande destaque da partida!';}
else if(last&&win&&last.team===win&&Math.abs(m.score[0]-m.score[1])===1&&last.minute>=85&&(force||rnd()<.29)){type='Gol decisivo';note='Gol decisivo de '+last.player+' aos '+last.minute+' minutos! A arquibancada explodiu na reta final.';}
else if(force&&m.penalties){type='Pênaltis';note='A tensão tomou conta do estádio durante as cobranças. O título foi decidido nos pênaltis após '+m.score.join(' a ')+'.';}
else if(force&&last){type='Final histórica';note='O gol de '+last.player+' aos '+last.minute+' minutos marcou a decisão. A festa do campeão tomou conta das arquibancadas.';}
else if(last&&rnd()<.035){type='Golaço';note='Golaço de '+last.player+' aos '+last.minute+' minutos! O chute de fora da área fez o estádio vir abaixo.';}
else if(rnd()<.021){type='Arbitragem';note='Polêmica de arbitragem: jogadores reclamaram de uma marcação de falta na etapa final. O árbitro manteve a decisão.';}
else if(rnd()<.014){type='Torcida';note='A torcida preparou um mosaico nas arquibancadas e cantou durante boa parte da partida.';}
if(note){m.incidents=[...(m.incidents||[]),{type,note}];details.push({year:y,division:m.division,home:m.home,away:m.away,date:m.date,type,note});}
}
for(const e of E){for(const m of e.knockout)annotate(m,e.year,m.phase==='Final');for(const m of [...e.games,...e.secondGames])annotate(m,e.year);for(const x of R.filter(x=>x.year===e.year))for(const m of x.games)annotate(m,e.year);}
 // Own goals are deliberately limited to unprofiled scorers; never subtract a documented player's goal.
for(const e of E){const candidates=[...e.games,...e.secondGames,...R.filter(x=>x.year===e.year).flatMap(x=>x.games)].filter(m=>m.goals.some(g=>!g.playerId)&&!m.incidents?.length);for(let i=0;i<Math.min(2,candidates.length);i++){const m=candidates.splice(Math.floor(rnd()*candidates.length),1)[0],g=m.goals.find(g=>!g.playerId),opponent=g.team===m.home?m.away:m.home;const roster=(e.players[opponent]||[]).filter(n=>!window.VIRTUDE_JOGADORES.some(p=>p.name===n));const player=roster.length?roster[Math.floor(rnd()*roster.length)]:['Breno Dias','Rafael Paes','Nilo Gomes'][Math.floor(rnd()*3)];g.originalScorer=g.player;g.player=player;g.ownGoal=true;g.scorerTeam=opponent;const note='Gol contra! '+player+', de '+full(opponent)+', desviou a bola para a própria rede aos '+g.minute+' minutos.';m.incidents=[{type:'Gol contra',note}];details.push({year:e.year,division:m.division,home:m.home,away:m.away,date:m.date,type:'Gol contra',note});}}
window.VIRTUDE_INSTITUICOES={presidents,officials,supporters:rows.map(x=>({club:x.club,name:x.supporters,founded:x.foundation,identity:x.identity})),media,details};
})();