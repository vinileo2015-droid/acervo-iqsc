/* Resumos de Química Analítica. Texto em markdown simples; fórmulas em $...$ (KaTeX + mhchem). */
ACERVO.resumos["1.1"] = String.raw`
:::foco O que a banca já cobrou aqui
A mesma ideia em duas provas: desvio padrão pequeno **não** prova que o resultado está certo (2021/1, questão 48; 2022/1, questão 21). O tópico aparece pouco sozinho, mas a curva de calibração, que também é tratamento de dados, aparece quase todo ano no tópico 1.5.
:::

:::ideias As quatro ideias que mais rendem
- **Precisão é repetir igual** Mede-se com o desvio padrão.
- **Exatidão é acertar o alvo** Só se prova com padrão certificado.
- **Repetir reduz o erro aleatório** O sistemático não sai por repetição.
- **t compara médias, F compara variâncias** Q descarta valor suspeito.
:::

## Algarismos significativos

Os algarismos significativos mostram até onde a medida é confiável: todos os certos mais o **primeiro duvidoso**.

- Zeros à esquerda não contam: 0,0250 tem **3**.
- Zeros à direita depois da vírgula contam: 25,00 tem **4**.
- **Soma e subtração:** mantenha o menor número de **casas decimais**. 12,11 + 0,3 = 12,4.
- **Multiplicação e divisão:** mantenha o menor número de **algarismos significativos**. 2,5 × 3,42 = 8,6.
- **Logaritmo:** o número de casas decimais do log é igual ao número de significativos do argumento. [$\ce{H+}$] = 2,0 × 10^–3^ dá pH = 2,70.
- Números exatos (coeficientes, contagens) não limitam.

Arredonde só no fim da conta.

## Exatidão e precisão

![Quatro alvos combinando exatidão e precisão](img/analitica/r-alvos.svg)

| | Exatidão | Precisão |
|---|---|---|
| pergunta | está perto do valor verdadeiro? | as repetições concordam? |
| mede-se com | erro absoluto ou relativo | desvio padrão |
| afetada por | erro **sistemático** | erro **aleatório** |
| melhora com | calibração, padrão certificado | mais repetições, técnica melhor |

**Erro absoluto:** $E = \bar x - x_v$. **Erro relativo:** $E_r = \dfrac{\bar x - x_v}{x_v}\times 100\%$.

**Repetibilidade:** mesma pessoa, equipamento e dia. **Reprodutibilidade:** laboratórios diferentes.

:::aviso A pegadinha que se repete
"O desvio padrão é pequeno, logo a média representa o valor real" é **falso**. Uma balança descalibrada dá resultados muito próximos entre si e todos errados.
:::

## Tipos de erro

- **Sistemático (determinado):** desloca todos os resultados no mesmo sentido. Tem causa identificável: instrumento descalibrado, reagente impuro, método com reação incompleta, leitura sempre de um mesmo ângulo. Pode ser **constante** (mesmo valor; pesa mais em amostras pequenas) ou **proporcional** (cresce com a amostra, como no caso de um padrão com concentração errada).
- **Aleatório (indeterminado):** oscila para os dois lados, sem causa única. Não se elimina; estima-se com estatística.
- **Grosseiro:** acidente, como derramar a amostra. Descarta-se e repete-se.

**Como achar erro sistemático:** material de referência certificado, método independente, ensaio em branco, teste de recuperação, variação do tamanho da amostra.

## Estatística de medidas repetidas

| Grandeza | Expressão |
|---|---|
| média | $\bar x = \dfrac{\sum x_i}{n}$ |
| desvio padrão da amostra | $s = \sqrt{\dfrac{\sum(x_i - \bar x)^2}{n-1}}$ |
| variância | $s^2$ |
| desvio padrão relativo (coeficiente de variação) | $\dfrac{s}{\bar x}\times100\%$ |
| erro padrão da média | $\dfrac{s}{\sqrt n}$ |
| intervalo de confiança | $\mu = \bar x \pm \dfrac{t\,s}{\sqrt n}$ |

O *n* – 1 são os **graus de liberdade**: um foi gasto no cálculo da média.

![Curva normal com as faixas de 68, 95 e 99,7 por cento](img/analitica/r-normal.svg "Na distribuição normal, 68% dos resultados caem a até 1 desvio padrão da média, 95% a até 2 e 99,7% a até 3.")

Quadruplicar o número de medidas só reduz o erro padrão à **metade**. Por isso raramente compensa passar de 4 ou 5 repetições.

**Exemplo** (2021/1, questão 48): 10, 11, 11, 11, 12. Média 11, *s* = 0,71 e, com *t* = 2,776, intervalo de 11,0 ± 0,9 a 95%.

### Propagação de erros

- Soma e subtração: somam-se as **variâncias absolutas**, $s_R = \sqrt{s_a^2 + s_b^2}$.
- Multiplicação e divisão: somam-se as **relativas**, $\dfrac{s_R}{R} = \sqrt{\left(\dfrac{s_a}{a}\right)^2 + \left(\dfrac{s_b}{b}\right)^2}$.

Bureta: o volume gasto vem de **duas** leituras de ±0,02 mL, e o erro é $\sqrt2 \times 0{,}02$ = 0,03 mL.

## Testes estatísticos

| Teste | Pergunta | Conta |
|---|---|---|
| **t** de Student | a média difere do valor de referência? | $t = \dfrac{\lvert\bar x - \mu\rvert\sqrt n}{s}$ |
| **t** para duas médias | os dois métodos concordam? | usa o desvio padrão agrupado |
| **t** pareado | dois métodos nas mesmas amostras | usa as diferenças |
| **F** | as precisões são iguais? | $F = s_1^2/s_2^2$, com o maior em cima |
| **Q** de Dixon | posso descartar este valor? | $Q = \dfrac{\text{distância ao vizinho}}{\text{amplitude}}$ |

Se o valor calculado é **maior** que o tabelado, a diferença é significativa. Na ordem correta, faça F antes do t para duas médias, porque F diz se dá para agrupar os desvios.

*Q* crítico a 90%: 0,76 (*n* = 4), 0,64 (*n* = 5), 0,56 (*n* = 6). A 95%: 0,83; 0,71; 0,63.

## Calibração e figuras de mérito

**Mínimos quadrados:** $y = a + bx$. A inclinação *b* é a **sensibilidade**.

- **Limite de detecção:** $LD = 3\,s_{branco}/b$.
- **Limite de quantificação:** $LQ = 10\,s_{branco}/b$.
- **Faixa linear:** do LQ até onde a curva deixa de ser reta.
- **Seletividade:** quanto outras espécies atrapalham.
- **Coeficiente $r^2$** alto não garante linearidade. Olhe os **resíduos**.

:::foco Onde aprofundar
Harris, *Análise Química Quantitativa*, capítulos de medidas, erro experimental, estatística e calibração. Skoog, West, Holler e Crouch, *Fundamentos de Química Analítica*, parte I. Atkins e Jones, seção de medidas e cálculos. Burrows, volume 1, capítulo de medidas.
:::
`;

