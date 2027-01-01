/* Resumos de Físico-Química. Texto em markdown simples; fórmulas em $...$ (KaTeX + mhchem). */
ACERVO.resumos["5.1"] = String.raw`
:::foco O que a banca já cobrou aqui
É o tópico mais cobrado da área: 27 questões em cinco provas. Aparecem sempre: lei de Hess e entalpias de formação (2021/1, questão 14; 2022/1, questão 14; 2024/1, questão 45; 2026/2, questão 32), ΔU e *q* de gás ideal (2025/1, questões 4 e 12; 2026/2, questão 17), sinais de ΔG, ΔH e ΔS (2021/1, questões 10 e 45; 2022/1, questão 28), propriedades coligativas e Raoult (2021/1, questão 25; 2022/1, questão 25; 2024/1, questão 23; 2025/1, questão 43).
:::

:::ideias As quatro ideias que mais rendem
- **Gás ideal: U só depende de T** Isotérmico significa ΔU = 0, sem conta.
- **Produtos menos reagentes** Com $\Delta_f H^\circ$ e coeficientes, resolve toda a termoquímica.
- **ΔG = ΔH – TΔS** Sinais iguais: a temperatura decide. Sinais opostos: não decide.
- **Coligativa conta partículas** Dissociar aumenta; complexar ou associar diminui.
:::

## Gases e primeira lei

### Equações de estado

O **gás ideal** obedece a $pV = nRT$. Valores de *R*: 8,314 J K^–1^ mol^–1^ = 0,08206 L atm K^–1^ mol^–1^ = 0,08314 L bar K^–1^ mol^–1^. Entre dois estados da mesma amostra:

$$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$$

| Lei | Constante | Relação |
|---|---|---|
| Boyle | *T* | $p_1V_1 = p_2V_2$ |
| Charles | *p* | $V_1/T_1 = V_2/T_2$ |
| Gay-Lussac | *V* | $p_1/T_1 = p_2/T_2$ |
| Dalton | mistura | $p_i = x_i\,p_{total}$ |

O **gás real** se desvia a pressão alta e temperatura baixa. A equação de van der Waals corrige os dois defeitos do modelo:

$$\left(p + \frac{an^2}{V^2}\right)(V - nb) = nRT$$

*a* mede a atração entre as moléculas e *b*, o volume que elas ocupam. O fator de compressibilidade $Z = pV_m/RT$ resume o desvio: *Z* < 1 quando a atração domina, *Z* > 1 quando a repulsão domina.

### Teoria cinética

A energia cinética média só depende de *T*: $\bar E_c = \tfrac{3}{2}RT$ por mol. A velocidade quadrática média é $v_{rms} = \sqrt{3RT/M}$. Gás mais leve é mais rápido, e daí vem a lei de Graham da efusão: $v_1/v_2 = \sqrt{M_2/M_1}$.

### Primeira lei

$$\Delta U = q + w$$

Convenção: **positivo é o que entra no sistema**. Gás que expande realiza trabalho e tem *w* < 0. Energia interna é **função de estado**: só importam o início e o fim. Calor e trabalho são **funções de caminho**.

| Processo (gás ideal) | *w* | *q* | ΔU |
|---|---|---|---|
| isotérmico reversível | $-nRT\ln(V_2/V_1)$ | $-w$ | **0** |
| isocórico | **0** | $nC_V\Delta T$ | $nC_V\Delta T$ |
| isobárico | $-p\Delta V$ | $nC_P\Delta T$ | $nC_V\Delta T$ |
| adiabático | $nC_V\Delta T$ | **0** | $nC_V\Delta T$ |
| expansão livre (vácuo) | 0 | 0 | 0 |

No adiabático reversível vale $pV^\gamma$ constante, com $\gamma = C_P/C_V$. O gás que expande esfria.

**Processo reversível** é aquele em que o sistema fica em equilíbrio a cada passo. É infinitamente lento e fornece o **trabalho máximo**.

### Capacidades caloríficas

Para gás ideal, $C_{P,m} - C_{V,m} = R$.

| Gás | $C_{V,m}$ | $C_{P,m}$ |
|---|---|---|
| monoatômico | 3/2 *R* = 12,5 | 5/2 *R* = 20,8 |
| diatômico (temperatura ambiente) | 5/2 *R* = 20,8 | 7/2 *R* = 29,1 |

Unidade: J K^–1^ mol^–1^. O diatômico tem mais dois graus de liberdade, de rotação.

## Termoquímica

**Entalpia** é $H = U + pV$. Serve porque, a pressão constante, $q_p = \Delta H$. A volume constante, $q_V = \Delta U$. Entre as duas: $\Delta H = \Delta U + \Delta n_{gás}RT$.

**Entalpia padrão de formação**, $\Delta_f H^\circ$: formação de 1 mol a partir dos elementos no estado padrão. Vale **zero** para os elementos na forma de referência.

$$\Delta_r H^\circ = \sum \nu\,\Delta_f H^\circ(\text{produtos}) - \sum \nu\,\Delta_f H^\circ(\text{reagentes})$$

**Lei de Hess:** some equações como números. Inverter troca o sinal; multiplicar multiplica ΔH.

**Por energias de ligação** (valor aproximado, só para gases): $\Delta H \approx \sum E(\text{quebradas}) - \sum E(\text{formadas})$. Repare que a ordem é a oposta.

**Lei de Kirchhoff**, para mudar de temperatura: $\Delta H(T_2) = \Delta H(T_1) + \Delta C_P(T_2 - T_1)$.

**Calorimetria.** O calor da reação é o oposto do que o calorímetro recebeu: $q_{r} = -C_{cal}\Delta T$. Bomba calorimétrica tem volume constante e mede ΔU. Copo de isopor está a pressão constante e mede ΔH.

:::aviso Estado físico e coeficiente
São os dois erros mais comuns. $\ce{H2O(l)}$ e $\ce{H2O(g)}$ diferem em 44 kJ/mol. Se a espécie está em solução (aq), some a entalpia de solução à de formação.
:::

## Entropia e segunda lei

$$dS = \frac{\delta q_{rev}}{T} \qquad \Delta S_{universo} = \Delta S_{sis} + \Delta S_{viz} \ge 0$$

A entropia mede a dispersão da energia entre os estados disponíveis: $S = k_B\ln W$ (Boltzmann). A **terceira lei** fixa o zero: cristal perfeito a 0 K tem *S* = 0. Por isso existem entropias **absolutas**, sempre positivas, até para elementos.

**Como prever o sinal:** formar gás, fundir, evaporar, dissolver sólidos iônicos de baixa carga e misturar aumentam *S*. Consumir gás, condensar e cristalizar diminuem.

| Situação | Fórmula |
|---|---|
| gás ideal, *T* e *V* | $\Delta S = nC_V\ln\dfrac{T_2}{T_1} + nR\ln\dfrac{V_2}{V_1}$ |
| gás ideal, *T* e *p* | $\Delta S = nC_P\ln\dfrac{T_2}{T_1} - nR\ln\dfrac{p_2}{p_1}$ |
| mudança de fase em equilíbrio | $\Delta S = \Delta H/T$ |
| mistura de gases ideais | $\Delta S = -nR\sum x_i\ln x_i$ |
| vizinhança | $\Delta S_{viz} = -\Delta H/T$ |

**Máquinas térmicas:** o rendimento máximo (Carnot) é $\eta = 1 - T_{fria}/T_{quente}$.

## Energia livre e potencial químico

$$G = H - TS \qquad \Delta G = \Delta H - T\Delta S$$

A *T* e *p* constantes: **ΔG < 0** espontâneo, **ΔG = 0** equilíbrio, **ΔG > 0** espontâneo no sentido inverso. ΔG também é o trabalho máximo não expansivo, como o elétrico de uma pilha. A volume constante, o critério é a energia de Helmholtz, $A = U - TS$.

| ΔH | ΔS | Espontâneo |
|---|---|---|
| – | + | em qualquer temperatura |
| + | – | nunca |
| – | – | só abaixo de *T* = ΔH/ΔS |
| + | + | só acima de *T* = ΔH/ΔS |

[[interativo:gibbs]]

**Potencial químico** (μ) é a energia livre molar parcial: $\mu_i = (\partial G/\partial n_i)_{T,p,n_j}$. Para substância pura, $\mu = G_m$. A matéria vai sempre **do maior μ para o menor μ**, e no equilíbrio μ é igual em todas as fases.

$$d\mu = -S_m\,dT + V_m\,dp$$

- Aquecer **diminui** μ, com inclinação $-S_m$.
- Aumentar a pressão **aumenta** μ, com inclinação $+V_m$.
- Gás ideal: $\mu = \mu^\circ + RT\ln(p/p^\circ)$. Solução ideal: $\mu = \mu^* + RT\ln x$.

**Outras relações que aparecem:** Gibbs–Helmholtz, $\left[\partial(G/T)/\partial T\right]_p = -H/T^2$, e as de Maxwell, como $(\partial S/\partial V)_T = (\partial p/\partial T)_V$.

## Equilíbrio químico

$$\Delta G = \Delta G^\circ + RT\ln Q \qquad \Delta G^\circ = -RT\ln K$$

*Q* < *K*: a reação avança. *Q* > *K*: recua. *Q* = *K*: equilíbrio. **ΔG = 0** no equilíbrio, sempre. **ΔG° = 0** só quando *K* = 1.

| $\Delta G^\circ$ a 25 °C (kJ/mol) | *K* |
|---|---|
| –17,1 | 1000 |
| –5,7 | 10 |
| 0 | 1 |
| +5,7 | 0,1 |

**Escrever *K*:** produtos sobre reagentes, coeficientes como expoentes. Sólidos e líquidos puros não entram. $K_p = K_c(RT)^{\Delta n}$.

**Cálculo com tabela** (início, variação, equilíbrio): a linha da variação obedece aos coeficientes. Use a concentração conhecida no equilíbrio para achar a variação.

**Inverter** a reação dá 1/*K*. **Multiplicar** por *n* dá $K^n$. **Somar** reações multiplica os *K*.

### Le Chatelier

| Perturbação | Para onde vai | *K* muda? |
|---|---|---|
| adicionar reagente | produtos | não |
| reduzir o volume | lado com menos mols de gás | não |
| gás inerte a volume constante | não desloca | não |
| catalisador | não desloca, só acelera | não |
| aquecer | sentido endotérmico | **sim** |

Só a temperatura muda *K*, pela equação de van 't Hoff:

$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

## Equilíbrio de fases

**Regra das fases de Gibbs:** $F = C - P + 2$, em que *F* são os graus de liberdade, *C* os componentes e *P* as fases. Água pura: uma fase, *F* = 2 (área); duas fases, *F* = 1 (linha); três fases, *F* = 0 (**ponto triplo**).

![Potencial químico de cada fase contra a temperatura, e diagrama de fases da água](img/fisico/r-fases.svg "À esquerda, vence a fase de menor μ; os cruzamentos são a fusão e a ebulição. À direita, a linha sólido–líquido da água é inclinada para a esquerda.")

**Equação de Clapeyron**, exata para qualquer linha do diagrama:

$$\frac{dp}{dT} = \frac{\Delta H}{T\Delta V}$$

Na água, a fusão tem ΔV < 0 (o gelo é menos denso). Por isso a linha sólido–líquido tem inclinação **negativa**: apertar o gelo o derrete. Na maioria das substâncias a inclinação é positiva.

**Clausius–Clapeyron**, para líquido–vapor e sólido–vapor:

$$\ln\frac{p_2}{p_1} = -\frac{\Delta_{vap}H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

Um líquido **ferve** quando sua pressão de vapor iguala a pressão externa. Acima do **ponto crítico** não há mais distinção entre líquido e gás: é o fluido supercrítico, usado na extração com $\ce{CO2}$.

## Soluções e propriedades coligativas

**Raoult** (solvente, ou todos os componentes na solução ideal): $p_A = x_A p_A^0$. **Henry** (soluto diluído, como gás dissolvido): $p_B = x_B K_B$. Gás dissolve **menos** em água quente.

### Duas substâncias voláteis

![Diagrama pressão–composição do sistema benzeno e tolueno](img/fisico/r-raoult.svg "Questão 23 de 2024/1: líquido com x = 0,50 em equilíbrio com vapor de y = 0,75, a 50 mmHg.")

- Líquido: $P = x_A p_A^0 + x_B p_B^0$.
- Vapor: $y_A = x_A p_A^0/P$. É sempre **mais rico no mais volátil**, e é por isso que a destilação funciona.
- **Desvio positivo:** interações A–B mais fracas que A–A e B–B, pressão acima da ideal, azeótropo de **mínimo** ponto de ebulição (etanol e água).
- **Desvio negativo:** interações A–B mais fortes, pressão abaixo da ideal, azeótropo de **máximo** (acetona e clorofórmio; HCl e água).

### Soluto não volátil

| Propriedade | Equação |
|---|---|
| abaixamento da pressão de vapor | $\Delta P = x_{soluto}P^0$ |
| elevação do ponto de ebulição | $\Delta T_e = i\,K_e\,b$ |
| abaixamento do ponto de congelamento | $\Delta T_c = i\,K_c\,b$ |
| pressão osmótica | $\Pi = i\,C\,RT$ |

*b* é a molalidade (mol por kg de solvente). Para a água, $K_c$ = 1,86 e $K_e$ = 0,512 K kg mol^–1^. **Fator de van 't Hoff:** $i = 1 + \alpha(n - 1)$. Glicose 1, NaCl 2, $\ce{CaCl2}$ 3.

Todas têm a mesma causa: o soluto **abaixa o μ do solvente** na solução. A pressão osmótica é a mais sensível, e por isso serve para medir a massa molar de polímeros e proteínas.

## Eletroquímica

$$\Delta G = -nFE \qquad E = E^\circ - \frac{RT}{nF}\ln Q = E^\circ - \frac{0{,}0592}{n}\log Q\ (25\ ^\circ\text{C})$$

- $E^\circ_{pilha} = E^\circ_{cátodo} - E^\circ_{ânodo}$, usando os dois **potenciais de redução** como estão na tabela. Não multiplique *E*° por coeficiente.
- **Ânodo** oxida; **cátodo** reduz. Na pilha, o ânodo é negativo. Na eletrólise, é positivo.
- *E* > 0 é espontâneo. No equilíbrio, *E* = 0 e $\log K = nE^\circ/0{,}0592$.
- Metal com *E*° < 0 oxida com facilidade e reduz $\ce{H+}$ a $\ce{H2}$.
- **Somar semirreações:** some ΔG°, não *E*°.
- **Faraday:** $m = \dfrac{I\,t\,M}{nF}$, com *F* = 96485 C/mol.

**Notação:** ânodo à esquerda, cátodo à direita. Pilha de Daniell: $\ce{Zn(s) | Zn^{2+}(aq) || Cu^{2+}(aq) | Cu(s)}$, 1,10 V.

:::foco Onde aprofundar
Atkins e de Paula, *Físico-Química*, volume 1, capítulos dos gases, das leis da termodinâmica, das transformações físicas e do equilíbrio. Atkins e Jones, *Princípios de Química*, os mesmos temas em nível introdutório. Mahan e Myers, capítulos de termodinâmica e equilíbrio. Burrows, volume 1. OpenStax, *Chemistry: Atoms First 2e*, capítulos de termoquímica, soluções e equilíbrio (gratuito).
:::
`;

