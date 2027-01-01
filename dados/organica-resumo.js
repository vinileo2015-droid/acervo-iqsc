/* Resumos de Química Orgânica. Texto em markdown simples; fórmulas em $\ce{...}$ (KaTeX + mhchem). */
ACERVO.resumos["3.1"] = String.raw`
:::foco O que a banca já cobrou aqui
Contar pares livres, ligações σ e π e hibridização em estruturas desenhadas (2025/1, questões 8 e 15). Reconhecer deslocalização e aromaticidade (2024/1, questão 4; 2025/1, questão 45). Estabilidade de carbocátions (2021/1, questão 39; 2022/1, questão 4). Propriedades dos orbitais sp^3^ (2022/1, questão 11).
:::

:::ideias As quatro ideias que mais rendem
- **Domínios dão a hibridização** 4, 3 ou 2 domínios: sp^3^, sp^2^ ou sp.
- **Dupla = 1 σ + 1 π** Tripla = 1 σ + 2 π. A π é a parte que reage.
- **4n + 2 elétrons π** Anel plano, conjugado, com 2, 6 ou 10: aromático.
- **Carga espalhada é carga estável** Vale para cátions, ânions e radicais.
:::


## Hibridização

O carbono tem configuração 1s^2^ 2s^2^ 2p^2^. Para explicar quatro ligações equivalentes no metano, a teoria da ligação de valência combina matematicamente o orbital 2s com orbitais 2p. O número de orbitais híbridos é sempre igual ao número de orbitais atômicos combinados, e **cada orbital, híbrido ou não, comporta no máximo 2 elétrons**.

| Hibridização | Mistura | Geometria e ângulo | p puros que sobram | Caráter s | Exemplo |
|---|---|---|---|---|---|
| sp^3^ | 1 s + 3 p | tetraédrica, 109,5° | 0 | 25% | $\ce{CH4}$ |
| sp^2^ | 1 s + 2 p | trigonal plana, 120° | 1 | 33% | $\ce{CH2=CH2}$ |
| sp | 1 s + 1 p | linear, 180° | 2 | 50% | $\ce{HC#CH}$ |

### Como achar a hibridização em segundos

Conte os **domínios** ao redor do átomo: átomos ligados (ligação dupla ou tripla conta uma vez só) mais pares livres.

- 4 domínios: sp^3^
- 3 domínios: sp^2^
- 2 domínios: sp

:::aviso Exceção que cai em prova
Um átomo com par livre vizinho a uma ligação π ou a um anel aromático (N de amida, N da anilina, O do fenol, N do pirrol) fica próximo de sp^2^, porque o par livre ocupa um orbital p para se deslocalizar. Pela contagem simples ele pareceria sp^3^. Leia o enunciado e veja qual das duas descrições as alternativas permitem.
:::

[[interativo:orbitais]]

### Efeito do caráter s

Elétrons em orbital s ficam, em média, mais perto do núcleo. Quanto maior o caráter s do carbono:

- **mais curta e mais forte** é a ligação. C–H mede cerca de 109 pm (sp^3^), 108 pm (sp^2^) e 106 pm (sp);
- **mais eletronegativo** é o carbono, e por isso o H ligado a carbono sp é o mais ácido: p*K*~a~ próximo de 25 no etino, 44 no eteno e 50 no etano.

## Ligações σ e π

- **σ**: sobreposição frontal, ao longo do eixo. Gira livremente. Toda ligação simples é σ.
- **π**: sobreposição lateral de orbitais p paralelos, com densidade acima e abaixo do plano. Não gira sem se romper, e é isso que permite isomeria *cis/trans*.
- Dupla = 1 σ + 1 π. Tripla = 1 σ + 2 π.

| Ligação | Comprimento | Energia aproximada |
|---|---|---|
| C–C | 154 pm | 350 kJ/mol |
| C=C | 134 pm | 610 kJ/mol |
| C≡C | 120 pm | 835 kJ/mol |

A dupla não vale duas simples: a parte π contribui com cerca de 260 kJ/mol e é mais fraca que a σ. Por isso alcenos reagem por **adição**, trocando uma π por duas σ.

![Orbitais π e π* do eteno](img/organica/x-eteno.webp "Orbitais de fronteira do eteno, calculados (B3LYP/6-31G*). Vermelho e azul são fases opostas da função de onda, não cargas.")

### Contagem rápida numa estrutura em bastão

1. **Ligações σ entre átomos que não são H:** número de átomos pesados – 1 + número de anéis.
2. Some os O–H e N–H (e os C–H, se o enunciado pedir).
3. **Ligações π:** uma por dupla, duas por tripla.
4. **Pares livres:** halogênio 3, O neutro 2, N neutro 1, O^–^ 3.

Cumulenos, como $\ce{CH2=C=CH2}$ e $\ce{CO2}$, têm o carbono central sp, com duas ligações π em planos perpendiculares.

## Orbitais moleculares na molécula orgânica

Ordem usual de energia: σ < π < *n* (não ligante) < π* < σ*. O **HOMO** do nucleófilo cede elétrons ao **LUMO** do eletrófilo. Dois exemplos que explicam mecanismos inteiros:

- na S~N~2, o par do nucleófilo entra no σ* da ligação C–X, que aponta para trás do carbono: daí o ataque pelo lado oposto;
- na adição à carbonila, o par entra no π* da C=O, concentrado no carbono, com ângulo perto de 107°.

![LUMO do clorometano e do metanal](img/organica/x-lumo.webp "Os LUMOs mostram onde o nucleófilo consegue entrar: atrás do carbono no haleto, e no carbono da C=O no aldeído.")

## Ressonância e deslocalização

Estruturas de ressonância são desenhos diferentes de **uma única** molécula. Só elétrons mudam de lugar; átomos não se movem. A molécula real é o híbrido, mais estável que qualquer uma das estruturas isoladas.

![Formas de ressonância do cátion alila, do acetato e do fenóxido](img/organica/r-ressonancia.svg "No fenóxido, a carga negativa aparece no O e nos carbonos orto e para.")

Uma estrutura contribui mais quando tem octetos completos, poucas cargas separadas e carga negativa no átomo mais eletronegativo.

**Para haver deslocalização** é preciso uma sequência de orbitais p paralelos: dupla–simples–dupla (dieno conjugado), dupla ao lado de par livre, ou dupla ao lado de carga. No etóxido, $\ce{CH3CH2O^-}$, o oxigênio está ligado a carbono sp^3^: a carga fica localizada.

## Aromaticidade

Um composto é **aromático** quando cumpre os quatro critérios ao mesmo tempo:

1. cíclico;
2. plano;
3. totalmente conjugado (todo átomo do anel com orbital p);
4. com **4n + 2** elétrons π (2, 6, 10, 14...). Regra de Hückel.

Se cumpre 1, 2 e 3, mas tem **4n** elétrons π, é **antiaromático** e muito instável. Se falha em 1, 2 ou 3, é **não aromático**.

![Espécies aromáticas na primeira linha e sistemas com 4n elétrons π na segunda](img/organica/r-aromaticos.svg)

Como contar os elétrons π:

- cada C=C do anel: 2;
- carbocátion: 0. Carbânion: 2;
- heteroátomo que já participa de dupla no anel (piridina): o par livre está no plano e **não conta**;
- heteroátomo sem dupla (pirrol, furano, tiofeno): **um** par livre conta 2.

Consequências para a prova:

- **Ciclopentadieno é ácido** para um hidrocarboneto (p*K*~a~ 16), porque perder H^+^ gera um ânion aromático.
- **Cátion tropílio** é um carbocátion excepcionalmente estável, isolável como sal.
- **Piridina é base** (par livre fora do sistema π); **pirrol quase não é**, porque o par livre faz parte do sexteto.

:::aviso Ciclooctatetraeno
Ele tem 8 elétrons π e seria antiaromático **se fosse plano**. Na realidade dobra em forma de banheira, perde a conjugação e é não aromático. Provas costumam chamá-lo de antiaromático pela contagem 4n. Quando não houver a opção "não aromático", é essa a resposta esperada.
:::

## Estabilidade de intermediários

### Carbocátions (sp^2^, planos, 6 elétrons)

Metila < 1º < 2º ≈ alila 1º < 3º ≈ benzila < difenilmetila < tropílio.

**Os livros divergem no benzila primário:** o McMurry (seção 11.5) o põe no nível do **2º**, e o benzila 2º no nível do 3º. Outros o igualam ao 3º. Na prova, compare pelos extremos e veja qual alternativa sobra.

O que estabiliza: **ressonância**, **hiperconjugação** (ligações C–H e C–C vizinhas doam para o orbital p vazio) e grupos doadores. O que desestabiliza: grupos retiradores, como $\ce{CF3}$ e $\ce{NO2}$. Cátions vinila, fenila e metila praticamente não se formam em condições usuais.

Um carbocátion se **rearranja** por migração 1,2 de H ou alquila sempre que puder virar outro mais estável.

### Radicais

Mesma ordem dos carbocátions, com diferenças menores: metila < 1º < 2º < 3º < alila ≈ benzila.

### Carbânions

Ordem oposta: 3º < 2º < 1º < metila < vinila < alquinila. Ressonância com C=O, $\ce{NO2}$ ou $\ce{CN}$ estabiliza muito.

## Forças intermoleculares e propriedades físicas

- **Ponto de ebulição**, para massas parecidas: alcano < éter < aldeído e cetona < amina < álcool < ácido carboxílico (que forma dímeros).
- Mais ramificação: menor área de contato e menor ponto de ebulição.
- **Solubilidade em água**: grupos que fazem ligação de hidrogênio ajudam até 4 ou 5 carbonos. Sais (carboxilato, amônio) são muito mais solúveis que as formas neutras, e é isso que permite a extração ácido-base.

:::foco Onde aprofundar
Solomons, capítulos de estrutura, ressonância e compostos aromáticos. Clayden, *Organic Chemistry*, capítulos de estrutura das moléculas e deslocalização. Burrows, volume 2. Atkins e Jones, capítulo de forma e estrutura das moléculas. OpenStax, *Chemistry: Atoms First 2e*, capítulos de ligação química (gratuito).
:::
`;

