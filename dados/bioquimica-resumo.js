/* Resumos de Bioquímica. Texto em markdown simples; fórmulas em $...$ (KaTeX + mhchem). */
ACERVO.resumos["4.1"] = String.raw`
:::foco O que a banca já cobrou aqui
**Enovelamento e efeito hidrofóbico** em três provas (2021/1, questão 50; 2024/1, questão 44; 2025/1, questão 23). Definições dos níveis de estrutura (2024/1, questão 7; 2025/1, questão 31). Ligações que sustentam hélice α e folha β (2021/1, questão 22; 2022/1, questão 38). Ligação peptídica e ângulos (2022/1, questão 30).
:::

:::ideias As quatro ideias que mais rendem
- **Secundária: só cadeia principal** C=O com N–H. Cadeias laterais ficam fora.
- **Prolina e glicina quebram a hélice** Não valina.
- **O efeito hidrofóbico dirige o enovelamento** É entropia da água. ΔG < 0.
- **Motivos, globulares** Fibrosas repetem um só tipo de estrutura.
:::

## Aminoácidos

Carbono α com quatro grupos: $\ce{NH3+}$, $\ce{COO-}$, H e cadeia lateral **R**. São 20 os codificados. Todos são quirais, menos a **glicina** (R = H), e as proteínas usam a série **L** (que é *S*, exceto a cisteína, *R*).

| Grupo | Aminoácidos | Comentário |
|---|---|---|
| apolares alifáticos | Gly, Ala, Val, Leu, Ile, Met, **Pro** | Pro tem N no anel |
| aromáticos | Phe, **Tyr**, **Trp** | absorvem em **280 nm** |
| polares sem carga | Ser, Thr, **Cys**, Asn, Gln | Cys forma S–S |
| positivos (pH 7) | **Lys, Arg, His** | His tem p*K*~a~ 6,0 |
| negativos (pH 7) | **Asp, Glu** | p*K*~a~ perto de 4 |

**Essenciais** (o corpo não produz): His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val.

**Modificados depois da síntese:** hidroxiprolina (colágeno), fosfosserina, γ-carboxiglutamato.

## Carga e ponto isoelétrico

Em pH neutro, o aminoácido é um **zwitteríon**: $\ce{^+H3N-CHR-COO^-}$. Os grupos perdem H^+^ na ordem crescente de p*K*~a~: α-COOH (2), R ácido (4), His (6), α-$\ce{NH3+}$ (9), Lys (10,5), Arg (12,5).

**Ponto isoelétrico (pI):** pH de carga líquida zero.

- Sem R ionizável: pI = média dos dois p*K*~a~. Gly: (2,34 + 9,60)/2 = 5,97.
- R **ácido**: média dos dois p*K*~a~ **menores**. Glu: 3,22.
- R **básico**: média dos dois **maiores**. Lys: 9,74.

[[interativo:cargaph]]

pH **abaixo** do pI: carga **positiva**. Acima: negativa. No pI a solubilidade é **mínima**, e a proteína não migra no campo elétrico.

## Ligação peptídica

Condensação entre o α-COOH de um e o α-$\ce{NH2}$ do seguinte, com perda de água. É uma **amida**.

- **Caráter de dupla** por ressonância (40%): C–N de 1,33 Å, **plana e rígida**.
- Quase sempre ***trans*** (ω = 180°). A exceção é antes de prolina, com cerca de 6% *cis*.
- Giram só **φ** (N–Cα) e **ψ** (Cα–C). O gráfico de **Ramachandran** mostra as combinações possíveis.
- Lê-se do **N-terminal** para o **C-terminal**.

![Trecho de cadeia peptídica com os planos das ligações peptídicas e os ângulos φ e ψ](img/bioquimica/r-peptidica.svg)

Hidrólise: HCl 6 mol/L a 110 °C, ou proteases. Ela é exergônica, mas muito lenta sem catalisador.

## Estrutura secundária

| | Hélice α | Folha β |
|---|---|---|
| forma | espiral dextrogira | cadeia quase estendida, em zigue-zague |
| ligação de H | **intra**cadeia, entre *n* e *n* + 4 | entre **segmentos vizinhos** |
| dimensões | 3,6 resíduos por volta; passo de 5,4 Å | 3,5 Å por resíduo (antiparalela 3,4) |
| cadeias laterais | para fora | alternadas, acima e abaixo |
| φ, ψ | –57°, –47° | –139°, +135° (antiparalela) |
| exemplo | mioglobina, α-queratina | fibroína da seda |

As ligações de hidrogênio são sempre entre **C=O e N–H da cadeia principal**.

![Esqueleto de uma hélice α e de uma folha β antiparalela, com as ligações de hidrogênio tracejadas](img/bioquimica/x-secundaria.webp "Cadeias principais de proteínas reais (PDB 1A8O e 7DDO). Azul, N; vermelho, O. Na hélice, a ligação de H corre ao longo do eixo; na folha, entre os segmentos.")

**O que afeta a hélice α** (lista que já caiu): tendência de cada resíduo (Ala favorece); interação entre cadeias laterais a 3 ou 4 posições; volume de grupos vizinhos; presença de **Pro e Gly**; resíduos das pontas, que interagem com o **dipolo** da hélice.

**Folha antiparalela** é mais estável que a paralela: ligações de H mais retas.

**Voltas β:** quatro resíduos, com frequência **Gly e Pro**.

**Supersecundária (motivos):** β-α-β, grampo β, hélice–volta–hélice, chave grega, barril α/β. Típicos de proteínas **globulares**.

## Estruturas terciária e quaternária

**Terciária:** arranjo tridimensional de **todos** os átomos de uma cadeia. Mantida por efeito hidrofóbico, ligações de H, pontes salinas, van der Waals e, em algumas, **dissulfeto** (covalente, em proteínas extracelulares) e íons metálicos.

**Domínio:** parte que se enovela e funciona de forma independente.

**Quaternária:** associação de duas ou mais cadeias. Hemoglobina: $\alpha_2\beta_2$.

| | Globulares | Fibrosas |
|---|---|---|
| forma | compacta | alongada |
| solubilidade | solúveis | insolúveis |
| secundária | vários tipos | um tipo repetido |
| função | catálise, transporte, regulação | suporte |
| exemplos | enzimas, hemoglobina | α-queratina, colágeno, fibroína |

**Colágeno:** tripla hélice de cadeias levogiras, sequência Gly–X–Y, rica em Pro e hidroxiprolina. A vitamina C é necessária para a hidroxilação; sua falta causa **escorbuto**.

**Mioglobina e hemoglobina:** a primeira tem um sítio e curva **hiperbólica**; a segunda, quatro sítios, **cooperatividade** e curva **sigmoide**. pH baixo, $\ce{CO2}$ e 2,3-BPG reduzem a afinidade por $\ce{O2}$ (**efeito Bohr**).

## Enovelamento e estabilidade

$$\Delta G_{enov} = \Delta H - T\Delta S < 0 \quad \text{(20 a 65 kJ/mol a favor da forma nativa)}$$

- **Contra:** a cadeia perde entropia.
- **A favor:** a água organizada em volta dos grupos apolares é **liberada**. Esse ganho de entropia é o **efeito hidrofóbico**, a contribuição dominante.
- Ligações de H e pontes salinas dão especificidade, com ganho líquido pequeno.

**Modelos:** **hierárquico** (secundária primeiro) e **colapso hidrofóbico** (compactação rápida, glóbulo fundido). Os dois cabem no **funil de enovelamento**.

**Anfinsen:** a ribonuclease desnaturada recupera a atividade sozinha. A **sequência** determina a estrutura. **Paradoxo de Levinthal:** testar todas as conformações levaria mais que a idade do universo; logo o caminho é dirigido.

**Chaperonas** (Hsp70, GroEL/ES) evitam agregação e gastam ATP. **Mau enovelamento:** Alzheimer, Parkinson, príons, fibrose cística.

**Desnaturação:** perde 2ª, 3ª e 4ª estruturas; a **1ª permanece**. Agentes: calor, pH extremo, ureia e guanidina, SDS, solventes orgânicos. O β-mercaptoetanol rompe S–S.

## Métodos de estudo

| Método | Separa ou mostra |
|---|---|
| *salting out* | solubilidade com $\ce{(NH4)2SO4}$ |
| exclusão por tamanho | o **maior** sai primeiro |
| troca iônica | carga; depende do pH e do pI |
| afinidade | ligante específico (His-tag com $\ce{Ni^{2+}}$) |
| SDS-PAGE | **massa**: o SDS dá a mesma carga por massa |
| focalização isoelétrica | pI; com SDS-PAGE dá o gel **2D** |
| absorção em 280 nm | concentração (Trp, Tyr) |
| dicroísmo circular | porcentagem de hélice e folha |
| Edman, espectrometria de massas | sequência |
| raios X, RMN, criomicroscopia | estrutura tridimensional |

:::foco Onde aprofundar
Nelson e Cox, *Princípios de Bioquímica de Lehninger* (8ª edição), capítulos 3 (aminoácidos e proteínas), 4 (estrutura tridimensional) e 5 (função). Voet e Voet, *Bioquímica*. Berg, Tymoczko e Stryer, *Bioquímica*.
:::
`;

