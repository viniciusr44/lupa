/*
  LUPA · plano do ciclo
  Tudo o que vem da planilha da Paula mora aqui: treinos, cardápios, opções de troca,
  corridas das 4 semanas e dicas. O app (app.js) só lê este objeto.
  Para um ciclo novo: Ajustes > Novo ciclo (cola o JSON que o Claude gera da planilha nova).
  Fonte: app LUPA da Paula no Lovable (repast-and-reps.lovable.app), copiado em 30/11/2026.
*/
window.LUPA_PLANO = {
  id: 'ciclo-2026-11-23',
  name: 'Ciclo de 23/11 a 20/12',
  start: '2026-11-23',
  weeks: 4,
  reference: 'Referência inicial: 60 kg · 1,62 m',

  dayTypes: {
    A: { desc: 'Dia leve · carboidrato 3 g/kg', kcal: 1686, p: 120, c: 180, g: 54 },
    B: { desc: 'Força sem corrida · carboidrato 4 g/kg', kcal: 1926, p: 120, c: 240, g: 54 },
    C: { desc: 'Dia de corrida · carboidrato 5 g/kg', kcal: 2166, p: 120, c: 300, g: 54 }
  },

  menus: {
    A: [
      { id: 'm1', time: 'Manhã', name: 'Café · Iogurte proteico', foods: 'Iogurte natural 170 g + 1 scoop de whey + 3 col. de sopa de aveia + 1 fruta + 1 col. sobremesa de chia', p: 28, c: 56, g: 12, kcal: 444 },
      { id: 'm2', time: 'Almoço', name: 'Prato completo · Dia A', foods: 'Salada + legumes 120 g + proteína 140 g cozida + feijão 1 concha + 1 col. sobremesa de azeite + 100 g de arroz (ou equivalente)', p: 46, c: 48, g: 16, kcal: 520 },
      { id: 'm3', time: 'Lanche', name: 'Iogurte turbinado', foods: 'Iogurte natural 170 g + ½ scoop de whey + 1 fruta + 2 col. de sopa de aveia + 2 castanhas-do-pará', p: 19, c: 47, g: 14, kcal: 390 },
      { id: 'm4', time: 'Jantar', name: 'Crepioca recheada (mais leve)', foods: '2 ovos + 2 col. de sopa de tapioca + 5 col. de sopa de frango desfiado + tomate e palmito', p: 31, c: 18, g: 12, kcal: 304 }
    ],
    B: [
      { id: 'm1', time: 'Manhã', name: 'Café · Crepioca doce proteica', foods: '2 ovos + 1 scoop de whey + 3 col. de sopa de tapioca + 1 col. de sopa de doce de leite', p: 31, c: 37, g: 12, kcal: 380 },
      { id: 'm2', time: 'Manhã', name: 'Fruta', foods: 'Banana, maçã, laranja ou mamão (1 un.)', p: 1, c: 20, g: 0, kcal: 84 },
      { id: 'm3', time: 'Almoço', name: 'Prato completo · Dia B', foods: 'Salada + legumes 120 g + proteína 140 g cozida + feijão 1 concha + 1 col. sobremesa de azeite + 150 g de arroz (ou equivalente)', p: 47, c: 62, g: 16, kcal: 580 },
      { id: 'm4', time: 'Lanche', name: 'Shake pré-treino', foods: '1 scoop de whey + 1 banana + 3 col. de sopa de aveia + 250 ml de leite desnatado', p: 30, c: 61, g: 4, kcal: 400 },
      { id: 'm5', time: 'Jantar', name: 'Omelete recheada + batata-doce', foods: '2 ovos + 3 claras + 30 g de queijo minas + legumes · 150 g de batata-doce · salada · 1 col. chá de azeite', p: 30, c: 35, g: 19, kcal: 431 }
    ],
    C: [
      { id: 'm1', time: 'Manhã', name: 'Café · Crepioca doce proteica', foods: '2 ovos + 1 scoop de whey + 3 col. de sopa de tapioca + 1 col. de sopa de doce de leite', p: 31, c: 37, g: 12, kcal: 380 },
      { id: 'm2', time: 'Manhã', name: 'Fruta', foods: 'Banana, maçã, laranja ou mamão (1 un.)', p: 1, c: 20, g: 0, kcal: 84 },
      { id: 'm3', time: 'Manhã', name: 'Suco de laranja (200 ml)', foods: 'Sem açúcar · carboidrato rápido', p: 1, c: 20, g: 0, kcal: 84 },
      { id: 'm4', time: 'Almoço', name: 'Prato completo · Dia C', foods: 'Salada + legumes 120 g + proteína 140 g cozida + feijão 1 concha + 1 col. sobremesa de azeite + 200 g de arroz (ou equivalente)', p: 48, c: 76, g: 16, kcal: 640 },
      { id: 'm5', time: 'Lanche', name: 'Pré-treino rápido', foods: '2 fatias de pão integral + 1 col. de sopa de mel ou geleia + 1 banana', p: 9, c: 68, g: 2, kcal: 326 },
      { id: 'm6', time: 'Jantar', name: 'Macarrão com frango e molho de tomate', foods: '150 g de macarrão cozido + 130 g de frango grelhado + molho de tomate caseiro + 1 col. sobremesa de queijo ralado', p: 45, c: 52, g: 10, kcal: 478 },
      { id: 'm7', time: 'Extra', name: 'Oleaginosas (20 g)', foods: '2 castanhas-do-pará + 2 nozes ou 10 amêndoas', p: 4, c: 4, g: 12, kcal: 140 }
    ]
  },

  /* group: breakfast = café da manhã · plate = prato completo · snack = lanche · dinner = jantar · extra = avulsos */
  options: [
    { id: 'sheet-menu-5', group: 'breakfast', label: '1 · Crepioca doce proteica (a sua de sempre, ajustada)', foods: '2 ovos + 1 scoop de whey + 3 col. de sopa de tapioca + 1 col. de sopa de doce de leite', p: 31, c: 37, g: 12, kcal: 380, note: 'Tem 2x mais proteína e bem menos carboidrato que a versão com meio saquinho de tapioca (que passa de 120 g de carboidrato). Se usar meio saquinho, conte +90 g de carboidrato.' },
    { id: 'sheet-menu-6', group: 'breakfast', label: '2 · Ovos mexidos com pão', foods: '2 ovos + 3 claras mexidos + 2 fatias de pão integral + 1 fruta', p: 31, c: 49, g: 12, kcal: 428, note: 'Dia C: some 1 fruta ou 1 copo de suco de laranja.' },
    { id: 'sheet-menu-7', group: 'breakfast', label: '3 · Iogurte proteico', foods: 'Iogurte natural 170 g + 1 scoop de whey + 3 col. de sopa de aveia + 1 fruta + 1 col. de sobremesa de chia', p: 28, c: 56, g: 12, kcal: 444, note: 'Boa para manhã corrida. Dia A: use meia fruta.' },
    { id: 'sheet-menu-8', group: 'breakfast', label: '4 · Shake rápido', foods: '1 scoop de whey + 250 ml de leite desnatado + 1 banana + 2 col. de sopa de aveia', p: 28, c: 53, g: 3, kcal: 351, note: 'Para quando acordar atrasada ou for correr logo cedo.' },
    { id: 'sheet-menu-11', group: 'plate', label: 'Prato completo · Dia A', foods: 'Base do prato + 100 g de arroz (ou equivalente)', p: 46, c: 48, g: 16, kcal: 520, note: 'Dia A · 100 g de carboidrato (5 col. de sopa)' },
    { id: 'sheet-menu-12', group: 'plate', label: 'Prato completo · Dia B', foods: 'Base do prato + 150 g de arroz (ou equivalente)', p: 47, c: 62, g: 16, kcal: 580, note: 'Dia B · 150 g (7 a 8 col. de sopa)' },
    { id: 'sheet-menu-13', group: 'plate', label: 'Prato completo · Dia C', foods: 'Base do prato + 200 g de arroz (ou equivalente)', p: 48, c: 76, g: 16, kcal: 640, note: 'Dia C · 200 g (10 col. de sopa). Se não couber, passe parte para o lanche ou para o pós-treino.' },
    { id: 'sheet-menu-14', group: 'snack', label: '1 · Iogurte turbinado', foods: 'Iogurte natural 170 g + ½ scoop de whey + 1 fruta + 2 col. de sopa de aveia + 2 castanhas-do-pará', p: 19, c: 47, g: 14, kcal: 390, note: 'Sirva também como pré-treino se treinar à noite (mas com menos gordura se for logo antes).' },
    { id: 'sheet-menu-15', group: 'snack', label: '2 · Bolo de banana fit (micro-ondas)', foods: '2 ovos + 1 scoop de whey + 3 col. de sopa de aveia + 1 banana + 1 col. de café de fermento. Misture, leve ao micro-ondas por 3 min (ou frigideira tampada).', p: 34, c: 49, g: 13, kcal: 449, note: 'Versão +proteína: 2 scoops de whey (+17 g de proteína).' },
    { id: 'sheet-menu-16', group: 'snack', label: '3 · Shake pré-treino', foods: '1 scoop de whey + 1 banana + 3 col. de sopa de aveia + 250 ml de leite desnatado', p: 30, c: 61, g: 4, kcal: 400, note: 'Tome 45 a 60 min antes do treino de perna. Pouca gordura = digestão rápida.' },
    { id: 'sheet-menu-17', group: 'snack', label: '4 · Pré-treino rápido', foods: '2 fatias de pão integral + 1 col. de sopa de mel ou geleia + 1 banana', p: 9, c: 68, g: 2, kcal: 326, note: 'Para corrida de manhã ou treino de pernas pesado. Dia A: só a banana.' },
    { id: 'sheet-menu-18', group: 'dinner', label: '2 · Omelete recheada + batata-doce', foods: '2 ovos + 3 claras + 30 g de queijo minas + legumes · 150 g de batata-doce cozida · salada · 1 col. de chá de azeite', p: 30, c: 35, g: 19, kcal: 431, note: 'Dia C: 200 g de batata-doce (+14 g de carboidrato).' },
    { id: 'sheet-menu-19', group: 'dinner', label: '3 · Crepioca recheada (mais leve)', foods: '2 ovos + 2 col. de sopa de tapioca + 5 col. de sopa de frango desfiado + tomate e palmito', p: 31, c: 18, g: 12, kcal: 304, note: 'Dia B/C: some 1 fatia de pão integral ou 100 g de batata-doce.' },
    { id: 'sheet-menu-20', group: 'dinner', label: '4 · Macarrão com frango e molho de tomate', foods: '150 g de macarrão cozido + 130 g de frango grelhado em cubos + molho de tomate caseiro + 1 col. de sobremesa de queijo ralado', p: 45, c: 52, g: 10, kcal: 478, note: 'Molho branco: use a versão leve (leite desnatado + 1 col. de amido) para cortar ~10 g de gordura.' },
    { id: 'sheet-menu-21', group: 'dinner', label: '5 · Hambúrguer caseiro + batata airfryer', foods: 'Smash de patinho + 200 g de batata na airfryer (receita na aba Hambúrguer e Livres)', p: 47, c: 73, g: 21, kcal: 669, note: 'Dia B ou C. Se for dia A, troque a batata por salada.' },
    { id: 'sheet-menu-22', group: 'extra', label: 'Fruta (1 unidade)', foods: 'Banana, maçã, laranja, mamão (1 un.)', p: 1, c: 20, g: 0, kcal: 84, note: 'Varie ao longo da semana.' },
    { id: 'sheet-menu-23', group: 'extra', label: 'Suco de laranja (200 ml)', foods: 'Sem açúcar. Ótimo no dia C, como carboidrato rápido.', p: 1, c: 20, g: 0, kcal: 84, note: 'Fibra baixa; melhor perto do treino.' },
    { id: 'sheet-menu-24', group: 'extra', label: 'Oleaginosas (20 g)', foods: '2 castanhas-do-pará + 2 nozes ou 10 amêndoas', p: 4, c: 4, g: 12, kcal: 140, note: 'Limite de cerca de 20 g/dia.' },
    { id: 'sheet-menu-25', group: 'extra', label: 'Whey com água (1 scoop)', foods: '1 scoop (17 g de proteína) em 250 ml de água', p: 17, c: 2, g: 1, kcal: 85, note: 'Coringa para fechar proteína.' },
    { id: 'sheet-menu-26', group: 'extra', label: 'Ceia (só se tiver fome)', foods: 'Iogurte natural 170 g + 1 col. de chá de chia, ou 1 fruta', p: 7, c: 11, g: 8, kcal: 144, note: 'Em treino noturno pode somar ½ scoop de whey.' }
  ],

  plateBase: 'Salada à vontade + legumes 120 g (6–7 col. de sopa) + proteína 140 g cozida (frango sem pele, patinho, peixe, tilápia) + feijão 1 concha média + 1 col. de sobremesa de azeite',

  recipes: [
    { label: 'Smash de patinho (caseiro)', foods: '150 g de patinho moído (2 bolinhas amassadas na frigideira bem quente), sal, pimenta e alho · 1 pão de hambúrguer · 1 fatia de queijo prato ou mussarela · alface, tomate e cebola roxa · molho: 1 col. de sopa de iogurte natural + 1 col. de chá de mostarda + ketchup zero.' },
    { label: 'Batata rústica na airfryer', foods: '200 g de batata inglesa com casca em palitos grossos, 1 jato de azeite em spray, sal, páprica e alecrim. 200 °C por 20 a 25 min, mexendo no meio.' }
  ],

  tips: {
    carbs: 'Cerca de 30 g de carboidrato: arroz cozido 105 g · mandioca 100 g · batata-doce 150 g · batata inglesa 165 g · macarrão cozido 100 g · pão integral 2 fatias · aveia 3 col. de sopa · 1 banana grande.',
    protein: 'Cerca de 35 a 40 g de proteína: 140 g de frango, patinho ou peixe cozidos · 4 ovos · 2 scoops de whey · 1 iogurte natural + 1 scoop de whey + 2 ovos. Valores aproximados; gordura e calorias variam.',
    swaps: 'São referências de troca de fontes, não refeições novas. Mantenha a porção da sua refeição e confirme os rótulos.',
    eatingOut: 'Prefira hambúrguer simples (1 carne de 120–150 g), molho à parte, batata pequena ou dividida, refrigerante zero ou água com gás. São escolhas possíveis, não obrigações.',
    freeMealsPerWeek: 2,
    proteinFloor: 'Mantenha o restante do dia normal e proteína em torno de 110–120 g. Não pule refeições nem faça cardio de castigo.'
  },

  /* exercícios: [nome, séries x reps, descanso, dica] */
  days: [
    { key: 'seg', label: 'Segunda', short: 'SEG', focus: '🍑 Glúteo A (pesado) + posterior', type: 'B', obs: 'Pré-hab de canela ao final (10 min).', exercises: [
      ['Hip thrust (barra ou máquina)', '4x6–8', '2–3 min', 'Pausa de 1 s no topo, queixo no peito, costelas fechadas; empurre pelos calcanhares.'],
      ['Stiff / RDL (barra ou halteres)', '3x8–10', '2 min', 'Quadril para trás, joelhos semiflexionados, sinta alongar o posterior; coluna neutra.'],
      ['Agachamento búlgaro', '3x8–10 /perna', '1:30–2 min', 'Tronco levemente inclinado e passo mais longo = mais glúteo.'],
      ['Cadeira abdutora (tronco inclinado à frente)', '3x12–15', '1 min', 'Última série com dropset (reduz 30% da carga).'],
      ['Mesa flexora', '3x10–12', '1:30 min', 'Descida em 3 segundos.'],
      ['Elevação de pernas (paralela ou solo)', '3x10–15', '1 min', 'Tire o quadril do chão sem balançar; abdômen inferior.'],
      ['Pré-hab de canela', '2x15 cada', '30 s', 'Tibial anterior + panturrilha, ao final do treino.']
    ] },
    { key: 'ter', label: 'Terça', short: 'TER', focus: '🔝 Superiores A · costas + ombros + abdômen', type: 'C', obs: 'Corrida e musculação separadas por 6 h ou mais.', exercises: [
      ['Puxada alta, pegada aberta', '4x8–10', '2 min', 'Cotovelos para o bolso, peito aberto, sem balançar o tronco.'],
      ['Remada baixa, pegada neutra', '3x8–10', '1:30–2 min', 'Escápulas juntas no fim, pausa de 1 s.'],
      ['Desenvolvimento com halteres', '4x8–10', '2 min', 'Cotovelos levemente à frente, sem arquear a lombar.'],
      ['Elevação lateral', '4x12–15', '1 min', 'Leve inclinação à frente, cotovelo guia o movimento; última série com dropset.'],
      ['Face pull / crucifixo inverso', '3x12–15', '1 min', 'Deltoide posterior e escápulas (ombro redondo e postura).'],
      ['Remada unilateral (serrote)', '3x10–12', '1:30 min', 'Alongue bem o dorsal embaixo.'],
      ['Abdominal na polia (ajoelhada)', '3x12–15', '1 min', 'Enrole a coluna expirando; progrida a carga.']
    ] },
    { key: 'qua', label: 'Quarta', short: 'QUA', focus: '🦵 Quadríceps + glúteo (dia mais pesado)', type: 'B', obs: 'Sem corrida: protege pernas e canelas.', exercises: [
      ['Agachamento livre, hack ou Smith', '4x6–8', '2–3 min', 'Joelho acompanha a ponta do pé; profundidade em que a técnica se mantém.'],
      ['Leg press 45° (pés médios/baixos)', '3x10–12', '2 min', 'Não trave os joelhos no topo; foco no quadríceps.'],
      ['Cadeira extensora', '3x12–15', '1:30 min', 'Pausa de 1 s no topo; última série com dropset.'],
      ['Avanço / passada caminhando', '3x10–12 /perna', '1:30 min', 'Passos curtos = quadríceps; passos longos = glúteo.'],
      ['Panturrilha em pé', '4x12–15', '1 min', 'Descida em 3 s, amplitude completa (prevenção de canelite).'],
      ['Panturrilha sentada (sóleo)', '3x15', '1 min', 'Joelho a 90°.'],
      ['Prancha lateral', '3x30–40 s /lado', '45 s', 'Quadril alinhado; ativa glúteo médio e oblíquos.']
    ] },
    { key: 'qui', label: 'Quinta', short: 'QUI', focus: '💪 Superiores B · ombros + costas + braços', type: 'C', obs: 'Dia seguinte ao quadríceps: corrida curta e fácil. Primeiro corte se a canela reclamar.', exercises: [
      ['Remada curvada ou cavalinho', '4x8–10', '2 min', 'Tronco a ~45°, puxe até o umbigo.'],
      ['Puxada neutra ou supinada', '3x10–12', '1:30 min', 'Alongue totalmente no topo.'],
      ['Elevação lateral na polia', '4x12–15', '1 min', 'Tensão constante no deltoide lateral.'],
      ['Desenvolvimento Arnold ou na máquina', '3x10–12', '1:30–2 min', 'Controle a descida.'],
      ['Tríceps corda + rosca alternada (bi-set)', '3x12 cada', '1 min', 'Sem balançar; só braços.'],
      ['Elevação de pernas (abdominal inferior)', '3x12–15', '1 min', 'Sem balanço.'],
      ['Prancha com toque no ombro', '3x10 /lado', '45 s', 'Quadril parado; anti-rotação.']
    ] },
    { key: 'sex', label: 'Sexta', short: 'SEX', focus: '🍑 Glúteo B · volume/pump + posterior', type: 'B', obs: 'Sábado leve antes da corrida longa.', exercises: [
      ['Hip thrust unilateral ou glute bridge pesado', '3x10–12', '1:30–2 min', 'Mais volume e menos carga que segunda.'],
      ['Cadeira flexora', '3x10–12', '1:30 min', 'Pausa de 1 s na contração.'],
      ['Extensão de quadril na polia (coice)', '3x12–15 /perna', '1 min', 'Não balance a lombar; contraia o glúteo no topo.'],
      ['Avanço reverso (com déficit se possível)', '3x10–12 /perna', '1:30 min', 'Passo atrás poupa o joelho; foco no glúteo.'],
      ['Hiperextensão 45° (foco glúteo)', '3x12–15', '1:30 min', 'Suba até alinhar o corpo; arredonde levemente a coluna.'],
      ['Abdução no cabo ou abdutora', '3x15–20', '1 min', 'Pump final; queimação é esperada.'],
      ['Abdominal na roda ou prancha com peso', '3x8–12 / 30–45 s', '1 min', 'Costelas fechadas, sem afundar a lombar.']
    ] },
    { key: 'sab', label: 'Sábado', short: 'SÁB', focus: '⭐ Bônus opcional · ombros + core + mobilidade', type: 'A', obs: 'Refeição livre nº 1 (jantar). Vira dia B se fizer o bônus.', exercises: [
      ['Elevação lateral', '3x15–20', '45 s', 'RIR 3: sem ir à falha; é recuperação com estímulo.'],
      ['Face pull', '3x15', '45 s', 'Postura e deltoide posterior.'],
      ['Prancha frontal', '3x40–60 s', '45 s', 'Corpo em linha, glúteo e abdômen contraídos.'],
      ['Dead bug ou abdominal bicicleta', '3x12 /lado', '45 s', 'Lombar colada no chão.'],
      ['Mobilidade de quadril e tornozelo + alongar panturrilha', '10 min', '—', 'Recuperação ativa para o longão do dia seguinte.'],
      ['Pré-hab de canela', '2x15 cada', '30 s', 'Mesmo circuito de segunda.']
    ] },
    { key: 'dom', label: 'Domingo', short: 'DOM', focus: '🏃‍♀️ Corrida longa · 😴 descanso da musculação', type: 'C', obs: 'Refeição livre nº 2 (almoço depois da corrida).', exercises: [] }
  ],

  runDays: ['ter', 'qui', 'dom'],
  runTime: 'manhã',
  /* uma entrada por semana do ciclo; total em minutos, km estimado */
  runs: [
    {
      ter: { session: 'Run-walk 1', structure: '5 min caminhada + 4 × (5 min corrida leve + 1 min caminhada) + 5 min caminhada', pace: 'Leve: 6:40–7:10/km · conversa fácil (4–5/10)', total: 34, km: 4 },
      qui: { session: 'Run-walk 2', structure: 'Igual à terça', pace: 'Leve e curto (4/10)', total: 34, km: 4 },
      dom: { session: 'Run-walk longo', structure: '5 min caminhada + 3 × (8 min corrida leve + 1 min caminhada) + 5 min caminhada', pace: 'Leve (4–5/10)', total: 37, km: 4.5 }
    },
    {
      ter: { session: 'Run-walk 1', structure: '5 min caminhada + 4 × (6 min corrida leve + 1 min caminhada) + 5 min caminhada', pace: 'Leve: 6:40–7:10/km (4–5/10)', total: 38, km: 4.6 },
      qui: { session: 'Run-walk 2', structure: 'Igual à terça', pace: 'Leve e curto (4/10)', total: 38, km: 4.6 },
      dom: { session: 'Run-walk longo', structure: '5 min caminhada + 3 × (9 min corrida leve + 1 min caminhada) + 5 min caminhada', pace: 'Leve (4–5/10)', total: 40, km: 4.9 }
    },
    {
      ter: { session: 'Contínua com pausas', structure: '5 min caminhada + 2 × (14 min corrida leve + 2 min caminhada) + 5 min caminhada', pace: 'Leve: 6:40–7:10/km (4–5/10)', total: 42, km: 5.2 },
      qui: { session: 'Fartlek leve', structure: '5 min caminhada + 8 min leve + 4 × (1 min moderado + 2 min leve) + 5 min leve + 5 min caminhada', pace: 'Moderado: 6:15–6:35/km (6/10) · leve: 6:40–7:10/km', total: 35, km: 4.4 },
      dom: { session: 'Longa com pausa', structure: '5 min caminhada + 2 × (15 min corrida leve + 2 min caminhada) + 5 min caminhada', pace: 'Leve (4–5/10)', total: 44, km: 5.5 }
    },
    {
      ter: { session: 'Contínua', structure: '5 min caminhada + 30 min corrida contínua leve + 5 min caminhada', pace: 'Leve: 6:40–7:10/km (4–5/10)', total: 40, km: 5.1 },
      qui: { session: 'Fartlek leve', structure: '5 min caminhada + 8 min leve + 5 × (1 min moderado + 2 min leve) + 5 min leve + 5 min caminhada', pace: 'Moderado: 6:15–6:35/km (6/10) · leve: 6:40–7:10/km', total: 38, km: 4.8 },
      dom: { session: 'Longa contínua', structure: '5 min caminhada + 35 min corrida contínua leve + 5 min caminhada', pace: 'Leve (4–5/10)', total: 45, km: 5.8 }
    }
  ],
  noImpact: { session: 'Sem impacto', structure: 'Bike ou elíptico 30 a 40 min em esforço leve (5/10), OU caminhada rápida de 40 min, OU descanso.', pace: 'Leve, sem impacto', total: 0, km: 0 },

  prehab: ['Tibial anterior', 'Panturrilha excêntrica', 'Panturrilha sentada', 'Short foot', 'Glúteo médio'],
  energySignals: ['Sono ruim', 'Cansaço persistente', 'Queda de rendimento', 'Fome excessiva']
};
