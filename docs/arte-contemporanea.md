# Sistema visual contemporâneo de Virtude

## Direção artística
Ilustração editorial documental semirrealista, pintura digital com textura discreta, proporções naturais, paleta moderadamente dessaturada e iluminação plausível. As cores dos uniformes e escudos são exceções: reproduzir os valores oficiais dos dados. Diferenciar décadas pela arquitetura, vestuário, publicidade e tecnologia, não por filtros artificiais. Não copiar fotografias, marcas ou identidades de pessoas reais.

## Categorias e formatos

| Categoria | Proporção | Direção |
|---|---|---|
| cities | 16:9 | Panorama urbano, identidade industrial, histórica, costeira ou metropolitana conforme o verbete |
| countries | 16:9 | Paisagem representativa, sem inventar fronteiras ou mapas |
| stadiums | 16:9 | Perspectiva aérea oblíqua, escala de acordo com capacidade e entorno |
| players | 3:4 | Retrato de busto, uniforme oficial da primeira equipe, aparência e década documentadas |
| officials | 3:4 | Retrato institucional, técnicos em roupa esportiva e dirigentes em roupa social |
| referees | 3:4 | Retrato de árbitro, sem atribuir biografia não documentada |
| journalists | 3:4 | Retrato editorial, vestuário coerente com época |
| matches | 16:9 | Reconstrução artística, placar e momento coerentes com a súmula |
| supporters | 3:2 | Bandeira gráfica, cores do clube, símbolo autoral |
| media | 3:4 | Capa editorial conceitual, tipografia de época |
| crests | 1:1 | Vetor oficial já cadastrado, sem alterar desenho ou cores |
| kits | 3:4 | Vetor técnico, camisa, calção e meias, frente |

## Arquivos e fluxo
Artes definitivas: dist/assets/contemporary/{categoria}/{id}.webp. IDs normalizados sem acentos, minúsculos, com hífens. Estádios usam cidade + nome; finais usam ano + final. O manifesto dist/dados/artes-contemporaneas.js é o único registro de imagens definitivas aprovadas. Não registrar caminho inexistente. O renderizador usa o registro se disponível; caso contrário, mostra ilustração vetorial provisória explicitamente identificada. Escudos e uniformes permanecem vetoriais, derivados dos dados originais.

Dimensões recomendadas: panoramas 1600×900, retratos 900×1200, bandeiras 1200×800. WebP otimizado, metadados de autoria e revisão no manifesto. Sem texto, moldura ou marcas externas dentro de panoramas e retratos. Capas de imprensa podem conter tipografia ficcional.

## Prompt-base
"Ilustração editorial semirrealista de [entidade ficcional], pintura digital documental com textura discreta, proporções naturais, iluminação plausível, paleta natural moderadamente dessaturada, composição [categoria], contexto de [época], respeitar [dados canônicos], sem marcas reais, sem texto ou moldura, formato [proporção]."

Complementos: cidade — descrição urbana do catálogo; estádio — capacidade e cidade, evitar escala incompatível; jogador — aparência, posição, camisa e década; dirigente — função e período, aparência livre quando não definida; partida — equipes, ano, autor do gol e minuto da súmula, sem inventar placar; torcida — nome e cores; imprensa — nome e ano de fundação, capa conceitual.

## Controle editorial
A galeria de produção lista entidades, dimensões e prompts específicos. Arte provisória não é arte semirrealista definitiva. A substituição de um asset não altera estatísticas, carreiras ou resultados. Conferir cada arquivo e sua associação antes de publicação.