ACERVO.resumos["4.2"] = String.raw`
:::foco O que a banca já cobrou aqui
Aparece em todas as provas. O que o catalisador muda e não muda (2022/1, questão 42; 2024/1, questão 30; 2025/1, questão 27). Tipos de inibição (2022/1, questão 17; 2026/2, questão 26). Curva de Michaelis–Menten e *k*~cat~ (2021/1, questão 38; 2026/2, questão 33). Fatores da atividade e classes (2021/1, questão 35; 2026/2, questão 4). Em Físico-Química há uma conta de barreira enzimática (2026/2, questão 27).
:::

:::ideias As quatro ideias que mais rendem
- **Acelera, mas não muda o equilíbrio** *K* e ΔG ficam iguais.
- **Muitas interações fracas** Estabilizam o **estado de transição**.
- **Competitivo: *K*~M~ sobe, *V*~max~ igual** Some com muito substrato.
- **Hipérbole ou sigmoide** Michaelis ou alostérica.
:::

## O que uma enzima faz

Enzimas são, quase sempre, **proteínas** catalíticas. Alguns RNAs também catalisam: **ribozimas**.

| Muda | Não muda |
|---|---|
| velocidade (10^5^ a 10^17^ vezes) | ΔG e ΔH da reação |
| energia de ativação | constante de equilíbrio |
| mecanismo | quantidade final de produto |

$\Delta G^\ddagger = G_{ET} - G_S$. A enzima **estabiliza o estado de transição** mais do que o substrato. A energia vem da soma de muitas **interações fracas** (energia de ligação, Δ*G*~B~).

**Por que não se ligar forte ao substrato?** Ele ficaria num poço, e a barreira aumentaria.

**Cofator:** íon metálico ($\ce{Zn^{2+}}$, $\ce{Mg^{2+}}$, $\ce{Fe^{2+}}$) ou **coenzima** orgânica, em geral derivada de vitamina: NAD^+^ (niacina), FAD (B2), PLP (B6), TPP (B1), CoA (B5), biotina, B12. **Holoenzima** = apoenzima + cofator. **Grupo prostético:** cofator preso firmemente.

| Classe (EC) | Reação | Exemplo |
|---|---|---|
| 1 oxidorredutases | transferência de elétrons | álcool-desidrogenase |
| 2 transferases | transferência de grupos | hexocinase |
| 3 hidrolases | quebra com água | **proteases**, lipases, amilases |
| 4 liases | quebra sem água; formam dupla | aldolase |
| 5 isomerases | rearranjo interno | triose-fosfato-isomerase |
| 6 ligases | união com gasto de ATP | DNA-ligase |
| 7 translocases | transporte através de membrana | ATPase de $\ce{Na+}$/$\ce{K+}$ |

## Sítio ativo e mecanismos de catálise

O **sítio ativo** é uma cavidade pequena, formada por resíduos distantes na sequência, que exclui água e dá especificidade.

- **Chave-fechadura** (Fischer): encaixe rígido. **Ajuste induzido** (Koshland): a enzima muda de forma ao ligar o substrato. É o modelo aceito.

**Estratégias:**

- **Proximidade e orientação:** reduz a entropia a pagar.
- **Ácido–base geral:** resíduos doam e recebem H^+^. A **His**, com p*K*~a~ 6, é a mais versátil.
- **Covalente:** intermediário ligado à enzima.
- **Íons metálicos:** orientam, polarizam, estabilizam cargas.
- **Tensão e distorção** na direção do estado de transição.

**Quimotripsina:** tríade **Ser195–His57–Asp102**. A Ser ataca a carbonila da ligação peptídica, forma um acil-enzima, e a água o hidrolisa. A cavidade do oxiânion estabiliza a carga negativa.

**Especificidade das proteases:** tripsina, depois de **Lys e Arg**; quimotripsina, de **Phe, Tyr e Trp**; elastase, de resíduos pequenos.

## Michaelis-Menten

$$\ce{E + S <=>[k_1][k_{-1}] ES ->[k_{cat}] E + P} \qquad v_0 = \frac{V_{max}[S]}{K_M + [S]}$$

**Hipóteses:** estado estacionário para ES, velocidade inicial (sem produto), [S] muito maior que [E].

[[interativo:enzima]]

| Parâmetro | Definição | Significado |
|---|---|---|
| *K*~M~ | $(k_{-1} + k_{cat})/k_1$ | [S] que dá ***V*~max~/2** |
| *V*~max~ | $k_{cat}[E]_t$ | sítios todos ocupados |
| *k*~cat~ | $V_{max}/[E]_t$ | moléculas por sítio por segundo |
| *k*~cat~/*K*~M~ | | **eficiência**; limite de 10^8^ a 10^9^ L mol^–1^ s^–1^ |

*K*~M~ **pequeno** costuma indicar alta afinidade (exato só se *k*~cat~ ≪ *k*~–1~).

| [S] | *v*/*V*~max~ |
|---|---|
| 0,1 *K*~M~ | 9% |
| 1 *K*~M~ | 50% |
| 9 *K*~M~ | 90% |
| 99 *K*~M~ | 99% |

**Lineweaver–Burk** (duplo recíproco): $\dfrac{1}{v} = \dfrac{K_M}{V_{max}}\cdot\dfrac{1}{[S]} + \dfrac{1}{V_{max}}$. Corta o eixo *y* em 1/*V*~max~ e o eixo *x* em –1/*K*~M~.

## Inibição

**Irreversível:** liga-se de forma covalente ou muito forte. Aspirina (ciclo-oxigenase), penicilina (transpeptidase), organofosforados (acetilcolinesterase). **Inibidor suicida:** a própria enzima o ativa.

**Reversível:**

| Tipo | Liga em | *K*~M~ aparente | *V*~max~ aparente | Lineweaver–Burk |
|---|---|---|---|---|
| **competitivo** | E, no sítio ativo | **aumenta** | igual | cruzam no eixo *y* |
| **incompetitivo** | só ES | diminui | diminui | **paralelas** |
| **misto** | E e ES | sobe ou desce | diminui | cruzam fora dos eixos |
| **não competitivo** | E e ES, com igual afinidade | **igual** | diminui | cruzam no eixo *x* |

$$v = \frac{V_{max}[S]}{\alpha K_M + \alpha'[S]} \qquad \alpha = 1 + \frac{[I]}{K_i} \qquad \alpha' = 1 + \frac{[I]}{K_i'}$$

**Exemplos:** malonato na succinato-desidrogenase, metotrexato na di-hidrofolato-redutase, estatinas, inibidores de protease do HIV (análogos do **estado de transição**).

## Regulação e alosteria

- **Alostérica:** o modulador liga em outro sítio. Pode **ativar ou inibir**. Curva **sigmoide**, descrita pela equação de Hill; usa-se *K*~0,5~.
- **Retroinibição:** o produto final inibe a primeira enzima da via. Exemplo: CTP e a aspartato-transcarbamoilase.
- **Modificação covalente reversível:** fosforilação em Ser, Thr e Tyr por **cinases**; **fosfatases** desfazem.
- **Clivagem proteolítica:** **zimogênios** (tripsinogênio, pepsinogênio). Irreversível.
- **Quantidade de enzima:** síntese e degradação.

**Modelos de alosteria:** concertado (MWC), todas as subunidades mudam juntas; sequencial (KNF), uma por vez.

## Efeito de pH e temperatura

**pH:** curva em sino. Muda a carga de resíduos catalíticos, do substrato e, nos extremos, desnatura. Pepsina pH 2; amilase salivar 6,8; tripsina 8; fosfatase alcalina 10.

**Temperatura:** a velocidade dobra a cada 10 °C, aproximadamente, até o **ótimo**. Depois, desnaturação. Enzimas humanas, perto de 37 °C; a *Taq* polimerase resiste a 95 °C.

**Outros:** concentração de enzima (*v* proporcional a [E]), força iônica, solvente. A **pressão** usual não afeta.

:::foco Onde aprofundar
Nelson e Cox, *Princípios de Bioquímica de Lehninger* (8ª edição), capítulo 6. Voet e Voet, capítulos de enzimas e cinética. Berg, Tymoczko e Stryer, capítulos 8 a 10. Para a parte física, Atkins e de Paula, seção de catálise enzimática.
:::
`;

