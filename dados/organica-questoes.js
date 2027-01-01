/* Questões de Química Orgânica. Uma chamada Q(...) por questão.
   Q(prova, número, tópico, assunto, seção do resumo, { enunciado, alt, correta, curta, pede, passos, porque, ressalva, guarde }) */
(function () {
const r = String.raw;
const Q = (prova, n, topico, assunto, ancora, d) => ACERVO.questoes.push(Object.assign({ id: prova.replace("/", "-") + "-q" + String(n).padStart(2, "0"), area: 3, prova, n, topico, assunto, ancora }, d));
const F = "img/organica/";

/* ==================== 2021/1 ==================== */
Q("2021/1", 4, "3.3", "Formação de cetais", "aldeidos-e-cetonas", {
enunciado: r`Cetonas e aldeídos reagem com álcoois em meio ácido anidro, com remoção de água, fornecendo cetais, segundo a reação indicada a seguir.

![Cetona R1COR2 mais metanol, com H+ e remoção de água, dando o dimetil cetal](${F}2021-q04-reacao.png)

Indique qual dos reagentes a seguir irá reagir mais rapidamente nestas condições?

![a: cicloexanona; b: cicloexanocarbaldeído; c: 2,2,6,6-tetrametilcicloexanona; d: cicloex-2-enona; e: 1-nitrocicloexanocarbaldeído](${F}2021-q04-opcoes.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "e",
curta: "É um aldeído com um grupo nitro no carbono vizinho, que deixa a carbonila ainda mais eletrofílica.",
pede: r`Comparar cinco compostos carbonílicos como **eletrófilos**. Ganha o que tiver o carbono da C=O mais pobre em elétrons e menos impedido.`,
passos: r`1. **Veja o que acontece com o nucleófilo.** O metanol é um nucleófilo fraco. O ácido protona o oxigênio da C=O, e o metanol ataca o carbono. Esse ataque é favorecido por carbono mais positivo e mais exposto.
2. **Separe aldeídos de cetonas.** Aldeídos (b, e) têm um H ligado à C=O: menos impedimento e só um grupo alquila doando densidade eletrônica. São mais reativos que as cetonas (a, c, d).
3. **Desempate entre os aldeídos.** Em (e) há um $\ce{NO2}$ no carbono α. Ele é forte retirador por efeito indutivo: puxa elétrons através das ligações σ, aumenta a carga parcial positiva do carbono da C=O e acelera o ataque.
4. **Impedimento.** O carbono α de (e) é quaternário, o que atrapalha um pouco, mas o efeito eletrônico do $\ce{NO2}$ prevalece.

Ordem esperada: **e > b > a > d > c**.`,
porque: { a: r`Cicloexanona. É uma cetona bastante reativa, porque o ataque alivia a tensão torcional do anel, mas continua atrás dos aldeídos.`,
b: r`Cicloexanocarbaldeído. É aldeído, mas sem grupo retirador. Fica em segundo lugar.`,
c: r`Os quatro grupos $\ce{CH3}$ nos carbonos α bloqueiam a aproximação do metanol pelos dois lados. É a mais lenta.`,
d: r`A C=C conjugada doa elétrons por ressonância para a C=O, espalha a carga positiva e diminui a eletrofilia do carbono carbonílico.`,
e: r`**Correta.** Une os dois fatores favoráveis: é aldeído e tem um forte retirador de elétrons no carbono α.` },
guarde: r`Reatividade na adição à C=O: formaldeído > aldeído > cetona. Retirador de elétrons perto **acelera**; conjugação e volume **atrasam**.` });

Q("2021/1", 8, "3.3", "Abertura de epóxido", "eteres-e-epoxidos", {
enunciado: r`O produto principal da reação abaixo é:

![2,2,3-trimetiloxirano com etóxido de sódio em etanol](${F}2021-q08-reacao.png)

![a: 3-etoxi-3-metilbutan-2-ol; b: 3-etoxi-2-metilbutan-2-ol; c: hemicetal; d: epóxido com grupo etoxi; e: a reação não ocorre](${F}2021-q08-opcoes.png)`,
alt: { a: "", b: "", c: "", d: "", e: "A reação não ocorre" }, correta: "b",
curta: "Em meio básico, o etóxido ataca o carbono menos impedido do epóxido, por SN2.",
pede: r`Prever a **regioquímica** da abertura de um epóxido assimétrico. A informação decisiva é o meio: $\ce{EtO- Na+}$ em etanol, portanto **básico**.`,
passos: r`1. **Identifique os dois carbonos do anel.** Um tem um $\ce{CH3}$ e um H (carbono 2º). O outro tem dois $\ce{CH3}$ (carbono 3º).
2. **Reconheça o mecanismo.** Em meio básico não há protonação do epóxido. O nucleófilo forte $\ce{EtO-}$ ataca direto, por S~N~2, e a força motriz é o alívio da tensão do anel de três membros.
3. **S~N~2 escolhe o carbono menos impedido:** o que tem um só $\ce{CH3}$.
4. **Quebre a ligação certa.** Rompe-se a C–O do carbono atacado. O oxigênio fica no carbono com dois $\ce{CH3}$, como alcóxido.
5. **Protonação.** O etanol doa H^+^ ao alcóxido e regenera o etóxido.

Produto: $\ce{CH3CH2O-CH(CH3)-C(CH3)2OH}$, o 3-etoxi-2-metilbutan-2-ol. O OEt ficou no carbono 2º e o OH no 3º: estrutura **(b)**.`,
porque: { a: r`Tem o OEt no carbono 3º. Seria o produto em **meio ácido**, em que o nucleófilo entra no carbono mais substituído.`,
b: r`**Correta.** OEt no carbono menos substituído e OH no mais substituído.`,
c: r`Traz OEt e OH no mesmo carbono (hemicetal). Não há oxidação nem rearranjo que leve a isso.`,
d: r`Mantém o epóxido e troca um H por OEt. Não existe grupo de saída para essa substituição.`,
e: r`Éteres comuns não reagem com alcóxidos, mas epóxidos sim, por causa da tensão do anel (cerca de 115 kJ/mol).` },
guarde: r`Epóxido: **base** ataca o **menos** substituído; **ácido** leva ao **mais** substituído. Nos dois casos há inversão no carbono atacado.` });

Q("2021/1", 13, "3.4", "Acidez de ácidos benzoicos", "aneis-aromaticos-substituidos", {
enunciado: r`Indique a ordem crescente de acidez para os compostos a seguir.

![1: ácido 3,5-dinitrobenzoico; 2: ácido benzoico; 3: ácido 4-(dimetilamino)benzoico; 4: ácido 4-metilbenzoico](${F}2021-q13.png)`,
alt: { a: "1 < 2 < 3 < 4", b: "2 < 3 < 4 < 1", c: "3 < 4 < 2 < 1", d: "4 < 1 < 3 < 2", e: "3 < 1 < 4 < 1" }, correta: "c",
curta: "Doadores de elétrons enfraquecem o ácido; os dois grupos nitro o fortalecem.",
pede: r`Ordenar do ácido **mais fraco** para o **mais forte**. O critério é a estabilidade do carboxilato que se forma.`,
passos: r`1. **Use o ácido benzoico (2) como referência:** p*K*~a~ 4,2.
2. **Classifique cada substituinte:**
3. $\ce{NO2}$ (composto 1): forte retirador. São dois, ambos em meta. Estabilizam o ânion por efeito indutivo. p*K*~a~ próximo de 2,8.
4. $\ce{CH3}$ (composto 4): doador fraco, por hiperconjugação. Desestabiliza um pouco o ânion. p*K*~a~ próximo de 4,4.
5. $\ce{N(CH3)2}$ em para (composto 3): doador forte por ressonância. O par livre do N chega até a carboxila e estabiliza mais a forma neutra que o ânion. p*K*~a~ próximo de 5,0.
6. **Ordene:** p*K*~a~ de 3 (5,0) > 4 (4,4) > 2 (4,2) > 1 (2,8).

Acidez crescente: **3 < 4 < 2 < 1**.`,
porque: { a: r`Coloca o dinitrado como o mais fraco, o oposto do que ocorre.`, b: r`Põe o ácido benzoico como o mais fraco, mas dois dos compostos têm grupos doadores, que enfraquecem o ácido.`,
c: r`**Correta.** Doador forte, doador fraco, referência, retiradores.`, d: r`Coloca o ácido benzoico como o mais forte, ignorando os dois grupos nitro.`,
e: r`Nem é uma ordem válida: repete o composto 1 e omite o 2. Pode ser descartada sem fazer conta.` },
guarde: r`Retirador **fortalece** o ácido; doador **enfraquece**. Use sempre o composto sem substituinte como ponto zero.` });

Q("2021/1", 15, "3.2", "Atividade óptica e SN2", "estereoquimica-das-reacoes", {
enunciado: r`Indique se há atividade ótica para o composto bromado indicado a seguir, e o produto da reação deste composto com hidróxido de sódio.

![3-bromo-hexano com Br em cunha tracejada; álcoois a (OH em cunha cheia), b (OH em cunha tracejada) e c (sem estereoquímica)](${F}2021-q15.png)`,
alt: { a: "O composto não apresenta atividade ótica e o produto da reação é (a).", b: "O composto apresenta atividade ótica e o produto da reação é (a).", c: "O composto não apresenta atividade ótica e o produto da reação é (b).", d: "O composto apresenta atividade ótica e o produto da reação é (b).", e: "O composto apresenta atividade ótica e o produto da reação é (c)." }, correta: "b",
curta: "O carbono do bromo é estereogênico, e a SN2 inverte a configuração: Br tracejado vira OH em cunha cheia.",
pede: r`Duas decisões independentes: (1) a molécula é quiral? (2) qual é a estereoquímica do álcool formado?`,
passos: r`1. **Quiralidade.** O carbono ligado ao Br tem quatro grupos diferentes: Br, H, etila (lado esquerdo) e propila (lado direito). É estereogênico, e como só um enantiômero foi desenhado, há atividade óptica.
2. **Mecanismo.** Haleto **secundário** com nucleófilo forte ($\ce{HO-}$). A questão trata de substituição, então é S~N~2.
3. **Estereoquímica.** Na S~N~2, o $\ce{HO-}$ entra pelo lado oposto ao Br. Sem mudar o desenho da cadeia, Br **tracejado** (para trás) dá OH em **cunha cheia** (para frente): álcool (a).
4. **Confira com R/S.** Brometo: prioridades Br > propila > etila > H. O H está para frente; a leitura é anti-horária, invertida dá **R**. Álcool (a): OH > propila > etila, H para trás, leitura anti-horária: **S**. As prioridades não mudaram, e R virou S, o que confirma a inversão.`,
porque: { a: r`Acerta o produto, mas nega a atividade óptica. Há um carbono com quatro grupos diferentes.`, b: r`**Correta.** Composto quiral e produto com inversão.`,
c: r`Erra nas duas partes: o composto é quiral, e o produto (b) exigiria retenção.`, d: r`O produto (b) tem o OH do mesmo lado que estava o Br. Isso seria **retenção**, que a S~N~2 não dá.`,
e: r`O produto (c), sem estereoquímica definida, representaria o racemato de uma S~N~1. Com nucleófilo forte e haleto 2º, não é o caminho esperado.` },
ressalva: r`Na prática, haleto secundário com $\ce{NaOH}$ dá bastante **eliminação (E2)**, que pode até predominar. Como todas as alternativas trazem álcoois, a banca quer apenas a estereoquímica da substituição.`,
guarde: r`Mesmo desenho, S~N~2: **cunha cheia vira tracejada** e vice-versa.` });

Q("2021/1", 18, "3.2", "Conformações mais estáveis", "cicloalcanos-e-cicloexano", {
enunciado: r`Indique qual é a conformação mais estável para os pares de conformações dos compostos a seguir.

![Quatro pares: glicose em duas cadeiras, butano anti e gauche, cicloexano cadeira e bote, 2,6-dimetilbifenila plana e torcida](${F}2021-q18.png)`,
alt: { a: "1a; 2a; 3a; 4a", b: "1b; 2a; 3b; 4b", c: "1a; 2a; 3a; 4b", d: "1b; 2b; 3b; 4b", e: "1a; 2b; 3a; 4b" }, correta: "c",
curta: "Glicose com grupos equatoriais, butano anti, cicloexano em cadeira e bifenila torcida.",
pede: r`Escolher, em cada par, a conformação de **menor energia**. São quatro problemas curtos.`,
passos: r`1. **Par 1, glicose.** Em 1a, todos os OH e o $\ce{CH2OH}$ estão **equatoriais**. Em 1b, estão **axiais** e colidem entre si (interações 1,3-diaxiais). Mais estável: **1a**.
2. **Par 2, butano em Newman.** Em 2a, os $\ce{CH3}$ estão a 180° (**anti**). Em 2b, a 60° (**gauche**), 3,8 kJ/mol acima. Mais estável: **2a**.
3. **Par 3, cicloexano.** 3a é **cadeira**, com tudo alternado. 3b é **bote**, com ligações eclipsadas e choque entre os H "mastro". Diferença perto de 27 kJ/mol. Mais estável: **3a**.
4. **Par 4, 2,6-dimetilbifenila.** Em 4a, os dois anéis estão no mesmo plano, e os $\ce{CH3}$ em orto batem nos H em orto do outro anel. Em 4b, um anel está **girado**. Perde-se um pouco de conjugação, mas evita-se a colisão. Mais estável: **4b**.

Sequência: 1a; 2a; 3a; 4b.`,
porque: { a: r`Erra só no par 4. A forma plana maximiza a conjugação, mas o impedimento dos dois $\ce{CH3}$ pesa mais.`, b: r`Erra nos pares 1 (grupos axiais) e 3 (bote).`,
c: r`**Correta.**`, d: r`Erra nos pares 1, 2 e 3.`, e: r`Erra no par 2: gauche é menos estável que anti.` },
guarde: r`Grupo grande quer posição **equatorial**; cadeia aberta quer **anti**; anel de seis quer **cadeira**; bifenila com grupos em orto quer ficar **torcida**.` });

Q("2021/1", 27, "3.3", "Condensação aldólica cruzada", "aldeidos-e-cetonas", {
enunciado: r`Para a reação indicada a seguir, qual seria o produto principal?

![Benzaldeído mais pentan-2-ona com OH- a 60 graus Celsius](${F}2021-q27-reacao.png)`,
alt: { a: r`![1-fenil-hex-1-en-3-ol](${F}2021-q27-a.png)`, b: r`![1-fenil-hexan-3-ona](${F}2021-q27-b.png)`, c: r`![1-hidroxi-1-fenil-hexan-3-ona](${F}2021-q27-c.png)`, d: r`![1-fenil-hexan-3-ol](${F}2021-q27-d.png)`, e: r`![1-fenil-hex-1-en-3-ona](${F}2021-q27-e.png)` }, correta: "e",
curta: "Condensação aldólica com aquecimento: o aldol perde água e forma a enona conjugada.",
pede: r`Reconhecer a reação (aldeído aromático + cetona + base) e decidir se ela para no aldol ou segue até a **desidratação**.`,
passos: r`1. **Quem forma enolato?** O benzaldeído **não tem H α**, então só pode ser o eletrófilo. A pentan-2-ona tem H α dos dois lados: o $\ce{CH3}$ e o $\ce{CH2}$.
2. **Qual H α sai?** O produto de condensação vem do $\ce{CH3}$, o lado menos impedido: $\ce{^-CH2-CO-CH2CH2CH3}$.
3. **Ataque.** O enolato ataca a C=O do benzaldeído. Após protonação, tem-se o aldol $\ce{C6H5-CH(OH)-CH2-CO-C3H7}$, a estrutura (c).
4. **Aquecimento.** A 60 °C em base, o aldol perde água por E1cB: a base retira outro H α e o $\ce{HO-}$ sai do carbono β.
5. **Por que é tão fácil?** A C=C formada fica conjugada ao mesmo tempo com o **anel** e com a **C=O**.

Produto: $\ce{C6H5-CH=CH-CO-CH2CH2CH3}$, a (*E*)-1-fenil-hex-1-en-3-ona.`,
porque: { a: r`Álcool alílico. Seria preciso reduzir a C=O, e não há redutor.`, b: r`Cetona saturada. Exigiria hidrogenar a C=C.`,
c: r`É o **aldol**, intermediário da reação. Seria o produto a frio; a 60 °C ele desidrata.`, d: r`Álcool saturado, que exigiria duas reduções.`,
e: r`**Correta.** Enona conjugada, com dupla *E*.` },
guarde: r`Aldeído aromático + cetona metílica + base + **calor** = enona conjugada. Sem H α, o composto é sempre o eletrófilo.` });

Q("2021/1", 29, "3.3", "Reatividade de derivados de ácido", "acidos-carboxilicos-e-derivados", {
enunciado: r`Indique qual dos compostos carbonílicos a seguir irá reagir mais rapidamente na reação de formação de éster indicada.

![CH3COR mais isopropanol formando acetato de isopropila](${F}2021-q29-reacao.png)

![a: ácido acético; b: acetaldeído; c: acetato de metila; d: anidrido acético; e: cloreto de acetila](${F}2021-q29-opcoes.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "e",
curta: "O cloreto de acila tem o melhor grupo de saída e a carbonila mais eletrofílica.",
pede: r`Comparar a velocidade de **substituição nucleofílica acílica** com o mesmo nucleófilo (isopropanol). Só muda o grupo R ligado à C=O.`,
passos: r`1. **Mecanismo.** O álcool ataca a C=O, forma o intermediário tetraédrico, e o grupo R sai. Dois fatores mandam: eletrofilia do carbono e qualidade do grupo de saída.
2. **Grupo de saída.** Quanto mais forte o ácido conjugado, melhor: $\ce{Cl-}$ (HCl, p*K*~a~ –7) > $\ce{CH3COO-}$ (4,8) > $\ce{CH3O-}$ (15,5) ≈ $\ce{HO-}$ (15,7) >> $\ce{H-}$ (35).
3. **Ressonância.** Par livre do grupo R que doa para a C=O estabiliza o reagente. O cloro doa pouco, porque a sobreposição entre 3p do Cl e 2p do C é ruim. Já o oxigênio de éster doa bem.
4. **Efeito indutivo.** O Cl ainda retira elétrons e aumenta a carga positiva do carbono.

Ordem: **cloreto > anidrido > éster ≈ ácido**; o aldeído não faz essa reação.`,
porque: { a: r`Ácido carboxílico: $\ce{HO-}$ é mau grupo de saída. Precisa de catálise ácida (Fischer) e chega a um equilíbrio.`,
b: r`Aldeído: teria de expulsar $\ce{H-}$, base fortíssima. Com álcool ele forma **hemiacetal ou acetal**, não éster.`,
c: r`Éster: só por transesterificação, lenta e com catalisador.`, d: r`Anidrido: é o segundo mais rápido, pois o acetato é bom grupo de saída, mas pior que $\ce{Cl-}$.`,
e: r`**Correta.** Reage até a frio, liberando HCl (costuma-se usar piridina para capturá-lo).` },
guarde: r`Cloreto de acila > anidrido > éster ≈ ácido > amida. É uma das ordens mais cobradas pela banca; volta em 2025/1, questão 28.` });

Q("2021/1", 36, "3.3", "Esterificação", "acidos-carboxilicos-e-derivados", {
enunciado: r`O ácido caprílico é um ácido graxo de cadeia aberta e apresenta oito átomos de carbono. Para a produção de um éster a partir do ácido caprílico, qual reagente abaixo deve ser utilizado?`,
alt: { a: r`![butanona](${F}2021-q36-a.png)`, b: r`![butanal](${F}2021-q36-b.png)`, c: r`![butilamina](${F}2021-q36-c.png)`, d: r`![butan-1-ol](${F}2021-q36-d.png)`, e: r`![éter dietílico](${F}2021-q36-e.png)` }, correta: "d",
curta: "Ácido carboxílico mais álcool forma éster e água.",
pede: r`Lembrar qual função reage com ácido carboxílico para dar **éster**, e reconhecer essa função nas estruturas.`,
passos: r`1. **Identifique as funções:** (a) cetona, (b) aldeído, (c) amina primária, (d) álcool, (e) éter.
2. **Reação de esterificação de Fischer:**

$$\ce{C7H15COOH + CH3CH2CH2CH2OH <=>[H+] C7H15COOC4H9 + H2O}$$

3. O éster formado é o octanoato de butila (caprilato de butila).
4. O oxigênio do álcool passa a fazer parte do éster, e a água sai com o OH do ácido.`,
porque: { a: r`Cetona. Não tem OH nucleofílico e não esterifica.`, b: r`Aldeído. Mesmo caso da cetona.`,
c: r`Amina. Com ácido carboxílico forma um **sal de amônio**; aquecido fortemente, daria **amida**, não éster.`,
d: r`**Correta.** Butan-1-ol, um álcool.`, e: r`Éter. Os dois lados do O estão ligados a carbono; é inerte nessas condições.` },
guarde: r`Ácido + **álcool** = éster. Ácido + **amina** = sal ou amida. Dois ácidos, com perda de água = anidrido.` });

Q("2021/1", 39, "3.1", "Estabilidade de carbocátions", "estabilidade-de-intermediarios", {
enunciado: r`Qual dos carbocátions indicados a seguir você espera que seja o mais estável?

![a: cátion tropílio; b: cátion alila; c: cátion terc-butila; d: cátion cicloexila; e: cátion 2,2,2-trifluoroetila](${F}2021-q39.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "a",
curta: "O cátion tropílio é aromático: 6 elétrons π em anel plano de sete membros.",
pede: r`Comparar o que estabiliza cada carbocátion: aromaticidade, ressonância, hiperconjugação ou nada.`,
passos: r`1. **(a) Tropílio, $\ce{C7H7+}$.** Anel de 7 carbonos, todos sp^2^, plano. Três duplas = 6 elétrons π; o carbono positivo contribui com orbital p vazio. 4n + 2 = 6 com n = 1: **aromático**. A carga se espalha igualmente por **sete** carbonos.
2. **(b) Alila.** Ressonância entre apenas dois carbonos.
3. **(c) *terc*-Butila.** Terciário, estabilizado por hiperconjugação com 9 ligações C–H.
4. **(d) Cicloexila.** Secundário, com hiperconjugação menor.
5. **(e) $\ce{CF3CH2+}$.** Primário e, pior, ao lado de um $\ce{CF3}$, que retira elétrons. É o mais instável.

A estabilização aromática supera todas as outras. Sais de tropílio, como o brometo, podem ser guardados em frasco.`,
porque: { a: r`**Correta.** Único aromático da lista.`, b: r`Alila primário tem estabilidade parecida com a de um secundário.`, c: r`É o segundo mais estável. Seria a resposta se não houvesse o tropílio.`,
d: r`Secundário sem ressonância.`, e: r`Primário desestabilizado pelo efeito indutivo dos três flúor.` },
guarde: r`Antes de aplicar a ordem 3º > 2º > 1º, procure um **anel conjugado com a carga** e conte os elétrons π.` });

Q("2021/1", 44, "3.3", "Orientação na nitração", "compostos-aromaticos", {
enunciado: r`Substituintes em anéis benzênicos podem ativar ou desativar o anel em reações de substituição eletrofílica aromática, e direcionar a entrada de novos substituintes. Considere os cinco derivados do benzeno a seguir. Em seguida, assinale a alternativa que mostra a(s) posição(ões) em que seria(m) introduzido(s) substituinte(s) no caso de uma reação de cada um dos derivados do benzeno com $\ce{HNO3 + H2SO4}$.

![I: triclorometilbenzeno; II: nitrobenzeno; III: fluorobenzeno; IV: anisol; V: benzonitrila](${F}2021-q44.png)`,
alt: { a: "I: posição *meta*; II: posições *orto* e *para*; III: posição *meta*; IV: posições *orto* e *para*; V: posição *meta*.", b: "I: posições *orto* e *para*; II: posição *meta*; III: posições *orto* e *para*; IV: posições *orto* e *para*; V: posições *orto* e *para*.", c: "I: posição *meta*; II: posição *meta*; III: posições *orto* e *para*; IV: posição *meta*; V: posição *meta*.", d: "I: posições *orto* e *para*; II: posições *orto* e *para*; III: posições *orto* e *para*; IV: posições *orto* e *para*; V: posição *meta*.", e: "I: posição *meta*; II: posição *meta*; III: posições *orto* e *para*; IV: posições *orto* e *para*; V: posição *meta*." }, correta: "e",
curta: "CCl3, NO2 e CN orientam meta; F e OCH3 orientam orto/para.",
pede: r`Dizer, para cada grupo já presente no anel, se ele orienta a nitração para **meta** ou para **orto/para**.`,
passos: r`1. **Pergunta-chave:** o átomo ligado ao anel tem **par livre** para doar? Se sim, orienta orto/para. Se é retirador sem par livre, orienta meta.
2. **I, $\ce{CCl3}$.** O carbono não tem par livre, e os três Cl puxam elétrons. **Meta**. Cuidado: ele parece um grupo alquila, mas não se comporta como um.
3. **II, $\ce{NO2}$.** N com carga positiva, forte retirador. **Meta**.
4. **III, F.** Tem pares livres: doa por ressonância (orienta) e retira por indução (desativa). **Orto/para**.
5. **IV, $\ce{OCH3}$.** O oxigênio doa por ressonância. Ativa e orienta **orto/para**.
6. **V, CN.** O carbono da nitrila é positivo. **Meta**.

Sequência: meta, meta, orto/para, orto/para, meta.`,
porque: { a: r`Erra em II ($\ce{NO2}$ orienta meta) e III (F orienta orto/para).`, b: r`Erra em I e V, que são retiradores sem par livre.`, c: r`Erra em IV: o $\ce{OCH3}$ é o doador clássico.`, d: r`Erra em I e II.`, e: r`**Correta.**` },
guarde: r`Par livre no átomo ligado ao anel: **orto/para**. Os halogênios são os únicos que desativam **e** orientam orto/para.` });

/* ==================== 2022/1 ==================== */
Q("2022/1", 4, "3.1", "Estabilidade de carbocátions", "estabilidade-de-intermediarios", {
enunciado: r`Dentre as alternativas a seguir, indique qual apresenta a ordem decrescente de estabilidade para os carbocátions indicados.

![A: cátion benzila; B: cátion terc-butila; C: cátion pent-4-en-2-ila; D: cátion metila](${F}2022-q04.png)`,
alt: { a: "C > A > D > B", b: "A > B > C > D", c: "D > C > A > B", d: "B > D > A > C", e: "C > D > A > B" }, correta: "b",
curta: "Benzila (ressonância), terciário, secundário e, por último, metila.",
pede: r`Ordenar do **mais** para o **menos** estável. Classifique cada cátion antes de olhar as alternativas.`,
passos: r`1. **A, benzila.** O orbital p vazio está ao lado do anel. A carga se espalha pelos carbonos orto e para: quatro carbonos no total.
2. **B, *terc*-butila.** Terciário, com 9 ligações C–H em hiperconjugação.
3. **C.** Secundário. **Armadilha:** há uma C=C na cadeia, mas ela está separada do carbono positivo por um $\ce{CH2}$. Não há conjugação, então a dupla não estabiliza.
4. **D, metila.** Sem nenhum grupo vizinho para doar elétrons. O pior de todos.

Ordem: **A > B > C > D**.

**Atalho:** o metila (D) tem de ser o último. Só a alternativa (b) termina em D.`,
porque: { a: r`Coloca o terciário como o menos estável, abaixo até do metila.`, b: r`**Correta.**`, c: r`Começa pelo metila, o menos estável. É a ordem errada em todos os sentidos.`, d: r`Coloca o metila acima do benzila.`, e: r`Coloca o secundário acima do benzila e do terciário.` },
ressalva: r`A ordem entre benzila e *terc*-butila é apertada e depende do meio. Em fase gasosa, as medidas de afinidade por hidreto dão ao *terc*-butila uma pequena vantagem. Os livros de graduação costumam agrupar "3º ≈ benzila". A questão se resolve sem esse desempate.`,
guarde: r`Dupla só estabiliza cátion se estiver **vizinha** ao carbono positivo. Com um $\ce{CH2}$ no meio, não conta.` });

Q("2022/1", 8, "3.2", "Cicloexanos dissubstituídos", "cicloalcanos-e-cicloexano", {
enunciado: r`Indique qual das conformações de cada um dos pares indicados a seguir é a termodinamicamente mais estável.

![Pares 1 e 2, 3 e 4, 5 e 6, 7 e 8 de cicloexanos substituídos em cadeira](${F}2022-q08.png)`,
alt: { a: "1; 3, 6; 8", b: "1; 4; 5; 7", c: "2; 3; 6; 8", d: "2; 4; 5; 8", e: "1; 4; 6; 8" }, correta: "b",
curta: "Em cada par, vence a cadeira com mais grupos, ou com o maior grupo, em posição equatorial.",
pede: r`Em cada par, achar a cadeira com **menos** interações 1,3-diaxiais.`,
passos: r`1. **Par 1/2, *trans*-1,4-dimetil.** Em 1, os dois $\ce{CH3}$ são equatoriais. Em 2, os dois são axiais: 2 × 7,3 = 14,6 kJ/mol a mais. Vence **1**.
2. **Par 3/4, 3,4-dimetilcicloexanol.** Em 3, o OH e um $\ce{CH3}$ estão axiais, do mesmo lado. Em 4, só um $\ce{CH3}$ está axial. Vence **4**.
3. **Par 5/6, com *terc*-butila.** Em 5, o *t*-Bu é equatorial e um $\ce{CH3}$ é axial. Em 6, o *t*-Bu é axial, o que custa mais de 20 kJ/mol. Vence **5**.
4. **Par 7/8, *trans*-1,2-dibromo.** Em 7, os dois Br são equatoriais. Em 8, os dois são axiais. Vence **7**.

Sequência: 1; 4; 5; 7.`,
porque: { a: r`Erra em 3, 6 e 8.`, b: r`**Correta.**`, c: r`Escolhe a cadeira com mais grupos axiais em todos os pares.`, d: r`Erra em 2 e 8.`, e: r`Erra em 6 (*terc*-butila axial, o pior caso possível) e em 8.` },
ressalva: r`No *trans*-1,2-dibromocicloexano, a repulsão entre os dipolos C–Br vizinhos penaliza a forma diequatorial. Em fase gasosa e em solventes apolares, a forma **diaxial** pode ser igual ou até mais populosa. A banca usou só o critério estérico, e nenhuma alternativa combina 1; 4; 5; 8.`,
guarde: r`Ache primeiro o *terc*-butila: ele manda na cadeira. Sem ele, some os valores A dos grupos axiais.` });

Q("2022/1", 11, "3.1", "Orbitais híbridos sp³", "hibridizacao", {
enunciado: r`O conjunto de orbitais híbridos sp^3^ para o átomo de carbono é dado abaixo. Qual das afirmações não é verdadeira sobre os orbitais.

$$\psi = 2s + 2p_x + 2p_y + 2p_z$$
$$\psi_2 = 2s + 2p_x - 2p_y - 2p_z$$
$$\psi_3 = 2s - 2p_x + 2p_y - 2p_z$$
$$\psi_4 = 2s - 2p_x - 2p_y - 2p_z$$`,
alt: { a: "Os orbitais são degenerados.", b: "O conjunto de orbitais possui uma geometria tetraédrica.", c: "Esses orbitais são construídos pela combinação linear de orbitais atômicos.", d: "Os quatro elétrons nesses orbitais podem formar ligações com outros átomos.", e: "Cada orbital híbrido pode conter quatro elétrons." }, correta: "e",
curta: "Nenhum orbital comporta mais de 2 elétrons, seja híbrido ou não.",
pede: r`Achar a afirmação **falsa** sobre orbitais sp^3^.`,
passos: r`1. **O que as equações mostram:** quatro combinações lineares de um orbital 2s com três 2p. Entram 4 orbitais, saem 4 híbridos.
2. **Energia.** Todos têm a mesma mistura (25% s, 75% p), logo a mesma energia: são degenerados.
3. **Direção.** Os sinais de x, y e z apontam cada híbrido para um vértice de um tetraedro, a 109,5° entre si.
4. **Ocupação.** O carbono tem 4 elétrons de valência, um em cada híbrido. Cada um forma uma ligação σ.
5. **Princípio de Pauli.** Um orbital comporta **no máximo 2 elétrons**, com spins opostos. Hibridizar não muda isso. Logo, (e) é falsa.`,
porque: { a: r`Verdadeira. Mesma composição, mesma energia.`, b: r`Verdadeira. É a origem da geometria do metano.`, c: r`Verdadeira. É a própria definição de hibridização.`, d: r`Verdadeira. Um elétron por híbrido permite quatro ligações.`, e: r`**É a resposta**, por ser falsa. O conjunto dos quatro orbitais comporta 8 elétrons, 2 em cada.` },
ressalva: r`As equações impressas omitem o fator de normalização (½), e a quarta tem um erro de sinal. Para o conjunto ser ortogonal e apontar para os quatro vértices do tetraedro, ela deveria ser $\psi_4 = 2s - 2p_x - 2p_y + 2p_z$. Isso não altera a resposta.`,
guarde: r`Número de híbridos = número de orbitais misturados. Cada um: **2 elétrons**, sempre.` });

Q("2022/1", 13, "3.3", "Cinética da SN2", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Considere a seguinte reação:

![Cloreto de metila mais hidróxido dando metanol e cloreto](${F}2022-q13.png)

Se a concentração original do cloreto de metila for triplicada e a concentração do ânion hidróxido for duplicada, qual será o resultado na velocidade da reação quando comparado com a reação original?`,
alt: { a: "A velocidade aumentará 6X.", b: "A velocidade diminuirá 6X.", c: "A velocidade permanecerá a mesma.", d: "A velocidade aumentará 5X.", e: "A velocidade diminuirá 5X." }, correta: "a",
curta: "SN2 é de primeira ordem em cada reagente: 3 × 2 = 6.",
pede: r`Identificar o mecanismo, escrever a lei de velocidade e aplicar as novas concentrações.`,
passos: r`1. **Mecanismo.** $\ce{CH3Cl}$ é haleto de **metila**, sem impedimento, e $\ce{HO-}$ é nucleófilo forte: S~N~2. Via S~N~1 é impossível, porque o cátion metila é instável demais.
2. **Lei de velocidade.** Uma única etapa com duas espécies: *v* = *k*[$\ce{CH3Cl}$][$\ce{HO-}$].
3. **Substitua:** *v'* = *k* (3[$\ce{CH3Cl}$]) (2[$\ce{HO-}$]) = 6 *k*[$\ce{CH3Cl}$][$\ce{HO-}$].
4. **Compare:** *v'* = **6 *v***.`,
porque: { a: r`**Correta.** Os fatores se **multiplicam**.`, b: r`Aumentar concentração de reagente não diminui a velocidade.`, c: r`Só aconteceria em reação de ordem zero.`, d: r`Vem de **somar** 3 + 2. Na lei de velocidade, as concentrações se multiplicam.`, e: r`Erra a operação e o sentido.` },
guarde: r`S~N~2: multiplique os dois fatores. Se fosse S~N~1, só o do haleto contaria, e a resposta seria 3.` });

Q("2022/1", 15, "3.4", "Constante de equilíbrio ácido-base", "as-ideias-centrais", {
enunciado: r`Considerando-se que o pKa do acetileno é 25 e o pKa da amônia é 38, indique qual das alternativas a seguir apresenta a constante de equilíbrio correta da reação ácido-base entre o acetileno e o amideto de sódio ($\ce{NH2- Na+}$) em amônia líquida anidra, fornecendo acetileto de sódio e amônia.`,
alt: { a: "1 × 10^13^", b: "1 × 10^-23^", c: "1 × 10^-8^", d: "1 × 10^10^", e: "1 × 10^-5^" }, correta: "a",
curta: "K = 10 elevado a (pKa do ácido formado – pKa do ácido que reage) = 10^(38 – 25).",
pede: r`Calcular *K* de uma reação de transferência de próton a partir de dois valores de p*K*~a~.`,
passos: r`1. **Escreva a reação:**

$$\ce{HC#CH + NH2- <=> HC#C- + NH3}$$

2. **Identifique os ácidos.** Do lado esquerdo, o etino (p*K*~a~ 25). Do lado direito, a amônia (p*K*~a~ 38).
3. **Deduza a fórmula.** Multiplicando em cima e embaixo por [$\ce{H+}$]:

$$K = \frac{[\ce{HC#C-}][\ce{NH3}]}{[\ce{HC#CH}][\ce{NH2-}]} = \frac{K_a(\ce{HC#CH})}{K_a(\ce{NH3})} = \frac{10^{-25}}{10^{-38}}$$

4. **Calcule:** *K* = 10^-25+38^ = **10^13^**.
5. **Confira o sentido.** O etino é o ácido mais forte dos dois, e o amideto é a base mais forte. O equilíbrio vai para o lado dos mais fracos, à direita: *K* tem de ser maior que 1.`,
porque: { a: r`**Correta.**`, b: r`Expoente negativo diria que a reação não anda. E 23 não sai de 38 e 25.`, c: r`*K* menor que 1, no sentido errado.`, d: r`Sentido certo, mas a subtração está errada.`, e: r`*K* menor que 1, no sentido errado.` },
guarde: r`*K* = 10^(formado–reagente)^. É por isso que $\ce{NaNH2}$ desprotona alcinos terminais e $\ce{NaOH}$ (água, 15,7) não: daria 10^-9^.` });

Q("2022/1", 18, "3.2", "Identificar o enantiômero", "quiralidade", {
enunciado: r`Nas alternativas a seguir, indique qual é o composto enantiômero da estrutura **1**.

![Ácido 2,2-dimetilciclopentano-1,3-dicarboxílico: estrutura 1 e candidatos 2 a 6](${F}2022-q18.png)`,
alt: { a: "**2**", b: "**3**", c: "**4**", d: "**5**", e: "**6**" }, correta: "d",
curta: "O enantiômero tem os dois centros invertidos: é a estrutura 5.",
pede: r`Achar a imagem no espelho de 1. Em termos práticos: **todos** os centros estereogênicos com configuração invertida.`,
passos: r`1. **Leia a estrutura 1.** Carbono da esquerda: $\ce{CO2H}$ em cunha cheia, H tracejado. Carbono da direita: H em cunha cheia, $\ce{CO2H}$ tracejado. Os dois $\ce{CO2H}$ estão em faces opostas: isômero ***trans***, quiral.
2. **Ignore os $\ce{CH3}$.** O carbono do topo tem dois $\ce{CH3}$ iguais, não é estereogênico. Cunha e tracejado ali não mudam nada.
3. **Inverta os dois centros.** Esquerda: H em cunha, $\ce{CO2H}$ tracejado. Direita: $\ce{CO2H}$ em cunha, H tracejado.
4. **Procure esse padrão:**

| Estrutura | Esquerda | Direita | Relação com 1 |
|---|---|---|---|
| 2 | $\ce{CO2H}$ cunha | $\ce{CO2H}$ cunha | *cis*, diastereoisômero |
| 3 | $\ce{CO2H}$ cunha | $\ce{CO2H}$ tracejado | **idêntica** a 1 |
| 4 | $\ce{CO2H}$ tracejado | $\ce{CO2H}$ tracejado | *cis*, diastereoisômero |
| 5 | $\ce{CO2H}$ tracejado | $\ce{CO2H}$ cunha | **enantiômero** |
| 6 | $\ce{CO2H}$ tracejado | $\ce{CO2H}$ tracejado | *cis*, diastereoisômero |`,
porque: { a: r`2 é o isômero *cis*, que tem plano de simetria: é **meso**.`, b: r`3 é o mesmo composto que 1. Só os $\ce{CH3}$ foram desenhados trocados, o que é irrelevante.`, c: r`4 é *cis*, a mesma forma meso de 2 vista pelo outro lado.`, d: r`**Correta.** Os dois centros estão invertidos.`, e: r`6 é igual a 4; só mudam os desenhos dos $\ce{CH3}$.` },
guarde: r`Inverteu **todos** os centros: enantiômero. Inverteu **alguns**: diastereoisômero. Antes, descarte os carbonos que não são estereogênicos.` });

Q("2022/1", 27, "3.3", "Escolha do redutor", "acidos-carboxilicos-e-derivados", {
enunciado: r`Nas alternativas seguintes, indique qual o reagente redutor mais adequado para cada uma das três reações indicadas a seguir.

![Reação 1: cânfora a álcool; reação 2: N,N-dimetilacetamida a amina; reação 3: cicloex-2-enona a cicloexanona](${F}2022-q27.png)`,
alt: { a: r`reação 1: $\ce{H2}$ + Pd/C; reação 2: $\ce{NaBH4}$; reação 3: $\ce{LiAlH4}$`, b: r`reação 1: $\ce{H2}$ + Pd/C; reação 2: $\ce{LiAlH4}$; reação 3: $\ce{NaBH4}$`, c: r`reação 1: $\ce{LiAlH4}$; reação 2: $\ce{H2}$ + Pd/C; reação 3: $\ce{NaBH4}$`, d: r`reação 1: $\ce{NaBH4}$; reação 2: $\ce{LiAlH4}$; reação 3: $\ce{H2}$ + Pd/C`, e: r`reação 1: $\ce{LiAlH4}$; reação 2: $\ce{NaBH4}$; reação 3: $\ce{H2}$ + Pd/C` }, correta: "d",
curta: "Cetona com NaBH4, amida com LiAlH4 e C=C com H2 e Pd/C.",
pede: r`Associar cada transformação ao redutor com a força e a **seletividade** certas.`,
passos: r`1. **Reação 1: cetona (cânfora) a álcool 2º.** Cetona é fácil de reduzir. $\ce{NaBH4}$ basta, é brando e pode ser usado em metanol.
2. **Reação 2: amida a amina.** A C=O virou $\ce{CH2}$. Amida é o derivado menos reativo, e só $\ce{LiAlH4}$ (ou $\ce{BH3}$) dá conta. O oxigênio sai ligado ao alumínio, forma-se um íon imínio, e um segundo hidreto o reduz.
3. **Reação 3: enona a cetona.** Some a C=C e **fica** a C=O. Hidretos atacariam a C=O. A hidrogenação com Pd/C reduz a C=C e poupa a cetona.
4. **Comece pelo mais exigente.** A reação 2 só aceita $\ce{LiAlH4}$: sobram (b) e (d). A reação 3 não aceita $\ce{NaBH4}$: sobra **(d)**.`,
porque: { a: r`$\ce{NaBH4}$ não reduz amida, e $\ce{LiAlH4}$ reduziria a C=O da enona.`, b: r`Acerta a reação 2, mas $\ce{NaBH4}$ na enona atacaria a C=O, dando álcool.`, c: r`$\ce{H2}$/Pd não reduz amida nessas condições.`, d: r`**Correta.**`, e: r`$\ce{NaBH4}$ não reduz amida. O $\ce{LiAlH4}$ serviria na reação 1, mas seria mais forte do que o necessário.` },
guarde: r`Hidreto ataca **C=O**; $\ce{H2}$/Pd ataca **C=C**. Amida, éster e ácido pedem $\ce{LiAlH4}$.` });

Q("2022/1", 29, "3.2", "Rotação específica de enantiômeros", "atividade-optica", {
enunciado: r`A D-glicose apresenta rotação específica de [α]~D~^20^ +52,7 (*c* 1,0, $\ce{H2O}$). Dentre as alternativas a seguir, qual indica o valor esperado de rotação específica para a L-glicose?`,
alt: { a: r`[α]~D~^20^ + 105,4 (*c* 1,0, $\ce{H2O}$)`, b: r`[α]~D~^20^ + 26,3 (*c* 1,0, $\ce{H2O}$)`, c: r`[α]~D~^20^ – 52,7 (*c* 1,0, $\ce{H2O}$)`, d: r`[α]~D~^20^ – 26,3 (*c* 1,0, $\ce{H2O}$)`, e: r`[α]~D~^20^ – 105,4 (*c* 1,0, $\ce{H2O}$)` }, correta: "c",
curta: "D- e L-glicose são enantiômeros: mesmo valor, sinal oposto.",
pede: r`Saber a relação entre D- e L-glicose e o que isso implica para a rotação óptica.`,
passos: r`1. **Relação estereoquímica.** D- e L-glicose têm **todos** os centros estereogênicos invertidos. São imagens especulares: **enantiômeros**.
2. **Propriedade.** Nas mesmas condições (solvente, concentração, temperatura, comprimento de onda), enantiômeros desviam a luz polarizada com a **mesma intensidade** e em **sentidos opostos**.
3. **Aplique:** +52,7 vira **–52,7**.
4. **De onde vem +52,7?** É o valor de equilíbrio da mutarrotação entre os anômeros α (+112) e β (+18,7). Com a L-glicose ocorre o mesmo, com sinais trocados.`,
porque: { a: r`O dobro do valor. Nada na troca de enantiômero dobra a rotação.`, b: r`Metade do valor e mesmo sinal.`, c: r`**Correta.**`, d: r`O sinal está certo, mas o módulo tem de ser idêntico.`, e: r`O sinal está certo, mas o módulo dobrou.` },
guarde: r`D e L indicam **configuração**, não o sinal da rotação. A D-frutose, por exemplo, é levógira (–92).` });

Q("2022/1", 36, "3.3", "Condensação aldólica ácida", "aldeidos-e-cetonas", {
enunciado: r`Dentre as alternativas, indique qual mostra o produto correto da reação ilustrada a seguir.

![Benzaldeído mais acetofenona com H+](${F}2022-q36-reacao.png)

![Produtos possíveis A a E; E é a chalcona](${F}2022-q36-opcoes.png)`,
alt: { a: "**A**", b: "**B**", c: "**C**", d: "**D**", e: "**E**" }, correta: "e",
curta: "Aldólica cruzada em meio ácido, com desidratação: forma-se a chalcona.",
pede: r`Reconhecer que H^+^ também catalisa a condensação aldólica, agora via **enol**, e que ela termina na enona conjugada.`,
passos: r`1. **Papéis.** O benzaldeído não tem H α: é o eletrófilo. A acetofenona tem H α apenas no $\ce{CH3}$: é ela que forma o nucleófilo.
2. **Enolização.** O ácido protona a C=O da acetofenona, sai um H α e forma-se o enol $\ce{CH2=C(OH)C6H5}$.
3. **Ataque.** O benzaldeído também é protonado. O carbono do enol ataca a C=O dele e forma a ligação C–C: surge o aldol $\ce{C6H5CH(OH)CH2COC6H5}$.
4. **Desidratação.** Em ácido, o OH é protonado e sai como $\ce{H2O}$. Ele está em posição benzílica, e a dupla formada fica conjugada com os dois anéis e com a C=O.
5. **Produto:** $\ce{C6H5-CH=CH-CO-C6H5}$, a **chalcona**, com dupla *E*.`,
porque: { a: r`Liga a cadeia no anel do benzaldeído, em meta. Não há eletrófilo nem ativação para isso.`, b: r`Junta as peças por acilação do anel, outra reação impossível aqui.`, c: r`Aldol ligado pelo carbono errado, o da C=O da acetofenona.`, d: r`Diol 1,3 sem C=O. Exigiria redução.`, e: r`**Correta.** Enona conjugada.` },
guarde: r`Aldólica em **base** passa por enolato; em **ácido**, por enol. Em ácido, a desidratação quase sempre acontece.` });

Q("2022/1", 39, "3.3", "Reações de alcenos", "alcenos-adicao-eletrofilica", {
enunciado: r`Dentre as alternativas a seguir, indique qual apresenta as letras dos produtos corretos para cada uma das três reações ilustradas.

![Três reações: cloração em água, ozonólise e hidrogenação com um equivalente, cada uma com possíveis produtos A, B e C](${F}2022-q39.png)`,
alt: { a: "reação 1: **A**; reação 2: **A**; reação 3: **C**", b: "reação 1: **B**; reação 2: **B**; reação 3: **C**", c: "reação 1: **B**; reação 2: **C**; reação 3: **A**", d: "reação 1: **C**; reação 2: **B**; reação 3: **C**", e: "reação 1: **A**; reação 2: **C**; reação 3: **C**" }, correta: "c",
curta: "Cloridrina na reação 1 e propanal na reação 2. Só a alternativa C reúne as duas.",
pede: r`Prever três produtos. Basta ter certeza de dois deles para achar a alternativa.`,
passos: r`1. **Reação 1: 1-metilcicloexeno + $\ce{Cl2}$ em água.** Forma-se o íon clorônio. A água, em grande excesso, abre o anel no carbono **mais substituído**, que suporta melhor a carga positiva. Resultado: OH e $\ce{CH3}$ no mesmo carbono, Cl no vizinho. É a **cloridrina B**.
2. **Reação 2: hex-3-eno + $\ce{O3}$, depois Zn.** A ozonólise corta a C=C e põe um O em cada ponta. A molécula é simétrica: cada metade vira **propanal**, $\ce{CH3CH2CHO}$. É **C**.
3. **Cruze com as alternativas.** Reação 1 = B deixa (b) e (c). Reação 2 = C deixa só **(c)**.
4. **Reação 3: 1-vinilcicloexeno + 1 equivalente de $\ce{H2}$.** Com um equivalente, só uma das duplas é reduzida, o que elimina C, totalmente saturado. Veja a ressalva sobre qual delas.`,
porque: { a: r`Em água, o produto principal não é o dicloreto A. E a ozonólise com Zn não dá diol.`, b: r`Acerta a reação 1, mas a ozonólise não produz cloridrina.`, c: r`**Gabarito oficial.** É a única com B na reação 1 e C na reação 2.`, d: r`C na reação 1 seria cloração alílica radicalar, que pede luz ou calor, não água.`, e: r`Acerta a reação 2, mas erra a 1. Na prova, esta alternativa saiu impressa com a letra "a" repetida.` },
ressalva: r`Na reação 3, o gabarito indica **A** (vinilcicloexano), em que a dupla do anel, **trissubstituída**, teria sido reduzida. O esperado é o contrário: a dupla vinílica, **monossubstituída** e menos impedida, hidrogena mais rápido, o que daria **B** (1-etilcicloexeno), também o alceno mais estável. Como nenhuma alternativa traz B; C; B, a resposta (c) se sustenta por eliminação. Não guarde a reação 3 como regra.`,
guarde: r`$\ce{X2}$ em água: **OH no carbono mais substituído**. $\ce{O3}$ + Zn: corte a dupla e ponha um O em cada lado. $\ce{H2}$ limitado: a dupla **menos** substituída reage primeiro.` });

Q("2022/1", 44, "3.3", "Classificação de mecanismos", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Nas alternativas a seguir, indique qual é o tipo de reação para as três reações ilustradas.

![Reação 1: tolueno a 2,4,6-trinitrotolueno; reação 2: 3-bromo-hexano com NaCN em acetona, com inversão; reação 3: 1-bromo-1-feniletano com água a 60 graus, racemato](${F}2022-q44.png)`,
alt: { a: "reação 1: substituição nucleofílica de 1ª ordem S~N~1; reação 2: substituição nucleofílica de 2ª ordem S~N~2; reação 3: substituição nucleofílica de 1ª ordem S~N~1.", b: "reação 1: substituição nucleofílica de 2ª ordem S~N~1; reação 2: substituição nucleofílica de 2ª ordem S~N~2; reação 3: substituição nucleofílica de 1ª ordem S~N~1.", c: "reação 1: substituição nucleofílica de 2ª ordem S~N~2; reação 2: substituição eletrofílica aromática S~N~Ar; reação 3: substituição nucleofílica de 1ª ordem S~N~1.", d: "reação 1: substituição eletrofílica aromática S~N~Ar; reação 2: substituição nucleofílica de 1ª ordem S~N~1; reação 3: substituição nucleofílica de 2ª ordem S~N~2.", e: "reação 1: substituição eletrofílica aromática S~N~Ar; reação 2: substituição nucleofílica de 2ª ordem S~N~2; reação 3: substituição nucleofílica de 1ª ordem S~N~1." }, correta: "e",
curta: "Nitração é eletrofílica aromática; inversão indica SN2; racemização indica SN1.",
pede: r`Ler as **pistas** de cada esquema (reagente, solvente e estereoquímica) e nomear o mecanismo.`,
passos: r`1. **Reação 1.** $\ce{HNO3}$/$\ce{H2SO4}$ gera $\ce{NO2+}$, um **eletrófilo**. O anel ataca, perde H^+^ e recupera a aromaticidade. O $\ce{CH3}$ ativa e orienta orto/para: chega-se ao 2,4,6-trinitrotolueno (TNT). É substituição **eletrofílica aromática**.
2. **Reação 2.** Haleto 2º, $\ce{CN-}$ (nucleófilo forte, base fraca) e acetona (polar aprótico). Br em cunha cheia vira CN tracejado: **inversão**. É **S~N~2**.
3. **Reação 3.** Haleto 2º **benzílico**, água (nucleófilo fraco, solvente prótico) e aquecimento. O produto é 50% + 50%: **racemização**. O carbocátion benzílico plano é atacado pelos dois lados. É **S~N~1**.`,
porque: { a: r`Não há grupo de saída nem nucleófilo na reação 1.`, b: r`Mesmo erro em 1, e o próprio nome se contradiz ("2ª ordem S~N~1").`, c: r`A reação 2 não tem anel aromático.`, d: r`Troca os mecanismos de 2 e 3.`, e: r`**Correta.**` },
ressalva: r`A prova usa a sigla **S~N~Ar** para a substituição eletrofílica aromática. O usual é **S~E~Ar**. S~N~Ar significa substituição **nucleofílica** aromática, outro mecanismo. Guie-se pelo nome por extenso.`,
guarde: r`Inversão: S~N~2. 50/50: S~N~1. $\ce{NO2+}$, $\ce{Br2}$/$\ce{FeBr3}$ ou $\ce{AlCl3}$ com anel: eletrofílica aromática.` });

/* ==================== 2024/1 (prova A) ==================== */
Q("2024/1", 4, "3.1", "Deslocalização de elétrons", "ressonancia-e-deslocalizacao", {
enunciado: r`Dentre as estruturas a seguir, indique quais apresentam deslocalização de elétrons?

![1: etóxido; 2: ânion ciclopentadienila; 3: buta-1,3-dieno; 4: fenóxido; 5: ácido acético](${F}2024-q04.png)`,
alt: { a: "**1** e **2**", b: "**1** e **3**", c: "**2** e **5**", d: "**2** e **4**", e: "**3** e **4**" }, correta: "d",
curta: "Ciclopentadienila e fenóxido espalham a carga negativa pelo anel.",
pede: r`Identificar em quais espécies um par de elétrons (ou a carga) se espalha por vários átomos através de orbitais p alinhados.`,
passos: r`1. **1, etóxido.** O O^–^ está ligado a carbono sp^3^. Não há orbital p vizinho para receber o par: carga **localizada**. Isso elimina (a) e (b).
2. **2, ciclopentadienila.** O par do carbânion se soma aos 4 elétrons das duas duplas: 6 elétrons π em anel plano. É **aromático**, e a carga se divide igualmente entre os 5 carbonos.
3. **4, fenóxido.** O par do O^–^ entra no anel: a carga aparece no O, nos dois carbonos orto e no para.
4. **Compare com 3 e 5.** O butadieno é conjugado, e o ácido acético tem ressonância entre o OH e a C=O. Nos dois, a deslocalização existe, mas é **fraca**, pois as outras estruturas têm separação de cargas.
5. **Escolha o par em que ela é inequívoca:** 2 e 4, os dois ânions com carga deslocalizada.`,
porque: { a: r`O etóxido tem carga localizada.`, b: r`Mesmo problema: inclui o etóxido.`, c: r`Inclui o ácido acético, em que a deslocalização é pequena. Seria forte no **acetato**, não no ácido.`, d: r`**Correta.**`, e: r`Inclui o butadieno, cuja deslocalização é pequena (cerca de 15 kJ/mol).` },
ressalva: r`A rigor, 2, 3, 4 e 5 têm algum grau de deslocalização, e só o etóxido não tem. As alternativas (c) e (e) também poderiam ser defendidas por essa leitura. O gabarito definitivo, já revisado pela comissão, manteve (d).`,
guarde: r`Pergunte: a carga está **vizinha** a uma dupla ou a um anel? Se houver um carbono sp^3^ no caminho, a deslocalização para ali.` });

Q("2024/1", 8, "3.2", "Conformações do butano", "conformacoes-de-cadeia-aberta", {
enunciado: r`Considere o seguinte gráfico, que indica a variação de energia potencial para as diferentes conformações do *n*-butano.

![Gráfico de energia contra ângulo diedro com os pontos A a G](${F}2024-q08-grafico.png)

Indique qual é a alternativa correta que mostra as diferentes conformações do *n*-butano para cada um dos pontos de energia máximo e mínimo do gráfico acima.

![Projeções de Newman numeradas de 1 a 7](${F}2024-q08-newman.png)

As alternativas dão a sequência para os pontos A, B, C, D, E, F, G.`,
alt: { a: "2, 4, 6, 1, 3, 5, 7", b: "1, 3, 2, 4, 7, 6, 5", c: "3, 1, 4, 7, 5, 2, 6", d: "1, 2, 3, 4, 5, 6, 7", e: "4, 1, 6, 7, 3, 5, 2" }, correta: "d",
curta: "A rotação segue 0°, 60°, 120°, 180°, 240°, 300° e 360°, que é a própria ordem de 1 a 7.",
pede: r`Casar cada ponto do gráfico com uma projeção de Newman, usando o **ângulo diedro** entre os dois $\ce{CH3}$.`,
passos: r`1. **Separe máximos de mínimos.** A, C, E e G são máximos: **eclipsadas**. B, D e F são mínimos: **alternadas**.
2. **Classifique as projeções.** Eclipsadas: 1, 3, 5 e 7. Alternadas: 2, 4 e 6.
3. **Ponto D (180°),** o mínimo absoluto: conformação **anti**, com os $\ce{CH3}$ opostos. É a **4**.
4. **Pontos A e G (0° e 360°),** os máximos mais altos: $\ce{CH3}$ sobre $\ce{CH3}$. São **1** e **7**.
5. **Pontos B (60°) e F (300°):** gauche. Em 2, o $\ce{CH3}$ de trás está à direita (60°); em 6, à esquerda (300°).
6. **Pontos C (120°) e E (240°):** $\ce{CH3}$ sobre H. Em 3, o $\ce{CH3}$ de trás está embaixo à direita (120°); em 5, embaixo à esquerda (240°).

Sequência: 1, 2, 3, 4, 5, 6, 7.

**Atalho:** D tem de ser 4, o que já deixa só (b) e (d). E o ponto B, um mínimo, não pode ser a 3, que é eclipsada.`,
porque: { a: r`Coloca a 2 (gauche, mínimo) no ponto A, que é máximo.`, b: r`Coloca a 3 (eclipsada) no ponto B, que é mínimo.`, c: r`Coloca a 7 (eclipsada sin) no ponto D, o mínimo absoluto.`, d: r`**Correta.**`, e: r`Coloca a anti (4) no ponto de maior energia.` },
guarde: r`Anti (0) < gauche (3,8) < eclipsada $\ce{CH3}$/H (16) < eclipsada sin (19 kJ/mol).` });

Q("2024/1", 13, "3.2", "Adição de HBr e conformação", "cicloalcanos-e-cicloexano", {
enunciado: r`Qual das estruturas abaixo melhor representa a conformação mais estável do produto esperado a partir da seguinte reação:

![1-terc-butilcicloexeno com HBr na ausência de luz e cinco cadeiras possíveis, a até e](${F}2024-q13.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "c",
curta: "Markovnikov coloca Br e terc-butila no mesmo carbono; o terc-butila fica equatorial.",
pede: r`Dois passos encadeados: (1) a **regioquímica** da adição de HBr; (2) a **conformação** mais estável do produto.`,
passos: r`1. **Condições.** HBr, sem luz nem peróxido: adição **iônica**, regra de Markovnikov.
2. **Protonação.** O H^+^ entra no carbono da dupla que tem H. O cátion fica no carbono ligado ao *t*-Bu, que é **terciário**.
3. **Captura.** O $\ce{Br-}$ ataca esse carbono. Produto: 1-bromo-1-*terc*-butilcicloexano, com Br e *t*-Bu no **mesmo** carbono. Isso elimina (a), (b) e (e), em que eles estão em carbonos vizinhos.
4. **Conformação.** No mesmo carbono, um grupo é axial e o outro é equatorial. Compare os valores A: *t*-Bu acima de 20 kJ/mol; Br perto de 2 kJ/mol.
5. **Decisão.** O *t*-Bu fica **equatorial** e o Br, **axial**: estrutura **(c)**.`,
porque: { a: r`Br no carbono vizinho: produto anti-Markovnikov.`, b: r`Também tem Br no carbono vizinho.`, c: r`**Correta.** Regioquímica e conformação certas.`, d: r`A regioquímica está certa, mas o *t*-Bu está axial: é a cadeira menos estável do mesmo composto.`, e: r`Erra nas duas partes: Br no carbono vizinho e *t*-Bu axial.` },
ressalva: r`Um carbocátion vizinho a um *terc*-butila pode se rearranjar por migração de $\ce{CH3}$. Como os dois cátions são terciários e nenhuma alternativa traz o rearranjo, a banca espera a adição direta.`,
guarde: r`"Ausência de luz" ou "sem peróxido" = **Markovnikov**. HBr com peróxido ou luz = anti-Markovnikov.` });

Q("2024/1", 15, "3.3", "Redução com LiAlH₄", "acidos-carboxilicos-e-derivados", {
enunciado: r`Qual dos produtos (**a**)–(**e**) corresponde ao produto formado pela reação do produto natural seychellogenen com $\ce{LiAlH4}$?

![Lactona policíclica com dieno e álcool, e cinco produtos possíveis](${F}2024-q15.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "a",
curta: "O LiAlH4 abre a lactona em dois álcoois e não toca nas ligações C=C.",
pede: r`Achar na molécula grande o **único grupo** que o $\ce{LiAlH4}$ reduz, e lembrar o que ele deixa intacto.`,
passos: r`1. **Ignore o tamanho da molécula e liste os grupos funcionais:** um álcool 2º, duas C=C no esqueleto e um éster cíclico (**lactona**).
2. **O que o $\ce{LiAlH4}$ faz com cada um:** com o OH, só troca o próton (volta no tratamento com água). Com C=C isoladas, nada. Com a lactona, **redução**.
3. **Mecanismo na lactona.** O hidreto ataca a C=O, o intermediário tetraédrico se abre e expulsa o alcóxido. Sobra um aldeído, que recebe um segundo hidreto.
4. **Resultado.** Um éster dá **dois álcoois**. Em lactona, os dois ficam na mesma molécula, porque o anel se abre: o antigo C=O vira $\ce{CH2OH}$ (1º), e o O do anel vira OH no carbono 3º.
5. **Procure:** $\ce{CH2OH}$ + OH terciário + as duas C=C preservadas = **(a)**.`,
porque: { a: r`**Correta.** Diol formado e duplas intactas.`, b: r`Ácido carboxílico: seria produto de **hidrólise**, não de redução.`, c: r`Éter cíclico: reduzir só a C=O da lactona a $\ce{CH2}$ não é o comportamento do $\ce{LiAlH4}$.`, d: r`É o próprio reagente, sem reação.`, e: r`Diol correto, mas as duplas sumiram. Isso exigiria $\ce{H2}$ com catalisador.` },
guarde: r`Molécula assustadora: circule os grupos funcionais e pergunte a cada um se o reagente o ataca. Lactona + $\ce{LiAlH4}$ = **diol**.` });

Q("2024/1", 18, "3.3", "Reatividade na nitração", "compostos-aromaticos", {
enunciado: r`Para cada um dos três pares de compostos indicados a seguir, indique qual dos dois compostos que forma cada par reage em uma reação de nitração fornecendo o produto mono-nitrado.

![1: benzeno; 2: tolueno; 3: 1-cloro-3-etilbenzeno; 4: (2-cloroetil)benzeno; 5: anisol; 6: ácido benzenossulfônico](${F}2024-q18.png)`,
alt: { a: "**1, 3** e **6**", b: "**2, 4** e **5**", c: "**2, 3** e **5**", d: "**1, 4** e **6**", e: "**1, 3** e **5**" }, correta: "b",
curta: "Em cada par, nitra mais depressa o anel com maior densidade eletrônica.",
pede: r`Comparar, em cada par (1/2, 3/4, 5/6), qual anel é **mais ativado** para a substituição eletrofílica.`,
passos: r`1. **Princípio.** O eletrófilo é o $\ce{NO2+}$. Ganha o anel mais rico em elétrons.
2. **Par 1/2, benzeno e tolueno.** O $\ce{CH3}$ doa por hiperconjugação. O tolueno nitra cerca de 25 vezes mais rápido. Vence **2**.
3. **Par 3/4.** Em 3, o Cl está ligado **direto ao anel**: retira por indução e desativa. Em 4, o Cl está na ponta da cadeia, a dois carbonos do anel: o efeito chega muito fraco, e o grupo age quase como um alquila. Vence **4**.
4. **Par 5/6, anisol e ácido benzenossulfônico.** $\ce{OCH3}$ doa por ressonância e ativa muito. $\ce{SO3H}$ retira e desativa. Vence **5**.

Resposta: 2, 4 e 5.`,
porque: { a: r`Escolhe o menos reativo de cada par.`, b: r`**Correta.**`, c: r`Erra no par 3/4: o etil não compensa o Cl preso ao anel.`, d: r`Erra nos pares 1/2 e 5/6.`, e: r`Erra nos pares 1/2 e 3/4.` },
ressalva: r`Como está escrito, o enunciado pergunta qual "reage", mas todos reagem em alguma condição. O sentido que fecha com o gabarito é qual reage **mais rápido** ou **mais facilmente**.`,
guarde: r`Conte a **distância** do grupo retirador ao anel. Cl no anel desativa; Cl na ponta da cadeia quase não interfere.` });

Q("2024/1", 27, "3.3", "Síntese de álcool com Grignard", "organometalicos", {
enunciado: r`Qual das seguintes reações pode ser utilizada para se sintetizar o 1-fenil-2-metil-2-propanol?

![Cinco rotas: a, carbânion isopropila com benzaldeído; b, cloreto de benzila com Mg, acetona e ácido; c, fenilacetona com brometo de etilmagnésio; d, aldeído com LiAlH4; e, isopropanol com brometo de benzila](${F}2024-q27.png)`,
alt: { a: "", b: "", c: "", d: "", e: "" }, correta: "b",
curta: "Cloreto de benzilmagnésio mais acetona dá o álcool terciário pedido.",
pede: r`Desenhar o alvo a partir do nome e verificar, rota por rota, qual produto sai.`,
passos: r`1. **Desenhe o alvo.** Propan-2-ol com $\ce{CH3}$ extra no C2 e fenila no C1: $\ce{C6H5-CH2-C(CH3)2-OH}$. É um álcool **terciário**.
2. **Retrossíntese.** Corte uma ligação do carbono do OH. Cortando $\ce{CH2-C(OH)}$, sobram o nucleófilo $\ce{C6H5CH2-}$ e o eletrófilo $\ce{(CH3)2C=O}$ (acetona).
3. **Teste a rota (b).**

$$\ce{C6H5CH2Cl ->[Mg] C6H5CH2MgCl ->[(CH3)2CO] ->[H+] C6H5CH2C(CH3)2OH}$$

4. É exatamente o alvo.`,
porque: { a: r`$\ce{(CH3)2CH-}$ + benzaldeído dá $\ce{C6H5CH(OH)CH(CH3)2}$, o 2-metil-1-fenilpropan-1-ol: isômero, com o OH no carbono errado.`, b: r`**Correta.**`, c: r`Fenilacetona + EtMgBr dá $\ce{C6H5CH2C(OH)(CH3)CH2CH3}$: um carbono a mais. Com **$\ce{CH3MgBr}$**, essa rota serviria.`, d: r`Redução de aldeído dá álcool **primário**, $\ce{C6H5CH2CH(CH3)CH2OH}$.`, e: r`Álcool + brometo de benzila, sem base, mal reage. Se reagisse, formaria um **éter**, sem ligação C–C nova.` },
guarde: r`Álcool **terciário** por Grignard = **cetona** + RMgX. Conte os carbonos do alvo antes de escolher: isso derruba metade das alternativas.` });

Q("2024/1", 29, "3.2", "Número de estereoisômeros", "quantos-estereoisomeros", {
enunciado: r`Quantos estereoisômeros distintos são conhecidos para um composto orgânico de fórmula $\ce{H3CCHBrCHBrCH3}$?`,
alt: { a: "2", b: "1", c: "3", d: "4", e: "6" }, correta: "c",
curta: "Dois centros com os mesmos grupos: um par de enantiômeros e uma forma meso.",
pede: r`Contar os estereoisômeros do 2,3-dibromobutano, sem cair no automático 2^n^.`,
passos: r`1. **Ache os centros.** C2 tem H, Br, $\ce{CH3}$ e $\ce{CHBrCH3}$: estereogênico. C3 é igual. São n = 2.
2. **Máximo teórico:** 2^2^ = 4 combinações: (R,R), (S,S), (R,S) e (S,R).
3. **Há simetria?** Os dois centros têm **os mesmos quatro grupos**. Então (2R,3S) e (2S,3R) são a **mesma** molécula, lida de trás para frente.
4. **Confirme a forma meso.** Na conformação eclipsada, (R,S) tem um plano de simetria entre C2 e C3. É aquiral.
5. **Conte:** (R,R) + (S,S) + meso = **3**.`,
porque: { a: r`Conta só o par de enantiômeros e esquece a forma meso.`, b: r`Ignora a estereoquímica.`, c: r`**Correta.**`, d: r`É o 2^n^ direto, sem descontar a forma meso. É o erro mais comum.`, e: r`Passa do máximo possível para dois centros.` },
guarde: r`2^n^ é o **máximo**. Dois centros com grupos iguais: 3. O mesmo vale para ácido tartárico e butano-2,3-diol.` });

Q("2024/1", 36, "3.3", "Velocidade em SN1", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Organize os seguintes compostos em ordem de velocidade decrescente de reação com ácido fórmico em uma reação do tipo S~N~1.

![1: 1-cloro-3-metilbutano; 2: iododifenilmetano; 3: 1-bromo-1-metilcicloexano; 4: 1-bromotetralina; 5: 2-bromo-3-metilbutano](${F}2024-q36.png)`,
alt: { a: "1 > 3 > 4 > 5 > 2", b: "2 > 3 > 5 > 4 > 1", c: "1 > 5 > 2 > 4 > 3", d: "2 > 4 > 3 > 5 > 1", e: "1 > 2 > 3 > 4 > 5" }, correta: "d",
curta: "A velocidade acompanha a estabilidade do carbocátion: duas fenilas, benzílico, terciário, secundário, primário.",
pede: r`Como a etapa lenta da S~N~1 é formar o carbocátion, a ordem de velocidade é a ordem de **estabilidade dos carbocátions**, ajustada pelo grupo de saída.`,
passos: r`1. **Retire o haleto de cada um e classifique o cátion:**

| Composto | Carbocátion | Grupo de saída |
|---|---|---|
| 1 | primário | $\ce{Cl-}$ |
| 2 | secundário com **duas** fenilas | $\ce{I-}$, o melhor |
| 3 | terciário | $\ce{Br-}$ |
| 4 | secundário **benzílico** | $\ce{Br-}$ |
| 5 | secundário simples | $\ce{Br-}$ |

2. **Extremos.** O 2 é o mais rápido: dois anéis deslocalizam a carga e o iodeto é ótimo grupo de saída. O 1 é o mais lento: primário e cloreto.
3. **Meio.** O 5 é secundário sem ressonância: penúltimo. Entre 4 e 3, a ressonância com o anel aromático coloca o benzílico à frente.

Ordem: **2 > 4 > 3 > 5 > 1**.

**Atalho:** só (b) e (d) começam em 2 e terminam em 1. Em (b), o secundário simples (5) viria antes do benzílico (4), o que não faz sentido.`,
porque: { a: r`Começa pelo primário, que praticamente não faz S~N~1.`, b: r`Coloca o secundário simples acima do secundário benzílico.`, c: r`Começa pelo primário.`, d: r`**Correta.**`, e: r`Começa pelo primário.` },
ressalva: r`Secundário benzílico e terciário têm velocidades de S~N~1 próximas, e a ordem entre eles varia com a estrutura. A questão se decide sem esse desempate.`,
guarde: r`S~N~1: olhe o **cátion**. S~N~2: olhe o **impedimento**. As duas ordens são quase opostas.` });

Q("2024/1", 39, "3.2", "Resolução de racematos", "atividade-optica", {
enunciado: r`Uma separação eficiente de enantiômeros a partir de uma mistura racêmica depende:`,
alt: { a: "do fato que enantiômeros apresentam diferentes propriedades físicas", b: "da conversão de enantiômeros para diastereoisômeros, que por sua vez apresentam diferentes propriedades físicas", c: "da disponibilidade de um polarímetro muito preciso", d: "do uso de ácidos e bases para converter enantiômeros aos seus respectivos sais", e: "da destilação fracionada da mistura racêmica, que separa os enantiômeros" }, correta: "b",
curta: "Enantiômeros têm as mesmas propriedades físicas; diastereoisômeros, não.",
pede: r`Explicar **por que** a resolução clássica funciona.`,
passos: r`1. **O problema.** Enantiômeros têm o mesmo ponto de fusão, ponto de ebulição e solubilidade em solventes aquirais. Nenhum método físico comum os distingue.
2. **A solução.** Reaja o racemato com um reagente **enantiopuro**, por exemplo uma amina (R):
3. ácido (R) + amina (R) dá o sal (R,R); ácido (S) + amina (R) dá o sal (S,R).
4. **O que mudou.** (R,R) e (S,R) não são imagens especulares: são **diastereoisômeros**, com solubilidades diferentes.
5. **Separe e desfaça.** Cristalize, filtre e trate cada sal com ácido forte para recuperar cada enantiômero.`,
porque: { a: r`Falsa. As propriedades físicas são iguais, exceto o sentido da rotação da luz polarizada.`, b: r`**Correta.**`, c: r`O polarímetro **mede** a pureza óptica; não separa nada.`, d: r`Incompleta. Um ácido ou base **aquiral** daria sais que continuam enantiômeros. O agente precisa ser quiral e puro.`, e: r`Os pontos de ebulição são iguais: destilam juntos.` },
guarde: r`Resolver = transformar o problema de enantiômeros em problema de **diastereoisômeros**.` });

/* ==================== 2025/1 ==================== */
Q("2025/1", 3, "3.4", "Basicidade de ânions", "tabela-de-pka-para-decorar", {
enunciado: r`Coloque os seguintes ânions em ordem crescente de basicidade:

![I: etóxido; II: metila aniônica; III: acetato; IV: fenóxido; V: acetileto](${F}2025-q03.png)`,
alt: { a: "(III) < (IV) < (V) < (I) < (II)", b: "(IV) < (III) < (I) < (V) < (II)", c: "(I) < (II) < (III) < (IV) < (V)", d: "(IV) < (III) < (I) < (II) < (V)", e: "(III) < (IV) < (I) < (V) < (II)" }, correta: "e",
curta: "Quanto maior o pKa do ácido conjugado, mais forte a base.",
pede: r`Ordenar da base **mais fraca** para a **mais forte**.`,
passos: r`1. **Troque a pergunta.** Adicione H^+^ a cada ânion e use o p*K*~a~ do ácido conjugado:

| Ânion | Ácido conjugado | p*K*~a~ |
|---|---|---|
| III, acetato | ácido acético | 4,8 |
| IV, fenóxido | fenol | 10 |
| I, etóxido | etanol | 16 |
| V, acetileto | etino | 25 |
| II, $\ce{CH3-}$ | metano | cerca de 50 |

2. **Ordene pelo p*K*~a~ crescente:** III < IV < I < V < II.
3. **Entenda o porquê.** Nos oxigenados, a carga do acetato se divide entre dois O, a do fenóxido entra no anel e a do etóxido fica parada. Nos carbânions, o carbono é menos eletronegativo que o O, então são bases mais fortes. Entre eles, o par em orbital sp (acetileto) é mais estável que em sp^3^ (metila).`,
porque: { a: r`Inverte V e I: acetileto é base mais forte que etóxido.`, b: r`Inverte III e IV: o fenóxido é mais básico que o acetato.`, c: r`É só a ordem em que aparecem na figura.`, d: r`Inverte III e IV e também II e V.`, e: r`**Correta.**` },
guarde: r`Cinco p*K*~a~ que resolvem quase tudo: **5** (ácido carboxílico), **10** (fenol), **16** (álcool), **25** (alcino), **50** (alcano).` });

Q("2025/1", 8, "3.1", "Hibridização em cumulenos", "ligacoes-e", {
enunciado: r`Em relação à estrutura do subóxido de carbono ($\ce{C3O2}$), que pode ser sintetizado via desidratação do ácido malônico empregando pentóxido de fósforo a 140 °C, assinale a alternativa que identifica corretamente o número de elétrons não-compartilhados, a hibridização dos átomos de carbono e de oxigênio, e os números de ligações σ (sigma) e π (pi), sabendo que se trata de molécula com geometria linear.`,
alt: { a: "04 pares de elétrons não-compartilhados, 03 carbonos sp, 02 oxigênios sp^2^, 04 ligações σ (sigma) e 04 ligações π (pi).", b: "04 pares de elétrons não-compartilhados, 03 carbonos sp^2^, 02 oxigênios sp^2^, 04 ligações σ (sigma) e 04 ligações π (pi).", c: "04 pares de elétrons não-compartilhados, 01 carbono sp, 02 carbonos sp^2^, 2 oxigênios sp^2^, 05 ligações σ (sigma) e 03 ligações π (pi).", d: "04 pares de elétrons não-compartilhados, 02 carbonos sp^2^, 01 carbono sp, 2 oxigênios sp^2^, 05 ligações σ (sigma) e 03 ligações π (pi).", e: "02 pares de elétrons não-compartilhados, 02 carbonos sp^2^, 01 carbono sp, 2 oxigênios sp^2^, 05 ligações σ (sigma) e 03 ligações π (pi)." }, correta: "a",
curta: "A estrutura é O=C=C=C=O: quatro duplas seguidas e três carbonos sp.",
pede: r`Montar a estrutura de Lewis a partir de uma dica (molécula **linear**) e contar.`,
passos: r`1. **Conte os elétrons de valência:** 3 C × 4 + 2 O × 6 = 24 elétrons, ou 12 pares.
2. **Monte a cadeia linear.** O ácido malônico é $\ce{HOOC-CH2-COOH}$. Retirando duas águas, sobra O–C–C–C–O. Para completar os octetos: **O=C=C=C=O**.
3. **Ligações.** Quatro duplas: **4 σ + 4 π**. Usam 8 pares.
4. **Pares livres.** 12 – 8 = **4 pares**, dois em cada oxigênio.
5. **Hibridização dos C.** Cada carbono tem 2 domínios: **sp**, 180°. Bate com a geometria linear informada.
6. **Hibridização dos O.** Uma ligação σ + dois pares livres = 3 domínios: **sp^2^**.`,
porque: { a: r`**Correta.**`, b: r`Carbono sp^2^ teria ângulo de 120°, e a molécula não seria linear.`, c: r`Cinco ligações σ exigem seis átomos em cadeia; aqui são cinco átomos.`, d: r`Mesma descrição de (c), escrita em outra ordem. Duas alternativas equivalentes não podem ser a resposta.`, e: r`Além dos erros de (c), faltam pares livres.` },
guarde: r`Em cadeia aberta, σ = número de átomos – 1. Carbono com **duas duplas** (=C=) é sempre **sp**.` });

Q("2025/1", 15, "3.1", "Hibridização na hidroxicloroquina", "ligacoes-e", {
enunciado: r`A **hidroxicloroquina** ($\ce{C18H26OClN3}$), cujo nome IUPAC é (*RS*)-2-[{4-[(7-cloroquinolin-4-il)amino]pentil}(etil)amino]etanol, é um fármaco usado na prevenção e tratamento de malária, no tratamento de artrite reumatoide, lúpus eritematoso, porfiria cutânea tarda, febre Q e doenças fotossensíveis.

Indique a alternativa em que todas as características se relacionam com a estrutura fornecida, *i. e.*, aquela que identifique corretamente o número de pares de elétrons não-compartilhados e os números de átomos de carbono, de oxigênio e de nitrogênio que correspondem à hibridização sp^3^, sp^2^ e sp, exceto as ligações σ (sigma) entre carbonos e hidrogênios.

![Estrutura da hidroxicloroquina](${F}2025-q15.png)`,
alt: { a: "08 pares de elétrons não-compartilhados; 10 carbonos sp^3^, 08 carbonos sp^2^, 01 oxigênio sp^2^, 02 nitrogênio sp^3^, 01 nitrogênios sp^2^, 26 ligações σ (sigma) e 05 ligações π (pi).", b: "08 pares de elétrons não-compartilhados; 09 carbonos sp^3^, 09 carbonos sp^2^, 01 oxigênio sp^3^, 03 nitrogênios sp^3^, 25 ligações σ (sigma) e 05 ligações π (pi).", c: "08 pares de elétrons não-compartilhados; 09 carbonos sp^3^, 09 carbonos sp^2^, 01 oxigênio sp^2^, 02 nitrogênios sp^3^, 01 nitrogênio sp^2^, 25 ligações σ (sigma) e 05 ligações π (pi).", d: "08 pares de elétrons não-compartilhados; 10 carbonos sp^3^, 08 carbonos sp^2^, 01 oxigênio sp^3^, 01 nitrogênio sp^3^, 02 nitrogênios sp^2^, 26 ligações σ (sigma) e 05 ligações π (pi).", e: "08 pares de elétrons não-compartilhados; 09 carbonos sp^3^, 09 carbonos sp^2^, 01 oxigênio sp^3^, 02 nitrogênios sp^3^, 01 nitrogênio sp^2^, 26 ligações σ (sigma) e 05 ligações π (pi)." }, correta: "e",
curta: "9 C sp², 9 C sp³, O sp³, dois N sp³ e um sp², 26 ligações σ (sem C–H) e 5 π.",
pede: r`Uma contagem longa. Organize por tipo de átomo e elimine alternativas a cada passo.`,
passos: r`1. **Pares livres.** Todas dizem 8. Confira: Cl 3 + O 2 + três N × 1 = 8.
2. **Carbonos sp^2^.** São os do sistema quinolina: 10 posições no biciclo, uma delas é N. Logo, **9 C sp^2^**. Elimina (a) e (d).
3. **Carbonos sp^3^.** 18 – 9 = **9**.
4. **Oxigênio.** É um álcool, com 2 σ + 2 pares livres: **sp^3^**. Elimina (c).
5. **Nitrogênios.** O N dentro do anel tem uma dupla: **sp^2^**. O N terciário da cadeia é sp^3^. O NH ligado ao anel é contado como sp^3^. Total: 2 sp^3^ + 1 sp^2^. Elimina (b).
6. **Ligações σ sem C–H.** Átomos pesados: 18 C + 1 Cl + 3 N + 1 O = 23. Em molécula com 2 anéis, as ligações entre eles são 23 – 1 + 2 = 24. Some O–H e N–H: **26**.
7. **Ligações π.** Dez elétrons π na quinolina: **5**.

Resposta: **(e)**.`,
porque: { a: r`Conta 8 carbonos sp^2^ e coloca o O do álcool como sp^2^.`, b: r`Ignora que o N da quinolina é sp^2^. Também erra por uma ligação σ.`, c: r`O oxigênio de álcool é sp^3^, e as σ são 26.`, d: r`Erra a contagem de carbonos.`, e: r`**Correta.**` },
ressalva: r`O N do grupo NH está ligado a um anel aromático, e o par livre dele se deslocaliza para a quinolina. A descrição mais fiel é próxima de **sp^2^**. Com esse critério seriam 1 N sp^3^ e 2 N sp^2^, mas a única alternativa com essa contagem, a (d), erra nos carbonos. Aqui, vale a contagem simples.`,
guarde: r`σ entre átomos pesados = átomos pesados – 1 + **número de anéis**. Essa fórmula evita contar traço por traço.` });

Q("2025/1", 17, "3.3", "Calor de hidrogenação", "alcenos-adicao-eletrofilica", {
enunciado: r`Considere a reação de hidrogenação com 2 moles de gás hidrogênio dos três dienos isoméricos abaixo:

![I: 4-vinilcicloexeno; II: 2-etilcicloexa-1,3-dieno; III: 1-etilcicloexa-1,4-dieno](${F}2025-q17.png)

Qual isômero liberará maior quantidade de calor (reação mais exotérmica)?`,
alt: { a: "Isômero (I)", b: "Isômero (II)", c: "Isômero (III)", d: "Isômeros (I) e (III)", e: "Isômeros (II) e (III)" }, correta: "a",
curta: "Os três dão o mesmo produto, então o dieno menos estável libera mais calor: o que tem a dupla vinílica.",
pede: r`Relacionar calor de hidrogenação com **estabilidade do alceno**.`,
passos: r`1. **Ponto de chegada comum.** Os três isômeros, com 2 mol de $\ce{H2}$, dão o **mesmo** produto: etilcicloexano.
2. **Logo, só importa o ponto de partida.** Quem tem mais energia (menos estável) libera mais calor.
3. **Classifique as duplas:**

| Isômero | Duplas | Conjugadas? |
|---|---|---|
| I | uma **monossubstituída** (vinila) + uma dissubstituída | não |
| II | uma trissubstituída + uma dissubstituída | **sim** |
| III | uma trissubstituída + uma dissubstituída | não |

4. **Compare.** Dupla mais substituída é mais estável, e conjugação estabiliza. O isômero I não tem nenhuma das duas vantagens: é o **menos estável**.
5. **Estimativa.** Calores típicos por dupla: monossubstituída 126, dissubstituída *cis* 119, trissubstituída 113 kJ/mol. I: cerca de 245. III: cerca de 232. II: um pouco menos que III.`,
porque: { a: r`**Correta.**`, b: r`É o dieno conjugado, o mais estável: libera **menos** calor.`, c: r`Não é conjugado, mas tem uma dupla trissubstituída, mais estável que a vinila.`, d: r`I e III não têm a mesma estabilidade.`, e: r`São os dois mais estáveis.` },
guarde: r`Mais calor de hidrogenação = alceno **menos** estável. O raciocínio só vale quando os produtos são iguais.` });

Q("2025/1", 20, "3.4", "Acidez de nitrofenóis", "aneis-aromaticos-substituidos", {
enunciado: r`Em relação à acidez de fenol e de seus derivados nitrados, cujas estruturas são mostradas a seguir, assinale a alternativa correta.

![Fenol, pKa 10; 2-nitrofenol, 7,2; 3-nitrofenol, 8,3; 4-nitrofenol, 7,1](${F}2025-q20.png)`,
alt: { a: "os derivados nitrados do fenol, independentemente da posição do grupo nitro, são ácidos mais fortes que o fenol, sendo que os efeitos de ressonância e indutivo captor de elétrons do grupo nitro são igualmente importantes.", b: "os derivados nitrados do fenol são ácidos mais fortes que o fenol, sendo o efeito de ressonância mais importante do que o efeito indutivo captor de elétrons, independentemente da posição do grupo nitro.", c: "os derivados nitrados do fenol, independentemente da posição do grupo nitro, são ácidos mais fortes que o fenol, sendo o efeito de ressonância mais importante quando o grupo nitro está nas posições 2 e 4, enquanto o grupo nitro na posição 3 tem o efeito indutivo captor de elétrons como o mais importante.", d: "as bases conjugadas dos derivados nitrados do fenol são mais fortes do que aquela do fenol devido aos efeitos de ressonância e indutivo captor de elétrons do grupo nitro.", e: "dado que os valores de pKa dos derivados nitrados do fenol diferem por apenas aproximadamente 1 unidade, podem ser considerados como ácidos com forças aproximadamente iguais." }, correta: "c",
curta: "Em orto e para, o nitro recebe a carga por ressonância; em meta, só atua por indução.",
pede: r`Explicar os dados da tabela: por que 2- e 4-nitrofenol (7,2 e 7,1) são mais ácidos que o 3-nitrofenol (8,3), e todos mais que o fenol (10).`,
passos: r`1. **Leia os números.** Todos os nitrados têm p*K*~a~ menor que 10: são mais ácidos que o fenol.
2. **Desenhe o fenóxido.** A carga negativa circula pelo O e pelos carbonos **orto e para**, nunca pelo meta.
3. **$\ce{NO2}$ em orto ou para.** A carga chega ao carbono que tem o $\ce{NO2}$ e passa para os oxigênios dele: uma estrutura de ressonância extra, muito estável. Ressonância + indução.
4. **$\ce{NO2}$ em meta.** A carga nunca cai nesse carbono. Sobra só a retirada **indutiva**, pelas ligações σ. O efeito existe (10 cai para 8,3), mas é menor.
5. **Quantifique.** De 10 para 7,1 são quase 3 unidades: cerca de 800 vezes mais ácido. De 10 para 8,3: cerca de 50 vezes.`,
porque: { a: r`Se os dois efeitos fossem igualmente importantes em qualquer posição, os três p*K*~a~ seriam parecidos.`, b: r`Falsa para a posição 3, em que a ressonância não alcança o $\ce{NO2}$.`, c: r`**Correta.**`, d: r`Inverte a regra. Ácido mais forte tem base conjugada mais **fraca**.`, e: r`p*K*~a~ é escala logarítmica: 1 unidade significa **10 vezes**.` },
guarde: r`Ressonância só funciona em **orto e para**. Em **meta**, só o efeito indutivo.` });

Q("2025/1", 28, "3.3", "Hidrólise de derivados de ácido", "acidos-carboxilicos-e-derivados", {
enunciado: r`Coloque os compostos abaixo em ordem crescente de reatividade frente à reação de hidrólise: Anidrido acético; Acetato de metila; Cloreto de propionila e Acetamida.`,
alt: { a: "Acetamida < Anidrido acético < Acetato de metila < Cloreto de Propionila", b: "Acetamida < Acetato de metila < Anidrido acético < Cloreto de propionila", c: "Cloreto de Propionila < Anidrido acético < Acetato de metila < Acetamida", d: "Cloreto de Propionila < Acetato de metila < Anidrido acético < Acetamida", e: "Anidrido acético < Cloreto de Propionila < Acetamida < Acetato de metila" }, correta: "b",
curta: "Amida < éster < anidrido < cloreto de acila.",
pede: r`Ordenar do **menos** para o **mais** reativo frente à água.`,
passos: r`1. **Traduza os nomes em funções:** anidrido acético = anidrido; acetato de metila = éster; cloreto de propionila = cloreto de acila; acetamida = amida.
2. **Mecanismo comum.** A água ataca a C=O, e o grupo de saída é expulso.
3. **Compare os grupos de saída** pelo p*K*~a~ do ácido conjugado: $\ce{Cl-}$ (–7), $\ce{CH3COO-}$ (4,8), $\ce{CH3O-}$ (15,5), $\ce{NH2-}$ (38). Quanto menor, melhor o grupo de saída.
4. **Compare a ressonância.** O N da amida doa muito para a C=O, pois é o menos eletronegativo. O O do éster doa menos. O Cl quase não doa.
5. **Os dois critérios concordam:** amida < éster < anidrido < cloreto de acila.
6. **Na prática:** o cloreto reage violentamente com água fria, o anidrido reage devagar a frio, o éster precisa de ácido ou base, e a amida exige ácido ou base com aquecimento prolongado.`,
porque: { a: r`Troca anidrido e éster de lugar.`, b: r`**Correta.**`, c: r`É a ordem **decrescente**. Cuidado com a palavra "crescente" no enunciado.`, d: r`Decrescente e ainda com éster e anidrido trocados.`, e: r`Coloca o anidrido como o menos reativo.` },
guarde: r`Decore uma vez: **amida < éster < anidrido < cloreto**. Serve para hidrólise, alcoólise e aminólise.` });

Q("2025/1", 33, "3.4", "Ácido benzoico e antranílico", "aneis-aromaticos-substituidos", {
enunciado: r`Em relação à acidez de ácido benzóico (pKa ≈ 3,0) e ácido 2-aminobenzóico (pKa ≈ 2,0), cujas estruturas são mostradas a seguir, assinale a alternativa correta.

![Ácido benzoico e ácido 2-aminobenzoico](${F}2025-q33.png)`,
alt: { a: "o ácido 2-aminobenzóico é um ácido mais forte do que o ácido benzóico devido ao efeito indutivo captor de elétrons do grupo amino, que estabiliza a carga negativa de sua base conjugada.", b: "o ácido 2-aminobenzóico é um ácido mais forte do que o ácido benzóico devido ao efeito de ressonância do grupo amino, que estabiliza a carga negativa de sua base conjugada.", c: "os efeitos indutivo captor de elétrons e de ressonância devidos ao grupo amino justificam que o ácido 2-aminobenzóico seja um ácido mais forte que o ácido benzóico.", d: "Dado que os valores de pKa do ácido benzóico e do ácido 2-aminobenzóico diferem por apenas 1 unidade, podem ser considerados como ácidos com forças aproximadamente iguais.", e: "a base conjugada do ácido 2-aminobenzóico é mais forte do que aquela do ácido benzóico devido aos efeitos de ressonância e indutivo captor de elétrons do grupo amino." }, correta: "a",
curta: "Com os pKa dados, o aminobenzoico é mais forte, e só o efeito indutivo do N explica isso.",
pede: r`Aceitar os p*K*~a~ do enunciado e escolher a **explicação** coerente com eles.`,
passos: r`1. **Use os dados.** 2,0 < 3,0: o ácido 2-aminobenzoico é o mais forte, cerca de 10 vezes.
2. **O que aumentaria a acidez?** Algo que **retire** elétrons e estabilize o carboxilato.
3. **Analise o $\ce{NH2}$.** Por **ressonância**, ele **doa** elétrons para o anel, o que diminuiria a acidez. Por **indução**, o N, mais eletronegativo que o C, **retira** elétrons.
4. **Conclua.** Só o efeito indutivo vai no sentido dos dados, e em orto o grupo está bem perto da carboxila. Resposta: **(a)**.`,
porque: { a: r`**Correta**, segundo o gabarito oficial.`, b: r`A ressonância do $\ce{NH2}$ é doadora e **desestabilizaria** o carboxilato.`, c: r`Mistura os dois efeitos, que atuam em sentidos opostos.`, d: r`Uma unidade de p*K*~a~ é um fator de 10 em *K*~a~.`, e: r`Ácido mais forte tem base conjugada mais **fraca**.` },
ressalva: r`Os valores do enunciado não são os tabelados. O ácido benzoico tem p*K*~a~ **4,2**. O 2-aminobenzoico (antranílico) tem dois: cerca de **2,1** e **4,9**. O primeiro é da forma **protonada no N**, com $\ce{NH3+}$, que de fato é forte retirador indutivo. A forma neutra, desenhada na questão, perde o H^+^ com p*K*~a~ próximo de 4,9 e é um pouco **mais fraca** que o ácido benzoico. Resolva com os dados da prova, mas não leve a conclusão para outras questões.`,
guarde: r`$\ce{NH2}$ doa por ressonância e retira por indução. $\ce{NH3+}$ **só retira**. Quando o enunciado der p*K*~a~, raciocine a partir dele.` });

Q("2025/1", 37, "3.3", "Reatividade em SN2", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Ordene os compostos abaixo em ordem decrescente de reatividade como um substrato em uma reação de Substituição Nucleofílica Bimolecular (S~N~2).

![I: 1-bromobutano; II: 1-bromo-2-metilpropano; III: 2-bromo-2-metilbutano; IV: 2-bromopentano](${F}2025-q37.png)`,
alt: { a: "(III) > (IV) > (II) > (I)", b: "(III) > (II) > (IV) > (I)", c: "(I) > (IV) > (II) > (III)", d: "(III) > (II) > (I) > (IV)", e: "(I) > (II) > (IV) > (III)" }, correta: "e",
curta: "Primário linear, primário ramificado, secundário e, por último, terciário.",
pede: r`Ordenar por **impedimento estérico** no carbono que tem o bromo.`,
passos: r`1. **Lembre o mecanismo.** O nucleófilo entra pelas costas do C–Br numa única etapa. No estado de transição, o carbono tem cinco grupos ao redor. Quanto mais volume, maior a energia de ativação.
2. **Classifique cada haleto:**

| Composto | Tipo | Observação |
|---|---|---|
| I | primário | cadeia linear, sem ramificação |
| II | primário | ramificado no carbono **vizinho** (β) |
| IV | secundário | dois grupos no carbono do Br |
| III | terciário | três grupos no carbono do Br |

3. **Desempate entre I e II.** Os dois são primários, mas em II os dois $\ce{CH3}$ no carbono β atrapalham a aproximação por trás.
4. **Ordem:** **I > II > IV > III**. O terciário praticamente não reage por S~N~2.`,
porque: { a: r`Começa pelo terciário. É a ordem da S~N~1, não da S~N~2.`, b: r`Também começa pelo terciário.`, c: r`Coloca o secundário acima de um primário.`, d: r`Começa pelo terciário.`, e: r`**Correta.**` },
guarde: r`S~N~2: metila > 1º > 1º ramificado > 2º >> 3º. Compare com 2024/1, questão 36, que pede a ordem da S~N~1.` });

Q("2025/1", 45, "3.1", "Aromaticidade e regra de Hückel", "aromaticidade", {
enunciado: r`Classifique os compostos abaixo como aromáticos ou antiaromático:

![I: ciclooctatetraeno; II: cátion ciclopentadienila; III: cátion piridínio; IV: cátion tropílio](${F}2025-q45.png)`,
alt: { a: "(I) Antiaromático; (II) Aromático; (III) Aromático; (IV) Aromático", b: "(I) Antiaromático; (II) Antiaromático; (III) Antiaromático; (IV) Aromático", c: "(I) Antiaromático; (II) Antiaromático; (III) Aromático; (IV) Aromático", d: "(I) Aromático; (II) Antiaromático; (III) Antiaromático; (IV) Aromático", e: "(I) Aromático; (II) Antiaromático; (III) Aromático; (IV) Antiaromático" }, correta: "c",
curta: "Elétrons π: 8, 4, 6 e 6. Os dois primeiros são 4n; os dois últimos, 4n + 2.",
pede: r`Contar os elétrons π de cada anel e aplicar a regra de Hückel.`,
passos: r`1. **I, ciclooctatetraeno.** 4 duplas = **8** elétrons π = 4n (n = 2). Antiaromático pela contagem.
2. **II, cátion ciclopentadienila.** 2 duplas = 4; o carbono positivo contribui com 0. Total **4** = 4n (n = 1). **Antiaromático**.
3. **III, piridínio.** 3 duplas = **6** = 4n + 2 (n = 1). O par livre do N, que estava no plano do anel, agora forma a ligação N–H e nunca fez parte do sistema π. Protonar não destrói o sexteto: **aromático**.
4. **IV, tropílio.** 3 duplas = 6; o carbono positivo tem p vazio e fecha a conjugação. **Aromático**.

Sequência: anti, anti, aromático, aromático.`,
porque: { a: r`Erra em II. O **ânion** ciclopentadienila (6 π) é aromático; o **cátion** (4 π), não.`, b: r`Erra em III: a carga no N não altera os 6 elétrons π.`, c: r`**Correta.**`, d: r`Erra em I e III.`, e: r`Erra em I e IV.` },
ressalva: r`O ciclooctatetraeno real não é plano: adota forma de banheira, perde a conjugação contínua e é classificado como **não aromático**. Como o enunciado só oferece "aromático" ou "antiaromático", a contagem 4n leva a antiaromático.`,
guarde: r`Cátion no anel soma **0**, ânion soma **2**. N de piridina: par livre **fora**. N de pirrol: par livre **dentro**.` });

/* ==================== 2026/2 ==================== */
Q("2026/2", 1, "3.2", "SN2 e configuração absoluta", "estereoquimica-das-reacoes", {
enunciado: r`Um determinado composto possui um centro estereogênico e é administrado na forma de seu enantiômero puro (*R*) para o tratamento de desordens metabólicas. Para reduzir os custos de produção na indústria, uma rota sintética alternativa foi proposta, partindo do intermediário (*S*)-2-cloropropanoato de metila.

Para que o produto final mantenha a mesma atividade biológica do fármaco, a etapa-chave de substituição do grupo cloro por um nucleófilo ($\ce{Nu-}$) deve ocorrer via mecanismo (S~N~2), gerando um produto com configuração absoluta (*R*).

Considerando os conceitos de estereoquímica e o mecanismo bimolecular, assinale a alternativa CORRETA para que a rota sintética seja viável:`,
alt: { a: "A substituição por um nucleófilo fraco em solvente prótico polar resultará na inversão de configuração desejada, produzindo o enantiômero (*R*).", b: "O ataque nucleofílico ocorrerá pelo mesmo lado do grupo abandonador (retenção de configuração) necessitando de um solvente aprótico polar.", c: "O ataque do nucleófilo ocorrerá pelo lado oposto ao grupo abandonador (inversão de configuração), produzindo o enantiômero (*R*) devido à prioridade Cahn-Ingold-Prelog dos substituíntes no carbono quiral.", d: "A reação ocorrerá em duas etapas, com formação de um carbocátion intermediário, promovendo a inversão da configuração do carbono quiral para (*R*).", e: "A inversão estereoquímica típica do mecanismo S~N~2 produzirá o enantiômero (*S*), tornando o produto final inativo biologicamente." }, correta: "c",
curta: "SN2 ataca pelo lado oposto ao cloro e inverte: (S) vira (R), se as prioridades não mudarem.",
pede: r`Juntar duas ideias: a S~N~2 inverte a **geometria**, e o rótulo R/S depende das **prioridades** CIP.`,
passos: r`1. **Prioridades no reagente.** No C2 do 2-cloropropanoato: Cl > $\ce{CO2CH3}$ > $\ce{CH3}$ > H. Configuração (*S*).
2. **S~N~2.** O $\ce{Nu-}$ entra pelo lado oposto ao Cl, e os outros três grupos viram como um guarda-chuva ao vento: **inversão**.
3. **Prioridades no produto.** Se o átomo do Nu tiver número atômico maior que o do carbono (O, N, S), ele também será o grupo 1. A ordem dos outros não muda.
4. **Rótulo.** Geometria invertida + mesma ordem de prioridades: (*S*) vira (**R**). É a configuração desejada.
5. **Condições.** Nucleófilo forte e solvente polar aprótico, para garantir a S~N~2. O éster vizinho até acelera essa reação.`,
porque: { a: r`Nucleófilo fraco e solvente prótico favorecem S~N~1, que racemiza.`, b: r`Ataque pelo mesmo lado (retenção) não ocorre na S~N~2.`, c: r`**Correta.**`, d: r`Duas etapas e carbocátion descrevem a S~N~1. Além disso, esse cátion, vizinho a uma C=O, seria muito instável.`, e: r`Partindo de (*S*) com inversão e mesmas prioridades, chega-se a (*R*), não a (*S*).` },
ressalva: r`Nem todo nucleófilo daria (*R*). Com $\ce{CN-}$, por exemplo, o grupo que entra fica **abaixo** do $\ce{CO2CH3}$ na ordem CIP. A geometria se inverte, mas o rótulo continua (*S*). É por isso que a alternativa correta cita a prioridade de Cahn-Ingold-Prelog.`,
guarde: r`Inversão é um fato geométrico; R/S é um rótulo. Confira se o grupo que entrou ocupa o **mesmo lugar** na lista de prioridades.` });

Q("2026/2", 6, "3.3", "Esterificação de Fischer", "acidos-carboxilicos-e-derivados", {
enunciado: r`Os ésteres são compostos orgânicos amplamente utilizados na indústria de alimentos como flavorizantes e aromatizantes artificiais, devido aos seus aromas agradáveis que remetem a frutas e flores. Industrialmente, a síntese desses compostos é frequentemente realizada por meio da Esterificação de Fischer, que consiste na reação entre um ácido carboxílico e um álcool, na presença de um catalisador ácido. Para a produção do flavorizante sintético com aroma característico de banana, o etanoato de 3-metil-butila (acetato de isoamila), assinale a alternativa INCORRETA:`,
alt: { a: "Os reagentes primários necessários para essa síntese específica são o ácido etanoico (ácido acético) e o álcool 3-metilbutan-1-ol (álcool isoamílico).", b: "A primeira etapa do mecanismo da Esterificação de Fischer envolve a protonação do oxigênio da carbonila do ácido carboxílico, tornando o carbono acílico mais eletrofílico para o ataque do álcool.", c: "Por ser uma reação de equilíbrio, o rendimento do éster pode ser maximizado utilizando-se um excesso de um dos reagentes (geralmente o álcool) ou removendo a água formada durante o processo.", d: "O átomo de oxigênio proveniente da hidroxila do álcool é incorporado à molécula de água formada, enquanto o oxigênio da carbonila do éster é proveniente do ácido carboxílico.", e: "A utilização de álcoois terciários, como o 2-metilpropan-2-ol, nesta reação é altamente recomendada para aumentar o rendimento, pois a formação do carbocátion intermediário é favorecida por efeitos indutivos e hiperconjugação." }, correta: "e",
curta: "Álcool terciário atrapalha a Fischer: é impedido e tende a eliminar.",
pede: r`Achar a afirmação **falsa**. Leia com atenção a palavra INCORRETA.`,
passos: r`1. **Escreva a reação:**

$$\ce{CH3COOH + HOCH2CH2CH(CH3)2 <=>[H+] CH3COOCH2CH2CH(CH3)2 + H2O}$$

2. **Mecanismo:** (i) protonação da C=O; (ii) ataque do OH do álcool; (iii) transferência de próton; (iv) saída de $\ce{H2O}$; (v) desprotonação. **Não há carbocátion** no caminho normal.
3. **Álcool terciário.** O OH de um álcool 3º está cercado por três grupos, e o ataque à C=O é lento. Em ácido a quente, ele perde água, forma carbocátion e **elimina**, dando alceno (2-metilpropeno). O rendimento **cai**.
4. Logo, (e) é falsa, e a justificativa dela (um carbocátion "favorecido") descreve justamente o problema.`,
porque: { a: r`Verdadeira. Ácido acético e álcool isoamílico.`, b: r`Verdadeira. É o papel do catalisador ácido.`, c: r`Verdadeira. Princípio de Le Châtelier.`, d: r`Também é **falsa** do ponto de vista químico. Veja a ressalva.`, e: r`**Gabarito oficial.** Álcoois terciários rendem mal na esterificação de Fischer.` },
ressalva: r`A alternativa **(d) também está incorreta**. Na esterificação de Fischer, a água leva o OH **do ácido**, e o oxigênio do álcool permanece no éster. Isso foi demonstrado com álcool marcado com ^18^O. A questão tem, portanto, duas afirmações falsas. O gabarito que temos aponta só (e). Se você marcou (d) por esse motivo, seu raciocínio está certo.`,
guarde: r`Na Fischer, o **O do álcool fica no éster**. Para ésteres de álcool terciário, use cloreto de acila ou anidrido com base.` });

Q("2026/2", 13, "3.4", "Extração ácido-base", "extracao-acido-base", {
enunciado: r`Uma mistura sólida contendo naftaleno, ácido benzoico e anilina foi submetida a um procedimento de separação por extração líquido-líquido. A mistura foi dissolvida em um solvente orgânico (diclorometano) imiscível em água.

Em seguida, a fase orgânica foi submetida a extrações sucessivas com soluções aquosas de ácido clorídrico (HCl) a 1 mol·L^-1^ e hidróxido de sódio (NaOH) a 1 mol·L^-1^.

Com base nos princípios de forças intermoleculares, equilíbrio ácido-base e solubilidade, assinale a alternativa INCORRETA:`,
alt: { a: "O naftaleno é um hidrocarboneto aromático apolar e, portanto, permanece retido na fase orgânica ao longo de todas as extrações com soluções aquosas.", b: "A adição de HCl aquoso à fase orgânica converte a anilina em um sal de amônio (cloreto de anilínio), fazendo com que ela seja solúvel na fase aquosa devido a interações íon-dipolo.", c: "O ácido benzoico apresenta menor acidez que o íon anilínio, o que impede a protonação do ácido benzoico em meio aquoso ácido.", d: "A recuperação do ácido benzoico, após sua extração com NaOH, pode ser realizada pela adição de um ácido forte, provocando a precipitação do composto em sua forma neutra.", e: "Na etapa em que o ácido benzoico é separado, o grupo carboxila interage com a molécula de água por meio de ligações de hidrogênio, enquanto o anel benzênico interage através de forças de dispersão de London." }, correta: "c",
curta: "O ácido benzoico (pKa 4,2) é mais ácido que o anilínio (4,6), e não menos.",
pede: r`Achar a afirmação **falsa** sobre uma extração clássica de três componentes.`,
passos: r`1. **Siga cada composto:**

| Composto | + HCl aquoso | + NaOH aquoso |
|---|---|---|
| naftaleno | orgânica | orgânica |
| anilina | $\ce{C6H5NH3+}$, **aquosa** | – |
| ácido benzoico | neutro, orgânica | $\ce{C6H5COO-}$, **aquosa** |

2. **Compare as acidezes.** Ácido benzoico: p*K*~a~ 4,2. Íon anilínio: p*K*~a~ 4,6. O benzoico é o **mais** ácido, embora por pouco.
3. **Veja a lógica de (c).** Além do dado errado, a conclusão não decorre dele. O ácido benzoico não é protonado em HCl diluído porque a C=O dele é base fraquíssima, não por causa da acidez do anilínio.
4. Portanto, (c) é a incorreta.`,
porque: { a: r`Verdadeira. Sem grupo ácido ou básico, nunca vira íon.`, b: r`Verdadeira. Sal iônico, solúvel em água.`, c: r`**É a resposta**, por ser falsa.`, d: r`Verdadeira. $\ce{C6H5COO- + H+ -> C6H5COOH}$, pouco solúvel em água fria.`, e: r`Aceita como verdadeira. A rigor, nessa etapa a espécie na água é o benzoato, que também faz interações íon-dipolo.` },
guarde: r`HCl tira **aminas**; NaOH tira **ácidos e fenóis**; $\ce{NaHCO3}$ tira só **ácidos carboxílicos**. O que não reage fica na fase orgânica.` });

Q("2026/2", 20, "3.3", "Características da SN1", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Sobre a cinética e a termodinâmica da reação (S~N~1), assinale a alternativa INCORRETA:`,
alt: { a: "A velocidade da reação depende apenas da concentração do eletrófilo, não mudando se aumentarmos a quantidade de nucleófilo.", b: "A formação do carbocátion é a etapa mais lenta (etapa determinante), possuindo a maior energia de ativação do processo.", c: "Os solventes polares próticos aumentam a velocidade da reação porque estabilizam apenas o produto final, sem interferir na energia do estado de transição.", d: "Carbocátions mais substituídos (como os terciários) reagem mais rápido devido à estabilização por efeito indutivo e hiperconjugação.", e: "A reação pode não gerar uma mistura perfeitamente igual de enantiômeros (racêmica) se o grupo de saída ainda estiver fisicamente próximo ao carbocátion, bloqueando um dos lados." }, correta: "c",
curta: "Velocidade depende do estado de transição. Estabilizar só o produto não acelera nada.",
pede: r`Achar a afirmação **falsa** sobre S~N~1.`,
passos: r`1. **Monte o perfil de energia.** Etapa 1, lenta: $\ce{R-X -> R+ + X-}$. Etapa 2, rápida: o nucleófilo captura o $\ce{R+}$.
2. **Lei de velocidade:** *v* = *k*[RX]. Confirma (a) e (b).
3. **Efeito do solvente.** No estado de transição da etapa 1, as cargas estão se separando: $\ce{R^{δ+}\bond{...}X^{δ-}}$. Água e álcoois solvatam essas cargas e **abaixam a energia do estado de transição**. É isso que acelera.
4. **Aponte a contradição em (c).** Ela diz que o solvente aumenta a velocidade **sem** mexer no estado de transição. Velocidade depende de ΔG^‡^, a diferença entre reagente e estado de transição. Estabilizar só o produto mudaria o equilíbrio, não a velocidade.`,
porque: { a: r`Verdadeira. Ordem zero no nucleófilo.`, b: r`Verdadeira. É a etapa com quebra de ligação.`, c: r`**É a resposta**, por ser falsa.`, d: r`Verdadeira na ideia: substratos que formam cátions mais estáveis reagem mais rápido.`, e: r`Verdadeira. O par iônico íntimo protege um lado, e costuma sobrar um pequeno excesso de inversão.` },
guarde: r`**Cinética** olha o estado de transição; **termodinâmica** olha reagentes e produtos. Desconfie de alternativas que misturam os dois.` });

Q("2026/2", 24, "3.3", "Características da SN2", "haletos-organicos-substituicao-e-eliminacao", {
enunciado: r`Sobre a cinética e a termodinâmica da reação (S~N~2), assinale a alternativa INCORRETA:`,
alt: { a: "A velocidade da reação depende tanto da concentração do eletrófilo (substrato) quanto da concentração do nucleófilo, seguindo uma cinética de segunda ordem.", b: "A reação ocorre em uma única etapa elementar concertada, o que significa que o gráfico de energia livre apresenta um estado de transição e nenhum intermediário.", c: "O aumento do impedimento estérico no carbono alfa ao carbono que sofre substituição diminui a velocidade da reação, pois eleva a energia de ativação necessária para o nucleófilo se aproximar.", d: "Solventes polares próticos são ideais para acelerar essa reação, pois aumentam a nucleofilicidade de ânions pequenos através de uma forte solvatação por ligações de hidrogênio.", e: "Ocorre a inversão de configuração absoluta (inversão de Walden) em um carbono quiral que sofre a reação porque o nucleófilo ataca pelo lado oposto ao grupo de saída." }, correta: "d",
curta: "Solvente prótico prende o ânion em ligações de hidrogênio e diminui a nucleofilicidade.",
pede: r`Achar a afirmação **falsa** sobre S~N~2. É o par da questão 20 da mesma prova.`,
passos: r`1. **Lei e perfil.** *v* = *k*[RX][Nu]; uma etapa, um estado de transição, sem intermediário. Confirma (a) e (b).
2. **Volume.** Mais grupos perto do carbono atacado, maior energia de ativação. Confirma (c).
3. **Estereoquímica.** Ataque pelas costas, inversão de Walden. Confirma (e).
4. **Solvente.** Em água ou metanol, ânions pequenos ($\ce{F-}$, $\ce{Cl-}$, $\ce{HO-}$) ficam cercados por ligações de hidrogênio. Para reagir, precisam se livrar dessa camada, o que custa energia: a nucleofilicidade **diminui**.
5. **O que acelera:** solventes polares **apróticos** (DMSO, DMF, acetona). Eles solvatam o cátion e deixam o ânion "nu". O ganho pode passar de 10^4^ vezes.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`Verdadeira. É por isso que 1-bromo-2-metilpropano é mais lento que 1-bromobutano.`, d: r`**É a resposta**, por ser falsa. Troca prótico por aprótico e inverte o efeito da solvatação.`, e: r`Verdadeira.` },
guarde: r`S~N~**1**: polar **prótico**. S~N~**2**: polar **aprótico**.` });

Q("2026/2", 34, "3.3", "Alquilação de Friedel-Crafts", "compostos-aromaticos", {
enunciado: r`A alquilação de Friedel-Crafts do benzeno com 1-clorobutano, catalisada por $\ce{AlCl3}$, resulta majoritariamente na formação de *sec*-butilbenzeno em vez de *n*-butilbenzeno. No entanto, a reação apresenta limitações práticas de rendimento devido à reatividade do produto formado.

Considerando os aspectos mecanísticos e cinéticos desse processo, assinale a alternativa CORRETA:`,
alt: { a: "O *sec*-butilbenzeno é o produto majoritário porque o carbocátion primário é termodinamicamente mais estável do que o carbocátion secundário.", b: "A reação cessa espontaneamente após a primeira alquilação porque o grupo *sec*-butila desativa o anel aromático por efeito indutivo retirador de elétrons.", c: "O rearranjo do carbocátion primário para secundário pode ser evitado realizando-se a reação em temperaturas elevadas, o que favorece o controle cinético do processo.", d: "O rendimento em *sec*-butilbenzeno é limitado pela polialquilação, uma vez que o produto é mais nucleofílico que o benzeno de partida.", e: "A rota ideal para a síntese exclusiva de *sec*-butilbenzeno envolve a acilação de Friedel-Crafts com cloreto de butanoíla seguida pela redução de Clemmensen." }, correta: "d",
curta: "O grupo alquila ativa o anel, e o produto reage mais rápido que o benzeno.",
pede: r`Explicar as duas limitações da alquilação: **rearranjo** e **polialquilação**.`,
passos: r`1. **Formação do eletrófilo.** $\ce{CH3CH2CH2CH2Cl + AlCl3}$ dá um complexo com caráter de carbocátion primário.
2. **Rearranjo.** Uma migração 1,2 de hidreto leva ao cátion *sec*-butila, mais estável. Daí o *sec*-butilbenzeno.
3. **Substituição.** O benzeno ataca o cátion e perde H^+^.
4. **Polialquilação.** O *sec*-butila é **doador** de elétrons. O anel do produto fica mais rico que o do benzeno e reage mais rápido com outro cátion. Formam-se di e trialquilbenzenos, e o rendimento do monoalquilado cai.
5. **Como contornar.** Use grande excesso de benzeno.`,
porque: { a: r`Inverte a estabilidade: o **secundário** é mais estável.`, b: r`Alquila **ativa** o anel. A reação não para sozinha.`, c: r`Calor **favorece** o rearranjo. Temperatura baixa ajuda a limitá-lo.`, d: r`**Correta.**`, e: r`Cloreto de butanoíla + Clemmensen dá ***n*-butilbenzeno**, a cadeia linear. É a rota ideal para o outro isômero.` },
guarde: r`Alquilação: rearranja e polialquila. Acilação: não rearranja e para na primeira, porque a C=O **desativa** o anel.` });

Q("2026/2", 39, "3.3", "Sais de arenodiazônio", "compostos-aromaticos", {
enunciado: r`Os sais de arenodiazônio ($\ce{ArN2+}$) são intermediários fundamentais na síntese orgânica para a funcionalização de anéis aromáticos. No entanto, a estabilidade desses sais e o sucesso de suas reações dependem criticamente da estrutura do reagente de partida e das condições do meio.

Sobre a química dos sais de diazônio, assinale a alternativa CORRETA:`,
alt: { a: "Os sais de diazônio formados a partir de aminas alifáticas primárias são altamente estáveis em solução aquosa devido ao efeito indutivo doador dos grupos alquila.", b: "O acoplamento azo com fenóis ocorre de forma mais eficiente em meio fortemente ácido, pois o pH baixo aumenta a nucleofilicidade do anel aromático do fenol.", c: "A reação de aminas aromáticas primárias com ácido nitroso ($\\ce{HNO2}$) em meio ácido e a baixa temperatura produz sais de arenodiazônio estáveis.", d: "As aminas secundárias reagem com ácido nitroso nas mesmas condições para gerar sais de diazônio idênticos aos obtidos a partir de aminas primárias.", e: "O grupo diazônio ($\\ce{-N2+}$) atua como um forte grupo doador de elétrons por ressonância, ativando o anel aromático para reações de substituição eletrofílica." }, correta: "c",
curta: "Amina aromática primária, HNO2 e 0 a 5 °C: é a receita do sal de arenodiazônio.",
pede: r`Saber quem forma sal de diazônio, em que condições e como esse grupo se comporta.`,
passos: r`1. **Preparação.** $\ce{NaNO2}$ + HCl geram $\ce{HNO2}$ na hora, que forma $\ce{NO+}$, o eletrófilo. A amina primária ataca, perde água e dá $\ce{ArN2+}$:

$$\ce{ArNH2 + NaNO2 + 2HCl ->[0-5^\circ C] ArN2+ Cl- + NaCl + 2H2O}$$

2. **Por que o aromático é estável?** O $\ce{N2+}$ é estabilizado por ressonância com o anel, e perder $\ce{N2}$ formaria o cátion fenila, muito instável. A frio, o sal resiste o bastante para ser usado.
3. **E o alifático?** Perde $\ce{N2}$ assim que se forma, dando carbocátion e uma mistura de álcoois, alcenos e haletos.
4. **Uso.** Sandmeyer (Cl, Br, CN), $\ce{H2O}$ (fenol), KI, $\ce{H3PO2}$ (H) e acoplamento azo.`,
porque: { a: r`Falsa. Os alifáticos são instáveis mesmo a 0 °C.`, b: r`Falsa. O acoplamento com fenóis usa pH 8 a 10. Em meio básico existe **fenóxido**, muito mais nucleofílico.`, c: r`**Correta.**`, d: r`Falsa. Aminas secundárias dão ***N*-nitrosaminas**, $\ce{R2N-NO}$.`, e: r`Falsa. O $\ce{-N2+}$ é um dos mais fortes **retiradores** de elétrons que existem.` },
ressalva: r`"Estáveis" aqui significa estáveis **em solução fria**. Secos, muitos sais de arenodiazônio, sobretudo cloretos, podem explodir, e por isso são usados logo, sem isolamento.`,
guarde: r`$\ce{HNO2}$ + amina 1ª aromática: **diazônio**. 1ª alifática: $\ce{N2}$ + mistura. 2ª: **nitrosamina**.` });

Q("2026/2", 44, "3.2", "Análise conformacional do cicloexano", "cicloalcanos-e-cicloexano", {
enunciado: r`A análise conformacional do ciclohexano e de seus derivados substituídos é fundamental para compreender a estabilidade termodinâmica e a reatividade de compostos cíclicos. O equilíbrio entre as conformações de cadeira é dinâmico e influenciado diretamente pelo volume e pela natureza dos substituintes ligados ao anel. Sobre a análise conformacional do ciclohexano e de seus derivados, assinale a alternativa INCORRETA:`,
alt: { a: "A conformação de cadeira é a mais estável do ciclohexano porque todos os ângulos de ligação C–C–C estão próximos de 109,5° e todas as ligações C–H vizinhas encontram-se perfeitamente alternadas.", b: "No processo de inversão do anel (*ring-flip*), todas as ligações que ocupavam posições axiais passam a ocupar posições equatoriais, sem que ocorra a quebra de ligações covalentes.", c: "O grupo *terc*-butila é considerado um grupo de ancoragem porque seu grande volume estérico desloca o equilíbrio conformacional quase que totalmente para a forma equatorial.", d: "Na inversão do anel de uma conformação cadeira para outra conformação cadeira, a molécula do cicloexano passa obrigatoriamente por intermediários de maior energia, como as conformações de meia-cadeira e barco.", e: "A conformação com o grupo metila na posição axial é a mais estável no metilciclohexano, pois essa orientação minimiza as interações estéricas do tipo 1,3-diaxial com os hidrogênios do anel." }, correta: "e",
curta: "A metila prefere o equatorial. É na posição axial que surgem as interações 1,3-diaxiais.",
pede: r`Achar a afirmação **falsa** sobre conformações do cicloexano.`,
passos: r`1. **Visualize a metila axial.** Ela aponta na vertical, paralela aos dois H axiais do mesmo lado, nos carbonos 3 e 5. Cada contato custa cerca de 3,8 kJ/mol, como uma interação gauche.
2. **Some.** Dois contatos: 7,3 a 7,6 kJ/mol de desvantagem para a forma axial.
3. **Converta em população.** *K* = exp(7300/(8,314 × 298)) ≈ 19, ou seja, cerca de **95% equatorial** e 5% axial a 25 °C.
4. **Aponte o erro.** (e) diz que a axial é a mais estável e que ela **minimiza** as interações 1,3-diaxiais. É o contrário nas duas partes.`,
porque: { a: r`Verdadeira. Sem tensão angular nem torcional relevante (os ângulos reais são de cerca de 111°).`, b: r`Verdadeira. É só rotação em torno de ligações σ.`, c: r`Verdadeira. Valor A acima de 20 kJ/mol: mais de 99,9% equatorial.`, d: r`Aceita como verdadeira. Com rigor, a meia-cadeira é **estado de transição**, e o intermediário é o bote torcido.`, e: r`**É a resposta**, por ser falsa.` },
guarde: r`**Axial** sofre 1,3-diaxial; **equatorial** não sofre. Um $\ce{CH3}$ axial custa 7,3 kJ/mol, o que dá 95:5.` });

/* ordem de apresentação: por tópico, depois por prova */
ACERVO.questoes.sort((a, b) => a.area - b.area || a.topico.localeCompare(b.topico) || a.prova.localeCompare(b.prova) || a.n - b.n);
})();