ACERVO.resumos["3.2"] = String.raw`
:::foco O que a banca já cobrou aqui
Newman e perfil de energia do butano (2024/1, questão 8; 2021/1, questão 18). Cadeiras com grupos axiais e equatoriais (2022/1, questão 8; 2024/1, questão 13; 2026/2, questão 44). Enantiômeros, rotação específica e número de estereoisômeros (2022/1, questões 18 e 29; 2024/1, questões 29 e 39).
:::

:::ideias As quatro ideias que mais rendem
- **Anti vence em cadeia aberta** Gauche custa 3,8 kJ/mol; eclipsada, 15 ou mais.
- **Grupo grande quer equatorial** O *terc*-butila decide a cadeira sozinho.
- **Inverteu tudo, enantiômero** Inverteu só parte, diastereoisômero.
- **Centros iguais: 3, não 4** Um par de enantiômeros e uma forma meso.
:::


## Conformações de cadeia aberta

Conformações são arranjos que se interconvertem por **rotação de ligações σ**, sem quebrar nada. Não são isômeros separáveis em condições normais.

**Projeção de Newman:** olhe ao longo de uma ligação C–C. O carbono da frente é o ponto central; o de trás, o círculo.

- **Etano:** a eclipsada fica 12 kJ/mol acima da alternada (tensão torcional, cerca de 4 kJ/mol por par H/H eclipsado).
- **Butano:** além da torção, aparece a tensão estérica entre os grupos $\ce{CH3}$.

[[interativo:newman]]

| Ângulo | Conformação | Energia relativa | O que acontece |
|---|---|---|---|
| 0° e 360° | eclipsada sin | 19 kJ/mol ou mais | CH~3~ sobre CH~3~ |
| 60° e 300° | gauche | 3,8 kJ/mol | CH~3~ vizinhos, sem eclipse |
| 120° e 240° | eclipsada | 15 a 16 kJ/mol | CH~3~ sobre H |
| 180° | **anti** | 0 | CH~3~ em lados opostos, a mais estável |

Mínimos de energia são sempre alternadas; máximos são sempre eclipsadas.

## Cicloalcanos e cicloexano

A **tensão de anel** soma tensão angular, torcional e estérica. Por CH~2~, o ciclopropano é o mais tenso e o cicloexano é praticamente livre de tensão.

| Anel | Tensão total |
|---|---|
| ciclopropano | 115 kJ/mol |
| ciclobutano | 110 kJ/mol |
| ciclopentano | 26 kJ/mol |
| cicloexano | 0 |

### A cadeira

Na cadeira, os ângulos ficam perto de 109,5° e **todas** as ligações vizinhas estão alternadas. Cada carbono tem uma posição axial (vertical) e uma equatorial (para fora).

![Posições axiais e equatoriais, e o equilíbrio do metilcicloexano](img/organica/r-cadeira.svg)

![Cicloexano em cadeira visto de lado e de cima](img/organica/x-cadeira3d.webp)

**Inversão do anel:** ao passar de uma cadeira para a outra, todo axial vira equatorial e vice-versa. O que está "para cima" continua para cima. A barreira é de cerca de 45 kJ/mol, e a 25 °C o processo é muito rápido.

Ordem de energia: cadeira (0) < bote torcido (23) < bote (27) < meia-cadeira (45 kJ/mol). A meia-cadeira é estado de transição, não intermediário.

### Cicloexanos substituídos

Um grupo axial sofre **interações 1,3-diaxiais** com os dois H axiais do mesmo lado. Por isso o substituinte prefere o equatorial. A preferência é medida pelo **valor A**:

| Grupo | Valor A (kJ/mol) |
|---|---|
| F | 1 |
| Cl, Br | 2 |
| OH | 4 |
| CH~3~ | 7,3 |
| *i*-Pr | 9 |
| fenila | 12 |
| *t*-Bu | mais de 20 |

O *terc*-butila funciona como **âncora**: fixa a cadeira em que ele está equatorial.

Para dissubstituídos, a relação entre *cis/trans* e axial/equatorial é:

| Posições | *cis* | *trans* |
|---|---|---|
| 1,2 | a,e | e,e ou a,a |
| 1,3 | e,e ou a,a | a,e |
| 1,4 | a,e | e,e ou a,a |

**Receita:** desenhe as duas cadeiras, some os valores A dos grupos axiais em cada uma e escolha a menor soma.

[[interativo:cadeira]]

### Outros casos conformacionais

- **Glicose:** a β-D-glicopiranose tem todos os grupos volumosos equatoriais. É a aldo-hexose mais estável nessa forma.
- **Bifenilas com grupos em orto:** os anéis giram para fora do plano, porque os grupos orto colidem na forma plana. Se a rotação ficar bloqueada, aparecem enantiômeros separáveis (atropisômeros).

## Isomeria: o mapa

- **Constitucionais:** conectividade diferente.
- **Estereoisômeros:** mesma conectividade, arranjo espacial diferente.
  - **Enantiômeros:** imagens especulares não sobreponíveis.
  - **Diastereoisômeros:** todos os outros estereoisômeros, incluindo *cis/trans*.

## Quiralidade

Uma molécula é **quiral** quando não se sobrepõe à sua imagem no espelho. O caso mais comum é o carbono com **quatro grupos diferentes**. Plano de simetria ou centro de inversão tornam a molécula aquiral.

### R e S (Cahn-Ingold-Prelog)

1. Prioridade pelo **número atômico** do átomo ligado ao centro.
2. Empate: compare o conjunto de átomos seguintes, do maior para o menor. Ligação dupla conta como dois átomos.
3. Coloque o grupo de **menor prioridade para trás**.
4. Percorra 1, 2, 3: sentido horário é **R**, anti-horário é **S**.

Atalho: se o grupo 4 estiver na cunha cheia (para frente), leia normalmente e **inverta** o resultado.

### E e Z

Em cada carbono da dupla, ache o grupo de maior prioridade. Mesmo lado: **Z**. Lados opostos: **E**.

## Quantos estereoisômeros?

O máximo é **2^n^**, com n centros estereogênicos. O número cai quando os centros têm os mesmos grupos e existe forma **meso**: aquela que tem centros estereogênicos, mas é aquiral por ter plano de simetria interno.

![Ácido tartárico: par de enantiômeros e forma meso](img/organica/r-tartarico.svg "Dois centros com os mesmos grupos: 3 estereoisômeros, e não 4.")

- Dois centros com grupos **diferentes**: 4 estereoisômeros, em 2 pares de enantiômeros.
- Dois centros com grupos **iguais** (ácido tartárico, 2,3-dibromobutano, 2,3-butanodiol): **3**, sendo um par de enantiômeros e uma forma meso.

## Atividade óptica

Enantiômeros têm as **mesmas propriedades físicas** (fusão, ebulição, solubilidade em solvente aquiral), exceto o sentido em que desviam a luz plano-polarizada: mesmo valor, sinais opostos.

$$[\alpha]_\lambda^T = \frac{\alpha_{obs}}{l\,c}\qquad l\ \text{em dm},\quad c\ \text{em g/mL}$$

- **Racemato:** 50% de cada, rotação zero.
- **Excesso enantiomérico:** ee = |%R – %S|, igual a 100 × [α]~obs~/[α]~puro~.
- **R/S não prevê (+)/(–).** São informações independentes. D/L também não prevê o sinal.

### Resolução de racematos

Como enantiômeros têm propriedades físicas iguais, destilação e cristalização comuns não os separam. A saída é criar **diastereoisômeros**, que têm propriedades diferentes:

1. reagir o racemato com um composto **enantiopuro** (um ácido racêmico com uma amina quiral pura, por exemplo);
2. separar os sais diastereoisoméricos por cristalização;
3. desfazer o sal e recuperar cada enantiômero.

Alternativas: cromatografia com fase estacionária quiral e resolução enzimática.

## Estereoquímica das reações

| Reação | Resultado |
|---|---|
| S~N~2 | inversão no carbono atacado |
| S~N~1 | racemização, quase sempre com leve excesso de inversão |
| E2 | H e grupo de saída **antiperiplanares**; no cicloexano, ambos axiais |
| Br~2~ em alceno | adição *anti* |
| Hidroboração, OsO~4~, H~2~/Pd | adição *sin* |
| Abertura de epóxido | inversão no carbono atacado |

:::aviso Inversão nem sempre troca R por S
A S~N~2 inverte a **geometria**. O rótulo só troca se o grupo que entra ocupar a mesma posição de prioridade que o grupo que sai. Confira as prioridades do produto antes de responder.
:::

:::foco Onde aprofundar
Solomons, capítulos de análise conformacional e de estereoquímica. Clayden, capítulos de estereoquímica e de análise conformacional. Burrows, volume 2, capítulo de isomeria e estereoquímica.
:::
`;