ACERVO.resumos["4.3"] = String.raw`
:::foco O que a banca já cobrou aqui
**Diferença entre nucleosídeo e nucleotídeo**, em quatro das cinco provas (2021/1, questão 47; 2022/1, questão 50; 2024/1, questão 22; 2026/2, questão 36). DNA contra RNA (2022/1, questão 35; 2024/1, questão 17; 2026/2, questão 41). Absorção em 260 nm (2024/1, questão 38; 2025/1, questão 14). Códons (2021/1, questão 7).
:::

:::ideias As quatro ideias que mais rendem
- **Nucleotídeo tem fosfato** Nucleosídeo, não.
- **U no RNA, T no DNA** Viu A–T em RNA? Está errado.
- **Fitas antiparalelas** Nunca "paralelas".
- **260 ácido nucleico, 280 proteína** Razão 1,8 para DNA, 2,0 para RNA.
:::

## Nucleotídeos e nucleosídeos

| | Base | Pentose | Fosfato |
|---|---|---|---|
| base nitrogenada | sim | | |
| **nucleosídeo** | sim | sim | **não** |
| **nucleotídeo** | sim | sim | **sim** |

**Bases:** anéis **heteroaromáticos** com N.

- **Purinas** (dois anéis): adenina e guanina.
- **Pirimidinas** (um anel): citosina, timina (DNA) e uracila (RNA).

**Pentose:** β-D-ribose no RNA; 2'-desoxi no DNA. Os carbonos levam linha: 1', 2', 3', 4', 5'.

**Ligações:** base–açúcar, **β-*N*-glicosídica** no C1' (N9 das purinas, N1 das pirimidinas). Açúcar–fosfato, **éster**, no C5' (mais comum) ou no C3'.

| Base | Nucleosídeo | Nucleotídeo |
|---|---|---|
| adenina | adenosina | adenilato, AMP |
| guanina | guanosina | guanilato, GMP |
| citosina | citidina | citidilato, CMP |
| uracila | uridina | uridilato, UMP |
| timina | desoxitimidina | desoxitimidilato, dTMP |

5'-nucleotídeo = **nucleosídeo-5'-fosfato**.

**Funções além do DNA e do RNA:** energia (ATP; hidrólise de –30,5 kJ/mol), sinalização (AMPc, GMPc), cofatores (NAD^+^, FAD, CoA), ativação de intermediários (UDP-glicose).

**Ligação 3',5'-fosfodiéster:** une o 3'-OH de um ao 5'-fosfato do próximo. Um p*K*~a~ perto de 1: **uma carga negativa por resíduo** em pH 7. A sequência se escreve de **5' para 3'**.

## Estrutura do DNA

**Chargaff:** A = T e G = C (em fita dupla). Logo purinas = pirimidinas.

**Watson e Crick (1953),** com as imagens de Rosalind Franklin:

- duas cadeias **antiparalelas** em dupla hélice **dextrogira**;
- açúcar-fosfato por **fora**, bases por **dentro**, empilhadas;
- pares **A=T** (duas ligações de H) e **G≡C** (três);
- sulcos **maior** e **menor**, onde as proteínas leem a sequência.

![Pares de bases adenina com timina e guanina com citosina, com as ligações de hidrogênio](img/bioquimica/r-pares.svg)

**O que mantém a hélice unida?** Sobretudo o **empilhamento** das bases (van der Waals e efeito hidrofóbico). As ligações de H dão a **especificidade**. Cátions como $\ce{Mg^{2+}}$ blindam a repulsão dos fosfatos.

| Forma | Sentido | Pares por volta | Passo | Quando |
|---|---|---|---|---|
| **B** | dextrogira | 10,5 | 36 Å | fisiológica |
| A | dextrogira | 11 | 28 Å | pouca água; RNA duplo |
| Z | **levogira** | 12 | 45 Å | sequências CG alternadas |

Muitos livros, entre eles o McMurry, trazem a forma B com **10 pares e 34 Å por volta**, os números do modelo de 1953. O valor de 10,5 é o medido em solução.

**Desnaturação (fusão):** calor, pH extremo ou ureia rompem os pares, **não** as ligações covalentes. ***T*~m~** sobe com mais **GC**, mais sal e cadeia mais longa. Resfriar devagar permite **renaturar** (anelamento).

**Regra prática para oligonucleotídeos curtos (Wallace):** *T*~m~ = 2(A + T) + 4(G + C), em °C.

**Empacotamento:** DNA enrolado em **histonas** (ricas em Lys e Arg, positivas), formando nucleossomos.

## RNA

| | DNA | RNA |
|---|---|---|
| açúcar | 2'-desoxirribose | ribose |
| bases | A, G, C, **T** | A, G, C, **U** |
| fitas | dupla | simples, com dobras |
| estabilidade em base | resiste | **hidrolisa**, pelo 2'-OH |
| função | guarda a informação | expressa, regula, catalisa |

**Por que o RNA é menos estável?** O 2'-OH ataca o fósforo vizinho em meio básico, forma fosfato cíclico 2',3' e rompe a cadeia.

| Tipo | Função | Característica |
|---|---|---|
| **RNAm** | leva a mensagem | códons; capa 5' e cauda poli-A em eucariotos |
| **RNAt** | traz o aminoácido | folha de trevo; **anticódon**; ponta CCA-3' |
| **RNAr** | forma o ribossomo | catalisa a ligação peptídica (ribozima) |
| miRNA, siRNA | silenciam genes | 21 a 23 bases |
| snRNA | *splicing* | spliceossomo |

Pares no RNA: **A–U**, G–C e, às vezes, G–U.

## Absorção e pureza

As bases têm sistemas π conjugados e absorvem em **260 nm**. Açúcar e fosfato não absorvem nessa região.

- *A*~260~ = 1: **50 μg/mL** de DNA duplo, 33 de DNA simples, 40 de RNA.
- **Hipercromia:** ao desnaturar, *A*~260~ sobe cerca de 40%. É assim que se mede a *T*~m~.
- ***A*~260~/*A*~280~:** 1,8 DNA puro; 2,0 RNA puro; menor indica **proteína**.
- ***A*~260~/*A*~230~:** entre 2,0 e 2,2; menor indica sais, fenol ou carboidrato.

## Fluxo da informação

$$\text{DNA} \xrightarrow{\text{transcrição}} \text{RNA} \xrightarrow{\text{tradução}} \text{proteína}$$

[[interativo:codon]]

- **Replicação:** **semiconservativa** (Meselson e Stahl). DNA-polimerase sintetiza de 5' para 3', precisa de *primer* e corrige erros. Fita líder contínua; fita atrasada em fragmentos de **Okazaki**, unidos pela ligase. A telomerase completa as pontas.
- **Transcrição:** RNA-polimerase, a partir do promotor, sem *primer*. Lê a fita molde de 3' para 5'.
- **Processamento em eucariotos:** capa, cauda e **splicing**: saem os **íntrons**, ficam os **éxons**.
- **Tradução:** no ribossomo. **Códon** no RNAm, **anticódon** no RNAt.
- **Transcrição reversa:** RNA → DNA, nos retrovírus.

**Código genético:** 64 códons; 61 para aminoácidos; 3 de parada (**UAA, UAG, UGA**); **AUG** inicia. É **degenerado**, sem sobreposição e quase universal. Oscilação (*wobble*): a terceira base pareia com mais liberdade.

**Mutações pontuais:** silenciosa (mesmo aminoácido), de sentido trocado, sem sentido (vira parada). Inserção ou deleção fora de múltiplo de três muda a **fase de leitura**.

**Técnicas:** PCR (desnaturar a 95 °C, anelar a 55, estender a 72), eletroforese em agarose (menor corre mais), sequenciamento de Sanger (didesoxinucleotídeos), enzimas de restrição, CRISPR-Cas9.

:::foco Onde aprofundar
Nelson e Cox, *Princípios de Bioquímica de Lehninger* (8ª edição), capítulo 8 (nucleotídeos e ácidos nucleicos) e capítulos 24 a 27. Berg, Tymoczko e Stryer, capítulo 4. Voet e Voet, capítulos de estrutura de ácidos nucleicos.
:::
`;