ACERVO.resumos["1.2"] = String.raw`
:::foco O que a banca já cobrou aqui
Requisitos de um padrão primário (2024/1, questão 24) e cálculo de titulação com ácido triprótico (2025/1, questão 6). As contas de concentração deste tópico também aparecem embutidas em questões de equilíbrio e de Físico-Química.
:::

:::ideias As quatro ideias que mais rendem
- **NaOH e $\ce{KMnO4}$ nunca são primários** Precisam ser padronizados.
- **Diluir não muda os mols** $C_1V_1 = C_2V_2$.
- **Conte os H⁺ que reagem** O indicador decide quantos são.
- **ppm é mg/L em água** Vale para soluções aquosas diluídas.
:::

## Formas de expressar concentração

| Forma | Definição | Muda com a temperatura? |
|---|---|---|
| concentração em quantidade de matéria (*C*) | mol de soluto / L de **solução** | sim |
| molalidade (*b*) | mol de soluto / kg de **solvente** | não |
| fração molar (*x*) | mol do componente / mol total | não |
| título em massa (% m/m) | g de soluto / 100 g de solução | não |
| % m/v | g de soluto / 100 mL de solução | sim |
| ppm | mg/kg, ou mg/L em água | – |
| ppb | μg/kg, ou μg/L em água | – |

**De título para mol/L:** $C = \dfrac{1000\,d\,\tau}{M}$, com *d* em g/mL e τ em fração. Exemplo: HCl a 37%, *d* = 1,19 g/mL: 1000 × 1,19 × 0,37/36,46 = **12,1 mol/L**.

**Concentração analítica e de equilíbrio:** em ácido acético 0,10 mol/L, a analítica é 0,10; no equilíbrio, [$\ce{CH3COOH}$] = 0,0987 e [$\ce{CH3COO-}$] = 0,0013. A notação [ ] é para o **equilíbrio**.

**Força iônica:** $I = \tfrac12\sum c_iz_i^2$. **Atividade:** $a = \gamma c$. Com mais sal inerte, os coeficientes de atividade caem, e sais pouco solúveis dissolvem **mais** (efeito salino).

## Preparo e diluição

$$C_1V_1 = C_2V_2$$

**Sequência para preparar 250 mL de solução a partir de um sólido:**

1. Calcule a massa: $m = C\,V\,M$.
2. Pese e dissolva em um béquer com pouca água.
3. Transfira para o balão volumétrico e lave o béquer três vezes, juntando as lavagens.
4. Complete até perto da marca. Espere voltar à temperatura ambiente.
5. Acerte o menisco e homogeneíze invertendo o balão.

**Diluições em série** multiplicam fatores: três diluições de 1:10 dão 1:1000.

**Ácido concentrado:** sempre o **ácido na água**, aos poucos.

## Padrões primários e secundários

Um **padrão primário** permite conhecer a concentração só pela pesagem. Requisitos:

- pureza acima de 99,9%;
- composição definida, inclusive a água de hidratação;
- estável ao ar e à secagem, **não higroscópico**;
- solúvel;
- **massa molar alta**, para diminuir o erro relativo da pesagem;
- reação rápida, completa e de estequiometria conhecida.

| Para padronizar | Padrões primários |
|---|---|
| bases (NaOH) | biftalato de potássio, ácido oxálico di-hidratado, ácido benzoico |
| ácidos (HCl) | $\ce{Na2CO3}$ anidro, TRIS, bórax |
| $\ce{KMnO4}$ | oxalato de sódio, $\ce{As2O3}$, ferro puro |
| $\ce{Na2S2O3}$ | $\ce{KIO3}$, $\ce{K2Cr2O7}$ |
| $\ce{AgNO3}$ | NaCl, KCl |
| EDTA | $\ce{CaCO3}$, zinco metálico |

**Padrão secundário:** solução cuja concentração foi determinada por titulação com um primário.

**Por que esses não servem:**

- **NaOH:** absorve água e $\ce{CO2}$. O carbonato formado erra a titulação. Guarde em frasco de plástico, porque ataca vidro.
- **HCl:** gás dissolvido, teor variável.
- **$\ce{KMnO4}$:** contém $\ce{MnO2}$, que catalisa a própria decomposição. Ferva, filtre, guarde em frasco escuro e padronize.
- **$\ce{Na2S2O3}$:** decompõe-se com bactérias, $\ce{CO2}$ e luz.
- **$\ce{I2}$:** volátil e pouco solúvel. Dissolve-se em KI, como $\ce{I3-}$.

## Cálculos de titulação

**Ponto de equivalência:** quantidade estequiométrica exata. **Ponto final:** quando o indicador vira. A diferença entre os dois é o **erro de titulação**.

$$\frac{n_{A}}{a} = \frac{n_{B}}{b} \quad\Rightarrow\quad \frac{C_AV_A}{a} = \frac{C_BV_B}{b}$$

**Receita em quatro passos:**

1. Escreva a equação balanceada.
2. Calcule os mols de titulante: $n = CV$, com *V* em litros.
3. Converta pela estequiometria.
4. Divida pelo volume da **amostra**, e não pelo total.

**Exemplo** (2025/1, questão 6): 28,45 mL × 0,0248 mol/L = 0,7056 mmol de NaOH. Ácido cítrico tem 3 H^+^ com p*K*~a~ abaixo de 6,5, todos titulados com fenolftaleína: 0,7056/3 = 0,2352 mmol em 10,00 mL = 0,0235 mol/L.

**Titulação de retorno:** adiciona-se excesso conhecido de reagente e titula-se o que sobrou. Usa-se quando a reação é lenta, quando o analito é insolúvel ou quando falta indicador. $n_{analito} = n_{total} - n_{sobra}$.

**Titulação por substituição:** o analito libera outra espécie, que é titulada. Exemplo: iodometria.

**Branco:** titule também sem amostra e desconte o volume.

## Vidraria e técnica

| Vidraria | Para quê | Exatidão |
|---|---|---|
| balão volumétrico | preparar volume exato (**TC**, conter) | alta |
| pipeta volumétrica | transferir volume fixo (**TD**, dispensar) | alta |
| bureta | dispensar volume variável | alta, ±0,02 mL |
| pipeta graduada | transferir volume variável | média |
| proveta | medir aproximado | baixa |
| béquer, erlenmeyer | conter e reagir | só indicativa |

- **Bureta e pipeta** rinçam-se com a **própria solução**. **Erlenmeyer** e **balão**, só com água: água ali não muda os mols de analito.
- Leia o menisco na altura dos olhos. Ler de cima dá volume menor em bureta (paralaxe).
- Não seque vidraria volumétrica em estufa.

:::foco Onde aprofundar
Harris, capítulos de medidas, ferramentas analíticas e titulações. Skoog e outros, capítulos de titulações e de preparo de soluções. Vogel, *Análise Química Quantitativa*. Atkins e Jones, seção de soluções. Mahan e Myers, capítulo de soluções.
:::
`;