ACERVO.resumos["3.3"] = String.raw`
:::foco O que a banca já cobrou aqui
É o tópico mais pesado da área. Aparecem em quase toda prova: S~N~1 e S~N~2, condensação aldólica, reatividade de derivados de ácido, substituição eletrofílica aromática e escolha de redutores. Epóxidos, cetais, Grignard, sais de diazônio e esterificação de Fischer também já caíram.
:::

:::ideias As quatro perguntas que resolvem quase tudo
- **Quem é o nucleófilo?** Procure ânion, par livre ou ligação π.
- **Quem é o eletrófilo?** Procure C ligado a halogênio, C=O ou carbocátion.
- **Quem é o grupo de saída?** Quanto mais fraca a base, melhor ele sai.
- **O meio é ácido ou básico?** Isso muda a ordem das etapas e a regioquímica.
:::


## Como ler um mecanismo

- Setas curvas vão **do par de elétrons para onde ele chega**.
- **Nucleófilo**: rico em elétrons (ânion, par livre, ligação π). **Eletrófilo**: pobre em elétrons (carbono ligado a átomo eletronegativo, C=O, carbocátion).
- Bom **grupo de saída** = base fraca: $\ce{I- > Br- > Cl- >> F-}$; tosilato e água são ótimos; $\ce{HO-}$, $\ce{RO-}$ e $\ce{NH2-}$ são péssimos.

## Alcanos: reações radicalares

Só têm ligações σ C–C e C–H, pouco polares. Reagem por **radicais**, com luz ou calor.

$$\ce{CH4 + Cl2 ->[h\nu] CH3Cl + HCl}$$

1. **Iniciação:** $\ce{Cl2 -> 2 Cl^.}$
2. **Propagação:** $\ce{Cl^. + RH -> HCl + R^.}$ e $\ce{R^. + Cl2 -> RCl + Cl^.}$
3. **Terminação:** dois radicais se combinam.

O **cloro** é rápido e pouco seletivo (reatividade por H: 1º 1, 2º 3,9, 3º 5,2). O **bromo** é lento e muito seletivo (1, 82, 1600): substitui o H mais substituído. Com **NBS** e luz, bromina posição alílica ou benzílica.

## Alcenos: adição eletrofílica

**Estabilidade:** quanto mais substituída a dupla, mais estável. *Trans* é mais estável que *cis*, e a conjugação estabiliza. O **calor de hidrogenação** mede isso ao contrário: o alceno **menos** estável libera **mais** calor.

![Seis reações do 1-metilcicloexeno](img/organica/r-alcenos.svg "Produtos quirais se formam como racematos; está desenhado um enantiômero.")

| Reagente | Produto | Regioquímica | Estereoquímica |
|---|---|---|---|
| HX | haleto | Markovnikov | mistura, via carbocátion (pode rearranjar) |
| HBr + ROOR | brometo | anti-Markovnikov | via radical; só funciona com HBr |
| $\ce{H2O}$, $\ce{H+}$ | álcool | Markovnikov | via carbocátion |
| 1. $\ce{Hg(OAc)2}$, $\ce{H2O}$ 2. $\ce{NaBH4}$ | álcool | Markovnikov | sem rearranjo |
| 1. $\ce{BH3}$ 2. $\ce{H2O2}$, $\ce{HO-}$ | álcool | anti-Markovnikov | *sin* |
| $\ce{X2}$ em $\ce{CCl4}$ | di-haleto vicinal | – | *anti*, via íon halônio |
| $\ce{X2}$ em $\ce{H2O}$ | haloidrina | OH no C mais substituído | *anti* |
| $\ce{OsO4}$ ou $\ce{KMnO4}$ frio | diol | – | *sin* |
| mCPBA | epóxido | – | *sin* |
| 1. $\ce{O3}$ 2. Zn ou $\ce{Me2S}$ | aldeídos e cetonas | quebra a C=C | – |
| $\ce{H2}$, Pd/C | alcano | – | *sin* |

**Por que Markovnikov?** O próton entra de modo a formar o carbocátion mais estável. Na halogenação em água, o íon halônio é aberto pela água no carbono que suporta melhor a carga parcial positiva: o mais substituído.

![Mecanismo da adição de HBr ao 2-metilpropeno](img/organica/m-hbr.svg "Azul: nucleófilo. Laranja: centro eletrofílico. Verde: grupo de saída. As setas acompanham os elétrons. As cores valem para todos os mecanismos.")

**Hidrogenação seletiva:** com 1 equivalente de $\ce{H2}$, a dupla menos substituída e menos impedida reage primeiro.

### Dienos conjugados

Com HX, o cátion alílico dá mistura de adição **1,2** (cinética, baixa temperatura) e **1,4** (termodinâmica, temperatura maior). Com um alceno pobre em elétrons, fazem **Diels-Alder**: [4 + 2], concertada, *sin*, com o dieno em conformação s-*cis*.

## Alcinos

![Cinco reações típicas de alcinos](img/organica/r-alcinos.svg)

- **Lindlar** dá o alceno *cis*; **Na em amônia líquida** dá o *trans*.
- Hidratação com $\ce{Hg^2+}$: o enol formado tautomeriza a **metilcetona**. Hidroboração com borano volumoso: **aldeído**.
- O H terminal (p*K*~a~ 25) é removido por $\ce{NaNH2}$. O acetileto faz S~N~2 em haletos **primários** e cria ligação C–C.

## Haletos orgânicos: substituição e eliminação

### S~N~2

- Uma etapa, sem intermediário. Velocidade = *k*[RX][Nu].
- Ataque pelo lado oposto: **inversão**.
- Substrato: metila > 1º > 2º >> 3º (não ocorre). Alílico e benzílico são rápidos. Ramificação no carbono β também atrapalha.
- Nucleófilo forte e **solvente polar aprótico** (DMSO, DMF, acetona, acetonitrila), que solvata o cátion e deixa o ânion livre.

![Mecanismo da SN2 com estado de transição](img/organica/m-sn2.svg)

![Inversão na SN2 do (R)-2-bromobutano com cianeto](img/organica/r-sn2.svg)

### S~N~1

- Duas etapas. A lenta é a saída do grupo, formando o carbocátion. Velocidade = *k*[RX]; o nucleófilo **não** aparece.
- Substrato: difenilmetila > benzílico 2º ≈ 3º > benzílico 1º ≈ alílico 1º ≈ 2º >> 1º simples. A posição exata do benzílico muda de livro para livro.
- **Racemização**, geralmente com pequeno excesso de inversão por causa do par iônico.
- **Solvente polar prótico** (água, álcoois, ácido fórmico), que estabiliza o carbocátion, o ânion **e o estado de transição**.
- Pode haver rearranjo.

![Mecanismo da SN1 em quatro etapas](img/organica/m-sn1.svg)

### E2 e E1

- **E2:** base forte, uma etapa, H e X antiperiplanares. Velocidade = *k*[RX][base].
- **E1:** base fraca, mesmo carbocátion da S~N~1, favorecida por calor.
- **Zaitsev:** o alceno mais substituído é o principal. Base volumosa (*t*-BuO^–^) dá o **menos** substituído (Hofmann).

![Mecanismo concertado da E2](img/organica/m-e2.svg)

![Zaitsev com etóxido e Hofmann com terc-butóxido](img/organica/r-e2.svg)

### Como decidir

| Substrato | Nu forte, base fraca ($\ce{I-}$, $\ce{CN-}$, $\ce{RS-}$, $\ce{N3-}$) | Base forte ($\ce{HO-}$, $\ce{RO-}$) | Base volumosa | Nu e base fracos ($\ce{H2O}$, ROH) |
|---|---|---|---|---|
| metila | S~N~2 | S~N~2 | S~N~2 | quase não reage |
| 1º | S~N~2 | S~N~2 | E2 | quase não reage |
| 2º | S~N~2 | E2 (com S~N~2) | E2 | S~N~1/E1, lento |
| 3º | S~N~1 | E2 | E2 | S~N~1/E1 |

[[interativo:decide]]


## Organometálicos

$\ce{RX + Mg ->[Et2O] RMgX}$. O carbono ligado ao metal é **nucleófilo e base muito forte**. Por isso a reação exige meio seco: água, álcool, ácido, amina N–H e alcino terminal destroem o reagente de Grignard.

![Produtos do brometo de fenilmagnésio com cinco eletrófilos](img/organica/r-grignard.svg)

- **Éster ou cloreto de acila + 2 RMgX:** álcool 3º com dois grupos R iguais.
- **Organocuprato** ($\ce{R2CuLi}$): adição 1,4 a enonas e cetona a partir de cloreto de acila.

**Retrossíntese:** para fazer um álcool, corte uma ligação entre o C–OH e um de seus vizinhos. Um pedaço vira Grignard, o outro vira aldeído ou cetona.

## Álcoois e fenóis

![Transformações do 1-butanol](img/organica/r-alcoois.svg)

- **Oxidação:** 1º a aldeído com **PCC**, Swern ou Dess-Martin (sem água); 1º a ácido com Cr(VI) aquoso ou $\ce{KMnO4}$; 2º a cetona; **3º não oxida**.
- **Desidratação** ($\ce{H2SO4}$, calor): 3º > 2º > 1º. Dá o alceno mais substituído, com possível rearranjo.
- **Com HX:** 3º por S~N~1, 1º por S~N~2 (após protonação). $\ce{SOCl2}$ e $\ce{PBr3}$ evitam rearranjo. **TsCl** transforma OH em bom grupo de saída sem mexer na configuração.

## Éteres e epóxidos

- **Williamson:** alcóxido + haleto **primário** (S~N~2). Coloque a parte volumosa no alcóxido, não no haleto.
- Éteres são inertes. Só HI ou HBr concentrados e quentes os quebram.
- **Epóxidos** reagem porque o anel de três membros é tenso.

![Abertura de epóxido em meio ácido e em meio básico](img/organica/r-epoxido.svg)

Em **meio básico** manda o impedimento (S~N~2 no carbono menos substituído). Em **meio ácido**, o oxigênio protonado enfraquece mais a ligação com o carbono que suporta melhor a carga positiva, e o nucleófilo entra no mais substituído. Nos dois casos há inversão no carbono atacado.

## Tióis e sulfetos

- Tióis (RSH) são **mais ácidos** que álcoois (p*K*~a~ perto de 10,5 contra 16) e têm ponto de ebulição menor, porque quase não fazem ligação de hidrogênio.
- $\ce{RS-}$ é excelente nucleófilo: grande, polarizável e pouco solvatado.
- Oxidação branda: $\ce{2 RSH -> RS-SR}$ (ponte dissulfeto, a mesma da cisteína). Oxidação forte: ácido sulfônico, $\ce{RSO3H}$.
- Sulfeto oxida a **sulfóxido** e depois a **sulfona**. Com haleto de alquila forma sal de sulfônio, $\ce{R3S+}$.

## Compostos aromáticos

### Substituição eletrofílica aromática (S~E~Ar)

Dois passos: o anel ataca o eletrófilo e forma o **íon arênio** (complexo σ, etapa lenta); depois perde H^+^ e recupera a aromaticidade.

![Mecanismo da nitração do benzeno](img/organica/m-sear.svg)

| Reação | Reagentes | Eletrófilo |
|---|---|---|
| Halogenação | $\ce{Br2}$/$\ce{FeBr3}$ | Br^+^ (complexado) |
| Nitração | $\ce{HNO3}$/$\ce{H2SO4}$ | $\ce{NO2+}$ |
| Sulfonação | $\ce{SO3}$/$\ce{H2SO4}$, **reversível** | $\ce{SO3}$ ou $\ce{HSO3+}$ |
| Alquilação de Friedel-Crafts | RCl/$\ce{AlCl3}$ | R^+^ |
| Acilação de Friedel-Crafts | RCOCl/$\ce{AlCl3}$ | $\ce{RCO+}$ |

### Efeito dos substituintes

| Grupo | Velocidade | Orientação |
|---|---|---|
| $\ce{NH2}$, NHR, $\ce{NR2}$, OH, $\ce{O-}$ | ativa muito | orto/para |
| OR, NHCOR | ativa | orto/para |
| alquila, arila | ativa pouco | orto/para |
| F, Cl, Br, I | **desativa pouco** | **orto/para** |
| CHO, COR, COOH, COOR, CN, $\ce{SO3H}$ | desativa | meta |
| $\ce{NO2}$, $\ce{CF3}$, $\ce{CCl3}$, $\ce{NR3+}$ | desativa muito | meta |

[[interativo:anel]]

![Nitração do tolueno e do nitrobenzeno](img/organica/r-sea.svg)

**A lógica:** par livre no átomo ligado ao anel doa por ressonância e estabiliza o íon arênio no ataque orto e para. Grupo retirador desestabiliza justamente esses ataques, e sobra meta. **Halogênios** são o caso misto: retiram por indução (desativam) e doam por ressonância (orientam orto/para).

![Potencial eletrostático da anilina, do benzeno e do nitrobenzeno](img/organica/x-esp-aneis.webp "Potencial eletrostático calculado (B3LYP/6-31G*), na mesma escala de cor. Quanto mais vermelho o centro do anel, mais ele atrai eletrófilos.")

### Limites da Friedel-Crafts

![Alquilação com rearranjo e a alternativa por acilação](img/organica/r-fc.svg)

- Alquilação: o carbocátion **rearranja** e o produto, mais ativado que o benzeno, **polialquila**.
- Acilação: o cátion acílio não rearranja e o produto é desativado, então para na primeira. Depois, **Clemmensen** (Zn(Hg), HCl) ou **Wolff-Kishner** ($\ce{N2H4}$, $\ce{KOH}$, calor) reduz C=O a $\ce{CH2}$.
- Nenhuma das duas funciona em anéis fortemente desativados (nitrobenzeno) nem com $\ce{NH2}$ livre, que complexa o $\ce{AlCl3}$.

### Cadeia lateral e S~N~Ar

- $\ce{KMnO4}$ quente oxida alquilbenzeno a **ácido benzoico**, desde que haja H benzílico.
- **S~N~Ar** é outra reação: substituição **nucleofílica** aromática, por adição-eliminação. Exige grupo de saída (F é o melhor) e $\ce{NO2}$ em orto ou para.

### Sais de diazônio

![Preparação e reações dos sais de arenodiazônio](img/organica/r-diazonio.svg)

- Amina **aromática primária** + $\ce{HNO2}$ a 0–5 °C: sal de arenodiazônio, estável a frio.
- Amina **alifática primária**: o diazônio perde $\ce{N2}$ na hora e dá mistura de produtos.
- Amina **secundária**: *N*-nitrosamina.
- KI dá Ar–I; $\ce{HBF4}$ e calor dão Ar–F (Schiemann).
- **Acoplamento azo:** o diazônio é eletrófilo fraco e exige anel muito ativado. Com fenóis, pH 8 a 10 (forma fenóxido); com anilinas, pH 4 a 7.

## Aldeídos e cetonas

O carbono da C=O é eletrofílico. **Reatividade:** formaldeído > aldeído > cetona, por dois motivos: menos impedimento e menos grupos alquila doando elétrons. Grupos retiradores no carbono vizinho **aceleram**; conjugação com C=C ou anel **diminui** a reatividade.

![Adições nucleofílicas à propanona](img/organica/r-carbonila.svg)

- **Hemiacetal e cetal:** em meio ácido, reversível. Formação: excesso de álcool e remoção de água. Volta: água e ácido. Cetal é **estável em base** e serve de grupo protetor.
- **Mecanismo do cetal:** protona C=O, ROH ataca, perde H^+^ (hemiacetal), protona OH, sai $\ce{H2O}$ (íon oxocarbênio), ROH ataca, perde H^+^.
- **Imina** com amina 1ª; **enamina** com amina 2ª. Velocidade máxima em pH 4 a 5.
- **Wittig:** troca C=O por C=C em posição definida.
- **Baeyer-Villiger** (perácido): cetona a éster. **Cannizzaro:** aldeído sem H α em base forte dá álcool + carboxilato.

### Enolatos e condensação aldólica

O H α é ácido (p*K*~a~ perto de 20 em cetonas), porque o enolato é estabilizado por ressonância. Em base, o enolato ataca outra carbonila:

![Condensação aldólica cruzada do benzaldeído](img/organica/r-aldol.svg)

![Mecanismo da condensação aldólica em base](img/organica/m-aldol.svg)

1. Base retira H α e forma o enolato.
2. Enolato ataca a C=O do outro composto: **β-hidroxicarbonila** (aldol).
3. Com **calor** ou ácido, sai água: **carbonila α,β-insaturada**, conjugada.

**Aldólica cruzada limpa:** use um parceiro **sem H α** (benzaldeído, formaldeído), que só pode ser o eletrófilo. Com cetona metílica, o ataque sai do $\ce{CH3}$, menos impedido. A eliminação dá o alceno *E*.

- **Michael:** enolato estabilizado faz adição 1,4 a enona.
- **Claisen:** dois ésteres + alcóxido dão β-cetoéster.

## Ácidos carboxílicos e derivados

A reação geral é **adição-eliminação** (substituição nucleofílica acílica): o nucleófilo ataca a C=O, forma o intermediário tetraédrico e o grupo de saída é expulso.

![Mecanismo de adição-eliminação no cloreto de acila](img/organica/m-acila.svg)

![Ordem de reatividade dos derivados de ácido](img/organica/r-derivados.svg "Quanto melhor o grupo de saída e menor a doação por ressonância para a C=O, maior a reatividade.")

Grupos de saída: $\ce{Cl-}$ (ácido conjugado com p*K*~a~ –7) > $\ce{RCOO-}$ (5) > $\ce{RO-}$ (16) > $\ce{NH2-}$ (38). Só se converte um derivado **mais** reativo em outro **menos** reativo sem ativação.

### Esterificação de Fischer

![Esterificação de Fischer](img/organica/r-fischer.svg)

Mecanismo: (1) protona a C=O do ácido; (2) o álcool ataca; (3) transferência de próton; (4) sai $\ce{H2O}$; (5) perde H^+^.

- É **equilíbrio**: desloque com excesso de álcool ou retirando água.
- A água sai com o **OH do ácido**. O oxigênio do álcool **fica no éster** (comprovado com ^18^O).
- Álcool terciário rende mal: impedido e propenso a eliminar.

**Hidrólise básica (saponificação)** é irreversível, porque forma carboxilato.

### Redutores: quem reduz o quê

| Substrato | $\ce{NaBH4}$ | $\ce{LiAlH4}$ | $\ce{H2}$, Pd/C |
|---|---|---|---|
| aldeído, cetona | sim, álcool | sim, álcool | lento |
| éster, lactona | não (na prática) | sim, 2 álcoois | não |
| ácido carboxílico | não | sim, álcool 1º | não |
| amida | não | sim, **amina** | não |
| nitrila | não | sim, amina 1ª | sim |
| C=C isolada | não | **não** | **sim** |
| C=C conjugada a C=O | parcial | ataca a C=O | sim, sobra C=O |
| nitroareno | não | dá azocompostos | sim, anilina |

**DIBAL-H** a –78 °C leva éster ou nitrila a aldeído. $\ce{BH3}$ reduz ácido carboxílico com preferência sobre éster.

## Aminas

- **Basicidade:** alifáticas (p*K*~a~ do amônio perto de 10,6) > $\ce{NH3}$ (9,2) > piridina (5,2) ≈ anilina (4,6) >> amida (próximo de 0).
- Alquilação direta com RX dá mistura, porque a amina formada continua nucleofílica. Alternativas limpas: **Gabriel** (ftalimida) e **aminação redutiva**.

![Três maneiras de obter aminas](img/organica/r-aminas.svg)

- **Eliminação de Hofmann:** amônio quaternário + calor e base dão o alceno menos substituído.
- **Rearranjo de Hofmann:** amida 1ª + $\ce{Br2}$, $\ce{NaOH}$ dá amina com **um carbono a menos**.

:::foco Onde aprofundar
Solomons, volumes 1 e 2, um capítulo por função. Clayden, capítulos de adição à carbonila, substituição em carbono saturado, aromáticos e enolatos. Burrows, volume 2. Para treinar mecanismo, refaça cada esquema deste resumo à mão sem olhar.
:::
`;