ACERVO.resumos["4.4"] = String.raw`
:::foco O que a banca já cobrou aqui
**Polissacarídeo estrutural ou de reserva**, em quatro das cinco provas (2021/1, questão 2; 2022/1, questão 47; 2025/1, questão 39; 2026/2, questão 21). Ciclização e anômeros (2022/1, questão 2; 2024/1, questão 35). Dissacarídeos (2026/2, questão 16). Epimerização (2021/1, questão 17). Armazenamento e osmose (2025/1, questão 11). Glicemia (2024/1, questão 2).
:::

:::ideias As quatro ideias que mais rendem
- **α reserva, β estrutura** Amido e glicogênio contra celulose e quitina.
- **Lactose = galactose + glicose** Sacarose = glicose + frutose, não redutora.
- **Ciclização: o OH do C5 ataca a C=O** A carbonila é o eletrófilo.
- **D ou L: olhe o último centro** OH à direita em Fischer é D.
:::

## Monossacarídeos e séries D e L

Poli-hidroxialdeídos (**aldoses**) ou poli-hidroxicetonas (**cetoses**), $\ce{(CH2O)_n}$.

| Carbonos | Aldose | Cetose |
|---|---|---|
| 3 | gliceraldeído | di-hidroxiacetona |
| 4 | eritrose | eritrulose |
| 5 | **ribose**, xilose, arabinose | ribulose, xilulose |
| 6 | **glicose**, **galactose**, **manose** | **frutose** |

**Número de estereoisômeros:** 2^n^. Aldo-hexoses têm 4 centros: **16** (8 D e 8 L). Ceto-hexoses, 3 centros: 8.

**Projeção de Fischer:** carbonila em cima; linhas horizontais vêm para frente.

**Série D ou L:** olhe o centro quiral **mais distante da carbonila**. OH à **direita**, D; à esquerda, L. Quase todos os açúcares naturais são **D**. D e L referem-se ao gliceraldeído e **não** indicam o sentido da rotação: a D-frutose é levogira (–92°).

![Projeções de Fischer da D-glicose, D-manose, D-galactose, L-glicose e D-frutose](img/bioquimica/r-fischer.svg "Compare com a D-glicose: o carbono destacado é o que mudou. Na L-glicose, todos mudaram.")

- **Enantiômeros:** D-glicose e L-glicose. **Todos** os centros invertidos.
- **Epímeros:** diferem em **um** centro. Glicose e manose, C2; glicose e galactose, C4.
- **Diastereoisômeros:** qualquer outro par.

**Epimerização em base** (Lobry de Bruyn–van Ekenstein): glicose ⇌ **enodiol** ⇌ frutose ⇌ enodiol ⇌ manose, sempre pela **forma aberta**.

## Ciclização e anômeros

O OH (nucleófilo) ataca a carbonila (**eletrófilo**) da mesma molécula. Forma-se um **hemiacetal** (de aldose) ou hemicetal (de cetose).

- **Piranose:** anel de 6, pelo OH do C5. **Furanose:** anel de 5, pelo OH do C4 (aldose) ou C5 (cetose).
- Predomina a partir de **5 carbonos**. Com 3, o anel seria tenso demais; as aldotetroses ciclizam só em parte.
- O C=O vira um novo centro: o **carbono anomérico** (C1 nas aldoses, C2 nas cetoses).

**Haworth:** o que está à **direita** em Fischer vai para **baixo**. Série D: $\ce{CH2OH}$ para cima. **α:** OH anomérico do lado oposto ao $\ce{CH2OH}$ (para baixo, em D). **β:** do mesmo lado (para cima).

![Anômeros α e β da D-glicopiranose em cadeira](img/bioquimica/r-anomeros.svg "Na β, todos os grupos volumosos ficam equatoriais. Por isso ela predomina: 64% em água.")

**Mutarrotação:** α (+112°) e β (+18,7°) se interconvertem pela forma aberta até **+52,7°**: 36% α e 64% β.

**Efeito anomérico:** substituintes eletronegativos em C1 preferem a posição **axial**, contra o impedimento.

## Derivados

| Derivado | O que muda | Exemplo |
|---|---|---|
| desoxiaçúcar | OH por H | 2-desoxirribose, fucose |
| aminoaçúcar | OH por $\ce{NH2}$ | glicosamina, *N*-acetilglicosamina (NAG) |
| ácido aldônico | C1 oxidado | ácido glicônico |
| ácido urônico | C6 oxidado | ácido glicurônico |
| ácido aldárico | C1 e C6 oxidados | ácido glicárico ($\ce{HNO3}$) |
| alditol | C=O reduzida | sorbitol, xilitol ($\ce{NaBH4}$) |
| éster fosfórico | OH fosforilado | glicose-6-fosfato |
| glicosídeo | OH anomérico trocado por OR | metil-glicosídeo |

**Açúcar redutor:** tem carbono anomérico **livre** e pode abrir. Dá positivo com **Benedict, Fehling** ($\ce{Cu^{2+} -> Cu2O}$, vermelho) e **Tollens** (espelho de prata). A frutose também, porque isomeriza em base.

**Glicosídeos são acetais:** estáveis em base, hidrolisados em ácido.

**Hemoglobina glicada (HbA1c):** glicose liga-se ao N-terminal. Mede a glicemia média de três meses.

## Dissacarídeos

| Nome | Composição | Ligação | Redutor | Onde |
|---|---|---|---|---|
| **maltose** | Glc + Glc | α(1→4) | sim | digestão do amido |
| **lactose** | Gal + Glc | β(1→4) | sim | leite |
| **sacarose** | Glc + Fru | α1↔β2 | **não** | cana, beterraba |
| celobiose | Glc + Glc | β(1→4) | sim | celulose |
| trealose | Glc + Glc | α1↔α1 | **não** | insetos, fungos |
| isomaltose | Glc + Glc | α(1→6) | sim | ramos do amido |

**Açúcar invertido:** a hidrólise da sacarose (+66,5°) gera glicose (+52,7°) e frutose (–92°), e a rotação fica **negativa**.

**Intolerância à lactose:** falta da enzima lactase.

## Polissacarídeos

Também chamados **glicanos**. **Homo**polissacarídeos têm um só monômero; **hetero**, dois ou mais.

| Nome | Monômero | Ligação | Função | Onde |
|---|---|---|---|---|
| **amilose** | glicose | α(1→4) | reserva | amido, 20 a 30% |
| **amilopectina** | glicose | α(1→4), ramos α(1→6) a cada 24 a 30 | reserva | amido |
| **glicogênio** | glicose | α(1→4), ramos α(1→6) a cada 8 a 12 | reserva | fígado, músculo |
| **celulose** | glicose | **β(1→4)** | estrutural | parede vegetal |
| **quitina** | NAG | **β(1→4)** | estrutural | artrópodes, fungos |
| **peptideoglicano** | NAG + NAM, com peptídeos | β(1→4) | estrutural | bactérias |
| **ácido hialurônico** | ácido glicurônico + NAG | β | lubrificante, matriz | articulações |
| heparina | sulfatado | α | anticoagulante | mastócitos |
| ágar, pectina | | | géis | algas, frutas |

**Por que a ligação decide a função?** α(1→4) curva a cadeia em **hélice**, acessível às enzimas; nela cabe o $\ce{I2}$, e o amido fica **azul**. β(1→4) deixa a cadeia **reta**; fibras vizinhas se unem por ligações de H, resistentes e insolúveis. Não temos celulase.

**Por que guardar como polímero?** O glicogênio do fígado equivale a 0,4 mol/L de glicose. Livre, geraria pressão osmótica de cerca de 10 atm e exigiria muita água de solvatação.

:::aviso Nomes parecidos
**Peptideo**glicano é da parede de **bactérias**. **Proteo**glicano é proteína com glicosaminoglicanos, da matriz **animal**. **Glicoproteína** tem proteína em maior parte e oligossacarídeos curtos.
:::

**Grupos sanguíneos ABO:** diferem no açúcar terminal: A tem *N*-acetilgalactosamina; B, galactose; O, nenhum.

## Glicemia e metabolismo

**Digestão:** amilase (boca e pâncreas), depois maltase, lactase e sacarase no intestino. A glicose absorvida causa o **pico de glicemia** entre 30 e 60 minutos.

| | Insulina | Glucagon |
|---|---|---|
| quando | depois da refeição | jejum |
| glicemia | **reduz** | **aumenta** |
| fígado | síntese de glicogênio, glicólise | quebra de glicogênio, gliconeogênese |
| músculo e gordura | captação por GLUT4 | – |

**Glicólise** (citosol): glicose → 2 piruvatos, com saldo de **2 ATP e 2 NADH**. Regulação na hexocinase, **fosfofrutocinase-1** e piruvato-cinase. Sem $\ce{O2}$: lactato (músculo) ou etanol (levedura). Com $\ce{O2}$: acetil-CoA, ciclo de Krebs, fosforilação oxidativa. Total de **30 a 32 ATP** por glicose (livros mais antigos dão 36 a 38).

**Via das pentoses-fosfato:** produz NADPH e ribose-5-fosfato.

:::foco Onde aprofundar
Nelson e Cox, *Princípios de Bioquímica de Lehninger* (8ª edição), capítulo 7 (carboidratos) e capítulos 14 e 15. Solomons, *Química Orgânica*, capítulo de carboidratos. Voet e Voet, capítulo de açúcares e polissacarídeos.
:::
`;