ACERVO.resumos["1.3"] = String.raw`
:::foco O que a banca já cobrou aqui
pH no ponto de equivalência, em quase todas as provas (2022/1, questão 24; 2024/1, questão 9; 2026/2, questões 14 e 18). Curva com dois saltos (2025/1, questão 19). Hidrólise de sais e tampões (2025/1, questão 1; 2024/1, questão 12). Titulações redox com permanganato e dicromato (2021/1, questão 43; 2022/1, questão 26; 2024/1, questão 25). Dureza com EDTA (2024/1, questão 33).
:::

:::ideias As quatro ideias que mais rendem
- **O pH da equivalência segue o lado forte** Ácido fraco com base forte: básico.
- **Meia titulação: pH = p*K*~a~** É como se mede um p*K*~a~.
- **EDTA é sempre 1:1** pH 10, Ca + Mg; pH 12, só Ca.
- **Permanganato não combina com HCl** Ele oxida o cloreto.
:::

## Ácidos e bases

$$K_w = [\ce{H+}][\ce{OH-}] = 1{,}0\times10^{-14} \qquad \text{pH} + \text{pOH} = 14 \qquad K_aK_b = K_w$$

(25 °C. A última relação é para um par conjugado.)

| Solução | Aproximação |
|---|---|
| ácido forte | $[\ce{H+}] = C$ |
| ácido fraco | $[\ce{H+}] = \sqrt{K_aC}$ |
| base fraca | $[\ce{OH-}] = \sqrt{K_bC}$ |
| anfótero ($\ce{HCO3-}$, $\ce{HPO4^{2-}}$) | $\text{pH} = \tfrac12(pK_{a1} + pK_{a2})$ |
| sal de ácido fraco | $[\ce{OH-}] = \sqrt{\dfrac{K_w}{K_a}C}$ |

A aproximação do ácido fraco vale quando $C/K_a > 400$ (erro abaixo de 5%). Ácido forte muito diluído (abaixo de 10^–6^ mol/L) exige contar os $\ce{H+}$ da água: HCl 10^–8^ mol/L tem pH 6,98, e não 8.

**Hidrólise de sais:**

| Ácido de origem | Base de origem | Solução | Exemplo |
|---|---|---|---|
| forte | forte | neutra | NaCl |
| fraco | forte | **básica** | $\ce{CH3COONa}$ |
| forte | fraca | **ácida** | $\ce{NH4Cl}$ |
| fraco | fraca | compare *K*~a~ e *K*~b~ | $\ce{CH3COONH4}$, neutra |

Cátions pequenos e muito carregados também acidificam: $\ce{[Fe(H2O)6]^{3+}}$ tem p*K*~a~ 2,2, e $\ce{[Al(H2O)6]^{3+}}$, 5,0.

**Balanços para problemas completos:** balanço de **massa**, balanço de **carga** e constantes de equilíbrio. Três tipos de equação resolvem qualquer sistema.

**Frações das espécies** de um ácido $\ce{HA}$: $\alpha_{\ce{A-}} = \dfrac{K_a}{[\ce{H+}] + K_a}$.

![Distribuição das espécies do ácido fosfórico em função do pH](img/analitica/r-especies.svg "As curvas se cruzam em pH = pKa. Entre dois pKa, a espécie do meio domina.")

## Tampões

Mistura de ácido fraco e sua base conjugada, em quantidades comparáveis.

$$\text{pH} = pK_a + \log\frac{[\ce{A-}]}{[\ce{HA}]}$$

- Faixa útil: **p*K*~a~ ± 1**.
- **Capacidade tamponante** é máxima em pH = p*K*~a~ e cresce com a concentração total.
- **Diluir** quase não muda o pH, mas reduz a capacidade.
- Como a razão é de quantidades no mesmo volume, use **mols** direto.

**Adicionar ácido ou base forte:** faça primeiro a estequiometria.

| Adição | $\ce{HA}$ | $\ce{A-}$ |
|---|---|---|
| *x* mol de $\ce{OH-}$ | diminui *x* | aumenta *x* |
| *x* mol de $\ce{H+}$ | aumenta *x* | diminui *x* |

**Exemplo:** 0,50 mol de $\ce{NH3}$ e 0,50 mol de $\ce{NH4+}$ (p*K*~a~ 9,26), mais 0,25 mol de NaOH. Ficam 0,75 e 0,25. pH = 9,26 + log 3 = **9,74**.

**Preparar um tampão:** escolha um ácido com p*K*~a~ perto do pH desejado, calcule a razão e ajuste com pHmetro. Fosfato (7,2), acetato (4,76), amônio (9,25), TRIS (8,07), carbonato (10,3).

## Titulações ácido-base

[[interativo:titula]]

| Titulação | pH na equivalência | Indicador |
|---|---|---|
| ácido forte + base forte | 7 | quase qualquer um |
| ácido fraco + base forte | **> 7** | fenolftaleína (8,2 a 10) |
| base fraca + ácido forte | **< 7** | vermelho de metila (4,4 a 6,2), alaranjado de metila (3,1 a 4,4) |
| fraco + fraco | sem salto nítido | não se titula |

**Quatro regiões** da curva de ácido fraco com base forte:

1. Início: só HA. $[\ce{H+}] = \sqrt{K_aC}$.
2. Antes da equivalência: **tampão**. Use Henderson–Hasselbalch. Na metade, pH = p*K*~a~.
3. Equivalência: só $\ce{A-}$, **diluído** no volume total. $[\ce{OH-}] = \sqrt{K_bC'}$.
4. Depois: excesso de $\ce{OH-}$.

**Altura do salto:** menor para ácido mais fraco e para solução mais diluída. Com $K_aC < 10^{-8}$, o salto some.

**Indicador:** ácido ou base fraca cujas formas têm cores diferentes. Muda em p*K*~In~ ± 1. Escolha o que vira **dentro do salto**.

**Polipróticos:** dois saltos se $pK_{a2} - pK_{a1} \ge 4$ e o segundo ácido não for fraco demais. No $\ce{H3PO4}$ (2,1; 7,2; 12,3) aparecem dois; o terceiro não.

**Carbonato com HCl:** fenolftaleína vira em $\ce{CO3^{2-} -> HCO3-}$ (pH 8,3); alaranjado, em $\ce{HCO3- -> H2CO3}$ (pH 3,9).

**Derivadas:** na equivalência, a primeira derivada tem um **pico** e a segunda passa por **zero**.

## Equilíbrio de complexos e EDTA

**Constantes de formação:** sucessivas (*K*~1~, *K*~2~...) e global, $\beta_n = K_1K_2\cdots K_n$. O **efeito quelato** torna ligantes polidentados muito mais estáveis, sobretudo por **entropia**: um quelante libera vários ligantes de uma vez.

**EDTA** ($\ce{H4Y}$) é hexadentado: 2 N e 4 O. Forma complexos **1:1** com qualquer cátion metálico.

$$\ce{M^{n+} + Y^{4-} <=> MY^{(n-4)+}} \qquad K' = \alpha_{\ce{Y^{4-}}}K_f$$

- A forma que complexa é $\ce{Y^{4-}}$, abundante só em pH alto. Daí a **constante condicional** *K*′, que cai em meio ácido.
- Só se titula bem com $K' \ge 10^8$.
- Metais com *K*~f~ muito alto titulam-se em pH baixo: $\ce{Fe^{3+}}$ em pH 2. Os de *K*~f~ menor, em pH alto: $\ce{Mg^{2+}}$ em pH 10.

**Indicadores metalocrômicos:** negro de eriocromo T (vinho com metal, **azul** livre), murexida, calcon. O complexo metal–indicador tem de ser **mais fraco** que o metal–EDTA.

**Dureza da água:**

- pH **10** (tampão $\ce{NH3}$/$\ce{NH4+}$): $\ce{Ca^{2+}}$ + $\ce{Mg^{2+}}$, a dureza **total**.
- pH **12**: o $\ce{Mg(OH)2}$ precipita e só o $\ce{Ca^{2+}}$ é titulado.

**Mascaramento:** cianeto esconde Zn, Cd, Ni, Cu e Hg; fluoreto, Al e Fe(III); trietanolamina, Al, Fe e Mn.

**Modos:** direta; **de retorno** (Al, Ni, que reagem devagar); por deslocamento; indireta (sulfato, via $\ce{Ba^{2+}}$).

## Titulações redox

Na equivalência, os dois pares têm o mesmo potencial: $E_{eq} = \dfrac{n_1E_1^\circ + n_2E_2^\circ}{n_1+n_2}$ (sem $\ce{H+}$ e com coeficientes iguais).

| Titulante | Semirreação | *E*° (V) | Indicador | Observações |
|---|---|---|---|---|
| $\ce{KMnO4}$ | 5 e^–^, a $\ce{Mn^{2+}}$ | 1,51 | ele mesmo (rosa) | $\ce{H2SO4}$; **nunca HCl**; secundário |
| $\ce{K2Cr2O7}$ | 6 e^–^, a 2 $\ce{Cr^{3+}}$ | 1,36 (1,23 a 1,36 nas tabelas) | difenilamina | **primário**; aceita HCl; usado na DQO |
| $\ce{Ce^{4+}}$ | 1 e^–^ | 1,44 (em $\ce{H2SO4}$) | ferroína | muito estável em ácido |
| $\ce{I3-}$ | 2 e^–^ | 0,54 | **amido** (azul) | iodimetria, direta |
| $\ce{Na2S2O3}$ | $\ce{2S2O3^{2-} -> S4O6^{2-}}$ | 0,08 | amido, perto do fim | iodometria, indireta |

**Permanganato e meio:** ácido, 5 elétrons ($\ce{Mn^{2+}}$); neutro, 3 ($\ce{MnO2}$); muito básico, 1 ($\ce{MnO4^{2-}}$).

**Ferro em presença de cloreto:** use dicromato ou o reagente de **Zimmermann–Reinhardt** ($\ce{MnSO4}$, $\ce{H2SO4}$, $\ce{H3PO4}$).

**Permanganato e oxalato:** comece a quente (60 a 80 °C). A reação é lenta no início e acelera com o $\ce{Mn^{2+}}$ formado: **autocatálise**.

**Balancear em meio ácido:** separe as semirreações, acerte O com $\ce{H2O}$, H com $\ce{H+}$ e carga com elétrons, iguale os elétrons e some.

:::foco Onde aprofundar
Harris, capítulos de equilíbrio químico, ácido-base, tampões, titulações e EDTA. Skoog e outros, partes II e III. Baccan, *Química Analítica Quantitativa Elementar*. Atkins e Jones, capítulos de ácidos e bases e de equilíbrios em água. Mahan e Myers, capítulo de equilíbrio iônico.
:::
`;