ACERVO.resumos["3.4"] = String.raw`
:::foco O que a banca já cobrou aqui
Ordenar acidez de ácidos benzoicos e fenóis substituídos (2021/1, questão 13; 2025/1, questões 20 e 33). Ordenar basicidade de ânions (2025/1, questão 3). Calcular a constante de equilíbrio a partir de dois valores de p*K*~a~ (2022/1, questão 15). Extração ácido-base (2026/2, questão 13).
:::

:::ideias As quatro ideias que mais rendem
- **Olhe a base conjugada** Ácido forte é o que deixa um ânion estável.
- **O equilíbrio foge dos fortes** Ele vai para o lado do ácido de maior p*K*~a~.
- **Retirador fortalece o ácido** Doador enfraquece. Em orto e para, conte a ressonância.
- **Íon na água, neutro no orgânico** É toda a lógica da extração.
:::


## As ideias centrais

$$\ce{HA + B <=> A- + HB+}\qquad pK_a = -\log K_a$$

- Menor p*K*~a~: ácido mais forte.
- **Ácido forte tem base conjugada fraca**, e vice-versa. Para ordenar basicidades, ordene os p*K*~a~ dos ácidos conjugados: maior p*K*~a~ significa base mais forte.
- **O que decide a acidez é a estabilidade da base conjugada.** Desenhe o ânion e pergunte o que o estabiliza.

### O equilíbrio vai para o lado mais fraco

$$K = 10^{\,pK_a(\text{ácido formado})\;-\;pK_a(\text{ácido que reage})}$$

Exemplo: $\ce{HC#CH + NH2- <=> HC#C- + NH3}$. Reage o etino (25), forma-se a amônia (38). *K* = 10^38–25^ = 10^13^. Uma base só desprotona bem um ácido com p*K*~a~ **menor** que o do ácido conjugado dela.

[[interativo:pka]]


## Tabela de pKa para decorar

| Ácido | p*K*~a~ | Base conjugada |
|---|---|---|
| HCl | –7 | $\ce{Cl-}$ |
| $\ce{H3O+}$ | 0 (ou –1,7) | $\ce{H2O}$ |
| $\ce{CF3COOH}$ | 0,2 | $\ce{CF3COO-}$ |
| $\ce{ClCH2COOH}$ | 2,9 | $\ce{ClCH2COO-}$ |
| HCOOH | 3,8 | $\ce{HCOO-}$ |
| ácido benzoico | 4,2 | benzoato |
| anilínio, $\ce{PhNH3+}$ | 4,6 | anilina |
| $\ce{CH3COOH}$ | 4,8 | acetato |
| piridínio | 5,2 | piridina |
| $\ce{H2CO3}$ | 6,4 | $\ce{HCO3-}$ |
| 4-nitrofenol | 7,1 | 4-nitrofenóxido |
| $\ce{NH4+}$ | 9,2 | $\ce{NH3}$ |
| fenol | 10 | fenóxido |
| $\ce{RNH3+}$ | 10,6 | $\ce{RNH2}$ |
| tiol, RSH | 10,5 | $\ce{RS-}$ |
| β-dicarbonílico | 9 a 13 | enolato duplamente estabilizado |
| água | 15,7 (ou 14,0) | $\ce{HO-}$ |
| álcool | 16 a 18 | $\ce{RO-}$ |
| cetona, H α | 19 a 20 | enolato |
| éster, H α | 25 | enolato |
| $\ce{HC#CH}$ | 25 | $\ce{HC#C-}$ |
| $\ce{NH3}$ | 38 | $\ce{NH2-}$ |
| $\ce{CH2=CH2}$ | 44 | $\ce{CH2=CH-}$ |
| alcano | 50 | $\ce{R-}$ |

:::aviso Valores diferentes em livros diferentes
Água e $\ce{H3O+}$ aparecem como 15,7 e –1,7 ou como 14,0 e 0, conforme a convenção. Valores acima de 20 são estimativas: o etano aparece com 50 ou com 60 (McMurry). Use o p*K*~a~ que o enunciado der, mesmo que não seja o do seu livro.
:::

## Quatro fatores, na ordem em que você deve testar

### 1. Átomo que carrega a carga

- No **mesmo período**, a acidez cresce com a eletronegatividade: $\ce{CH4 < NH3 < H2O < HF}$.
- No **mesmo grupo**, cresce com o tamanho: HF < HCl < HBr < HI, e ROH < RSH.

### 2. Ressonância

Carga espalhada é carga estabilizada. É o que faz etanol (16) < fenol (10) < ácido acético (4,8). No acetato a carga se divide igualmente entre dois oxigênios; no fenóxido, entre o O e três carbonos, que são menos eletronegativos.

![Potencial eletrostático do etóxido, do fenóxido e do acetato](img/organica/x-esp-anions.webp "Potencial eletrostático calculado (B3LYP/6-31+G*), na mesma escala. O vermelho intenso do etóxido é a carga concentrada: por isso ele é a base mais forte dos três.")

### 3. Efeito indutivo

Grupos retiradores (halogênios, $\ce{NO2}$, CN, $\ce{NR3+}$) estabilizam o ânion através das ligações σ. O efeito **soma** com o número de grupos e **cai com a distância**.

| Ácido | p*K*~a~ |
|---|---|
| $\ce{CH3COOH}$ | 4,8 |
| $\ce{ClCH2COOH}$ | 2,9 |
| $\ce{Cl2CHCOOH}$ | 1,3 |
| $\ce{Cl3CCOOH}$ | 0,7 |

### 4. Orbital (caráter s)

sp (25) > sp^2^ (44) > sp^3^ (50). Par de elétrons em orbital com mais caráter s fica mais perto do núcleo.

Depois desses quatro, considere solvatação e ligação de hidrogênio intramolecular.

## Anéis aromáticos substituídos

### Fenóis

O p*K*~a~ do fenol é 10. Um $\ce{NO2}$ em **orto ou para** recebe a carga do fenóxido por **ressonância** (p*K*~a~ perto de 7). Em **meta** não há essa estrutura de ressonância, e só o efeito **indutivo** ajuda (8,3 a 8,4). Três grupos $\ce{NO2}$ (ácido pícrico) levam a 0,4. Grupos doadores, como $\ce{CH3}$ e $\ce{OCH3}$ em para, diminuem a acidez.

### Ácidos benzoicos

| Substituinte em para | p*K*~a~ |
|---|---|
| $\ce{NO2}$ | 3,4 |
| Cl | 4,0 |
| H | 4,2 |
| $\ce{CH3}$ | 4,4 |
| $\ce{OCH3}$ | 4,5 |
| $\ce{N(CH3)2}$ | 5,0 |

Retirador: mais ácido. Doador: menos ácido. Note que a carga do carboxilato **não** entra em ressonância com o anel. O efeito do substituinte chega enfraquecido, e as diferenças são menores que nos fenóis.

**Efeito orto:** quase todo grupo em orto aumenta a acidez do ácido benzoico, porque tira a carboxila do plano do anel. O ácido salicílico (3,0) ganha ainda uma ligação de hidrogênio que estabiliza o ânion.

## Bases orgânicas

A basicidade do N depende da **disponibilidade do par livre**.

- **Alquilaminas** são mais básicas que $\ce{NH3}$: alquila doa elétrons.
- Em fase gasosa: $\ce{NH3 < CH3NH2 < (CH3)2NH < (CH3)3N}$. Em água, a solvatação embaralha a ordem, e a secundária costuma ser a mais básica.
- **Anilina** é cerca de 10^6^ vezes mais fraca: o par livre se deslocaliza no anel.
- **Amidas** quase não são básicas no N. Protonam no O.
- **Piridina** (par em sp^2^) é menos básica que piperidina (sp^3^), e muito mais básica que pirrol, cujo par faz parte do sexteto aromático.
- **Guanidina** é base forte (p*K*~a~ do conjugado 13,6): cátion com três formas de ressonância equivalentes.

## Extração ácido-base

A regra: **forma iônica vai para a água, forma neutra fica no solvente orgânico.**

| Composto | Com HCl aquoso | Com $\ce{NaHCO3}$ | Com NaOH aquoso |
|---|---|---|---|
| amina | vira sal, **vai para a água** | neutra | neutra |
| ácido carboxílico | neutro | vira sal, **vai para a água** | vira sal, **vai para a água** |
| fenol | neutro | neutro, **fica** | vira sal, **vai para a água** |
| hidrocarboneto | fica | fica | fica |

Roteiro para amina + ácido carboxílico + fenol + composto neutro:

1. Lave a fase orgânica com **HCl**: sai a amina. Recupere com NaOH.
2. Lave com $\ce{NaHCO3}$: sai o ácido carboxílico (p*K*~a~ menor que 6,4). Recupere com HCl.
3. Lave com **NaOH**: sai o fenol. Recupere com HCl.
4. O neutro continua na fase orgânica. Seque e evapore.

## Henderson-Hasselbalch

$$pH = pK_a + \log\frac{[\ce{A-}]}{[\ce{HA}]}$$

- pH = p*K*~a~: metade protonada, metade desprotonada.
- Uma unidade acima do p*K*~a~: 91% na forma desprotonada. Duas unidades: 99%.

:::foco Onde aprofundar
Solomons, capítulo de ácidos e bases, e os trechos de acidez em fenóis, ácidos carboxílicos e aminas. Clayden, capítulo de acidez, basicidade e pKa. Atkins e Jones, capítulo de ácidos e bases. OpenStax, *Chemistry: Atoms First 2e*, capítulo de equilíbrios ácido-base.
:::
`;