ACERVO.resumos["5.2"] = String.raw`
:::foco O que a banca já cobrou aqui
Ordem de ligação e magnetismo por orbitais moleculares (2021/1, questões 16, 31 e 46; 2025/1, questão 40). Fundamentos da teoria dos orbitais moleculares, com a **mesma questão repetida** em 2022/1 (questão 1) e 2024/1 (questão 6). Números quânticos (2021/1, questão 23; 2022/1, questões 20 e 34). Energia de fótons, Bohr e Rydberg (2022/1, questão 10; 2025/1, questão 30; 2026/2, questão 37). Incerteza e Born–Oppenheimer (2026/2, questões 43 e 11).
:::

:::ideias As quatro ideias que mais rendem
- **Ordem = (ligantes – antiligantes)/2** Maior ordem: ligação mais curta e mais forte.
- **O₂ é paramagnético** Dois elétrons desemparelhados nos orbitais $\pi^*$.
- **Energia soma, comprimento de onda não** $E = hc/\lambda$: some os inversos de λ.
- **$|m_l| \le l \le n-1$** Resolve qualquer questão de números quânticos.
:::

## Origens da teoria quântica

- **Planck (1900):** a energia de osciladores é quantizada, $E = h\nu$. Resolveu a catástrofe do ultravioleta na radiação do corpo negro.
- **Einstein (1905), efeito fotoelétrico:** a luz vem em fótons. $E_{cin} = h\nu - \Phi$. Abaixo da frequência limite nenhum elétron sai, por mais intensa que seja a luz. Intensidade muda o **número** de elétrons; frequência muda a **energia** deles.
- **De Broglie (1924):** partículas têm comportamento de onda, $\lambda = h/p = h/mv$.
- **Davisson e Germer (1927):** difração de elétrons, a prova experimental.

$$E = h\nu = \frac{hc}{\lambda} = hc\tilde\nu \qquad h = 6{,}626\times10^{-34}\ \text{J s}$$

Número útil: λ (nm) = 1240/*E* (eV).

### Átomo de Bohr

$$E_n = -13{,}6\,\frac{Z^2}{n^2}\ \text{eV} \qquad r_n = 52{,}9\,\frac{n^2}{Z}\ \text{pm}$$

Equação de Rydberg: $\dfrac{1}{\lambda} = R_H Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$, com $R_H$ = 1,097 × 10^7^ m^–1^.

| Série | Chega em | Região |
|---|---|---|
| Lyman | *n* = 1 | ultravioleta |
| Balmer | *n* = 2 | visível |
| Paschen | *n* = 3 | infravermelho |

**Emissão** é queda para *n* menor; **absorção** é subida. O modelo acerta o hidrogênio e os íons de um elétron ($\ce{He+}$, $\ce{Li^{2+}}$) e falha com dois ou mais. Ele também viola o princípio da incerteza, porque supõe órbitas definidas.

## Princípios da mecânica quântica

1. O estado é descrito pela **função de onda** ψ. A densidade de probabilidade é $|\psi|^2$ (Born).
2. Toda grandeza observável tem um **operador**. Medir dá um dos autovalores dele.
3. A energia sai da **equação de Schrödinger**: $\hat H\psi = E\psi$.

Uma ψ aceitável é contínua, unívoca, finita e normalizável.

**Princípio da incerteza (Heisenberg):** $\Delta x\,\Delta p_x \ge \hbar/2$. Posição e momento não podem ser conhecidos ao mesmo tempo com precisão arbitrária.

### Modelos com solução exata

| Modelo | Energia | Serve para |
|---|---|---|
| partícula na caixa | $E_n = \dfrac{n^2h^2}{8mL^2}$, *n* = 1, 2, 3... | elétrons π em cadeias conjugadas |
| oscilador harmônico | $E_v = (v + \tfrac{1}{2})h\nu$, *v* = 0, 1, 2... | vibração |
| rotor rígido | $E_J = hcB\,J(J+1)$, *J* = 0, 1, 2... | rotação |
| átomo de hidrogênio | $E_n = -13{,}6/n^2$ eV | orbitais atômicos |

O que guardar:

- Confinar **quantiza**. Caixa maior ou partícula mais pesada: níveis mais próximos.
- Por isso conjugação longa absorve em λ **maior**: o β-caroteno é laranja, e o eteno é incolor.
- Há **energia do ponto zero** na caixa ($h^2/8mL^2$) e no oscilador ($h\nu/2$). O rotor não tem.
- Quanto mais nós, maior a energia. O nível *n* da caixa tem *n* – 1 nós.
- **Tunelamento:** a partícula atravessa barreiras mais altas que sua energia. A probabilidade cai com a largura da barreira e com a raiz da massa.

## Átomos e números quânticos

| Número | Valores | O que define |
|---|---|---|
| *n* principal | 1, 2, 3... | tamanho e energia |
| *l* momento angular | 0 a *n* – 1 | forma: s, p, d, f |
| *m*~l~ magnético | –*l* a +*l* | orientação |
| *m*~s~ spin | +½ ou –½ | spin do elétron |

![Orbitais 2p, 3d xy e 3d z²](img/fisico/x-orbitais.webp "Superfícies de mesma amplitude calculadas com as funções de onda do hidrogênio. As cores são as fases.")

**Contagens:** 2*l* + 1 orbitais por subcamada, *n*^2^ orbitais por camada, 2*n*^2^ elétrons por camada.

**Nós:** totais *n* – 1; angulares *l*; radiais *n* – *l* – 1. O 2s tem um nó radial; o 2p, um angular.

**Regras de preenchimento:**

- **Aufbau:** energia crescente, 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s.
- **Pauli:** dois elétrons no mesmo átomo não têm os quatro números iguais. No máximo dois por orbital, com spins opostos.
- **Hund:** em orbitais degenerados, primeiro um em cada, com spins paralelos.

**Exceções:** Cr é [Ar] 3d^5^ 4s^1^ e Cu é [Ar] 3d^10^ 4s^1^. **Ionização** retira primeiro o elétron de maior *n*: Fe^2+^ é [Ar] 3d^6^, sem 4s.

**Átomos com vários elétrons:** a energia depende de *n* e *l*, porque os orbitais penetram de forma diferente. Penetração: s > p > d > f. Carga efetiva: $Z_{ef} = Z - \sigma$.

**Termos espectroscópicos:** $^{2S+1}L_J$. O número 2*S* + 1 é a **multiplicidade**: 1 singleto, 2 dubleto, 3 tripleto. Pela regra de Hund, o estado fundamental tem o maior *S*.

## Orbitais moleculares

**Born–Oppenheimer:** os núcleos são muito mais pesados, então os elétrons são tratados num campo de núcleos **parados**. Repetir o cálculo para cada geometria gera a curva de energia potencial.

**CLOA:** cada orbital molecular é combinação linear de orbitais atômicos.

- *N* orbitais atômicos dão *N* moleculares.
- **Ligante:** combinação em fase, densidade **entre** os núcleos, energia menor.
- **Antiligante** (marcado com asterisco): fora de fase, **nó** entre os núcleos, energia maior. Sobe mais do que o ligante desce.
- **Não ligante:** energia quase igual à do átomo. É o análogo do par livre.

**Condições para combinar bem:** simetria adequada, energias próximas e boa sobreposição.

**σ** tem simetria cilíndrica em torno do eixo; **π** tem um plano nodal que contém o eixo. Em moléculas com centro de inversão, *g* é par e *u* é ímpar: ligantes $\sigma_g$ e $\pi_u$, antiligantes $\sigma_u^*$ e $\pi_g^*$.

**TOM e ligação de valência (TLV):**

| | TLV | TOM |
|---|---|---|
| elétrons | localizados em pares | espalhados na molécula |
| hibridização | sim | não precisa |
| antiligantes | não existem | existem |
| explica $\ce{O2}$ paramagnético | não | sim |
| explica espectros eletrônicos | não | sim |

## Moléculas diatômicas

Até o $\ce{N2}$, a ordem é $\sigma_{2s} < \sigma^*_{2s} < \pi_{2p} < \sigma_{2p} < \pi^*_{2p} < \sigma^*_{2p}$. Em $\ce{O2}$, $\ce{F2}$ e $\ce{Ne2}$, o $\sigma_{2p}$ fica **abaixo** do $\pi_{2p}$. A inversão vem da mistura s–p, forte quando os orbitais 2s e 2p têm energias próximas.

[[interativo:diatomicas]]

| Molécula | e^–^ de valência | Ordem | Magnetismo | Comprimento (pm) | Energia (kJ/mol) |
|---|---|---|---|---|---|
| $\ce{Li2}$ | 2 | 1 | diamagnética | 267 | 105 |
| $\ce{B2}$ | 6 | 1 | **paramagnética** | 159 | 290 |
| $\ce{C2}$ | 8 | 2 | diamagnética | 124 | 600 |
| $\ce{N2}$ | 10 | 3 | diamagnética | 110 | 945 |
| $\ce{O2}$ | 12 | 2 | **paramagnética** | 121 | 498 |
| $\ce{F2}$ | 14 | 1 | diamagnética | 141 | 159 |

**Íons:** tirar um elétron do $\ce{N2}$ remove um **ligante** e a ordem cai para 2,5. Tirar do $\ce{O2}$ remove um **antiligante** e a ordem sobe para 2,5.

$\ce{O2+}$ 2,5 | $\ce{O2}$ 2 | $\ce{O2-}$ 1,5 | $\ce{O2^{2-}}$ 1.

**Heteronucleares:** o átomo mais eletronegativo contribui mais para o ligante, e o menos eletronegativo, para o antiligante. O CO é isoeletrônico do $\ce{N2}$ (ordem 3). Seu HOMO fica concentrado no **carbono**, e é por ele que o CO se liga aos metais. O NO tem 11 elétrons, ordem 2,5 e um elétron desemparelhado.

**Hückel, para sistemas π:** eteno, $\alpha \pm \beta$. Butadieno, $\alpha \pm 1{,}618\beta$ e $\alpha \pm 0{,}618\beta$. Benzeno, $\alpha \pm 2\beta$ e $\alpha \pm \beta$ (duplos). A energia de deslocalização do benzeno é 2β.

## Espectroscopia molecular

![Regiões do espectro eletromagnético e o que cada uma excita na molécula](img/fisico/r-espectro.svg)

| Técnica | O que muda | Regra de seleção principal | Informa |
|---|---|---|---|
| micro-ondas | rotação | dipolo **permanente**; Δ*J* = ±1 | comprimento de ligação |
| infravermelho | vibração | dipolo tem de **variar**; Δ*v* = ±1 | grupos funcionais, força da ligação |
| Raman | vibração e rotação | **polarizabilidade** tem de variar | moléculas simétricas |
| UV-visível | elétrons de valência | spin não muda (Δ*S* = 0) | conjugação, concentração |
| RMN | spin nuclear | núcleo com *I* ≠ 0 | vizinhança química |
| RPE | spin eletrônico | elétron desemparelhado | radicais e metais |

**Rotação:** linhas igualmente espaçadas de 2*B*, com $B = h/8\pi^2cI$ e $I = \mu r^2$. Mede *r* com grande precisão.

**Vibração:** $\tilde\nu = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}$, em que *k* é a constante de força e μ a **massa reduzida**, $m_1m_2/(m_1+m_2)$. Ligação mais forte vibra em número de onda maior (C≡C > C=C > C–C); átomo mais pesado, em menor (C–H 2900, C–D 2100 cm^–1^).

**Modos normais:** 3*N* – 6 para moléculas não lineares, **3*N* – 5** para lineares. Água: 3, todos ativos no IV. $\ce{CO2}$: 4, e o estiramento simétrico **não** aparece no IV, porque o dipolo não varia; aparece no Raman.

**Exclusão mútua:** com centro de inversão, nenhum modo é ativo ao mesmo tempo em IV e Raman.

**Eletrônica:** transições $\pi\to\pi^*$ são intensas; $n\to\pi^*$, fracas. O princípio de **Franck–Condon** diz que os núcleos não se movem durante a transição: ela é vertical no gráfico de energia.

**Depois de absorver** (diagrama de Jablonski): relaxação vibracional, conversão interna (S~1~ → S~0~, sem luz), **fluorescência** (S~1~ → S~0~, 10^–9^ s), cruzamento intersistema (S~1~ → T~1~) e **fosforescência** (T~1~ → S~0~, de 10^–3^ s a segundos, porque é proibida por spin). A fluorescência sai em λ **maior** que a absorção: deslocamento de Stokes.

**RMN de ^1^H:** deslocamento químico (proteção), integração (número de H) e multiplicidade (*n* + 1).

:::foco Onde aprofundar
Atkins e de Paula, *Físico-Química*, volume 2, capítulos de teoria quântica, estrutura atômica, estrutura molecular e espectroscopia. Atkins e Jones, capítulos de átomos e ligações. Burrows, volume 1. Shriver e Atkins, *Química Inorgânica*, capítulo de estrutura molecular. OpenStax, *Chemistry: Atoms First 2e*, capítulos 3 a 5 (gratuito).
:::
`;