ACERVO.resumos["4.5"] = String.raw`
:::foco O que a banca já cobrou aqui
**Ponto de fusão** de ácidos graxos, em três provas seguidas (2022/1, questão 22; 2024/1, questão 42; 2025/1, questão 7). Triacilgliceróis: função e ligação éster (2025/1, questão 34; 2026/2, questão 12). Membranas e fosfolipídeos (2021/1, questão 30; 2022/1, questão 7). Conformação (2021/1, questão 42). Funções gerais (2026/2, questão 7).
:::

:::ideias As quatro ideias que mais rendem
- **Mais longa sobe, dupla *cis* desce** As duas regras do ponto de fusão.
- **Triacilglicerol é reserva** Fosfolipídeo é membrana.
- **Éster = ácido graxo + álcool** Nos óleos, o álcool é o glicerol.
- **Lipídeo não catalisa** Catálise é das enzimas.
:::

## Ácidos graxos

Ácidos carboxílicos de cadeia longa, de 4 a 36 carbonos, quase sempre com número **par** (montados a partir de acetil-CoA). Os mais comuns têm **16 e 18**.

**Notação:** carbonos:duplas(Δ^posição^). Oleico: 18:1(Δ^9^). Pela extremidade metila: **ω-9**.

| Ácido | Notação | Fusão (°C) | Fonte |
|---|---|---|---|
| láurico | 12:0 | 44 | coco |
| mirístico | 14:0 | 54 | noz-moscada |
| **palmítico** | 16:0 | 63 | palma, animal |
| **esteárico** | 18:0 | 70 | sebo |
| palmitoleico | 16:1(Δ^9^) | 1 | |
| **oleico** | 18:1(Δ^9^) | 13 | oliva |
| **linoleico** (ω-6) | 18:2(Δ^9,12^) | –5 | soja, milho |
| **α-linolênico** (ω-3) | 18:3(Δ^9,12,15^) | –11 | linhaça |
| araquidônico (ω-6) | 20:4(Δ^5,8,11,14^) | –49 | animal |
| EPA (ω-3) | 20:5(Δ^5,8,11,14,17^) | –54 | peixes |

O ponto de fusão dos poli-insaturados varia entre as fontes: linoleico de –12 a –5 °C; α-linolênico de –17 a –11 °C. A **ordem** não muda.

**Essenciais:** linoleico e α-linolênico. Não temos enzimas para inserir duplas além do C9.

**Conformação:** na cadeia saturada, as ligações simples giram (é **flexível**), e a forma mais estável é a **estendida**, toda *anti*, com menor contato entre $\ce{CH2}$ vizinhos. A dupla natural é ***cis***: não gira e cria uma **dobra** de cerca de 30°. Duplas são separadas por um $\ce{CH2}$ e, por isso, **não conjugadas**.

Em pH 7, o ácido está como **carboxilato** (p*K*~a~ 4,5). É **anfipático** e forma **micelas**.

## Ponto de fusão

![Ponto de fusão contra número de carbonos para ácidos saturados, e efeito das duplas na série de 18 carbonos](img/bioquimica/r-fusao.svg)

[[interativo:graxo]]

1. **Cadeia mais longa:** mais van der Waals, fusão **mais alta**. Solubilidade em água menor.
2. **Mais duplas *cis*:** empacotamento pior, fusão **mais baixa**.
3. ***trans*:** quase reta, empacota como saturada. Elaídico (18:1 *trans*), 45 °C.

O efeito de **uma** dupla *cis* (–57 °C no C18) supera o de vários carbonos.

**Óleo** é líquido, **gordura** é sólida a 25 °C. Hidrogenação parcial endurece óleos e gera **trans**, ligada a doença cardiovascular (sobe LDL, desce HDL).

**Nas membranas:** bactérias e peixes de água fria usam mais insaturados para manter a fluidez.

## Triacilgliceróis

**Glicerol** + **três ácidos graxos**, com três ligações **éster**. Simples (três iguais) ou mistos.

- Sem carga, sem cabeça polar: **hidrofóbicos**. Não formam bicamada.
- **Reserva de energia:** 38 kJ/g contra 17 dos carboidratos, e sem água de hidratação.
- **Isolamento** térmico e proteção mecânica.

**Reações:**

| Reação | Reagente | Produto |
|---|---|---|
| hidrólise ácida ou por **lipase** | água | glicerol + ácidos graxos |
| **saponificação** | NaOH | glicerol + **sabão** |
| **transesterificação** | metanol | glicerol + **biodiesel** |
| hidrogenação | $\ce{H2}$/Ni | gordura mais saturada |
| oxidação pelo ar | $\ce{O2}$ | **ranço** (aldeídos) |

**Índice de iodo:** g de $\ce{I2}$ por 100 g; mede **insaturação**. **Índice de saponificação:** mg de KOH por g; cadeias **curtas** dão valor maior.

**Ceras:** ácido graxo + **álcool de cadeia longa**. Impermeabilizam folhas, penas e pele. Cera de abelha: palmitato de triacontanila.

## Fosfolipídeos e membranas

| Classe | Esqueleto | Exemplos |
|---|---|---|
| **glicerofosfolipídeo** | glicerol, 2 ácidos graxos, fosfato + álcool | fosfatidilcolina (lecitina), fosfatidiletanolamina, fosfatidilserina |
| **esfingolipídeo** | esfingosina, 1 ácido graxo em **amida** | esfingomielina, cerebrosídeos, gangliosídeos |
| **esterol** | quatro anéis | colesterol |

**Carga em pH 7:** fosfatidilcolina e etanolamina, 0; fosfatidilserina, glicerol e inositol, negativas.

**Anfipáticos:** cabeça polar e caudas apolares. Interagem por **van der Waals** (caudas), **ligação de H**, **íon–dipolo** e **iônica** (cabeça).

**Forma do agregado:** uma cauda (cone), **micela**; duas caudas (cilindro), **bicamada**, que se fecha em vesícula ou **lipossomo**. A força motriz é o **efeito hidrofóbico**.

**Mosaico fluido** (Singer e Nicolson): bicamada com proteínas que se movem no plano. Na membrana animal, os maiores componentes são **proteínas, fosfolipídeos e colesterol**. Faces **assimétricas**: açúcares só do lado externo.

**Fluidez aumenta com:** temperatura, mais duplas *cis*, cadeias mais curtas. **Colesterol** modula: reduz a fluidez em temperatura alta e impede o empacotamento em baixa.

**Movimentos:** difusão **lateral**, rápida; troca de face (*flip-flop*), rara sem enzimas.

**Transporte:**

| Tipo | Energia | Exemplo |
|---|---|---|
| difusão simples | não | $\ce{O2}$, $\ce{CO2}$, moléculas apolares |
| difusão facilitada | não | GLUT1, canais iônicos, aquaporinas |
| ativo primário | ATP | bomba de $\ce{Na+}$/$\ce{K+}$ (3 para fora, 2 para dentro) |
| ativo secundário | gradiente de outro íon | $\ce{Na+}$-glicose |

## Esteroides e outros lipídeos

**Esteroides:** quatro anéis fundidos, três de seis e um de cinco. **Colesterol** (27 C): componente de membrana e precursor de **sais biliares** (emulsificam gordura), **hormônios** (cortisol, aldosterona, testosterona, estradiol) e **vitamina D**.

**Eicosanoides:** derivados do ácido **araquidônico** (20 C). Prostaglandinas (inflamação, dor), tromboxanos (coagulação), leucotrienos (asma). Aspirina e ibuprofeno inibem a **ciclo-oxigenase**.

**Terpenos:** múltiplos de **isopreno** (5 C). Mentol, carotenos, borracha.

**Vitaminas lipossolúveis:** **A** (visão), **D** (cálcio), **E** (antioxidante), **K** (coagulação).

**Lipoproteínas** transportam lipídeos no sangue: quilomícrons, VLDL, **LDL** (leva colesterol aos tecidos), **HDL** (traz de volta ao fígado).

**Funções dos lipídeos:** reserva, membrana, isolamento, impermeabilização, sinalização, vitaminas, emulsificação. **Catálise não.**

**Metabolismo:** a **β-oxidação**, na mitocôndria, corta dois carbonos por vez como acetil-CoA. Palmitato rende cerca de **106 ATP**. No jejum prolongado, o fígado forma **corpos cetônicos**. A **síntese** ocorre no citosol, com NADPH e malonil-CoA.

:::foco Onde aprofundar
Nelson e Cox, *Princípios de Bioquímica de Lehninger* (8ª edição), capítulos 10 (lipídeos), 11 (membranas), 17 e 21. Voet e Voet, capítulo de lipídeos e membranas. Solomons, *Química Orgânica*, capítulo de lipídeos.
:::
`;
