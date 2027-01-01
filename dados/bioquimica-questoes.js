/* Questões de Bioquímica. Uma chamada Q(...) por questão. Formato descrito em organica-questoes.js e areas.js. */
(function () {
const r = String.raw;
const Q = ACERVO.Q(4);
const F = "img/bioquimica/";

/* ==================== 4.1 Proteínas ==================== */
Q("2021/1", 22, "4.1", "Estrutura de proteínas", "estrutura-secundaria", {
enunciado: r`Sobre estrutura de proteínas, indique qual alternativa está **ERRADA**:`,
alt: { a: "As ligações por ponte dissulfeto oferecem maior estabilidade para a estrutura tridimensional da proteína.", b: "As folhas beta são estabilizadas por ligações de H entre átomos da cadeia principal e lateral.", c: "A estabilidade das folhas beta antiparalelas é maior do que das folhas beta paralelas.", d: "A estrutura supersecundária compreende as combinações entre diferentes arranjos de estrutura secundária.", e: "O enovelamento da cadeia polipeptídica ocorre de maneira hierárquica, sendo que porções locais enovelam primeiro e sucessivamente." }, correta: "b",
curta: "Estrutura secundária só usa ligações de hidrogênio entre átomos da cadeia principal: C=O e N–H.",
pede: r`Achar a frase falsa. O ponto é **quem** faz as ligações de hidrogênio na estrutura secundária.`,
passos: r`1. **Folha β e hélice α:** as ligações de hidrogênio ligam o **C=O** de uma ligação peptídica ao **N–H** de outra. Os dois são da **cadeia principal**.
2. **Cadeias laterais** (R) ficam para fora: alternadas acima e abaixo da folha, ou em volta da hélice. Elas não fazem as ligações que definem a estrutura secundária.
3. **Antiparalela × paralela:** na antiparalela, as ligações N–H···O são quase lineares, mais fortes. (c) certa.
4. **Dissulfeto:** ligação covalente entre duas cisteínas, comum em proteínas **extracelulares**. (a) certa.
5. **Supersecundária (motivos):** β-α-β, grampo β, barril. (d) certa.`,
porque: { a: r`Verdadeira.`, b: r`**É a resposta**, por ser falsa: são só átomos da cadeia principal.`, c: r`Verdadeira.`, d: r`Verdadeira.`, e: r`Verdadeira: é um dos modelos aceitos de enovelamento.` },
guarde: r`**Secundária:** cadeia principal com cadeia principal. **Terciária:** entram as cadeias laterais.` });

Q("2021/1", 50, "4.1", "Força motriz do enovelamento", "enovelamento-e-estabilidade", {
enunciado: r`Do ponto de vista da termodinâmica, qual das alternativas abaixo contribui de forma predominante para a estrutura tridimensional de proteínas?`,
alt: { a: "interações eletrostáticas/pontes salinas", b: "colapso/efeito hidrofóbico", c: "interações hidrofóbicas", d: "ligações de hidrogênio", e: "interações de Van der Waals" }, correta: "b",
curta: "Esconder grupos apolares libera água organizada: a entropia do solvente aumenta e dirige o enovelamento.",
pede: r`Identificar a contribuição **termodinâmica** dominante, e não uma força entre átomos.`,
passos: r`1. **Cadeia estendida em água:** em volta dos grupos apolares, a água forma camadas ordenadas, com entropia baixa.
2. **Ao enovelar,** os apolares se juntam no interior. Essa água é **liberada**, e a entropia do solvente sobe muito.
3. **Balanço:** a cadeia perde entropia ao se ordenar, mas o ganho da água compensa. $\Delta G = \Delta H - T\Delta S$ fica negativo.
4. **E as ligações de hidrogênio?** Na cadeia aberta, os mesmos grupos já as fazem com a água. O ganho líquido é pequeno.
5. **Saldo final modesto:** proteínas são estáveis por apenas 20 a 65 kJ/mol.`,
porque: { a: r`Importam em pontos específicos, mas pesam pouco no total.`, b: r`**Correta.**`, c: r`Armadilha de nome. Não há uma "atração hidrofóbica" própria: o que existe é o **efeito** da água. Por isso a banca prefere (b).`, d: r`Dão especificidade e forma, com ganho líquido pequeno.`, e: r`Contribuem no interior compacto, em segundo plano.` },
guarde: r`O **efeito hidrofóbico é entrópico e é da água**. A mesma ideia explica micelas, bicamadas e o empilhamento no DNA.` });

Q("2022/1", 30, "4.1", "Ligações em proteínas", "ligacao-peptidica", {
enunciado: r`Sobre estrutura de proteínas, **não** podemos afirmar que:`,
alt: { a: "Possuem conformações estruturais que refletem sua função;", b: "São estabilizadas por múltiplas interações fracas;", c: "Os ângulos diedros importantes são definidos por três vetores das ligações que conectam quatro átomos consecutivos da cadeia principal: são os ângulos φ, ψ e ω;", d: "As ligações covalentes no esqueleto polipeptídico estabelecem restrições à estrutura;", e: "Ligações covalentes não peptídicas estão presentes em todas as proteínas." }, correta: "e",
curta: "Pontes dissulfeto e outras ligações cruzadas existem só em algumas proteínas.",
pede: r`Achar a generalização falsa. Desconfie de "todas".`,
passos: r`1. **Ligação covalente não peptídica** na estrutura é, sobretudo, a ponte **dissulfeto** (Cys–S–S–Cys).
2. Muitas proteínas não têm nenhuma, como a **mioglobina**. No citosol, ambiente redutor, elas são raras.
3. Logo "em **todas** as proteínas" é falso.
4. **Ângulos:** φ (N–Cα), ψ (Cα–C) e ω (C–N, a ligação peptídica, quase sempre 180°). (c) certa.
5. **Restrições:** a ligação peptídica é plana e rígida; só φ e ψ giram. (d) certa.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira: hidrogênio, iônicas, van der Waals e efeito hidrofóbico.`, c: r`Verdadeira.`, d: r`Verdadeira. É a base do gráfico de **Ramachandran**.`, e: r`**É a resposta**, por ser falsa.` },
ressalva: r`No original, a alternativa (c) traz "φ, ϕ e ω", com a mesma letra duas vezes. O par correto é **φ e ψ**.`,
guarde: r`φ e ψ giram; ω não. Ramachandran mostra as combinações de φ e ψ permitidas pelo espaço.` });

Q("2022/1", 38, "4.1", "Estabilidade da hélice α", "estrutura-secundaria", {
enunciado: r`Quanto às restrições que influenciam a estabilidade da hélice α nas proteínas, todos os seguintes são verdadeiros, **exceto**:`,
alt: { a: "Depende da tendência intrínseca de um resíduo de aminoácido de formar uma hélice α;", b: "Depende das interações entre os grupos laterais, especialmente aqueles espaçados por 3 ou 4 aminoácidos;", c: "Depende dos volumes dos grupos laterais adjacentes;", d: "Depende da ocorrência de resíduos de prolina e valina;", e: "Depende das interações entre os resíduos de aminoácidos das extremidades do segmento helicoidal." }, correta: "d",
curta: "Os resíduos citados nos livros são prolina e glicina, não valina.",
pede: r`Lembrar os cinco fatores clássicos (Lehninger) que afetam a hélice α e achar o adulterado.`,
passos: r`1. **Lista clássica:** (1) tendência intrínseca do resíduo; (2) interações entre cadeias laterais a 3 ou 4 resíduos; (3) volume de grupos adjacentes; (4) presença de **Pro e Gly**; (5) interação dos resíduos das pontas com o **dipolo** da hélice.
2. **Prolina:** o N faz parte de um anel. Não gira em φ e **não tem N–H** para a ligação de hidrogênio. Quebra a hélice.
3. **Glicina:** flexível demais, prefere outras conformações.
4. **Por que 3 ou 4?** A hélice tem **3,6 resíduos por volta**: esses ficam do mesmo lado.
5. A frase (d) troca **glicina por valina**.`,
porque: { a: r`Verdadeira: Ala favorece muito.`, b: r`Verdadeira: cargas opostas a 3 ou 4 posições estabilizam.`, c: r`Verdadeira: vários resíduos volumosos seguidos atrapalham.`, d: r`**É a resposta.** O par certo é prolina e **glicina**.`, e: r`Verdadeira: resíduos negativos perto da ponta N-terminal estabilizam o dipolo.` },
ressalva: r`A valina, ramificada no Cβ, também desfavorece um pouco a hélice e prefere folha β. Mas ela entra no fator (c), volume, e não na lista dos dois resíduos especiais.`,
guarde: r`Hélice α: 3,6 resíduos por volta, 5,4 Å de passo, ligação entre ***n* e *n* + 4**. Inimigas: **Pro e Gly**.` });

Q("2024/1", 7, "4.1", "Níveis de estrutura", "estrutura-secundaria", {
enunciado: r`Em uma proteína globular, as alfa hélices apresentam um padrão correspondente a:`,
alt: { a: "região desestruturada", b: "estrutura primária", c: "estrutura secundária", d: "estrutura quaternária", e: "nenhuma das alternativas" }, correta: "c",
curta: "Hélice α, folha β e voltas são a estrutura secundária.",
pede: r`Associar a hélice α ao nível correto.`,
passos: r`1. **Primária:** sequência de aminoácidos.
2. **Secundária:** arranjo **local e regular** da cadeia principal: hélice α, folha β, voltas.
3. **Terciária:** forma tridimensional completa de uma cadeia.
4. **Quaternária:** associação de duas ou mais cadeias.`,
porque: { a: r`Desestruturada é a região sem padrão regular.`, b: r`É só a ordem dos resíduos.`, c: r`**Correta.**`, d: r`Exige mais de uma cadeia.`, e: r`A (c) responde.` },
guarde: r`1ª sequência, 2ª local, 3ª a cadeia toda, 4ª várias cadeias.` });

Q("2024/1", 44, "4.1", "Enovelamento", "enovelamento-e-estabilidade", {
enunciado: r`O enovelamento de proteínas pode ocorrer a partir de:`,
alt: { a: "interação da proteína com o DNA", b: "colapso hidrofóbico", c: "interação intermolecular entre aminoácidos", d: "formação de um cluster de proteína", e: "ponto isoelétrico" }, correta: "b",
curta: "Os resíduos apolares se agrupam depressa no interior: é o modelo do colapso hidrofóbico (glóbulo fundido).",
pede: r`Reconhecer um dos modelos de como a cadeia se enovela.`,
passos: r`1. **Modelo hierárquico:** primeiro as estruturas secundárias locais, depois o conjunto.
2. **Modelo do colapso hidrofóbico:** a cadeia se compacta rapidamente, escondendo os apolares, e forma o **glóbulo fundido** (*molten globule*). Depois os detalhes se ajustam.
3. Os dois acontecem em proporções diferentes, dentro da ideia do **funil de enovelamento**.
4. Só (b) descreve um mecanismo de enovelamento.`,
porque: { a: r`Algumas proteínas se ajustam ao DNA, mas isso não é o enovelamento geral.`, b: r`**Correta.**`, c: r`O enovelamento é **intra**molecular.`, d: r`Aglomerado de proteínas é **agregação**, um problema, ligado a doenças como Alzheimer.`, e: r`É o pH de carga líquida zero, em que a solubilidade é mínima.` },
guarde: r`**Anfinsen:** a sequência contém a informação da forma. **Chaperonas** evitam agregação, mas não dão informação nova.` });

Q("2025/1", 23, "4.1", "Enovelamento e ΔG", "enovelamento-e-estabilidade", {
enunciado: r`Sobre estrutura de proteínas, é **incorreto** afirmar que:`,
alt: { a: "Os ângulos diedros importantes são definidos por três vetores das ligações que conectam quatro átomos consecutivos da cadeia principal, que são os ângulos φ, ψ e ω.", b: "As ligações covalentes no esqueleto polipeptídico estabelecem restrições à estrutura.", c: "A estabilidade da hélice α nas proteínas depende exclusivamente de ligações de hidrogênio.", d: "Proteínas globulares sofrem um processo chamado de enovelamento proteico no curso da aquisição da estrutura tridimensional relacionada a sua função, no qual ΔG > 0.", e: "Proteínas oligoméricas apresentam estruturas quaternárias." }, correta: "d",
curta: "O enovelamento é espontâneo em condições fisiológicas: ΔG < 0.",
pede: r`Achar a afirmação falsa. Aqui o decisivo é o sinal de ΔG.`,
passos: r`1. **Experimento de Anfinsen (1961):** a ribonuclease desnaturada volta à forma ativa **sozinha** quando se retira a ureia e o redutor. Processo espontâneo: **ΔG < 0**.
2. A frase (d) diz ΔG > 0: **falsa**.
3. **De onde vem ΔG < 0?** ΔS da cadeia é negativo, mas o da água é positivo (efeito hidrofóbico), e ΔH costuma ser favorável.
4. **Mas (c) também é falsa:** a hélice depende ainda da tendência dos resíduos, das cadeias laterais, de Pro e Gly e do dipolo. A palavra "exclusivamente" a condena.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`Também é **falsa**, mas não é o gabarito. Veja a ressalva.`, d: r`**Resposta do gabarito.** Contradiz a espontaneidade do enovelamento.`, e: r`Verdadeira: mais de uma subunidade.` },
ressalva: r`A questão tem duas afirmações incorretas, (c) e (d). O gabarito oficial é (d). Em 2022/1, questão 38, a própria banca lista outros fatores para a estabilidade da hélice, o que confirma que (c) é falsa. No original, os ângulos aparecem como "φ, ϕ e ω".`,
guarde: r`Enovelar: ΔG < 0. Desnaturar em condições normais: ΔG > 0. Calor, pH extremo e ureia invertem isso.` });

Q("2025/1", 31, "4.1", "Níveis estruturais", "estruturas-terciaria-e-quaternaria", {
enunciado: r`Sobre os níveis de estrutura de proteínas, **só não** podemos afirmar que:`,
alt: { a: "estrutura terciária é o arranjo tridimensional de todos os átomos.", b: "estrutura supersecundária são combinações de estruturas secundárias que podem ocorrer em proteínas fibrosas.", c: "estrutura secundária é o arranjo do esqueleto polipeptídico mantido por ligações de hidrogênio.", d: "estrutura primária compreende a ordem dos resíduos de aminoácidos na cadeia polipeptídica.", e: "estrutura quaternária compreende a interação entre as subunidades em proteínas com mais de uma cadeia polipeptídica." }, correta: "b",
curta: "Motivos supersecundários são típicos de proteínas globulares; as fibrosas repetem um só tipo de estrutura.",
pede: r`Achar a definição com um detalhe trocado.`,
passos: r`1. **Supersecundária (motivos):** β-α-β, grampo β, hélice–volta–hélice, chave grega. Combinam hélices e folhas: aparecem em proteínas **globulares**.
2. **Fibrosas** têm, em geral, **um só** tipo de estrutura secundária repetido: α-queratina (hélice α), fibroína da seda (folha β), colágeno (tripla hélice).
3. As outras definições são as dos livros.`,
porque: { a: r`Verdadeira.`, b: r`**É a resposta.** O certo seria "globulares".`, c: r`Verdadeira.`, d: r`Verdadeira.`, e: r`Verdadeira.` },
ressalva: r`A α-queratina forma uma super-hélice de duas hélices (*coiled coil*), que alguns textos chamam de motivo. A frase usa "podem ocorrer", o que a deixa discutível. Siga a divisão clássica: motivos, globulares.`,
guarde: r`**Globular:** compacta, solúvel, funcional (enzimas). **Fibrosa:** alongada, insolúvel, estrutural (queratina, colágeno, elastina).` });
/* ==================== 4.2 Enzimas ==================== */
Q("2021/1", 35, "4.2", "Fatores da atividade enzimática", "efeito-de-ph-e-temperatura", {
enunciado: r`Uma reação de hidrólise enzimática **não** depende de qual condição:`,
alt: { a: "substrato", b: "temperatura", c: "pH", d: "solvente", e: "pressão" }, correta: "e",
curta: "Reação em solução aquosa quase não muda de volume: a pressão usual não a afeta.",
pede: r`Excluir o fator sem efeito relevante em condições normais.`,
passos: r`1. **Substrato:** segue Michaelis–Menten, $v_0 = V_{max}[S]/(K_M + [S])$.
2. **Temperatura:** acelera até um ótimo; depois a enzima desnatura.
3. **pH:** muda a carga dos resíduos do sítio ativo e do substrato. Pepsina, pH 2; tripsina, pH 8.
4. **Solvente:** na hidrólise a **água é reagente**. Solvente orgânico reduz a água e pode desnaturar.
5. **Pressão:** só importa com gases ou em centenas de atmosferas.`,
porque: { a: r`Depende.`, b: r`Depende.`, c: r`Depende.`, d: r`Depende.`, e: r`**Correta.**` },
guarde: r`Fatores da atividade: [S], [E], pH, temperatura, cofatores, inibidores, solvente.` });

Q("2021/1", 38, "4.2", "Significado de kcat", "michaelis-menten", {
enunciado: r`Complete a frase a seguir. Quanto maior o valor de *k*~cat~ de uma enzima:`,
alt: { a: "maior será a barreira de energia de uma reação", b: "maior é a velocidade máxima da enzima", c: "maior número de moléculas do substrato será convertido a produto em um intervalo de tempo", d: "maior será a estabilidade do produto", e: "maior é a metade da velocidade máxima da enzima" }, correta: "c",
curta: "kcat é o número de renovação: moléculas convertidas por sítio ativo, por segundo, com a enzima saturada.",
pede: r`Saber a definição de *k*~cat~ (*turnover number*).`,
passos: r`1. **Definição:** $k_{cat} = \dfrac{V_{max}}{[E]_t}$, em s^–1^.
2. **Leitura:** quantas moléculas de substrato cada sítio ativo converte por unidade de tempo. É exatamente a frase (c).
3. **Exemplos:** catalase, 4 × 10^7^ s^–1^; anidrase carbônica, 10^6^; lisozima, 0,5.
4. ***k*~cat~ grande significa barreira menor**, pela equação de Eyring.
5. **Eficiência catalítica:** $k_{cat}/K_M$, com limite de difusão entre 10^8^ e 10^9^ L mol^–1^ s^–1^.`,
porque: { a: r`É o contrário.`, b: r`Só para a **mesma** concentração de enzima. Veja a ressalva.`, c: r`**Correta.** É a própria definição.`, d: r`Enzima não muda a estabilidade do produto.`, e: r`*V*~max~/2 define o *K*~M~, não o *k*~cat~.` },
ressalva: r`Como $V_{max} = k_{cat}[E]_t$, a frase (b) também é verdadeira se [*E*] for fixa. Mas *V*~max~ depende da quantidade de enzima usada, e *k*~cat~ não. A (c) vale sempre.`,
guarde: r`***K*~M~:** quanto substrato é preciso para *V*~max~/2. ***k*~cat~:** quão rápido com o sítio cheio. ***k*~cat~/*K*~M~:** eficiência geral.` });

Q("2022/1", 17, "4.2", "Tipos de inibição", "inibicao", {
enunciado: r`Sobre a inibição da atividade das enzimas, podemos afirmar que:`,
alt: { a: "Inibidores irreversíveis são substâncias que modificam quimicamente resíduos de aminoácidos específicos do sítio ativo da enzima.", b: "A presença de um inibidor competitivo em uma reação enzimática acarreta no aumento da *K*~M~ e na diminuição da *V*~max~.", c: "Um inibidor incompetitivo é capaz de se ligar tanto na enzima livre, quanto ao complexo ES.", d: "Moduladores alostéricos sempre inibem a atividade das enzimas.", e: "Inibidores mistos se ligam em um sítio distinto do sítio ativo, sempre no complexo ES." }, correta: "a",
curta: "Irreversível: forma ligação (em geral covalente) com um resíduo essencial e inativa a enzima.",
pede: r`Conferir cada tipo de inibição com seus efeitos.`,
passos: r`1. **Tabela:**

| Inibidor | Liga em | *K*~M~ aparente | *V*~max~ aparente |
|---|---|---|---|
| competitivo | E | **aumenta** | igual |
| incompetitivo | ES | diminui | diminui |
| misto | E e ES | aumenta ou diminui | diminui |
| não competitivo | E e ES, com a mesma afinidade | **igual** | diminui |

2. **Irreversível:** aspirina acetila uma serina da ciclo-oxigenase; penicilina prende a transpeptidase; gás sarin, a serina da acetilcolinesterase.
3. Só (a) está de acordo.`,
porque: { a: r`**Correta.**`, b: r`No competitivo, *V*~max~ **não muda**: excesso de substrato vence o inibidor.`, c: r`Incompetitivo liga só ao **ES**. Quem liga aos dois é o misto.`, d: r`Há moduladores **positivos**, que ativam.`, e: r`O misto liga a E **e** a ES.` },
guarde: r`**Competitivo:** some com muito substrato. **Não competitivo:** não some. **Incompetitivo:** as duas constantes caem na mesma proporção.` });

Q("2022/1", 42, "4.2", "Energia de ligação", "o-que-uma-enzima-faz", {
enunciado: r`Sobre as enzimas, podemos afirmar todos os seguintes, **exceto** que:`,
alt: { a: "As enzimas têm um enorme poder catalítico;", b: "Diminuem a energia de ativação da reação, aumentando a velocidade da reação;", c: "Parte significativa da energia utilizada no aumento da velocidade das reações provém de interações fortes entre substrato e enzima;", d: "As enzimas aceleram reações, estabilizando estados de transição;", e: "A formação de um complexo enzima-substrato é o primeiro passo na catálise enzimática." }, correta: "c",
curta: "São muitas interações fracas, somadas. Essa é a energia de ligação.",
pede: r`Achar a frase com um adjetivo trocado: **fortes** em vez de **fracas**.`,
passos: r`1. **Energia de ligação (Δ*G*~B~):** vem de muitas interações **fracas** (hidrogênio, iônicas, van der Waals, efeito hidrofóbico) entre enzima e substrato.
2. **São otimizadas no estado de transição**, não no substrato. Por isso a barreira cai.
3. **Se a enzima se ligasse fortemente ao substrato**, ele ficaria num poço de energia, e a barreira **aumentaria**.
4. Algumas enzimas formam ligação covalente transitória, mas não é a regra geral.`,
porque: { a: r`Verdadeira: fatores de 10^5^ a 10^17^.`, b: r`Verdadeira.`, c: r`**É a resposta.** O certo é interações **fracas**.`, d: r`Verdadeira: ideia de Pauling (1946).`, e: r`Verdadeira: E + S ⇌ ES.` },
guarde: r`A enzima é complementar ao **estado de transição**. Por isso análogos do estado de transição são ótimos inibidores.` });

Q("2024/1", 30, "4.2", "Enzima como catalisador", "o-que-uma-enzima-faz", {
enunciado: r`As enzimas atuam como catalisadores. Portanto, elas:`,
alt: { a: "diminuem a velocidade de reação, a partir da redução da barreira de energia", b: "aumentam a velocidade de reação, a partir do aumento da barreira de energia", c: "levam a maior formação de produto, a partir do deslocamento do equilíbrio", d: "aumentam a velocidade de reação, sem alterar o equilíbrio entre reagente e produto", e: "aumentam a velocidade de reação, a partir da alteração do equilíbrio entre reagente e produto" }, correta: "d",
curta: "Catalisador acelera ida e volta igualmente: chega antes ao mesmo equilíbrio.",
pede: r`Lembrar o que um catalisador muda e o que ele não muda.`,
passos: r`1. **Muda:** caminho, energia de ativação, velocidade.
2. **Não muda:** ΔG, ΔH, *K* de equilíbrio, quantidade final de produto.
3. **Por quê?** O estado de transição é o mesmo nos dois sentidos. Baixá-lo acelera *k*~direta~ e *k*~inversa~ na mesma proporção, e $K = k_d/k_i$ fica igual.
4. Só (d) respeita as duas partes.`,
porque: { a: r`Reduzir a barreira **aumenta** a velocidade.`, b: r`Aumentar a barreira reduziria a velocidade.`, c: r`O equilíbrio não se desloca.`, d: r`**Correta.**`, e: r`Mesmo erro: equilíbrio não muda.` },
guarde: r`Enzima é questão de **tempo**, não de **quantidade**. Para deslocar o equilíbrio, retire produto ou acople a uma reação favorável.` });

Q("2025/1", 27, "4.2", "Propriedades das enzimas", "o-que-uma-enzima-faz", {
enunciado: r`Com relação às enzimas, é correto afirmar que:`,
alt: { a: "a atividade catalítica depende exclusivamente da concentração do seu substrato.", b: "as enzimas michaelianas frequentemente exibem gráficos sigmoides da velocidade da reação versus a concentração de substrato [S].", c: "são catalisadores que aceleram a reação química para longe do equilíbrio termodinâmico da reação.", d: "as enzimas alostéricas podem se comportar segundo modelo de Michaelis-Menten.", e: "a energia livre do estado de transição da reação enzimática subtraída da energia livre dos reagentes é a energia livre de ativação." }, correta: "e",
curta: "ΔG‡ = G(estado de transição) – G(reagentes), por definição.",
pede: r`Reconhecer a definição de energia livre de ativação e eliminar as outras.`,
passos: r`1. **Definição:** $\Delta G^\ddagger = G_{ET} - G_{S}$. É a altura da barreira. (e) certa.
2. **(a)** ignora pH, temperatura, enzima, cofatores e inibidores.
3. **(b)** troca os gráficos: michaeliana dá **hipérbole**; alostérica dá **sigmoide**.
4. **(c)** catalisador leva **ao** equilíbrio, mais depressa.
5. **(d)** alostéricas mostram cooperatividade e **não seguem** Michaelis–Menten.`,
porque: { a: r`Falsa.`, b: r`Falsa: hipérbole.`, c: r`Falsa.`, d: r`Falsa na regra geral. Usam equação de **Hill** e *K*~0,5~ no lugar de *K*~M~.`, e: r`**Correta.**` },
guarde: r`**Hipérbole:** Michaelis–Menten, sítios independentes. **Sigmoide:** alosteria, cooperatividade (como a hemoglobina com $\ce{O2}$).` });

Q("2026/2", 4, "4.2", "Enzima proteolítica", "o-que-uma-enzima-faz", {
enunciado: r`Uma enzima proteolítica apresenta a seguinte função:`,
alt: { a: "Clivar moléculas de proteínas em unidades menores.", b: "Unir aminoácidos em proteínas.", c: "Clivar um açúcar complexo em açúcares mais simples.", d: "Unir proteínas a açúcares para formar glicoproteínas.", e: "Clivar moléculas lipídicas." }, correta: "a",
curta: "Proteo (proteína) + lítica (que quebra): hidrolisa ligações peptídicas.",
pede: r`Decompor a palavra **proteolítica**.`,
passos: r`1. **Lise** significa quebra. Proteólise é a hidrólise da **ligação peptídica**.
2. **Classe:** hidrolases (EC 3).
3. **Exemplos e especificidade:** tripsina corta depois de **Lys e Arg**; quimotripsina, depois de **Phe, Tyr e Trp**; pepsina age no estômago, em pH 2.
4. **Famílias:** serina-proteases (tríade Ser–His–Asp), cisteína, aspártico e metaloproteases.`,
porque: { a: r`**Correta.**`, b: r`É o **ribossomo** (peptidil-transferase).`, c: r`Glicosidases, como a amilase.`, d: r`Glicosiltransferases.`, e: r`Lipases.` },
guarde: r`Sufixo **-ase** com o nome do que ela quebra: protease, lipase, amilase, nuclease, lactase.` });

Q("2026/2", 26, "4.2", "Inibição competitiva", "inibicao", {
enunciado: r`Sobre as enzimas, quando um inibidor se liga reversivelmente ao seu sítio ativo, a ligação do substrato é impedida, então diz-se que ocorreu uma:`,
alt: { a: "Inibição competitiva", b: "Inibição não competitiva", c: "Inibição incompetitiva", d: "Modificação covalente reversível", e: "Inibição alostérica" }, correta: "a",
curta: "Inibidor e substrato disputam o mesmo lugar: competição.",
pede: r`Dar o nome da inibição a partir do local de ligação.`,
passos: r`1. **Local:** sítio ativo. **Efeito:** o substrato não entra. Os dois **competem**.
2. **Cinética:** $K_M^{ap} = K_M\left(1 + \dfrac{[I]}{K_i}\right)$; *V*~max~ não muda.
3. **Lineweaver–Burk:** as retas se cruzam **no eixo *y***.
4. **Exemplos:** malonato na succinato-desidrogenase, estatinas na HMG-CoA-redutase, etanol no tratamento de intoxicação por metanol.`,
porque: { a: r`**Correta.**`, b: r`Liga em outro sítio e não impede a entrada do substrato.`, c: r`Liga só ao complexo ES.`, d: r`É regulação por grupo químico, como a fosforilação.`, e: r`Liga no sítio **alostérico**, diferente do ativo.` },
guarde: r`Sítio ativo → competitiva → **aumente o substrato** e a inibição some.` });

Q("2026/2", 33, "4.2", "Curva de Michaelis–Menten", "michaelis-menten", {
enunciado: r`Graficamente, quando plotamos a velocidade de uma reação enzimática (V) em função da concentração do substrato ([S]), uma enzima michaeliana apresenta uma curva do tipo:`,
alt: { a: "Sigmoide", b: "Reta inclinada", c: "Hipérbole retangular que atinge um platô", d: "Parábola invertida com pico inicial", e: "Curva exponencial crescente" }, correta: "c",
curta: "v = Vmax[S]/(KM + [S]) é a equação de uma hipérbole com teto em Vmax.",
pede: r`Reconhecer a forma da equação de Michaelis–Menten.`,
passos: r`1. **[S] muito baixa:** $v \approx (V_{max}/K_M)[S]$. Começa quase reta, de **primeira ordem**.
2. **[S] = *K*~M~:** $v = V_{max}/2$.
3. **[S] muito alta:** $v \to V_{max}$. Todos os sítios ocupados, **ordem zero**. É o platô.
4. **Compare:** é a mesma matemática da isoterma de Langmuir e da ligação do $\ce{O2}$ à mioglobina.`,
porque: { a: r`É de enzima **alostérica**.`, b: r`Só o começo parece reta. Reta é o gráfico de 1/*v* contra 1/[S].`, c: r`**Correta.**`, d: r`Com queda depois do máximo, seria inibição pelo substrato.`, e: r`Não teria teto.` },
guarde: r`Para 90% de *V*~max~ é preciso [S] = **9 *K*~M~**. O platô chega devagar.` });
/* ==================== 4.3 Ácidos nucleicos ==================== */
Q("2021/1", 7, "4.3", "Códons", "fluxo-da-informacao", {
enunciado: r`As tríades de bases nitrogenadas existentes em RNAs que contêm a informação para a produção das proteínas são conhecidas por:`,
alt: { a: "éxons", b: "códons", c: "íntrons", d: "anticódons", e: "nenhuma das opções" }, correta: "b", oficial: "a",
curta: "Códon é a trinca de bases do RNA mensageiro que especifica um aminoácido.",
pede: r`Saber o nome da **trinca** que codifica um aminoácido.`,
passos: r`1. **Códon:** sequência de **três** nucleotídeos do RNAm. São 4^3^ = **64**: 61 codificam aminoácidos e 3 são de parada (UAA, UAG, UGA). AUG inicia e codifica metionina.
2. **Anticódon:** trinca complementar, no **RNAt**. Pareia com o códon, mas não é ele que traz a informação.
3. **Éxon:** trecho do gene que **permanece** no RNAm maduro. Tem dezenas a milhares de bases, não três.
4. **Íntron:** trecho **removido** no processamento (*splicing*).
5. "Tríades" só combina com códon.`,
porque: { a: r`Letra do gabarito oficial. Éxons são segmentos longos do gene, não tríades.`, b: r`**Correta.**`, c: r`São trechos retirados do RNA.`, d: r`São tríades, mas do RNAt. Leem a mensagem, não a contêm.`, e: r`A (b) responde.` },
ressalva: r`O gabarito publicado traz (a). Nenhuma definição de éxon envolve tríades; a descrição do enunciado é a de **códon**, em qualquer livro da bibliografia (Lehninger, Voet, Stryer).`,
guarde: r`**Éxon é expresso**; íntron é cortado. Código genético: **degenerado** (vários códons por aminoácido), sem sobreposição e quase universal.` });

Q("2021/1", 47, "4.3", "Nucleotídeos e DNA", "nucleotideos-e-nucleosideos", {
enunciado: r`Indique a afirmação correta sobre os nucleotídeos e ácidos nucleicos:`,
alt: { a: "Os nucleosídeos compreendem a base ligada a uma ribose, que se liga a pelo menos um grupo fosfato.", b: "O DNA, assim como o RNA, é um polímero de nucleotídeos ligados entre si por ligações de hidrogênio.", c: "O grupo fosfato de cada nucleotídeo pode estar ligado ao C3' ou ao C5' da pentose.", d: "As bases A, G e T são encontradas nos ribonucleotídeos e nos desoxirribonucleotídeos.", e: "As duas cadeias paralelas do DNA circundam um eixo comum formando a dupla hélice." }, correta: "c", oficial: "e",
curta: "Existem nucleosídeos 3'-fosfato e 5'-fosfato. As cadeias do DNA são antiparalelas.",
pede: r`Julgar cinco frases, cada uma com uma possível troca de palavra.`,
passos: r`1. **(a)** descreve **nucleotídeo**. Nucleosídeo é base + açúcar, **sem** fosfato.
2. **(b)** os nucleotídeos se ligam por **fosfodiéster**. As ligações de hidrogênio unem as duas fitas.
3. **(c)** o fosfato pode esterificar a hidroxila do C5' (o mais comum, como no ATP) ou a do C3' (como nos produtos de certas nucleases). **Verdadeira**.
4. **(d)** T é do DNA; no RNA é **U**.
5. **(e)** as cadeias são **antiparalelas**: uma 5'→3', a outra 3'→5'.`,
porque: { a: r`Falsa: é a definição de nucleotídeo.`, b: r`Falsa: ligação fosfodiéster.`, c: r`**Correta.**`, d: r`Falsa: o RNA tem uracila.`, e: r`Letra do gabarito oficial. Falsa pela palavra "paralelas".` },
ressalva: r`O gabarito publicado é (e). Talvez "paralelas" tenha sido usada no sentido de "lado a lado", mas em bioquímica o termo tem sentido definido, e as fitas são **antiparalelas**. Em 2022/1, questão 50, a própria banca usa a ideia de fosfato no C3' ou no C5'.`,
guarde: r`Nucleo**s**ídeo = **s**em fosfato. Nucleo**t**ídeo = **t**em fosfato. Fitas do DNA: **antiparalelas**.` });

Q("2022/1", 35, "4.3", "Estrutura do RNAt", "rna", {
enunciado: r`Quanto à estrutura e função dos ácidos nucleicos, **não** podemos afirmar que:`,
alt: { a: "A ligação entre nucleotídeos individuais é a ligação fosfodiéster;", b: "Apesar de fita simples, o RNAt se dobra em uma conformação específica estabilizada por ligações de hidrogênio entre os pares A-T e C-G, que é determinante para sua função celular;", c: "As unidades terminais que não estão ligadas a outro nucleotídeo são as extremidades 5' e 3';", d: "O tamanho do polímero altera propriedades físicas como carga e solubilidade;", e: "Um polímero de resíduos não-idênticos possui uma propriedade que seus monômeros não possuem: contém a informação na forma da sua sequência de resíduos." }, correta: "b",
curta: "RNA não pareia A–T: no lugar da timina há uracila. Os pares são A–U e C–G.",
pede: r`Achar a frase com um par de bases impossível em RNA.`,
passos: r`1. **Bases do RNA:** A, G, C e **U**.
2. **Pares no RNAt:** A–**U** e G–C (e alguns G–U). A frase fala em A–**T**: falsa.
3. **O resto dela está certo:** o RNAt se dobra em folha de trevo, e depois em forma de L.
4. **Pormenor:** o RNAt tem uma ribotimidina modificada no braço TΨC, mas ela não muda a regra geral.`,
porque: { a: r`Verdadeira: 3'–5' fosfodiéster.`, b: r`**É a resposta**, por ser falsa.`, c: r`Verdadeira.`, d: r`Verdadeira: cada resíduo acrescenta uma carga negativa.`, e: r`Verdadeira: a informação está na **ordem**.` },
guarde: r`Viu **T** com **RNA**? Desconfie. Viu **U** com **DNA**? Também.` });

Q("2022/1", 50, "4.3", "Nomenclatura de nucleotídeos", "nucleotideos-e-nucleosideos", {
enunciado: r`Sobre as características dos nucleotídeos e nucleosídeos:`,
alt: { a: "Os ribonucleosídeos e os desoxirribonucleosídeos correspondem à base, à ribose e a um ou mais grupos fosfato;", b: "O grupo fosfato pode estar ligado ao carbono 3' ou ao carbono 5' da pentose, sendo denominados 3'-nucleosídeo ou 5'-nucleosídeo, respectivamente;", c: "Adenina, Guanina, Citosina e Timina são encontradas nos ribonucleotídeos e nos desoxirribonucleotídeos;", d: "Um 5'-nucleotídeo pode ser denominado nucleosídeo-5'-fosfato;", e: "Uracila é encontrada apenas nos desoxirribonucleotídeos." }, correta: "d",
curta: "Nucleosídeo + fosfato no C5' = nucleosídeo-5'-fosfato = 5'-nucleotídeo.",
pede: r`Aplicar a diferença entre nucleosídeo e nucleotídeo à nomenclatura.`,
passos: r`1. **Nucleosídeo:** base + pentose. **Nucleotídeo:** nucleosídeo + fosfato.
2. Logo "nucleosídeo-5'-fosfato" descreve exatamente um 5'-nucleotídeo. Exemplo: adenosina 5'-monofosfato = **AMP**.
3. **(b)** está quase certa: o fosfato pode estar no 3' ou no 5', mas aí o nome é nucleo**t**ídeo.`,
porque: { a: r`Inclui fosfato: descreve nucleotídeos.`, b: r`O nome certo seria 3'- ou 5'-nucleo**t**ídeo.`, c: r`Timina não é de ribonucleotídeos.`, d: r`**Correta.**`, e: r`Uracila é do **RNA**.` },
guarde: r`Nomes: adenina (base), adenosina (nucleosídeo), adenilato ou AMP (nucleotídeo).` });

Q("2024/1", 17, "4.3", "Desoxirribose e ribose", "nucleotideos-e-nucleosideos", {
enunciado: r`Os açúcares dos ácidos desoxirribonucleicos estão presentes no DNA e se diferenciam do RNA por qual característica?`,
alt: { a: "O sacarídeo do DNA é mais reativo do que o do RNA", b: "O sacarídeo do DNA é menos reativo do que o do RNA", c: "O sacarídeo do DNA possui uma hidroxila a mais do que o do RNA", d: "O sacarídeo do DNA é uma pentose e o do RNA é uma hexose", e: "O sacarídeo do DNA é uma hexose e o do RNA é uma pentose" }, correta: "b",
curta: "Sem o OH em 2', o DNA não sofre o ataque interno que quebra o RNA em meio básico.",
pede: r`Ligar a diferença estrutural (OH em 2') à reatividade.`,
passos: r`1. **Estrutura:** ribose tem OH no C2'; desoxirribose tem só H. As duas são **pentoses**.
2. **Consequência:** em meio básico, o 2'-OH do RNA vira alcóxido e ataca o fósforo vizinho. Forma um fosfato cíclico 2',3' e **rompe a cadeia**.
3. O DNA não tem esse OH: é muito mais estável. Faz sentido para quem guarda a informação por toda a vida da célula.
4. Resposta: o açúcar do DNA é **menos reativo**.`,
porque: { a: r`É o contrário.`, b: r`**Correta.**`, c: r`Tem uma hidroxila a **menos**.`, d: r`As duas são pentoses.`, e: r`Idem.` },
guarde: r`RNA em NaOH diluído se hidrolisa por completo; DNA só desnatura. Motivo: **2'-OH**.` });

Q("2024/1", 22, "4.3", "Nucleotídeo e nucleosídeo", "nucleotideos-e-nucleosideos", {
enunciado: r`O que diferencia um nucleotídeo de um nucleosídeo?`,
alt: { a: "A estereoquímica", b: "A pentose", c: "O fosfolípide", d: "A base nitrogenada", e: "O grupo fosfato" }, correta: "e",
curta: "Nucleotídeo = base + pentose + fosfato. Nucleosídeo = base + pentose.",
pede: r`Lembrar a composição de cada um.`,
passos: r`1. **Nucleosídeo:** base nitrogenada ligada ao C1' da pentose por ligação β-*N*-glicosídica.
2. **Nucleotídeo:** o mesmo, com um ou mais **fosfatos**, em geral no C5'.
3. A diferença é o **fosfato**, que dá a carga negativa.`,
porque: { a: r`É a mesma.`, b: r`Os dois têm.`, c: r`É componente de membrana.`, d: r`Os dois têm.`, e: r`**Correta.**` },
guarde: r`**T** de **T**em fosfato. Fármacos como AZT e aciclovir são **nucleosídeos**: entram na célula sem carga e são fosforilados lá dentro.` });

Q("2024/1", 38, "4.3", "Razão A260/A280", "absorcao-e-pureza", {
enunciado: r`A relação da absorbância 260/280 nm determina o grau de pureza de qual macromolécula, em relação a seu contaminante?`,
alt: { a: "Pureza do DNA em relação a lipídeos", b: "Pureza de proteínas em relação a lipídeos", c: "Pureza de lipídeos em relação ao DNA", d: "Pureza de aminoácidos em relação a proteínas", e: "Pureza do DNA em relação a proteínas" }, correta: "e",
curta: "Ácidos nucleicos absorvem em 260 nm e proteínas em 280 nm.",
pede: r`Associar cada comprimento de onda à macromolécula que absorve nele.`,
passos: r`1. **260 nm:** bases nitrogenadas do DNA e do RNA.
2. **280 nm:** resíduos aromáticos das proteínas, **triptofano** e tirosina.
3. **Razão *A*~260~/*A*~280~:** DNA puro, cerca de **1,8**; RNA puro, cerca de **2,0**. Abaixo de 1,7, há **proteína** contaminando.
4. **Razão 260/230:** acima de 2. Abaixo, há sais, fenol ou carboidratos.
5. **Quantificação:** *A*~260~ = 1 equivale a 50 μg/mL de DNA de fita dupla, ou 40 de RNA.`,
porque: { a: r`Lipídeos quase não absorvem nessa região.`, b: r`Idem.`, c: r`Idem.`, d: r`Os dois absorvem em 280 nm.`, e: r`**Correta.**` },
guarde: r`**260 ácido nucleico, 280 proteína.** Razão 1,8 para DNA e 2,0 para RNA.` });

Q("2025/1", 2, "4.3", "Bases nitrogenadas", "nucleotideos-e-nucleosideos", {
enunciado: r`Um exemplo de nucleotídeo é mostrado abaixo. As bases nitrogenadas do DNA e RNA são:

![Adenosina 5'-monofosfato](${F}2025-q02.png)`,
alt: { a: "ribose", b: "fosfato", c: "desoxirribose", d: "anéis heteroaromáticos", e: "todas as anteriores" }, correta: "d",
curta: "As bases são anéis aromáticos com nitrogênio no anel: purinas e pirimidinas.",
pede: r`Classificar quimicamente a parte "base" do nucleotídeo.`,
passos: r`1. **Separe o desenho em três partes:** anel duplo com N (base), anel de cinco com O (açúcar) e P com oxigênios (fosfato).
2. **Base:** aqui, a **adenina**, uma purina. Anéis planos e conjugados, com N no lugar de C: **heteroaromáticos**.
3. **Purinas** (dois anéis): A e G. **Pirimidinas** (um anel): C, T e U.
4. **Consequências da aromaticidade:** são planas (empilham-se), e absorvem em 260 nm.`,
porque: { a: r`É o açúcar do RNA.`, b: r`É o grupo ácido.`, c: r`É o açúcar do DNA.`, d: r`**Correta.**`, e: r`Só (d) descreve as bases.` },
guarde: r`**Purinas**, dois anéis: **A** e **G**. **Pirimidinas**, um anel: **C**, **U** e **T**. Cada par do DNA junta uma purina com uma pirimidina.` });

Q("2025/1", 14, "4.3", "Cromóforo em 260 nm", "absorcao-e-pureza", {
enunciado: r`Baseado na estrutura do nucleotídeo abaixo, identifique qual deve ser o grupo químico que está envolvido na absorbância a 260 nm do DNA e RNA?

![Adenosina 5'-monofosfato](${F}2025-q14.png)`,
alt: { a: "Base nitrogenada", b: "Fosfato", c: "Açúcar", d: "Sacarídeo", e: "Nenhuma das anteriores" }, correta: "a",
curta: "Só a base tem sistema π conjugado, capaz de absorver no UV próximo.",
pede: r`Achar o **cromóforo** na estrutura.`,
passos: r`1. **O que absorve no UV a 260 nm?** Transições π → π* de sistemas **conjugados**.
2. **Base:** anel aromático com N: conjugada. Absorve.
3. **Açúcar:** só ligações σ. Não absorve acima de 200 nm.
4. **Fosfato:** P=O não conjugado. Também não.
5. **Efeito hipercrômico:** ao separar as fitas, a absorbância **sobe cerca de 40%**, porque o empilhamento das bases a reduzia. Assim se mede a temperatura de fusão do DNA.`,
porque: { a: r`**Correta.**`, b: r`Sem conjugação.`, c: r`Sem conjugação.`, d: r`É o mesmo que açúcar.`, e: r`A (a) responde.` },
guarde: r`Sem conjugação, sem absorção no UV próximo. Mais **G≡C** (três ligações de H), maior *T*~m~.` });

Q("2026/2", 36, "4.3", "Componentes do nucleotídeo", "nucleotideos-e-nucleosideos", {
enunciado: r`Sobre os nucleotídeos, sua estrutura é formada pela associação de três componentes básicos:`,
alt: { a: "Um aminoácido, glicerol e um grupo fosfato.", b: "Uma base nitrogenada, uma pentose e um grupo fosfato.", c: "Uma base nitrogenada, uma hexose e um ácido graxo.", d: "Duas pentoses e uma molécula de glicose.", e: "Uma base nitrogenada e dois grupos fosfatos." }, correta: "b",
curta: "Base + pentose + fosfato.",
pede: r`Montar o nucleotídeo a partir de suas partes.`,
passos: r`1. **Base:** A, G, C, T ou U, ligada ao **C1'**.
2. **Pentose:** ribose (RNA) ou 2'-desoxirribose (DNA), na forma furanosídica β.
3. **Fosfato:** em geral no **C5'**.
4. **Polímero:** o fosfato do C5' de um se liga ao **C3'–OH** do seguinte: ligação 3',5'-fosfodiéster. A cadeia cresce no sentido **5' → 3'**.`,
porque: { a: r`Lembra fosfolipídeo (glicerol + fosfato).`, b: r`**Correta.**`, c: r`Nem hexose nem ácido graxo.`, d: r`Só açúcares.`, e: r`Falta a pentose.` },
guarde: r`Nucleotídeos livres também trabalham: **ATP** (energia), **AMPc** (sinal), **NAD^+^, FAD e CoA** (cofatores).` });

Q("2026/2", 41, "4.3", "Característica exclusiva do RNA", "rna", {
enunciado: r`Assinale a alternativa que apresenta uma característica exclusiva da molécula de RNA:`,
alt: { a: "Presença de ligações fosfodiéster unindo os nucleotídeos da cadeia.", b: "Estrutura composta por uma dupla-hélice antiparalela.", c: "Presença da base nitrogenada timina em sua composição.", d: "Açúcar do tipo desoxirribose acoplado ao nucleotídeo.", e: "Presença da base nitrogenada uracila em sua composição." }, correta: "e",
curta: "Uracila no RNA, timina no DNA.",
pede: r`Achar o que só o RNA tem.`,
passos: r`1. **Compare:**

| | DNA | RNA |
|---|---|---|
| açúcar | desoxirribose | **ribose** |
| bases | A, G, C, **T** | A, G, C, **U** |
| fitas | em geral duas | em geral uma |
| ligação | fosfodiéster | fosfodiéster |

2. Exclusivos do RNA: **uracila** e **ribose**.
3. **Por que o DNA usa T?** A citosina perde NH~2~ espontaneamente e vira uracila. Com T no DNA, a célula reconhece U como erro e conserta.`,
porque: { a: r`Comum aos dois.`, b: r`Típica do DNA.`, c: r`É do DNA.`, d: r`É do DNA.`, e: r`**Correta.**` },
guarde: r`T é U com um $\ce{CH3}$ (5-metiluracila).` });
/* ==================== 4.4 Carboidratos ==================== */
Q("2021/1", 2, "4.4", "Polissacarídeos", "polissacarideos", {
enunciado: r`Assinale a alternativa correta. Os polissacarídeos são:`,
alt: { a: "conhecidos como glicanos, e consistem de monossacarídeos ligados por ligações glicosídicas.", b: "classificados como homopolissacarídeos ou heteropolissacarídeos, porém com funções bastante semelhantes.", c: "compostos por muitos tipos de monossacarídeos que podem se alternar em sequências repetitivas.", d: "ramificados ou lineares, porém com arranjos estruturais semelhantes.", e: "sempre estabilizados por ligações de hidrogênio intramolecular ao longo de sua estrutura." }, correta: "a",
curta: "É a definição: glicanos, monossacarídeos unidos por ligações glicosídicas.",
pede: r`Reconhecer a definição sem exageros nem contradições.`,
passos: r`1. **Definição:** polímeros com mais de 20 monossacarídeos unidos por **ligação glicosídica**. Sinônimo: glicanos.
2. **Diferem em:** tipo de monômero, tamanho, tipo de ligação (α ou β; 1→4, 1→6) e ramificação.
3. **Mudou a ligação, mudou a função:** amido e celulose são ambos de glicose. α-1,4 dá hélice digerível; β-1,4 dá fibra rígida que não digerimos.
4. As alternativas (b) a (e) têm um exagero cada: "funções semelhantes", "muitos tipos", "arranjos semelhantes", "sempre".`,
porque: { a: r`**Correta.**`, b: r`As funções são muito diferentes: reserva e estrutura.`, c: r`Em geral têm um ou dois tipos de monômero.`, d: r`Os arranjos diferem muito: hélice, fibra, gel.`, e: r`"Sempre" é falso: o glicogênio é muito ramificado e hidratado.` },
guarde: r`**Homo:** amido, glicogênio, celulose, quitina. **Hetero:** ácido hialurônico, peptidoglicano, heparina.` });

Q("2021/1", 17, "4.4", "Epimerização", "monossacarideos-e-series-d-e-l", {
enunciado: r`A reação de epimerização de diversos tipos de sacarídeos pode ocorrer por meio da formação de:`,
alt: { a: "uma aldose de cadeia aberta", b: "uma cetose de cadeia aberta", c: "uma aldose de cadeia fechada", d: "uma aldose ou uma cetose de cadeia aberta", e: "uma aldose ou uma cetose de cadeia fechada" }, correta: "b",
curta: "Em meio básico, glicose ⇌ enodiol ⇌ frutose ⇌ enodiol ⇌ manose: a passagem é pela cetose.",
pede: r`Lembrar o mecanismo que converte uma aldose em seu **epímero** no C2.`,
passos: r`1. **Epímeros** diferem na configuração de **um** carbono. Glicose e manose diferem no C2.
2. **Como inverter o C2?** É preciso que ele deixe de ser estereogênico. A base retira o H do C2 (α à carbonila) e forma um **enodiol**, plano.
3. **O enodiol** pode receber H^+^ no C1 e gerar a **cetose** (frutose), com C=O no C2.
4. **A cetose volta** ao enodiol, e o H^+^ entra por qualquer face do C2: sai glicose **ou manose**.
5. Tudo isso acontece na **forma aberta**, a única com carbonila livre. É a transformação de **Lobry de Bruyn–van Ekenstein**.`,
porque: { a: r`A aldose aberta é o ponto de partida e de chegada, não o intermediário.`, b: r`**Correta.**`, c: r`Na forma fechada não há carbonila nem H α ácido.`, d: r`É defensável: as duas participam. Veja a ressalva.`, e: r`As formas fechadas não participam.` },
ressalva: r`A passagem de um epímero a outro envolve a aldose aberta, o enodiol e a cetose aberta, e por isso (d) também faria sentido. Em rigor, o intermediário que perde o estereocentro é o **enodiol**. O gabarito (b) destaca a cetose, a espécie nova que se forma no caminho.`,
guarde: r`**Epímeros:** glicose/manose no **C2**; glicose/galactose no **C4**. **Anômeros:** diferem só no carbono que era carbonila.` });

Q("2022/1", 2, "4.4", "Ciclização de monossacarídeos", "ciclizacao-e-anomeros", {
enunciado: r`Os carboidratos apresentam todas as características, **exceto**:`,
alt: { a: "Quando se cicliza, o carbono carbonila do monossacarídeo torna-se um centro quiral com duas configurações possíveis, os anômeros α e β;", b: "Os monossacarídeos com 3 ou mais carbonos na cadeia, estão predominantemente na forma cíclica em solução aquosa;", c: "As duas formas anoméricas, α e β, possuem ligeiras diferenças em suas propriedades físicas e químicas;", d: "Os anômeros se interconvertem livremente em solução aquosa;", e: "A força interna dos anéis de três ou quatro membros torna-os menos estáveis do que as formas lineares." }, correta: "b",
curta: "A ciclização predomina a partir de 5 carbonos. Com 3, o anel seria tenso demais.",
pede: r`Achar o número trocado: 3 em vez de **5**.`,
passos: r`1. **Ciclizar** exige que um OH da cadeia ataque a carbonila e forme um anel de 5 (furanose) ou 6 (piranose) membros.
2. **Com 3 carbonos** (gliceraldeído), o anel teria 3 ou 4 membros: muito tenso. Fica **aberto**.
3. **Com 4** (aldotetroses), só um anel de 5 é possível, e ocorre em parte. Com **5 ou mais**, a forma cíclica domina: na glicose, mais de 99%.
4. A própria frase (e) explica por que a (b) é falsa.`,
porque: { a: r`Verdadeira: é o **carbono anomérico**.`, b: r`**É a resposta.** O certo é "5 ou mais".`, c: r`Verdadeira: α-D-glicose, [α] = +112°; β, +18,7°.`, d: r`Verdadeira: é a **mutarrotação**, pela forma aberta. Equilíbrio em +52,7°.`, e: r`Verdadeira: tensão de anel.` },
guarde: r`Glicose em água: 36% α, **64% β**, traços da forma aberta. A β vence porque tem todos os grupos **equatoriais**.` });

Q("2022/1", 47, "4.4", "Polissacarídeo não estrutural", "polissacarideos", {
enunciado: r`**Não** é um polissacarídeo estrutural:`,
alt: { a: "Amilopectina;", b: "Celulose;", c: "Quitina;", d: "Peptideoglicano;", e: "Ácido hialurônico." }, correta: "a",
curta: "Amilopectina é a parte ramificada do amido: reserva de energia das plantas.",
pede: r`Separar polissacarídeos de **reserva** dos **estruturais**.`,
passos: r`1. **Reserva:** amido (amilose + **amilopectina**), nas plantas; glicogênio, nos animais.
2. **Estruturais:** celulose (parede vegetal), quitina (exoesqueleto e fungos), peptideoglicano (parede bacteriana), ácido hialurônico (matriz extracelular e líquido sinovial).
3. **Amilopectina:** cadeia α-1,4 com ramos α-1,6 a cada 24 a 30 resíduos.`,
porque: { a: r`**Correta.**`, b: r`Estrutural: β-1,4 de glicose.`, c: r`Estrutural: β-1,4 de *N*-acetilglicosamina.`, d: r`Estrutural.`, e: r`Estrutural: glicosaminoglicano.` },
guarde: r`Ligação **α** costuma ser **reserva**; **β**, **estrutura**.` });

Q("2024/1", 2, "4.4", "Glicemia", "glicemia-e-metabolismo", {
enunciado: r`O pico de glicemia observado após a alimentação se deve a:`,
alt: { a: "ingestão de carboidratos", b: "ingestão de proteínas", c: "ingestão de ácidos nucleicos", d: "ingestão de enzimas", e: "ingestão de lipídeos" }, correta: "a",
curta: "Glicemia é a concentração de glicose no sangue. Carboidratos são digeridos a glicose.",
pede: r`Ligar o termo glicemia à sua fonte imediata.`,
passos: r`1. **Digestão:** amilase salivar e pancreática quebram amido em maltose e dextrinas; maltase, lactase e sacarase liberam **glicose**, galactose e frutose.
2. **Absorção** no intestino: glicose no sangue, com pico entre 30 e 60 minutos.
3. **Resposta:** o pâncreas libera **insulina**, que leva a glicose às células (GLUT4) e estimula a síntese de glicogênio. No jejum, o **glucagon** faz o contrário.
4. **Por que não as outras?** Proteínas e o glicerol das gorduras podem virar glicose (gliconeogênese), mas devagar e sem pico.`,
porque: { a: r`**Correta.**`, b: r`Elevam pouco e lentamente.`, c: r`Contribuição desprezível.`, d: r`Enzimas são proteínas, digeridas a aminoácidos.`, e: r`Lipídeos retardam a absorção, não causam pico.` },
guarde: r`**Insulina** baixa a glicemia (estado alimentado). **Glucagon** e adrenalina a elevam (jejum e esforço).` });

Q("2024/1", 35, "4.4", "Mecanismo da ciclização", "ciclizacao-e-anomeros", {
enunciado: r`Na sua forma acíclica, a glicose é uma aldose. A sua reação de ciclização ocorre com ataque intramolecular na carbonila. Desta forma, a carbonila é:`,
alt: { a: "o nucleófilo", b: "o centro quiral", c: "o eletrófilo", d: "o produto de reação", e: "completamente removida da estrutura, com a perda de seu oxigênio" }, correta: "c",
curta: "O OH do C5 ataca com seu par livre; o carbono da C=O, pobre em elétrons, recebe.",
pede: r`Dar o papel da C=O na formação do hemiacetal.`,
passos: r`1. **Carbonila:** o oxigênio puxa elétrons, e o carbono fica com carga parcial **positiva**. É **eletrófilo**.
2. **Nucleófilo:** o O do OH em **C5**, da mesma molécula.
3. **Ataque:** o OH do C5 se liga ao C1. Anel de seis membros, **piranose**.
4. **Produto:** **hemiacetal**. O oxigênio da carbonila vira o **OH anomérico**, e C1 passa a ser estereogênico.
5. **Duas faces de ataque**, dois produtos: α e β.`,
porque: { a: r`O nucleófilo é o OH do C5.`, b: r`Na forma aberta o C1 é sp^2^, plano: **não** é quiral. Torna-se depois.`, c: r`**Correta.**`, d: r`É reagente.`, e: r`O oxigênio fica: vira o OH do C1.` },
guarde: r`Aldeído + 1 álcool = **hemiacetal** (açúcar livre, redutor). Hemiacetal + outro álcool = **acetal** (ligação glicosídica, estável em base).` });

Q("2025/1", 11, "4.4", "Por que armazenar polímeros", "polissacarideos", {
enunciado: r`A molécula de glicose é mostrada abaixo em sua forma cíclica. Por que as macromoléculas, como o glicogênio e o amido, são armazenadas como sólidos na célula, sendo que a glicose apresenta alta solubilidade em água?

![D-glicopiranose](${F}2025-q11.png)`,
alt: { a: "Há distintos padrões de ligações de hidrogênio intermoleculares com o solvente.", b: "É necessária uma grande quantidade de moléculas de água para solvatar os monômeros.", c: "Devido às interações com os contra-íons presentes como soluto.", d: "Para que se evite epimerização dos monômeros promovida pela água.", e: "Os biopolímeros apresentam maior superfície de contato com o solvente." }, correta: "b",
curta: "Glicose livre em alta concentração prenderia muita água e faria a célula inchar por osmose.",
pede: r`Explicar a vantagem de guardar glicose como **polímero**.`,
passos: r`1. **Glicose livre:** cinco OH por molécula. Cada uma se cerca de várias águas.
2. **Conta do fígado:** o glicogênio equivale a cerca de **0,4 mol/L** de glicose. Se ela estivesse livre, a pressão osmótica subiria $\Pi = CRT \approx 0{,}4 \times 0{,}082 \times 310 \approx$ **10 atm**.
3. A água entraria, e a célula se romperia.
4. **Como polímero**, a concentração de partículas é de cerca de 0,01 μmol/L: efeito osmótico desprezível.
5. **E dá para usar rápido:** o glicogênio é muito ramificado, com muitas pontas para a enzima retirar glicose.`,
porque: { a: r`Os padrões são parecidos: as mesmas hidroxilas.`, b: r`**Correta.**`, c: r`A glicose é neutra: não há contra-íons.`, d: r`A água neutra não epimeriza glicose de forma apreciável.`, e: r`É o contrário: no polímero compacto, a superfície por resíduo é **menor**.` },
guarde: r`Pressão osmótica depende do **número** de partículas. Polimerizar mil glicoses troca mil partículas por **uma**.` });

Q("2025/1", 39, "4.4", "Correlação de carboidratos", "polissacarideos", {
enunciado: r`Correlacione:

**A.** Polissacarídeo de reserva encontrado em grande quantidade no fígado.

**B.** Polissacarídeo estrutural encontrado em grande quantidade na parede celular de células vegetais.

**C.** Dissacarídeo encontrado em abundância na cana de açúcar.

**D.** Polissacarídeo da parede celular bacteriana.

As substâncias A, B, C e D são, respectivamente:`,
alt: { a: "glicogênio, celulose, maltose, peptideoglicanos", b: "amido, celulose, frutose, proteoglicanos", c: "amido, pectina, maltose, peptideoglicanos", d: "glicogênio, celulose, sacarose, proteoglicanos", e: "glicogênio, celulose, sacarose, peptideoglicanos" }, correta: "e",
curta: "Fígado, glicogênio; parede vegetal, celulose; cana, sacarose; bactéria, peptideoglicano.",
pede: r`Quatro associações. Duas palavras parecidas decidem entre (d) e (e).`,
passos: r`1. **A:** reserva **animal** = glicogênio. Amido é vegetal. Elimina (b) e (c).
2. **B:** celulose, a molécula orgânica mais abundante da Terra.
3. **C:** sacarose. Maltose vem da digestão do amido. Elimina (a).
4. **D:** **peptideo**glicano: cadeias de NAG–NAM unidas por **peptídeos** curtos. É o alvo da penicilina.
5. **Proteoglicano** é outra coisa: proteína com glicosaminoglicanos, na matriz extracelular **animal**.`,
porque: { a: r`Erra C.`, b: r`Erra A, C e D.`, c: r`Erra A, B e C.`, d: r`Erra D: troca peptideoglicano por **proteo**glicano.`, e: r`**Correta.**` },
guarde: r`**Peptideo**glicano: bactéria. **Proteo**glicano: cartilagem. Gram-positivas têm parede grossa de peptideoglicano.` });

Q("2026/2", 16, "4.4", "Dissacarídeos", "dissacarideos", {
enunciado: r`Assinale a alternativa que indica corretamente um dissacarídeo e os seus respectivos monossacarídeos formadores:`,
alt: { a: "Maltose = Glicose + Frutose", b: "Sacarose = Glicose + Galactose", c: "Lactose = Glicose + Galactose", d: "Maltose = Frutose + Galactose", e: "Sacarose = Duas moléculas de glicose" }, correta: "c",
curta: "Lactose, o açúcar do leite: galactose β(1→4) glicose.",
pede: r`Saber a composição dos três dissacarídeos mais comuns.`,
passos: r`1. **Tabela:**

| Dissacarídeo | Monômeros | Ligação | Redutor? |
|---|---|---|---|
| maltose | glicose + glicose | α-1,4 | sim |
| **lactose** | **galactose + glicose** | β-1,4 | sim |
| sacarose | glicose + frutose | α-1, β-2 | **não** |
| trealose | glicose + glicose | α-1, α-1 | não |
| celobiose | glicose + glicose | β-1,4 | sim |

2. **Por que a sacarose não é redutora?** Os dois carbonos anoméricos estão presos na ligação. Não há forma aberta com aldeído.`,
porque: { a: r`Maltose são duas glicoses. A descrição é da sacarose.`, b: r`É a composição da lactose.`, c: r`**Correta.**`, d: r`Errada nos dois.`, e: r`É a composição da maltose.` },
guarde: r`**Redutor** = tem carbono anomérico livre. Teste: Benedict, Fehling ou Tollens.` });

Q("2026/2", 21, "4.4", "Polissacarídeos estruturais", "polissacarideos", {
enunciado: r`Assinale a alternativa que contém apenas polissacarídeos de função estrutural:`,
alt: { a: "Amido e glicogênio", b: "Quitina e glicogênio", c: "Celulose e amido", d: "Celulose e quitina", e: "Glicose e frutose" }, correta: "d",
curta: "As duas têm ligações β-1,4, cadeias retas e fibras resistentes.",
pede: r`O par em que **os dois** são estruturais.`,
passos: r`1. **Celulose:** β-1,4 de glicose. Cadeias retas, lado a lado, unidas por muitas ligações de hidrogênio: fibras insolúveis.
2. **Quitina:** β-1,4 de ***N*-acetilglicosamina**. Mesma arquitetura, com mais uma ligação de hidrogênio pelo grupo acetamida.
3. **Reserva:** amido e glicogênio, α-1,4 com ramos α-1,6.
4. **Glicose e frutose** são **mono**ssacarídeos.`,
porque: { a: r`Os dois são de reserva.`, b: r`Glicogênio é reserva.`, c: r`Amido é reserva.`, d: r`**Correta.**`, e: r`Nem são polissacarídeos.` },
guarde: r`Celulose × quitina: troca o OH do **C2** por NHCOCH~3~.` });
/* ==================== 4.5 Lipídeos ==================== */
Q("2021/1", 30, "4.5", "Interações dos fosfolipídeos", "fosfolipideos-e-membranas", {
enunciado: r`Os fosfolipídeos compõem as membranas das células. Assinale a alternativa correta que indica quais são as possíveis interações que fosfolipídeos apresentam com outras moléculas:`,
alt: { a: "ligação de hidrogênio", b: "forças de van der Waals", c: "interação íon-dipolo", d: "interação iônica", e: "todas as alternativas acima" }, correta: "e",
curta: "Molécula anfipática: cabeça carregada e polar, caudas apolares. Faz todos os tipos.",
pede: r`Percorrer as partes de um fosfolipídeo e ver o que cada uma faz.`,
passos: r`1. **Caudas de ácidos graxos:** apolares. **Van der Waals** com outras caudas e com partes hidrofóbicas de proteínas.
2. **Fosfato:** carga negativa. **Íon–dipolo** com a água; **iônica** com $\ce{Ca^{2+}}$, $\ce{Mg^{2+}}$ e com Lys e Arg de proteínas.
3. **Oxigênios do fosfato e dos ésteres**, e grupos OH ou NH da cabeça: **ligações de hidrogênio**.
4. Todas: (e).`,
porque: { a: r`Verdadeira, mas incompleta.`, b: r`Verdadeira, mas incompleta.`, c: r`Verdadeira, mas incompleta.`, d: r`Verdadeira, mas incompleta.`, e: r`**Correta.**` },
guarde: r`**Anfipático:** tem as duas partes. Com duas caudas forma **bicamada**; com uma (sabão, lisofosfolipídeo), **micela**.` });

Q("2021/1", 42, "4.5", "Conformação dos ácidos graxos", "acidos-graxos", {
enunciado: r`Indique a afirmação correta sobre as características dos ácidos graxos:`,
alt: { a: "Aqueles saturados são altamente flexíveis, e sua conformação estendida possui menos energia, pois não há interferência com grupos metilenos vizinhos.", b: "Aqueles insaturados são altamente flexíveis, e sua conformação possui menos energia, pois há pouca interferência com grupos vizinhos.", c: "Aqueles insaturados são pouco flexíveis, pois sua conformação possui menor energia.", d: "Aqueles saturados são pouco flexíveis, pois sua conformação estendida possui maior energia.", e: "A temperatura de fusão nos ácidos graxos insaturados aumenta com sua massa molecular." }, correta: "a",
curta: "Só ligações simples: giram livremente, e a forma em zigue-zague (toda anti) é a mais estável.",
pede: r`Usar análise conformacional numa cadeia longa.`,
passos: r`1. **Cadeia saturada:** cada C–C gira. É muito **flexível**.
2. **Conformação preferida:** todas as ligações em **anti**, como no butano. A cadeia fica **estendida**, em zigue-zague, com o mínimo de contato entre $\ce{CH2}$ vizinhos.
3. **Insaturada *cis*:** a C=C não gira e impõe uma **dobra de cerca de 30°**. Menos flexível nesse ponto.
4. **Consequência:** saturadas se empacotam bem e fundem alto; *cis* não, e fundem baixo.`,
porque: { a: r`**Correta.**`, b: r`A dupla reduz a flexibilidade.`, c: r`O motivo não faz sentido: energia baixa não é a causa da rigidez, e sim a dupla.`, d: r`São flexíveis, e a estendida é a de **menor** energia.`, e: r`Não é regra para insaturados: o **número e a posição das duplas** pesam mais. Ácido araquidônico (20:4) funde a –49 °C; o oleico (18:1), a 13 °C.` },
guarde: r`Saturado: **zigue-zague**. *cis*: **dobra**. *trans*: quase reto, empacota como saturado (por isso faz mal).` });

Q("2022/1", 7, "4.5", "Composição das membranas", "fosfolipideos-e-membranas", {
enunciado: r`As membranas plasmáticas são constituídas majoritariamente por:`,
alt: { a: "Colesterol, fosfolipídeos e glicolipídeos;", b: "Colesterol, proteínas e glicolipídeos;", c: "Proteínas, fosfolipídeos e glicolipídeos;", d: "Proteínas, colesterol e fosfolipídeos;", e: "Proteínas e fosfolipídeos." }, correta: "d",
curta: "Nas células animais, proteínas, fosfolipídeos e esteróis somam quase toda a massa.",
pede: r`Escolher os **três** componentes majoritários da membrana plasmática animal.`,
passos: r`1. **Proteínas:** 30 a 50% da massa.
2. **Fosfolipídeos:** 30 a 40%. Formam a bicamada.
3. **Esteróis:** cerca de 20%. Nos animais, **colesterol**; nas plantas, fitoesteróis; nos fungos, ergosterol.
4. **Glicolipídeos:** poucos por cento, só na face externa.
5. **Papel do colesterol:** regula a fluidez. Enrijece em temperatura alta e impede o congelamento em baixa.`,
porque: { a: r`Falta proteína, um dos maiores componentes.`, b: r`Falta fosfolipídeo, a base da bicamada.`, c: r`Glicolipídeos são minoria.`, d: r`**Correta.**`, e: r`Incompleta: ignora o colesterol. É verdadeira para a maioria das **bactérias**, que não têm esteróis.` },
guarde: r`**Mosaico fluido** (Singer e Nicolson, 1972). Mielina: 80% de lipídeo. Membrana interna da mitocôndria: 75% de proteína.` });

Q("2022/1", 22, "4.5", "Ponto de fusão dos saturados", "ponto-de-fusao", {
enunciado: r`Quanto às características dos ácidos graxos saturados:`,
alt: { a: "São altamente flexíveis, e sua conformação possui maior energia;", b: "São pouco flexíveis, e sua conformação possui menor energia;", c: "A temperatura de fusão aumenta com sua massa molecular;", d: "A temperatura de fusão diminui com sua massa molecular;", e: "Aqueles com cadeias de 18 a 22 carbonos são os mais comuns nos animais." }, correta: "c",
curta: "Cadeia mais longa, mais contatos de van der Waals, maior ponto de fusão.",
pede: r`Relacionar o tamanho da cadeia ao ponto de fusão.`,
passos: r`1. **Forças:** entre caudas apolares só há dispersão de London, que cresce com a área de contato.
2. **Dados:**

| Ácido | Carbonos | Fusão (°C) |
|---|---|---|
| láurico | 12:0 | 44 |
| mirístico | 14:0 | 54 |
| palmítico | 16:0 | 63 |
| esteárico | 18:0 | 70 |
| araquídico | 20:0 | 77 |

3. A temperatura **sobe** com a massa: (c).`,
porque: { a: r`Flexíveis, sim, mas a conformação estendida tem **menor** energia.`, b: r`São flexíveis.`, c: r`**Correta.**`, d: r`Contrária aos dados.`, e: r`Os mais comuns têm **16 e 18** carbonos.` },
guarde: r`Cadeias têm número **par** de carbonos, porque são montadas de dois em dois (acetil-CoA).` });

Q("2024/1", 42, "4.5", "Óleos e graxas", "ponto-de-fusao", {
enunciado: r`Usualmente, um óleo se apresenta na forma de líquido a temperatura ambiente, enquanto uma graxa está na forma sólida. O que as diferencia em relação a essa propriedade?`,
alt: { a: "As graxas apresentam cadeias alquílicas mais longas do que os óleos", b: "As graxas apresentam maior número de centros quirais do que os óleos", c: "As graxas possuem maior raio de van der Waals do que os óleos", d: "As graxas contêm maior número de heteroátomos do que os óleos", e: "As graxas contêm maior número de insaturações do que os óleos" }, correta: "a",
curta: "Cadeias mais longas somam mais interações de van der Waals e fundem mais alto.",
pede: r`Achar, entre as opções, um fator que **aumenta** o ponto de fusão.`,
passos: r`1. **Dois fatores aumentam o ponto de fusão** de um triacilglicerol: cadeias **mais longas** e **menos** insaturações *cis*.
2. (e) cita insaturações, mas no sentido **errado**: diz que as graxas têm mais. Falsa.
3. (a) cita o comprimento no sentido certo.
4. **Exemplos:** óleo de soja, 85% de insaturados, líquido. Sebo bovino, metade saturado, sólido.
5. **Hidrogenação** converte óleo em gordura: $\ce{C=C + H2 ->[Ni] CH-CH}$.`,
porque: { a: r`**Correta.**`, b: r`Não tem relação.`, c: r`O raio é do átomo; os átomos são os mesmos.`, d: r`Os dois são triacilgliceróis, com 6 oxigênios.`, e: r`É o contrário: os **óleos** têm mais insaturações.` },
ressalva: r`Na natureza, o fator mais importante costuma ser a **insaturação**: óleos e gorduras têm cadeias de tamanho parecido, 16 a 18 carbonos. Como a (e) inverte esse fator, resta a (a), que também é um princípio correto.`,
guarde: r`Insaturação *cis* **abaixa** a fusão muito mais que o tamanho: 18:0, 70 °C; 18:1 *cis*, 13 °C; 18:2, –5 °C.` });

Q("2025/1", 7, "4.5", "Saturado e insaturado", "ponto-de-fusao", {
enunciado: r`Os dois ácidos graxos abaixo apresentam pontos de fusão distintos. Assinale a questão correta:

![Ácido esteárico, 18:0, e ácido oleico, 18:1 cis-Δ9](${F}2025-q07.png)`,
alt: { a: "O composto insaturado apresenta menor ponto de fusão, pois forma interações de van der Waals, enquanto o saturado apresenta ligação de hidrogênio.", b: "O composto saturado apresenta interações mais fracas do que o composto insaturado.", c: "Porque a dupla ligação pode ser rompida mais facilmente do que a ligação simples.", d: "O composto insaturado forma menor número de interações de van der Waals do que o saturado.", e: "O composto insaturado apresenta maior massa molar do que o composto saturado." }, correta: "d",
curta: "A dobra da dupla cis impede o empacotamento, e há menos contatos entre as cadeias.",
pede: r`Explicar a diferença de fusão entre o esteárico (70 °C) e o oleico (13 °C).`,
passos: r`1. **Identifique:** os dois têm 18 carbonos. O da direita tem uma dupla *cis* no C9: **oleico**.
2. **Forma:** o esteárico é reto; o oleico tem uma dobra de cerca de 30°.
3. **Empacotamento:** cadeias retas se encostam em todo o comprimento. As dobradas deixam vazios.
4. **Menos contato, menos van der Waals,** menos energia para separar: funde mais baixo.
5. **Fusão não rompe ligação covalente.** Só vence forças **entre** moléculas.`,
porque: { a: r`Os dois fazem ligação de hidrogênio pela carboxila e van der Waals pela cadeia.`, b: r`É o contrário.`, c: r`Fundir não quebra ligação covalente.`, d: r`**Correta.**`, e: r`Tem dois H a **menos**: 282 contra 284 g/mol.` },
guarde: r`Mudança de estado: forças **inter**moleculares. Reação química: ligações **covalentes**.` });

Q("2025/1", 34, "4.5", "Função dos triacilgliceróis", "triacilglicerois", {
enunciado: r`Sobre os triglicerídeos, é correto afirmar que:`,
alt: { a: "São substâncias hidrofílicas sintetizadas pelas células vegetais ou animais.", b: "São lipídios estruturais sintetizados pelas células.", c: "São lipídios que formam as membranas celulares.", d: "São lipídios de reserva nutritiva.", e: "São produtos da degradação lipídica." }, correta: "d",
curta: "Triacilgliceróis são a reserva de energia do tecido adiposo e das sementes.",
pede: r`Distinguir lipídeo de **reserva** de lipídeo **de membrana**.`,
passos: r`1. **Estrutura:** glicerol + 3 ácidos graxos, ligados por **éster**. Sem carga e sem cabeça polar: muito **hidrofóbico**.
2. **Por isso não formam bicamada:** juntam-se em gotas de gordura.
3. **Por que são boa reserva?** Rendem 38 kJ/g, contra 17 de carboidratos, e são guardados **sem água**. O glicogênio carrega 2 g de água por grama.
4. **Resultado:** a mesma massa de gordura guarda mais de **seis vezes** a energia do glicogênio hidratado.`,
porque: { a: r`São **hidrofóbicos**.`, b: r`São de reserva.`, c: r`Quem forma membrana são fosfolipídeos e esteróis.`, d: r`**Correta.**`, e: r`A degradação gera glicerol e ácidos graxos livres.` },
guarde: r`**Reserva:** triacilglicerol. **Membrana:** fosfolipídeo, esfingolipídeo, colesterol. **Sinal:** hormônios esteroides, prostaglandinas.` });

Q("2026/2", 7, "4.5", "Funções dos lipídeos", "esteroides-e-outros-lipideos", {
enunciado: r`Assinale a alternativa que apresenta uma função que **NÃO** é atribuída aos lipídeos.`,
alt: { a: "Atuar como isolante térmico e físico contra choques mecânicos.", b: "Armazenar energia a longo prazo no tecido adiposo.", c: "Participar da impermeabilização de superfícies vegetais e animais.", d: "Funcionar como o principal catalisador das reações químicas celulares.", e: "Constituir parte de membranas." }, correta: "d",
curta: "Catálise é papel das enzimas, que são proteínas (e de alguns RNAs).",
pede: r`Achar a função que pertence a outra classe de biomolécula.`,
passos: r`1. **Reserva:** triacilgliceróis. (b) certa.
2. **Isolamento:** camada de gordura sob a pele. (a) certa.
3. **Impermeabilização:** **ceras**, em folhas, penas e pelos. (c) certa.
4. **Membranas:** fosfolipídeos e colesterol. (e) certa.
5. **Catálise:** **enzimas**, quase sempre proteínas. Há RNAs catalíticos, as **ribozimas**. (d) não é função de lipídeo.`,
porque: { a: r`É função.`, b: r`É função.`, c: r`É função.`, d: r`**É a resposta.**`, e: r`É função.` },
guarde: r`Outras funções: hormônios (testosterona, cortisol), vitaminas **A, D, E e K**, emulsificantes (sais biliares), pigmentos.` });

Q("2026/2", 12, "4.5", "Óleos e gorduras como ésteres", "triacilglicerois", {
enunciado: r`A maioria dos lipídeos que compõem óleos e gorduras é classificada como ésteres, devido à união de:`,
alt: { a: "Glicose e um ácido graxo.", b: "Ácidos graxos e um álcool.", c: "Nucleotídeos e fosfatos.", d: "Monossacarídeos e bases nitrogenadas.", e: "Ácidos graxos e fosfatos." }, correta: "b",
curta: "Éster = ácido carboxílico + álcool. Aqui, três ácidos graxos + glicerol.",
pede: r`Aplicar a definição de éster aos triacilgliceróis.`,
passos: r`1. **Éster:** $\ce{RCOOH + R'OH -> RCOOR' + H2O}$.
2. **Ácido:** os **ácidos graxos**. **Álcool:** o **glicerol** (propano-1,2,3-triol), com três OH.
3. **Produto:** triacilglicerol, com três ligações éster e liberação de três águas.
4. **Reação inversa em base:** **saponificação**. Dá glicerol e sais de ácidos graxos, o sabão.
5. **Transesterificação** com metanol dá **biodiesel**.`,
porque: { a: r`Glicolipídeos existem, mas não são óleos.`, b: r`**Correta.**`, c: r`Descreve ácidos nucleicos.`, d: r`Descreve nucleosídeos.`, e: r`Falta o álcool. Com glicerol e fosfato seriam fosfolipídeos.` },
guarde: r`**Ceras** também são ésteres: ácido graxo + álcool de cadeia **longa**.` });
})();