ACERVO.resumos["1.4"] = String.raw`
:::foco O que a banca já cobrou aqui
Cátions do **Grupo I** de Vogel em três das cinco provas (2021/1, questão 40; 2025/1, questão 13; 2026/2, questão 2) e Grupo V (2022/1, questão 40). Contas de *K*~ps~ (2022/1, questão 5; 2024/1, questões 5 e 43; 2025/1, questão 25). Gravimetria de ferro com amônia, repetida (2024/1, questão 21; 2026/2, questão 9), e água de hidratação (2025/1, questão 29).
:::

:::ideias As quatro ideias que mais rendem
- ***K*~ps~ só se compara no mesmo tipo** 1:1 é *s*²; 1:2 é 4*s*³.
- **Precipita primeiro o que pede menos** Calcule [ânion] = *K*~ps~/[cátion].
- **Grupo I: água quente, amônia** Pb dissolve, Ag complexa, Hg(I) escurece.
- **Fe(OH)₃ se calcina a Fe₂O₃** Só a forma de composição definida vai à balança.
:::

## Solubilidade e Kps

Para $\ce{M_mA_n(s) <=> mM^{n+} + nA^{m-}}$: $K_{ps} = [\ce{M^{n+}}]^m[\ce{A^{m-}}]^n$. O sólido não entra.

| Tipo | Exemplo | *K*~ps~ | *s* |
|---|---|---|---|
| 1:1 | AgCl, $\ce{BaSO4}$ | $s^2$ | $\sqrt{K_{ps}}$ |
| 1:2 ou 2:1 | $\ce{CaF2}$, $\ce{Ag2CrO4}$ | $4s^3$ | $\sqrt[3]{K_{ps}/4}$ |
| 1:3 | $\ce{Fe(OH)3}$ | $27s^4$ | $\sqrt[4]{K_{ps}/27}$ |
| 2:3 | $\ce{Bi2S3}$ | $108s^5$ | $\sqrt[5]{K_{ps}/108}$ |

[[interativo:kps]]

**O que muda a solubilidade:**

- **Íon comum:** diminui. Em excesso grande, pode voltar a aumentar por complexação: AgCl em muito cloreto vira $\ce{[AgCl2]-}$.
- **pH:** sais de ânion básico ($\ce{CO3^{2-}}$, $\ce{S^{2-}}$, $\ce{OH-}$, $\ce{F-}$, $\ce{PO4^{3-}}$) dissolvem mais em **ácido**. AgCl não, porque $\ce{Cl-}$ é base desprezível.
- **Complexação:** aumenta. AgCl dissolve em amônia.
- **Força iônica:** sal inerte aumenta um pouco.
- **Temperatura:** em geral aumenta.

**Vai precipitar?** Calcule $Q$. *Q* > *K*~ps~: precipita. *Q* < *K*~ps~: não. Lembre-se da **diluição** ao misturar volumes.

## Precipitação seletiva

Com vários cátions e um mesmo ânion, calcule para cada um o ânion mínimo. Precipita primeiro o de **menor** valor. A separação é quantitativa se, quando o segundo começa, o primeiro já caiu a menos de 0,1% do inicial.

**Sulfetos e pH:** $\ce{H2S}$ é ácido fraco, e $[\ce{S^{2-}}] \propto 1/[\ce{H+}]^2$. Meio **ácido**: pouco sulfeto, precipitam só os mais insolúveis (CuS, CdS, HgS). Meio **básico**: precipitam também ZnS, MnS, FeS, NiS e CoS.

**Hidróxidos e pH:** $\ce{Fe(OH)3}$ precipita em pH 2 a 3; $\ce{Al(OH)3}$, 4 a 5; $\ce{Mg(OH)2}$, só acima de 10.

**Anfóteros** redissolvem em excesso de NaOH: Al, Zn, Cr, Pb, Sn.

## Análise qualitativa de cátions

| Grupo | Cátions | Reagente de grupo | Forma |
|---|---|---|---|
| I | $\ce{Ag+}$, $\ce{Pb^{2+}}$, $\ce{Hg2^{2+}}$ | HCl diluído | cloretos |
| II | $\ce{Cu^{2+}}$, $\ce{Cd^{2+}}$, $\ce{Bi^{3+}}$, $\ce{Hg^{2+}}$, As, Sb, Sn | $\ce{H2S}$ em HCl | sulfetos |
| III | $\ce{Fe^{3+}}$, $\ce{Al^{3+}}$, $\ce{Cr^{3+}}$, $\ce{Zn^{2+}}$, $\ce{Ni^{2+}}$, $\ce{Co^{2+}}$, $\ce{Mn^{2+}}$ | $\ce{(NH4)2S}$ em $\ce{NH3}$/$\ce{NH4Cl}$ | sulfetos e hidróxidos |
| IV | $\ce{Ca^{2+}}$, $\ce{Sr^{2+}}$, $\ce{Ba^{2+}}$ | $\ce{(NH4)2CO3}$ | carbonatos |
| V | $\ce{Mg^{2+}}$, $\ce{Na+}$, $\ce{K+}$, $\ce{NH4+}$ | **nenhum** | testes individuais |

### Marcha do Grupo I (a mais cobrada)

![Fluxograma da separação de chumbo, prata e mercúrio(I)](img/analitica/r-grupo1.svg)

- **$\ce{PbCl2}$** dissolve em água **quente**. Confirma com cromato: $\ce{PbCrO4}$ amarelo.
- **AgCl** dissolve em amônia como $\ce{[Ag(NH3)2]+}$. Confirma com $\ce{HNO3}$: volta o AgCl branco.
- **$\ce{Hg2Cl2}$** com amônia **se desproporciona**: $\ce{Hg2Cl2 + 2NH3 -> Hg + Hg(NH2)Cl + NH4+ + Cl-}$. Fica cinza-escuro.

:::aviso Chuva de ouro
Os cristais dourados são de **$\ce{PbI2}$**, não de $\ce{PbCl2}$. O cloreto é branco.
:::

**Testes que vale saber:** $\ce{Fe^{3+}}$ com tiocianato, vermelho-sangue; $\ce{Fe^{3+}}$ com ferrocianeto, azul da Prússia; $\ce{Cu^{2+}}$ com amônia, azul intenso; $\ce{Ni^{2+}}$ com dimetilglioxima, rosa; $\ce{NH4+}$ com NaOH a quente, gás que azula o tornassol; $\ce{Ba^{2+}}$ com sulfato, branco insolúvel em ácido.

**Chama:** Na amarela, K violeta, Li carmim, Ca laranja-tijolo, Sr vermelha, Ba verde-amarelada, Cu verde-azulada.

## Gravimetria

O analito é separado como sólido de composição conhecida e **pesado**. É um método absoluto: não precisa de calibração.

**Etapas:** precipitar, digerir, filtrar, lavar, secar ou **calcinar até massa constante**, pesar.

$$\%A = \frac{m_{ppt}\times FG}{m_{amostra}}\times100 \qquad FG = \frac{a\,M_A}{b\,M_{ppt}}$$

| Analito | Precipitado | Forma pesada |
|---|---|---|
| Fe | $\ce{Fe(OH)3.xH2O}$, com $\ce{NH3}$ | $\ce{Fe2O3}$, a 1000 °C (FG = 0,6994) |
| $\ce{SO4^{2-}}$ | $\ce{BaSO4}$ | $\ce{BaSO4}$ |
| $\ce{Cl-}$ | AgCl | AgCl |
| Ca | $\ce{CaC2O4.H2O}$ | $\ce{CaCO3}$ ou CaO |
| Ni | dimetilglioximato | o próprio, a 110 °C |
| Mg | $\ce{MgNH4PO4.6H2O}$ | $\ce{Mg2P2O7}$ |

**Bom precipitado:** pouco solúvel, puro, cristais grandes e composição definida.

**Supersaturação relativa** (von Weimarn) = $(Q - S)/S$. Alta: muita nucleação, partículas finas ou coloide. Baixa: crescimento, cristais grandes. Para reduzi-la: soluções **diluídas**, **quentes**, adição **lenta com agitação**, ajuste de pH. **Precipitação homogênea**, como gerar $\ce{OH-}$ por hidrólise da ureia, é ainda melhor.

**Digestão:** deixar o precipitado quente em contato com a solução. Os cristais pequenos dissolvem e os grandes crescem (Ostwald).

**Contaminação:** adsorção na superfície (lavagem resolve), **oclusão** e **inclusão** (dentro do cristal; exigem reprecipitar) e **pós-precipitação** (não digerir demais).

**Peptização:** lavar coloide com água pura o devolve à solução. Lave com **eletrólito volátil**, como $\ce{NH4NO3}$ ou $\ce{HNO3}$ diluído.

**Água de hidratação:** $n = \dfrac{\%\,\text{perda}}{100}\times\dfrac{M_{hidrato}}{18}$.

## Titulação de precipitação

A mais comum é a **argentometria**, com $\ce{AgNO3}$.

| Método | Titulação | Indicador | Condição |
|---|---|---|---|
| **Mohr** | direta de $\ce{Cl-}$, $\ce{Br-}$ | $\ce{CrO4^{2-}}$, que dá $\ce{Ag2CrO4}$ **vermelho** | pH **7 a 10** |
| **Volhard** | de retorno, com $\ce{SCN-}$ | $\ce{Fe^{3+}}$, que dá $\ce{[FeSCN]^{2+}}$ **vermelho** | meio **ácido** ($\ce{HNO3}$) |
| **Fajans** | direta | fluoresceína, adsorvida no precipitado | pH 7 a 10 |

- **Mohr fora da faixa:** em ácido, o cromato vira dicromato; em base, precipita $\ce{Ag2O}$.
- **Por que o AgCl sai antes do $\ce{Ag2CrO4}$,** se o *K*~ps~ do cromato é menor? Porque o tipo 2:1 exige [$\ce{Ag+}$] **maior** nas concentrações usadas.
- **Volhard com cloreto:** filtre o AgCl ou cubra-o com nitrobenzeno. Ele é mais solúvel que o AgSCN e seria reconvertido.

## Separações e extração

**Extração líquido-líquido:** o soluto se reparte com **coeficiente de partição** $K_D = C_{org}/C_{aq}$. A fração que **sobra** na água após *n* extrações:

$$q = \left(\frac{V_{aq}}{V_{aq} + K_DV_{org}}\right)^n$$

Várias extrações com volumes pequenos rendem mais que uma com o volume total. Com *K*~D~ = 4, 100 mL de água e 100 mL de solvente: uma vez retira 80%; quatro vezes de 25 mL, 94%.

**Razão de distribuição (*D*)** inclui todas as formas e depende do pH. Só a forma **neutra** passa ao orgânico: ácidos extraem-se em pH baixo; aminas, em pH alto; e quelatos metálicos neutros (ditizona, oxina), em pH controlado.

**Troca iônica:** resina catiônica ($\ce{-SO3-}$) ou aniônica ($\ce{-NR3+}$). Afinidade maior para carga maior e para menor raio **hidratado**: $\ce{Li+ < Na+ < K+}$ e +1 < +2 < +3.

**Outras:** destilação, precipitação, extração em fase sólida (SPE), microextração (SPME) e cromatografia, no próximo tópico.

:::foco Onde aprofundar
Vogel, *Química Analítica Qualitativa*, para a marcha dos cátions. Harris, capítulos de solubilidade e de gravimetria. Skoog e outros, capítulos de precipitação. Baccan, *Introdução à Semimicroanálise Qualitativa*. Mahan e Myers, capítulo de equilíbrio iônico.
:::
`;