ACERVO.resumos["5.3"] = String.raw`
:::foco O que a banca já cobrou aqui
Ordem a partir do mecanismo (2021/1, questão 19; 2022/1, questão 45). Energia de ativação, colisões e desvio de Arrhenius (2021/1, questão 49; 2022/1, questão 23; 2024/1, questão 10; 2026/2, questão 8). Ligação entre cinética e equilíbrio (2024/1, questão 14). Efeito do catalisador com conta (2026/2, questão 27). Adsorção (2022/1, questão 49; 2025/1, questão 35).
:::

:::ideias As quatro ideias que mais rendem
- **A etapa lenta manda** A lei de velocidade é a dela, não a da equação global.
- **Ordem é experimental** Molecularidade é teórica e só vale para etapa elementar.
- **5,7 kJ/mol por fator de 10** A 300 K, é o preço de cada potência na velocidade.
- **Catalisador não muda K** Abaixa as duas barreiras e chega antes ao mesmo lugar.
:::

## Velocidade e lei de velocidade

Para $a\ce{A} + b\ce{B} \to c\ce{C}$:

$$v = -\frac{1}{a}\frac{d[\ce{A}]}{dt} = -\frac{1}{b}\frac{d[\ce{B}]}{dt} = \frac{1}{c}\frac{d[\ce{C}]}{dt}$$

**Lei de velocidade:** $v = k[\ce{A}]^m[\ce{B}]^n$. Os expoentes *m* e *n* são as **ordens parciais**, e a soma é a ordem global. São obtidos por **experimento**: não têm relação obrigatória com os coeficientes.

**Método das velocidades iniciais:** mude uma concentração por vez. Dobrou [A] e a velocidade não mudou: ordem 0. Dobrou: ordem 1. Quadruplicou: ordem 2. **Isolamento:** com grande excesso de B, a reação parece depender só de A (pseudoprimeira ordem).

**O que altera a velocidade:** concentração, temperatura, catalisador, superfície de contato, natureza dos reagentes, solvente.

**Unidade de *k*:** (mol/L)^1–n^ s^–1^. Ela denuncia a ordem: mol L^–1^ s^–1^ (0), s^–1^ (1), L mol^–1^ s^–1^ (2).

## Leis integradas e meia-vida

| Ordem | Lei integrada | Gráfico que dá reta | Meia-vida |
|---|---|---|---|
| 0 | $[\ce{A}] = [\ce{A}]_0 - kt$ | [A] contra *t* | $[\ce{A}]_0/2k$ |
| 1 | $\ln[\ce{A}] = \ln[\ce{A}]_0 - kt$ | ln[A] contra *t* | $0{,}693/k$ |
| 2 | $1/[\ce{A}] = 1/[\ce{A}]_0 + kt$ | 1/[A] contra *t* | $1/(k[\ce{A}]_0)$ |

![Três gráficos de concentração, logaritmo e inverso contra o tempo](img/fisico/r-ordens.svg "A mesma reação de primeira ordem nos três gráficos: só ln[A] dá uma reta.")

**Só na primeira ordem a meia-vida é constante.** Por isso ela é usada em decaimento radioativo: após *n* meias-vidas, sobra $(1/2)^n$.

## Mecanismos de reação

Um **mecanismo** é uma sequência de **etapas elementares**. Nelas, e só nelas, o coeficiente é o expoente. Um mecanismo é aceitável quando a soma das etapas dá a equação global e a lei prevista concorda com a experimental. Ele pode ser refutado, mas não provado.

**Intermediário** é formado e depois consumido; fica num mínimo de energia. **Estado de transição** é o topo da barreira; não se isola. **Catalisador** é consumido e depois regenerado.

### Três ferramentas

1. **Etapa determinante:** a etapa muito mais lenta dita a lei.
2. **Pré-equilíbrio:** etapa rápida e reversível antes da lenta. Use *K* para trocar o intermediário por reagentes. Exemplo: $\ce{2NO <=> N2O2}$ rápida, depois $\ce{N2O2 + O2 -> 2NO2}$ lenta, dá $v = kK[\ce{NO}]^2[\ce{O2}]$.
3. **Estado estacionário:** para intermediário muito reativo, faça $d[\ce{I}]/dt = 0$. É a base da equação de Michaelis–Menten e do mecanismo de Lindemann.

### Reações consecutivas, A → B → C

[[interativo:consecutivas]]

- Se *k*~1~ ≪ *k*~2~, B quase não se acumula e $[\ce{C}] = [\ce{A}]_0(1 - e^{-k_1t})$.
- Se *k*~1~ ≫ *k*~2~, B se acumula e $[\ce{C}] \approx [\ce{A}]_0(1 - e^{-k_2t})$.
- O máximo de B ocorre em $t_{max} = \dfrac{\ln(k_1/k_2)}{k_1 - k_2}$. É o momento de parar, se B for o produto desejado.

**Paralelas** (A → B e A → C): a razão entre os produtos é a razão das constantes. Isso é **controle cinético**. No **controle termodinâmico**, com tempo e temperatura altos, vence o mais estável.

**Opostas** (A ⇌ B): no equilíbrio as velocidades se igualam, e $K = k_{direta}/k_{inversa}$.

**Em cadeia:** iniciação, propagação, ramificação e terminação. Explosões vêm da ramificação.

## Temperatura e energia de ativação

$$k = A\,e^{-E_a/RT} \qquad \ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

Gráfico de ln *k* contra 1/*T*: reta com inclinação $-E_a/R$ e interseção ln *A*. Barreira maior significa maior sensibilidade à temperatura.

![Distribuição de energias em duas temperaturas e perfil de reação com e sem catalisador](img/fisico/r-barreira.svg "Aquecer aumenta a fração de moléculas acima da barreira. O catalisador abaixa a barreira.")

**Teoria das colisões:** é preciso colidir, com energia ≥ *E*~a~ e com orientação correta. $k = P\,\sigma\bar v_{rel}N_A\,e^{-E_a/RT}$. Ao aquecer 10 °C, a frequência de colisões sobe só 2%, mas a fração com energia suficiente pode dobrar.

**Teoria do estado de transição (Eyring):** reagentes em equilíbrio com o complexo ativado.

$$k = \frac{k_BT}{h}\,e^{\Delta S^\ddagger/R}\,e^{-\Delta H^\ddagger/RT}$$

ΔS^‡^ negativo sugere etapa **associativa**, em que duas espécies viram uma; positivo, **dissociativa**.

**Ligação com a termodinâmica:** $E_{a,direta} - E_{a,inversa} = \Delta H$. Velocidade e espontaneidade são independentes: a conversão de diamante em grafita é espontânea e não se observa.

**Desvios de Arrhenius:** em baixa temperatura, o **tunelamento** de H ou de elétrons mantém *k* acima do previsto, e a curva achata. O efeito isotópico $k_H/k_D$ até 7 indica que a ligação C–H se rompe na etapa lenta; bem acima disso, tunelamento.

## Catálise

O catalisador oferece **outro caminho**, com barreira menor. Acelera os dois sentidos na mesma proporção, não muda ΔG, ΔH nem *K*, e é regenerado.

$$\frac{k_{cat}}{k} = e^{\Delta E_a/RT} \qquad \Delta E_a = RT\ln(\text{fator})$$

- **Homogênea:** mesma fase. Ácido–base geral e específica, complexos de metais.
- **Heterogênea:** outra fase, em geral um sólido. Etapas: difusão, adsorção, reação, dessorção, difusão. Mecanismos de **Langmuir–Hinshelwood** (os dois reagentes adsorvidos) e **Eley–Rideal** (um adsorvido e outro do gás).
- **Enzimática:** detalhada no tópico 4.2.
- **Princípio de Sabatier:** a interação com o catalisador não pode ser nem fraca nem forte demais.

## Soluções e líquidos

### Estrutura e propriedades

Num líquido há ordem de **curto alcance** e nenhuma de longo alcance. As moléculas se movem, mas ficam presas entre vizinhas.

- **Viscosidade (η):** resistência ao escoamento. Nos líquidos **cai** com a temperatura, $\eta \propto e^{E_a/RT}$. Nos gases **sobe**.
- **Tensão superficial (γ):** energia para criar área. Cai com a temperatura e zera no ponto crítico. Tensoativos a reduzem até a concentração micelar crítica.
- **Capilaridade:** $h = \dfrac{2\gamma\cos\theta}{\rho g r}$. Água sobe no vidro (adesão > coesão); mercúrio desce.
- **Laplace:** $\Delta p = 2\gamma/r$. Gota pequena tem pressão interna maior e maior pressão de vapor (equação de Kelvin).

### Difusão

**Primeira lei de Fick:** $J = -D\,\dfrac{dc}{dx}$. O fluxo vai do mais concentrado para o menos. **Segunda lei:** $\dfrac{\partial c}{\partial t} = D\,\dfrac{\partial^2c}{\partial x^2}$.

**Stokes–Einstein:** $D = \dfrac{k_BT}{6\pi\eta r}$. Partícula menor, líquido quente ou menos viscoso: difusão mais rápida. **Distância típica:** $\sqrt{\langle x^2\rangle} = \sqrt{2Dt}$. Com *D* ≈ 10^–9^ m^2^/s, uma molécula leva 0,5 s para andar 30 μm e cerca de 14 horas para andar 1 cm.

### Reações em solução

O solvente prende os reagentes numa **gaiola**, e eles colidem muitas vezes antes de se separar.

- **Controle por difusão:** toda colisão reage. $k_d = \dfrac{8RT}{3\eta}$, cerca de 7 × 10^9^ L mol^–1^ s^–1^ em água a 25 °C. É o limite máximo. Exemplo: $\ce{H+ + OH-}$.
- **Controle por ativação:** a barreira é o que limita, e vale Arrhenius normal.
- **Efeito salino primário:** em reação entre íons, força iônica maior **acelera** cargas de mesmo sinal e **retarda** cargas opostas: $\log k = \log k_0 + 2A z_Az_B\sqrt{I}$.

### Íons em solução

- **Condutividade molar:** $\Lambda_m = \kappa/c$. Eletrólito forte segue Kohlrausch, $\Lambda_m = \Lambda_m^\circ - K\sqrt{c}$. No fraco, ela sobe de repente ao diluir, porque a dissociação aumenta (Ostwald).
- **Migração independente:** $\Lambda_m^\circ = \nu_+\lambda_+ + \nu_-\lambda_-$.
- **$\ce{H+}$ e $\ce{OH-}$** têm condutividade muito alta pelo mecanismo de **Grotthuss**: a carga salta entre moléculas de água, sem que o íon viaje.
- **Debye–Hückel:** cada íon é cercado por uma atmosfera de carga oposta. $\log\gamma_\pm = -0{,}509\,|z_+z_-|\sqrt{I}$, com $I = \tfrac{1}{2}\sum c_iz_i^2$.

## Superfícies e adsorção

Átomos da superfície têm menos vizinhos que os de dentro e, por isso, energia extra. A adsorção compensa esse déficit. Como a entropia do gás cai, a adsorção espontânea é **exotérmica**.

| | Fisissorção | Quimissorção |
|---|---|---|
| força | van der Waals | ligação química |
| ΔH (kJ/mol) | –5 a –40 | –40 a –400 |
| específica | não | sim |
| camadas | várias | uma |
| reversível | sim | em geral não |
| temperatura | diminui sempre | sobe até um máximo, depois cai |

**Isoterma de Langmuir** (sítios iguais, uma camada, sem interação entre adsorvidos):

$$\theta = \frac{Kp}{1 + Kp}$$

Pressão baixa: θ ≈ *Kp*. Pressão alta: θ → 1, superfície saturada. Com dissociação, troque *Kp* por $\sqrt{Kp}$.

![Isotermas de Langmuir em duas temperaturas e efeito da temperatura na fisissorção e na quimissorção](img/fisico/r-adsorcao.svg)

**Outras isotermas:** **Freundlich**, $q = K_Fp^{1/n}$, empírica, para superfícies heterogêneas. **BET**, multicamadas: com $\ce{N2}$ a 77 K, mede a **área superficial** de sólidos.

:::foco Onde aprofundar
Atkins e de Paula, *Físico-Química*, volume 2, capítulos de velocidade das reações, dinâmica molecular e processos em superfícies. Atkins e Jones, capítulo de cinética química. Mahan e Myers, capítulo de cinética. Burrows, volume 1. OpenStax, *Chemistry: Atoms First 2e*, capítulo de cinética (gratuito).
:::
`;