ACERVO.resumos["1.5"] = String.raw`
:::foco O que a banca já cobrou aqui
É o tópico mais cobrado de Analítica: 21 questões. **Curva de calibração** aparece em quatro das cinco provas (2021/1, questão 24; 2022/1, questão 48; 2025/1, questão 42; 2026/2, questão 22). Nernst e eletrodos (2021/1, questões 5, 12 e 26; 2022/1, questões 9 e 33). Lambert-Beer (2022/1, questão 43; 2024/1, questão 40). Cromatografia (2021/1, questão 9; 2025/1, questão 9; 2026/2, questão 40). Voltametria (2021/1, questão 21; 2026/2, questões 29 e 35). Absorção atômica (2024/1, questão 26; 2026/2, questão 45). DSC (2025/1, questão 36).
:::

:::ideias As quatro ideias que mais rendem
- **59,2 mV por década, divididos por *n*** Cátion sobe, ânion desce.
- **A é linear, T é exponencial** *A* = 1 deixa passar 10% da luz.
- **Fase reversa: apolar sai por último** Coluna C18 retém o mais apolar.
- **Curva analítica: divida pela inclinação** Desconte o branco antes.
:::

## Potenciometria e eletrodos

Mede-se o **potencial** com corrente praticamente **nula**.

$$E_{cel} = E_{ind} - E_{ref} + E_j \qquad E = E^\circ - \frac{0{,}0592}{n}\log Q$$

| Eletrodo | Exemplo | Responde a | Variação por década |
|---|---|---|---|
| 1ª classe | Cu em $\ce{Cu^{2+}}$ | seu cátion | +59/*n* mV |
| 2ª classe | Ag/AgCl em $\ce{Cl-}$ | ânion | –59 mV |
| redox inerte | Pt em $\ce{Fe^{3+}}$/$\ce{Fe^{2+}}$ | razão ox/red | 59/*n* mV |
| membrana (EIS) | vidro para $\ce{H+}$; $\ce{LaF3}$ para $\ce{F-}$ | íon seletivo | ±59/*z* mV |

**Referências, contra o ENH a 25 °C:** Ag/AgCl saturado, **+0,197 a +0,199 V**, conforme a tabela; calomelano saturado, **+0,244 V**. Para converter: **$E_{ENH} = E_{medido} + E_{ref}$**.

**Eletrodo de vidro combinado:** membrana indicadora e referência no mesmo corpo. $E = K - 0{,}0592\,\text{pH}$. Calibração com dois ou três tampões.

- **Erro alcalino:** pH alto e muito $\ce{Na+}$: leitura **menor** que a real.
- **Erro ácido:** pH abaixo de 0,5: leitura **maior** que a real.
- Guarde **hidratado**, em KCl. A incerteza típica é de 0,02 unidade.

**Equação de Nikolsky**, com interferente *j*: $E = K + \dfrac{0{,}0592}{z}\log\left(a_i + k_{ij}a_j^{z_i/z_j}\right)$. Quanto menor $k_{ij}$, mais seletivo.

**Titulação potenciométrica:** a equivalência sai do pico da primeira derivada. Serve para soluções coloridas ou turvas.

## Voltametria

Aplica-se um **potencial** e mede-se a **corrente**. Três eletrodos:

- **trabalho:** onde ocorre a reação (carbono vítreo, Pt, Au, Hg);
- **referência:** potencial fixo, quase sem corrente;
- **auxiliar:** fecha o circuito e conduz a corrente (Pt).

**Transporte de massa** leva o analito ao eletrodo: **difusão**, **migração** e **convecção**. **Transferência de carga** é a troca de elétrons na superfície. Para a corrente depender só da difusão: sem agitação e com excesso de **eletrólito suporte**.

**Correntes:** **faradaica**, da reação, obedece à lei de Faraday e é proporcional a *C*. **Capacitiva**, do carregamento da dupla camada, é ruído de fundo. As técnicas de pulso reduzem a capacitiva e melhoram a detecção.

| Técnica | Característica | Equação |
|---|---|---|
| polarografia | gota de mercúrio | Ilkovic: $i_d = 708\,nD^{1/2}m^{2/3}t^{1/6}C$ |
| voltametria cíclica | varre ida e volta; estuda mecanismos | Randles–Sevcik: $i_p \propto n^{3/2}AD^{1/2}Cv^{1/2}$ |
| pulso diferencial, onda quadrada | muito sensíveis | detecção de 10^–8^ mol/L |
| redissolução anódica | pré-concentra metais em Hg | detecção de 10^–10^ mol/L |
| amperometria | potencial fixo | sensor de $\ce{O2}$ (Clark), glicosímetro |
| coulometria | mede a carga total | $Q = nFN$; não precisa de padrão |

![Voltamograma cíclico de um par reversível](img/analitica/r-voltam.svg "Par reversível a 25 °C: separação dos picos de 59/n mV e correntes de pico iguais.")

**Eletrodo gotejante de mercúrio:** superfície renovada, **alto sobrepotencial para $\ce{H2}$** (ótimo para reduções até –2 V em meio básico) e formação de amálgamas. Limite: o Hg **se oxida** perto de +0,25 V, e por isso não serve para potenciais anódicos. É tóxico.

**Condutometria:** mede a condutância. Ótima para titulações de soluções turvas.

## Espectrofotometria e Lambert-Beer

$$A = \varepsilon\,b\,c \qquad A = -\log T \qquad T = \frac{P}{P_0}$$

| *A* | *T* |
|---|---|
| 0 | 100% |
| 0,30 | 50% |
| 1 | 10% |
| 2 | 1% |

- ε: absortividade molar, L mol^–1^ cm^–1^. Depende da substância, de λ e do solvente, **não** de *b* nem de *c*.
- Faixa de melhor exatidão: *A* entre 0,2 e 0,8.
- Absorbâncias **se somam**: $A = \sum\varepsilon_ibc_i$. Mistura de dois componentes: meça em dois λ.
- A cor vista é a **complementar** da absorvida.

**Desvios:** concentração alta (> 0,01 mol/L), equilíbrio químico, luz **policromática**, luz espúria, espalhamento.

**Ponto isosbéstico:** λ em que duas formas têm o mesmo ε. Indica só duas espécies em equilíbrio.

**Instrumento:** fonte (tungstênio no visível, deutério no UV), monocromador, cela (quartzo no UV, vidro no visível), detector.

**Fluorescência:** sinal proporcional à potência da fonte e à concentração baixa. Cerca de mil vezes mais sensível que a absorção, com detector a 90°.

## Espectrometria atômica

| Técnica | Atomização | O que se mede | Precisa de lâmpada? |
|---|---|---|---|
| **AAS** de chama | ar–acetileno, 2300 °C | luz **absorvida** | sim, **cátodo oco** do elemento |
| AAS de forno de grafite | até 3000 °C | luz absorvida | sim; detecta μg/L |
| fotometria de chama | chama | luz **emitida** | não; Na, K, Li, Ca |
| **ICP-OES** | plasma de Ar, 6000 a 10000 K | luz emitida | não; **multielementar** |
| ICP-MS | plasma de Ar | razão *m/z* | não; detecta ng/L |

**Sequência na chama:** nebulização, dessolvatação, vaporização, atomização, excitação.

**Serve para** metais e semimetais, no teor **total**. Não identifica a forma química nem moléculas.

**Interferências:**

- **Espectral:** linhas sobrepostas ou fundo. Corretor de deutério ou Zeeman.
- **Química:** composto refratário. Fosfato prende o cálcio; adicione **lantânio** (agente liberador). Al, Ti e V pedem chama de $\ce{N2O}$–acetileno.
- **Ionização:** Na e K perdem elétrons. Adicione **césio** como supressor.
- **Física:** viscosidade e tensão superficial. Iguale a **matriz** dos padrões.

## Cromatografia

Separação pela distribuição diferente do analito entre uma fase **estacionária** e uma **móvel**.

[[interativo:cromato]]

| Parâmetro | Expressão | Sentido |
|---|---|---|
| tempo de retenção *t*~R~ | injeção até o máximo do pico | qualitativo |
| tempo morto *t*~M~ | composto não retido | |
| fator de retenção | $k = \dfrac{t_R - t_M}{t_M}$ | ideal de 2 a 10 |
| seletividade | $\alpha = k_2/k_1$ | ≥ 1 |
| pratos teóricos | $N = 16\left(\dfrac{t_R}{W}\right)^2$ | eficiência |
| altura do prato | $H = L/N$ | quanto menor, melhor |
| resolução | $R_s = \dfrac{2(t_{R2} - t_{R1})}{W_1 + W_2}$ | 1,5 é completa |

Pico gaussiano: **$W = 4\sigma$**, em que σ é o **desvio padrão**, não a variância. A **área** do pico é proporcional à quantidade.

**Equação da resolução:** $R_s = \dfrac{\sqrt N}{4}\cdot\dfrac{\alpha - 1}{\alpha}\cdot\dfrac{k_2}{1 + k_2}$. Mudar α é o que mais ajuda. Dobrar a coluna só dá $\sqrt2$.

**van Deemter:** $H = A + \dfrac{B}{u} + Cu$. *A*, caminhos múltiplos; *B*, difusão longitudinal; *C*, transferência de massa. Há uma velocidade ótima. Partículas menores reduzem *H*: é a base da UHPLC.

| Modo | Estacionária | Móvel | Sai primeiro |
|---|---|---|---|
| **fase normal** | polar (sílica) | apolar (hexano) | o mais **apolar** |
| **fase reversa** | apolar (C18) | polar (água + metanol) | o mais **polar** |
| troca iônica | carregada | tampão | o de menor carga |
| exclusão por tamanho | porosa | qualquer | o **maior** |
| afinidade | ligante específico | tampão | o que não se liga |
| gasosa | líquido em capilar | He, $\ce{H2}$, $\ce{N2}$ | o mais **volátil** |

**Detectores de CG:** FID (ionização em chama: quase tudo que tem C–H), TCD (universal), ECD (halogênios, muito sensível), MS (identifica). **De HPLC:** UV-DAD, fluorescência, índice de refração, MS.

**Gradiente de solvente** (HPLC) e **programação de temperatura** (CG) resolvem misturas de retenção muito diferente.

## Análise térmica

| Técnica | Mede | Vê |
|---|---|---|
| **TG** | massa contra *T* | desidratação, decomposição, oxidação |
| **DTG** | derivada da massa | separa etapas próximas |
| **DTA** | diferença de temperatura | eventos endo e exotérmicos |
| **DSC** | **fluxo de calor** | os mesmos eventos, com ΔH pela área |

![Curvas TG e DSC esquemáticas com desidratação, cristalização, fusão e decomposição](img/analitica/r-termica.svg "Desidratação e decomposição mudam a massa. Cristalização e fusão não aparecem na TG.")

| Evento | Sinal no DSC | Forma | Perda de massa |
|---|---|---|---|
| desidratação | endotérmico | **larga** | sim |
| fusão | endotérmico | aguda | não |
| cristalização | **exotérmico** | aguda | não |
| transição vítrea | degrau na linha de base | – | não |
| combustão | exotérmico | intensa | sim |

**Exemplo clássico, $\ce{CaC2O4.H2O}$:** perde $\ce{H2O}$ (200 °C), CO (500 °C) e $\ce{CO2}$ (700 °C), e sobra CaO.

## Calibração instrumental

| Estratégia | Como se faz | Corrige |
|---|---|---|
| **padrão externo** | curva com soluções-padrão | nada: exige matriz simples |
| **adição de padrão** | adiciona-se analito à própria amostra e extrapola-se | efeito de **matriz** |
| **padrão interno** | substância diferente, igual em tudo; usa-se a **razão** dos sinais | variações de **injeção** e do instrumento |

**Receita para a curva analítica na prova:**

1. Desconte o branco.
2. Calcule sinal/concentração para cada padrão. Se for constante, é linear.
3. Divida o sinal da amostra por essa inclinação.
4. Multiplique pelo fator de **diluição**, se houver.

**Adição de padrão:** no gráfico de sinal contra concentração adicionada, a reta cruza o eixo *x* em $-C_{amostra}$.

:::foco Onde aprofundar
Skoog, Holler e Crouch, *Princípios de Análise Instrumental*. Harris, capítulos de eletroquímica, espectrofotometria, espectroscopia atômica e cromatografia. Collins, Braga e Bonato, *Fundamentos de Cromatografia*. Brett e Oliveira-Brett, *Eletroquímica*.
:::
`;
