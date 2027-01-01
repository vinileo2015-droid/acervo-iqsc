/* Resumos de Química Inorgânica. Texto em markdown simples; fórmulas em $...$ (KaTeX + mhchem). */
ACERVO.resumos["2.1"] = String.raw`
:::foco O que a banca já cobrou aqui
Penetração orbital e configuração do cromo (2024/1, questão 31; 2025/1, questão 44). Energia de ionização descendo o grupo (2025/1, questão 38). Fórmula por balanço de carga (2025/1, questão 32). Meia-vida do $\ce{^{11}C}$ (2026/2, questão 23).
:::

:::ideias As quatro ideias que mais rendem
- **Raio cresce para baixo e para a esquerda** Energia de ionização, o contrário.
- **Cr 3d⁵ 4s¹ e Cu 3d¹⁰ 4s¹** As exceções que caem.
- **Na ionização, o 4s sai primeiro** $\ce{Fe^{2+}}$ é 3d⁶, sem 4s.
- **Sobra (1/2)ⁿ** Conte as meias-vidas e eleve.
:::

## Configuração eletrônica e tabela periódica

**Preenchimento (aufbau):** 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s. Mais Pauli (dois por orbital, spins opostos) e Hund (um em cada degenerado antes de emparelhar).

**Blocos:** s (grupos 1 e 2), p (13 a 18), d (3 a 12), f (lantanídeos e actinídeos). O **período** é o maior *n*; o **grupo** dá os elétrons de valência.

**Penetração e blindagem.** Um elétron que penetra até perto do núcleo sente maior carga. Penetração: **s > p > d > f**. Por isso, na mesma camada, *E*(s) < *E*(p) < *E*(d) < *E*(f).

**Carga nuclear efetiva:** $Z_{ef} = Z - S$. Regras de **Slater** para a blindagem *S* sobre um elétron s ou p:

- cada elétron do mesmo grupo (*n*s, *n*p): 0,35 (no 1s, 0,30);
- cada elétron da camada *n* – 1: 0,85;
- cada elétron mais interno: 1,00.

Para um elétron **d** ou **f**: 0,35 no mesmo grupo e 1,00 para todos os de dentro. Exemplo, elétron 2p do N: S = 4 × 0,35 + 2 × 0,85 = 3,10, e $Z_{ef}$ = 3,90.

**Exceções** por energias próximas de 3d e 4s: Cr [Ar] 3d^5^ 4s^1^; Cu [Ar] 3d^10^ 4s^1^. Também Mo, Ag, Au e Pd (4d^10^).

**Íons:** retire primeiro os elétrons de maior *n*. Fe, [Ar] 3d^6^ 4s^2^; $\ce{Fe^{2+}}$, 3d^6^; $\ce{Fe^{3+}}$, 3d^5^.

## Propriedades periódicas

![Primeira energia de ionização dos elementos de hidrogênio a xenônio](img/inorganica/r-ionizacao.svg "Picos nos gases nobres, vales nos metais alcalinos. As quedas de Be para B e de N para O são as exceções cobradas.")

| Propriedade | No período, para a direita | No grupo, para baixo |
|---|---|---|
| raio atômico | diminui | aumenta |
| energia de ionização | aumenta | diminui |
| afinidade eletrônica | em geral aumenta | em geral diminui |
| eletronegatividade | aumenta | diminui |
| caráter metálico | diminui | aumenta |

**Exceções da energia de ionização:**

- **Be > B:** o 2p do B é mais blindado que o 2s.
- **N > O:** no O há repulsão entre dois elétrons emparelhados no mesmo 2p.
- **Ga ≈ Al:** os 3d blindam mal (contração do bloco d).

**Saltos entre ionizações sucessivas** revelam o grupo: no Al, a 4ª energia é enorme, porque rompe o caroço.

**Afinidade eletrônica:** a maior é a do **Cl** (349 kJ/mol), não a do F. O flúor é pequeno demais, e os elétrons se repelem. A do N é praticamente nula.

**Eletronegatividade:** Pauling (energias de ligação), Mulliken ($\tfrac12(I + A_e)$), Allred–Rochow ($Z_{ef}/r^2$).

**Relação diagonal:** Li com Mg, Be com Al, B com Si. Razão carga/raio parecida.

**Par inerte:** nos elementos pesados dos grupos 13 a 15, o estado dois abaixo do máximo é o mais estável: Tl(I), Pb(II), Bi(III).

## Estados de oxidação e fórmulas

**Regras:** elemento puro, 0; íon simples, a carga; F, sempre –1; O, –2 (peróxido –1, superóxido –½, $\ce{OF2}$ +2); H, +1 (hidreto metálico –1); a soma é a carga total.

**Fórmulas iônicas:** cruze as cargas e simplifique. $\ce{Fe^{3+}}$ com $\ce{P2O7^{4-}}$: $\ce{Fe4(P2O7)3}$.

| Ânion | Nome | Ânion | Nome |
|---|---|---|---|
| $\ce{NO2-}$ / $\ce{NO3-}$ | nitrito / nitrato | $\ce{ClO-}$ / $\ce{ClO2-}$ | hipoclorito / clorito |
| $\ce{SO3^{2-}}$ / $\ce{SO4^{2-}}$ | sulfito / sulfato | $\ce{ClO3-}$ / $\ce{ClO4-}$ | clorato / perclorato |
| $\ce{PO4^{3-}}$ / $\ce{P2O7^{4-}}$ | fosfato / pirofosfato | $\ce{CrO4^{2-}}$ / $\ce{Cr2O7^{2-}}$ | cromato / dicromato |
| $\ce{S2O3^{2-}}$ | tiossulfato | $\ce{MnO4-}$ / $\ce{MnO4^{2-}}$ | permanganato / manganato |

**Diagramas de redox:**

- **Latimer:** potenciais em linha. Uma espécie **se desproporciona** se o *E*° à direita é maior que o da esquerda. Exemplo: $\ce{Cu+}$, com 0,16 à esquerda e 0,52 à direita.
- **Frost:** *nE*° contra número de oxidação. Ponto mais baixo, mais estável. Ponto **acima** da reta entre os vizinhos desproporciona.
- **Pourbaix:** *E* contra pH, para corrosão.

**Estequiometria essencial:** mols = *m*/*M* = *CV* = *pV*/*RT*. Ache o reagente limitante dividindo os mols pelo coeficiente: o menor limita.

## Química nuclear

**Notação:** $\ce{^{A}_{Z}X}$. *A* é massa e *Z* é número de prótons. Isótopos têm mesmo *Z*; isóbaros, mesmo *A*; isótonos, mesmo número de nêutrons.

| Decaimento | Emissão | *A* | *Z* | Quando |
|---|---|---|---|---|
| α | $\ce{^4_2He}$ | –4 | –2 | núcleos pesados (*Z* > 83) |
| β^–^ | elétron e antineutrino | 0 | +1 | **excesso de nêutrons** |
| β^+^ | pósitron e neutrino | 0 | –1 | excesso de prótons |
| captura eletrônica | raio X e neutrino | 0 | –1 | excesso de prótons |
| γ | fóton | 0 | 0 | núcleo excitado |

**Balanço:** some *A* e *Z* dos dois lados. $\ce{^{14}_6C -> ^{14}_7N + e-}$.

**Cinética, sempre de primeira ordem:**

$$N = N_0e^{-\lambda t} = N_0\left(\tfrac12\right)^{t/t_{1/2}} \qquad t_{1/2} = \frac{0{,}693}{\lambda} \qquad \text{atividade} = \lambda N$$

A meia-vida **não** depende de temperatura, pressão nem forma química. **Datação com $\ce{^{14}C}$:** 5730 anos, até cerca de 50 mil anos.

**Energia de ligação:** $E = \Delta m\,c^2$. 1 u = 931,5 MeV. A curva por núcleon tem o máximo perto do **Fe-56**: núcleos leves liberam energia na **fusão**, e pesados, na **fissão**.

**Usos:** $\ce{^{99m}Tc}$ (imagem), $\ce{^{18}F}$ e $\ce{^{11}C}$ (PET), $\ce{^{131}I}$ (tireoide), $\ce{^{60}Co}$ (radioterapia e esterilização).

:::foco Onde aprofundar
Shriver e Atkins, *Química Inorgânica*, capítulo de estrutura atômica. Atkins e Jones, capítulos de átomos, periodicidade e química nuclear. Mahan e Myers, capítulos de estrutura atômica, propriedades periódicas e núcleo. OpenStax, *Chemistry: Atoms First 2e*, capítulos 2, 3 e 20 (gratuito).
:::
`;

ACERVO.resumos["2.2"] = String.raw`
:::foco O que a banca já cobrou aqui
Número de coordenação no NaCl (2026/2, questão 5). Energia reticular por carga e raio (2024/1, questão 11; 2026/2, questão 10). Raios de íons do mesmo grupo e isoeletrônicos (2025/1, questão 22). **Silício dopado com arsênio**, repetida em 2024/1 (questão 16) e 2025/1 (questão 26).
:::

:::ideias As quatro ideias que mais rendem
- **CsCl 8:8, NaCl 6:6, ZnS 4:4** Na 1:1, os dois números são iguais.
- **Carga manda, raio desempata** Energia reticular: MgO bate NaCl.
- **Isoeletrônicos: mais prótons, menor** $\ce{P^{3-}} > \ce{S^{2-}} > \ce{Cl-}$.
- **Grupo 15 no Si é tipo n** Grupo 13, tipo p.
:::

## Estruturas cristalinas

**Célula unitária:** menor porção que, repetida, gera o cristal. Contribuição de cada posição: vértice 1/8, aresta 1/4, face 1/2, centro 1.

### Empacotamento de esferas iguais

| Estrutura | Átomos por célula | Coordenação | Ocupação | Aresta e raio | Exemplos |
|---|---|---|---|---|---|
| cúbica simples | 1 | 6 | 52% | $a = 2r$ | Po |
| cúbica de corpo centrado (ccc) | 2 | 8 | 68% | $a = 4r/\sqrt3$ | Fe, Na, W |
| cúbica de face centrada (cfc) | 4 | **12** | **74%** | $a = 2\sqrt2\,r$ | Cu, Ag, Au, Al |
| hexagonal compacta (hc) | 2 | **12** | **74%** | | Mg, Zn, Ti |

cfc é o empilhamento **ABCABC**; hc é **ABAB**. Num arranjo compacto de *N* esferas há *N* interstícios **octaédricos** e 2*N* **tetraédricos**.

**Densidade:** $d = \dfrac{Z\,M}{N_A\,a^3}$, com *Z* fórmulas por célula.

### Estruturas iônicas

[[interativo:celula]]

| Tipo | Ânions | Cátions ocupam | Coordenação | *Z* | Outros exemplos |
|---|---|---|---|---|---|
| **CsCl** | cúbico simples | o centro do cubo | **8:8** | 1 | CsBr, TlCl |
| **NaCl** | cfc | todos os octaédricos | **6:6** | 4 | KBr, MgO, AgCl |
| **ZnS blenda** | cfc | metade dos tetraédricos | **4:4** | 4 | CuCl, GaAs |
| **ZnS wurtzita** | hc | metade dos tetraédricos | 4:4 | 2 | ZnO, AlN |
| **$\ce{CaF2}$ fluorita** | cátions em cfc | $\ce{F-}$ em todos os tetraédricos | **8:4** | 4 | $\ce{SrF2}$, $\ce{UO2}$ |
| **$\ce{TiO2}$ rutilo** | quase hc | metade dos octaédricos | **6:3** | 2 | $\ce{SnO2}$, $\ce{MnO2}$ |
| **NiAs** | hc | todos os octaédricos | 6:6 | 2 | FeS |
| **perovskita $\ce{ABX3}$** | | A no centro, B nos vértices, X nas arestas | 12, 6 | 1 | $\ce{CaTiO3}$ |

**Regra da estequiometria:** em $\ce{M_aX_b}$, (coordenação de M) × *a* = (coordenação de X) × *b*.

**Regra da razão de raios**, *r*~+~/*r*~–~, para prever a coordenação:

| Razão | Coordenação | Tipo |
|---|---|---|
| 0,225 a 0,414 | 4, tetraédrica | ZnS |
| 0,414 a 0,732 | 6, octaédrica | NaCl |
| acima de 0,732 | 8, cúbica | CsCl |

É uma guia, com muitas exceções.

**Defeitos:** **Schottky**, falta um par de íons (diminui a densidade; NaCl). **Frenkel**, um íon muda para um interstício (densidade igual; AgCl, AgBr). Centros F: elétrons presos em vacâncias de ânion, que dão cor.

## Raio iônico

- Cátion é **menor** que o átomo; ânion é **maior**.
- No grupo, cresce para baixo.
- **Série isoeletrônica:** o mesmo número de elétrons; quanto mais prótons, menor.

$\ce{N^{3-}} > \ce{O^{2-}} > \ce{F-} > \ce{Na+} > \ce{Mg^{2+}} > \ce{Al^{3+}}$ (10 elétrons). $\ce{P^{3-}} > \ce{S^{2-}} > \ce{Cl-} > \ce{K+} > \ce{Ca^{2+}}$ (18 elétrons).

- Carga maior no mesmo elemento: menor. $\ce{Fe^{3+}}$ < $\ce{Fe^{2+}}$.
- Maior coordenação: raio um pouco maior.
- **Contração lantanídica:** de $\ce{La^{3+}}$ a $\ce{Lu^{3+}}$ o raio cai, porque os 4f blindam mal. Zr e Hf ficam quase iguais.

**Regras de Fajans** (caráter covalente em sal): cátion pequeno e muito carregado, ânion grande e polarizável. $\ce{AlCl3}$ é mais covalente que NaCl; AgI, mais que AgF.

## Energia reticular

É a energia para separar 1 mol do sólido em íons gasosos. Não se mede diretamente: calcula-se pelo ciclo de **Born–Haber** ou por modelo.

$$U = \frac{N_A\,A\,|z_+z_-|e^2}{4\pi\varepsilon_0r_0}\left(1 - \frac{1}{n}\right) \qquad \text{(Born–Landé)}$$

$$U \approx \frac{K\,\nu\,|z_+z_-|}{r_+ + r_-} \qquad \text{(Kapustinskii)}$$

*A* é a constante de **Madelung**, que depende só da geometria: CsCl 1,763; NaCl 1,748; ZnS 1,638. O *n* de Born mede a compressibilidade (5 a 12).

| Sólido | *U* (kJ/mol) | Ponto de fusão (°C) |
|---|---|---|
| NaF | 926 | 993 |
| NaCl | 787 | 801 |
| NaBr | 752 | 747 |
| NaI | 705 | 661 |
| CaO | 3400 | 2600 |
| MgO | 3850 | 2850 |

**Ciclo de Born–Haber do NaCl:**

$$\Delta_fH = \Delta_{sub}H + E_I + \tfrac12E_{lig} - A_e - U$$

$-411 = 107 + 496 + 122 - 349 - U$, logo *U* = 787 kJ/mol.

Tabelas diferentes dão números um pouco diferentes: o *Atoms First*, da OpenStax, usa 769 kJ/mol para o NaCl. Use os dados do enunciado.

**Consequências de *U* grande:** sólido duro, fusão alta, em geral menos solúvel. A solubilidade depende da competição entre *U* e a **energia de hidratação**. Íons de tamanhos muito diferentes dão sais mais solúveis: LiF pouco, CsF muito. **Estabilidade térmica de carbonatos** cresce com o raio do cátion: $\ce{MgCO3}$ decompõe a 300 °C; $\ce{BaCO3}$, a 1360 °C.

## Metais, bandas e semicondutores

Num sólido, *N* orbitais atômicos formam *N* níveis tão próximos que viram **bandas**.

![Bandas de energia de metal, semicondutor e isolante, e níveis de dopagem](img/inorganica/r-bandas.svg)

| Material | Lacuna (eV) | Condutividade ao aquecer |
|---|---|---|
| metal | nenhuma | **diminui** |
| semicondutor | Ge 0,7; Si 1,1; GaAs 1,4 | **aumenta** |
| isolante | diamante 5,5 | quase nula |

**Intrínseco:** puro, elétrons e buracos em igual número. **Extrínseco:** dopado.

- **Tipo n:** dopante do grupo **15** (P, As, Sb) no Si. Elétron a mais, nível **doador** perto da banda de condução.
- **Tipo p:** dopante do grupo **13** (B, Al, Ga). Buraco, nível **aceitador** perto da banda de valência.

**Supercondutores** têm resistência nula abaixo de *T*~c~ e expulsam o campo magnético (efeito Meissner).

**Tipos de sólido:** iônico (NaCl), metálico (Cu), covalente em rede (diamante, $\ce{SiO2}$), molecular (gelo, $\ce{I2}$).

:::foco Onde aprofundar
Shriver e Atkins, capítulo de estruturas dos sólidos simples. Atkins e Jones, capítulos de líquidos e sólidos e de ligação iônica. Lee, *Química Inorgânica não tão Concisa*, capítulo de ligação iônica. Mahan e Myers, capítulo de sólidos. OpenStax, *Chemistry: Atoms First 2e*, capítulo de líquidos e sólidos (gratuito).
:::
`;

ACERVO.resumos["2.3"] = String.raw`
:::foco O que a banca já cobrou aqui
Grupos pontuais (2024/1, questão 37; 2025/1, questão 10; 2026/2, questão 25). Hibridização do enxofre (2022/1, questão 41). Geometria e polaridade (2021/1, questão 1). Comprimento de ligação com caráter de dupla (2025/1, questão 16). Forças intermoleculares em clatratos (2026/2, questão 19).
:::

:::ideias As quatro ideias que mais rendem
- **Conte domínios, não ligações** Par livre vale um; dupla vale um.
- **Água é *C*₂ᵥ, amônia é *C*₃ᵥ** Metano *T*~d~, $\ce{BF3}$ *D*₃ₕ.
- **Até 16 elétrons, linear** De 17 a 20, angular.
- **Ligação de H exige F, O ou N** E um par livre do outro lado.
:::

## Lewis e carga formal

**Receita:** some os elétrons de valência (ajuste pela carga); ligue o átomo central (o menos eletronegativo, nunca H); complete os octetos dos terminais; o resto vai ao central; se faltar octeto nele, faça duplas.

**Carga formal:** $CF = V - L - \tfrac12B$ (valência, elétrons livres, elétrons de ligação). A melhor estrutura tem cargas formais pequenas e a negativa no mais eletronegativo.

**Exceções ao octeto:** incompleto ($\ce{BF3}$, $\ce{BeCl2}$); ímpar (NO, $\ce{NO2}$); expandido, a partir do 3º período ($\ce{SF6}$, $\ce{PCl5}$, $\ce{XeF4}$).

**Ressonância:** várias estruturas para uma molécula só. No $\ce{CO3^{2-}}$, três C–O iguais de ordem 4/3.

## VSEPR e geometria

Domínios eletrônicos se afastam ao máximo. Repulsão: par livre–par livre > par livre–ligante > ligante–ligante. **Arranjo** inclui os pares livres; **geometria** só descreve os átomos.

![Modelos de moléculas com dois a seis domínios](img/inorganica/x-vsepr.webp)

| Domínios | Arranjo | Pares livres | Geometria | Exemplo | Ângulo |
|---|---|---|---|---|---|
| 2 | linear | 0 | linear | $\ce{CO2}$, $\ce{BeCl2}$ | 180° |
| 3 | trigonal plano | 0 | trigonal plana | $\ce{BF3}$, $\ce{SO3}$ | 120° |
| 3 | | 1 | angular | $\ce{SO2}$, $\ce{O3}$ | 119°, 117° |
| 4 | tetraédrico | 0 | tetraédrica | $\ce{CH4}$ | 109,5° |
| 4 | | 1 | piramidal | $\ce{NH3}$ | 107° |
| 4 | | 2 | angular | $\ce{H2O}$, $\ce{Cl2O}$ | 104,5°, 111° |
| 5 | bipirâmide trigonal | 0 | bipirâmide trigonal | $\ce{PCl5}$ | 90° e 120° |
| 5 | | 1 | gangorra | $\ce{SF4}$ | |
| 5 | | 2 | em T | $\ce{ClF3}$ | 87,5° |
| 5 | | 3 | linear | $\ce{XeF2}$, $\ce{I3-}$ | 180° |
| 6 | octaédrico | 0 | octaédrica | $\ce{SF6}$ | 90° |
| 6 | | 1 | pirâmide quadrada | $\ce{BrF5}$ | |
| 6 | | 2 | quadrado-planar | $\ce{XeF4}$ | 90° |

Na bipirâmide, os pares livres ocupam as posições **equatoriais**.

**Polaridade:** molécula com ligações polares só é apolar se os dipolos se cancelam: $\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$, $\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF4}$.

**Ajustes finos do ângulo:** átomo central maior reduz ($\ce{NH3}$ 107°, $\ce{PH3}$ 93°); ligante mais eletronegativo reduz ($\ce{NF3}$ 102°).

## Hibridização

| Domínios | Hibridização | Geometria do arranjo |
|---|---|---|
| 2 | sp | linear |
| 3 | sp^2^ | trigonal |
| 4 | sp^3^ | tetraédrico |
| 5 | sp^3^d | bipirâmide trigonal |
| 6 | sp^3^d^2^ | octaédrico |

**Regra de Bent:** substituintes eletronegativos preferem orbitais com mais caráter **p**; pares livres preferem mais caráter **s**.

Os orbitais d quase não participam nas moléculas do bloco p. Os rótulos sp^3^d e sp^3^d^2^ continuam em uso como nome para 5 e 6 domínios, e é assim que aparecem na prova.

## Comprimento e energia de ligação

- Ligação simples: soma dos **raios covalentes**.
- Maior **ordem**: mais curta e mais forte.
- Átomos maiores: mais longa e mais fraca. HF 565, HCl 431, HBr 366, HI 299 kJ/mol.
- **Exceção:** a F–F (159 kJ/mol) é mais fraca que a Cl–Cl (243), pela repulsão entre pares livres.
- **Caráter iônico** encurta a ligação: $d = r_A + r_B - 9|\Delta\chi|$ (Schomaker–Stevenson, em pm).

**Percentual iônico**, a partir do dipolo: $\dfrac{\mu_{exp}}{e\,d}\times100$. HCl, cerca de 18%.

## Simetria e grupos pontuais

| Elemento | Operação | Exemplo |
|---|---|---|
| *E* | identidade | todas |
| *C*~n~ | rotação de 360°/n | *C*~3~ na amônia |
| σ~h~ | plano perpendicular ao eixo principal | plano do $\ce{BF3}$ |
| σ~v~, σ~d~ | plano que contém o eixo | água |
| *i* | inversão | $\ce{SF6}$, $\ce{CO2}$ |
| *S*~n~ | rotação seguida de reflexão | *S*~4~ no metano |

![Árvore de decisão para achar o grupo pontual](img/inorganica/r-arvore.svg)

[[interativo:grupo]]

| Grupo | Exemplos |
|---|---|
| *C*~1~ | CHFClBr |
| *C*~s~ | HOCl, $\ce{SOCl2}$ |
| *C*~2~ | $\ce{H2O2}$ |
| ***C*~2v~** | $\ce{H2O}$, $\ce{SO2}$, $\ce{CH2Cl2}$, acetona, $\ce{SF4}$, $\ce{ClF3}$ |
| ***C*~3v~** | $\ce{NH3}$, $\ce{CHCl3}$, $\ce{POCl3}$ |
| *C*~4v~ | $\ce{BrF5}$ |
| *C*~∞v~ | HCl, CO, HCN |
| *C*~2h~ | *trans*-1,2-dicloroeteno |
| *D*~2h~ | eteno, $\ce{B2H6}$ |
| ***D*~3h~** | $\ce{BF3}$, $\ce{PCl5}$, $\ce{CO3^{2-}}$ |
| *D*~4h~ | $\ce{XeF4}$, $\ce{[PtCl4]^{2-}}$ |
| *D*~6h~ | benzeno |
| ***D*~∞h~** | $\ce{CO2}$, $\ce{H2}$, $\ce{C2H2}$ |
| *D*~3d~ | etano alternado |
| ***T*~d~** | $\ce{CH4}$, $\ce{SO4^{2-}}$ |
| ***O*~h~** | $\ce{SF6}$ |

**Consequências:**

- **Polar:** só *C*~1~, *C*~s~, *C*~n~ e *C*~nv~.
- **Quiral:** sem nenhum *S*~n~ (o que inclui σ = *S*~1~ e *i* = *S*~2~). Grupos *C*~1~, *C*~n~, *D*~n~.
- **Espectroscopia:** modo ativo no IV se transforma como *x*, *y* ou *z*; ativo no Raman, como os produtos ($x^2$, *xy*...).

## Orbitais e diagramas de Walsh

Um **diagrama de Walsh** mostra como a energia dos orbitais muda quando a molécula se dobra. A forma adotada é a que estabiliza o HOMO.

Para $\ce{AB2}$, com elétrons de **valência**:

| Elétrons | Forma | Exemplos |
|---|---|---|
| até 16 | **linear** | $\ce{CO2}$, $\ce{N2O}$, $\ce{N3-}$, $\ce{NO2+}$ |
| 17 | angular, 134° | $\ce{NO2}$, $\ce{CO2-}$ |
| 18 | angular, perto de 117° | $\ce{O3}$, $\ce{SO2}$, $\ce{NO2-}$ |
| 20 | angular, 103° a 111° | $\ce{OF2}$, $\ce{Cl2O}$ |
| 22 | linear | $\ce{XeF2}$, $\ce{I3-}$ |

O 17º elétron entra num orbital π* que ganha caráter s e se estabiliza muito ao dobrar.

**Ligação de três centros e dois elétrons:** pontes B–H–B no **diborano**. Cada ponte tem só 2 elétrons para 3 átomos.

## Forças intermoleculares

| Força | Entre | Energia típica (kJ/mol) |
|---|---|---|
| íon–dipolo | íon e molécula polar | 40 a 600 |
| ligação de hidrogênio | H em F, O, N com par livre | 10 a 40 (até 165 em $\ce{[FHF]-}$) |
| dipolo–dipolo | moléculas polares | 5 a 25 |
| dipolo–dipolo induzido | polar e apolar | 2 a 10 |
| dispersão de London | **todas** | 0,05 a 40 |

- **London** cresce com o número de elétrons e com a área de contato. Explica por que $\ce{I2}$ é sólido e $\ce{F2}$, gás.
- **Ligação de H** explica os pontos de ebulição altos de $\ce{H2O}$, HF e $\ce{NH3}$ e a menor densidade do gelo.
- **Dependência com a distância:** íon–íon $1/r$; íon–dipolo $1/r^2$; dipolos fixos $1/r^3$; van der Waals $1/r^6$.

**Clatratos:** moléculas pequenas presas em gaiolas de outra substância, **sem ligação covalente**. No hidrato de metano, a água se une por ligações de H e o $\ce{CH4}$ fica por van der Waals. Exigem pressão alta e temperatura baixa.

:::foco Onde aprofundar
Shriver e Atkins, capítulos de estrutura molecular e de simetria molecular. Huheey, Keiter e Keiter, *Inorganic Chemistry*, capítulos de ligação e simetria. Atkins e Jones, capítulo de forma e estrutura das moléculas. Burrows, volume 1. OpenStax, *Chemistry: Atoms First 2e*, capítulos 4, 5 e 10 (gratuito).
:::
`;

ACERVO.resumos["2.4"] = String.raw`
:::foco O que a banca já cobrou aqui
Princípio de Pearson em reações de troca (2021/1, questão 11). Definições históricas de ácido (2021/1, questão 33). HF líquido com $\ce{SbF5}$, um superácido (2026/2, questão 15). Comparação de ácidos de Lewis de boro (2026/2, questão 30).
:::

:::ideias As quatro ideias que mais rendem
- **Ácido de Lewis aceita par** A base doa.
- **Duro com duro, mole com mole** O lado que já combina é o favorecido.
- **$\ce{BF3}$ é o mais fraco dos $\ce{BX3}$** A retrodoação π vence a eletronegatividade.
- **Superácido = prótico + Lewis forte** O ácido de Lewis prende a base conjugada.
:::

## Definições de ácido e base

| Teoria | Ácido | Base | Limite |
|---|---|---|---|
| Lavoisier (1777) | contém oxigênio | – | abandonada: HCl não tem O |
| **Arrhenius** (1884) | gera $\ce{H+}$ em água | gera $\ce{OH-}$ em água | só em água |
| **Brønsted–Lowry** (1923) | **doa** próton | **recebe** próton | exige $\ce{H+}$ |
| **Lewis** (1923) | **recebe** par de elétrons | **doa** par de elétrons | a mais geral das usuais |
| sistema de solventes | aumenta o cátion do solvente | aumenta o ânion do solvente | solventes ionizáveis |
| **Lux–Flood** | recebe $\ce{O^{2-}}$ | doa $\ce{O^{2-}}$ | óxidos fundidos |
| **Usanovich** | doa cátion ou recebe ânion ou elétron | o oposto | inclui redox |

Toda base de Brønsted é base de Lewis. Nem todo ácido de Lewis é de Brønsted: $\ce{BF3}$ não tem H.

## Brønsted-Lowry: força e tendências

**Par conjugado** difere em um $\ce{H+}$. Ácido forte tem base conjugada fraca. O equilíbrio favorece o lado dos mais **fracos**.

**Efeito nivelador:** em água, nenhum ácido é mais forte que $\ce{H3O+}$, e nenhuma base, mais forte que $\ce{OH-}$. HCl, HBr, HI e $\ce{HClO4}$ parecem iguais em água. Para diferenciá-los, usa-se um solvente menos básico, como o ácido acético.

**Hidrácidos:**

- No período, a acidez segue a **eletronegatividade**: $\ce{CH4 < NH3 < H2O < HF}$.
- No grupo, segue a fraqueza da **ligação**: $\ce{HF < HCl < HBr < HI}$.

**Oxiácidos** $\ce{(HO)_mEO_n}$: mais oxigênios terminais, mais forte.

**Regra de Pauling:** $pK_{a1} \approx 8 - 5n$, e cada p*K*~a~ seguinte sobe 5.

| n | p*K*~a1~ previsto | Exemplos |
|---|---|---|
| 0 | 8 | HClO (7,5), $\ce{B(OH)3}$ (9,2) |
| 1 | 3 | $\ce{H3PO4}$ (2,1), $\ce{H2SO3}$ (1,9) |
| 2 | –2 | $\ce{H2SO4}$, $\ce{HNO3}$ (–1,4) |
| 3 | –7 | $\ce{HClO4}$ |

**Anomalias úteis:** $\ce{H3PO3}$ é **diprótico** (um H ligado ao P) e $\ce{H3PO2}$, monoprótico. $\ce{B(OH)3}$ é ácido de **Lewis**: tira $\ce{OH-}$ da água.

**Aquocátions:** acidez cresce com a carga e diminui com o raio. $\ce{[Fe(H2O)6]^{3+}}$ tem p*K*~a~ 2,2; $\ce{[Fe(H2O)6]^{2+}}$, 9,5.

**Óxidos:** metais, básicos (CaO); ametais, ácidos ($\ce{SO3}$); na fronteira, **anfóteros** ($\ce{Al2O3}$, ZnO, $\ce{SnO}$, BeO). No mesmo metal, maior estado de oxidação é mais ácido: CrO básico, $\ce{Cr2O3}$ anfótero, $\ce{CrO3}$ ácido.

## Lewis: força e impedimento

**Tipos de ácido de Lewis:** octeto incompleto ($\ce{BF3}$, $\ce{AlCl3}$); cátion metálico ($\ce{Cu^{2+}}$); octeto expansível ($\ce{SiF4}$, $\ce{SbF5}$); ligação múltipla polar ($\ce{CO2}$, $\ce{SO2}$).

**Halogenetos de boro:** $\ce{BF3 < BCl3 < BBr3 < BI3}$. Pela eletronegatividade, o $\ce{BF3}$ seria o mais forte. Mas o 2p do F tem o tamanho certo para doar ao 2p vazio do B, e essa ligação π se perde quando o boro vira tetraédrico. É a explicação clássica, e a que a banca usa. Cálculos mais recentes atribuem a ordem sobretudo às ligações **σ**: o Cl e o Br, maiores, suprem pior a falta de elétrons do boro. A ordem é a mesma.

**Outras comparações:**

- Alquilas **doam**: $\ce{B(CH3)3}$ é mais fraco que $\ce{BF3}$.
- $\ce{C6F5}$ **retira**: $\ce{B(C6F5)3}$ é muito forte, e é usado como cocatalisador.
- **Aminas em fase gasosa:** $\ce{NH3 < MeNH2 < Me2NH < Me3N}$. Em água, a solvatação muda: $\ce{NH3 < Me3N < MeNH2 < Me2NH}$.
- $\ce{NF3}$ quase não é base: os F retiram densidade do N.

**Impedimento estérico:** grupos volumosos dificultam o aduto. Tensão **F** (frontal, entre ácido e base) e **B** (traseira, dentro da própria molécula). Ácido e base muito volumosos não se combinam: **pares de Lewis frustrados**, que ativam $\ce{H2}$.

**Equação de Drago–Wayland:** $-\Delta H = E_AE_B + C_AC_B$. Uma parte eletrostática (*E*), outra covalente (*C*).

## Sistemas de solventes

| Solvente | Autoionização | Ácido | Base | p*K* |
|---|---|---|---|---|
| $\ce{H2O}$ | $\ce{2H2O <=> H3O+ + OH-}$ | $\ce{H3O+}$ | $\ce{OH-}$ | 14 |
| $\ce{NH3}$ líquida | $\ce{2NH3 <=> NH4+ + NH2-}$ | $\ce{NH4+}$ | $\ce{NH2-}$ | 30 |
| HF líquido | $\ce{3HF <=> H2F+ + HF2-}$ | $\ce{H2F+}$ | $\ce{HF2-}$ | 12 |
| $\ce{H2SO4}$ | $\ce{2H2SO4 <=> H3SO4+ + HSO4-}$ | $\ce{H3SO4+}$ | $\ce{HSO4-}$ | 4 |
| $\ce{N2O4}$ | $\ce{N2O4 <=> NO+ + NO3-}$ | $\ce{NO+}$ | $\ce{NO3-}$ | |
| $\ce{BrF3}$ | $\ce{2BrF3 <=> BrF2+ + BrF4-}$ | $\ce{BrF2+}$ | $\ce{BrF4-}$ | |

Exemplos: em amônia líquida, $\ce{NH4Cl}$ é ácido e $\ce{NaNH2}$ é base. Solvente **básico** ($\ce{NH3}$) fortalece ácidos fracos: o acético é forte ali. Solvente **ácido** (HF, $\ce{H2SO4}$) fortalece bases, e até $\ce{HNO3}$ se comporta como base em $\ce{H2SO4}$: $\ce{HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-}$.

Metais alcalinos em $\ce{NH3}$ líquida dão **elétrons solvatados**, azuis e redutores.

### Superácidos

Mais ácidos que $\ce{H2SO4}$ a 100%. Mede-se com a **função de Hammett**, *H*~0~.

| Meio | *H*~0~ |
|---|---|
| $\ce{H2SO4}$ | –12 |
| $\ce{HSO3F}$ | –15 |
| $\ce{HSO3F}$/$\ce{SbF5}$ ("ácido mágico") | –21 a –24 |
| HF/$\ce{SbF5}$ (fluorantimônico) | –21 a –24 (textos antigos: –28) |

**Como funciona:** $\ce{2HF + SbF5 -> H2F+ + SbF6-}$. O $\ce{SbF5}$ captura o fluoreto e deixa o próton sem base para segurá-lo. Esses meios estabilizam carbocátions (Olah, Nobel de 1994).

## Pearson: duros e moles

| | Ácidos | Bases |
|---|---|---|
| **duros** | $\ce{H+}$, $\ce{Li+}$, $\ce{Na+}$, $\ce{Mg^{2+}}$, $\ce{Ca^{2+}}$, $\ce{Al^{3+}}$, $\ce{Fe^{3+}}$, $\ce{Cr^{3+}}$, $\ce{Ti^{4+}}$, $\ce{BF3}$ | $\ce{F-}$, $\ce{OH-}$, $\ce{H2O}$, $\ce{NH3}$, $\ce{O^{2-}}$, $\ce{CO3^{2-}}$, $\ce{PO4^{3-}}$, $\ce{Cl-}$ |
| **intermediários** | $\ce{Fe^{2+}}$, $\ce{Co^{2+}}$, $\ce{Ni^{2+}}$, $\ce{Cu^{2+}}$, $\ce{Zn^{2+}}$, $\ce{Pb^{2+}}$ | $\ce{Br-}$, $\ce{NO2-}$, piridina, anilina |
| **moles** | $\ce{Cu+}$, $\ce{Ag+}$, $\ce{Au+}$, $\ce{Hg^{2+}}$, $\ce{Cd^{2+}}$, $\ce{Pt^{2+}}$, $\ce{Pd^{2+}}$, $\ce{BH3}$ | $\ce{I-}$, $\ce{S^{2-}}$, $\ce{RS-}$, $\ce{CN-}$, CO, $\ce{PR3}$, $\ce{C2H4}$ |

- **Duro:** pequeno, muito carregado, pouco polarizável. Interação **eletrostática**.
- **Mole:** grande, pouco carregado, polarizável. Interação **covalente**.

**Como prever *K*:** marque duro ou mole em cada parte. Se os **produtos** têm os pares combinados, *K* > 1. Exemplo: $\ce{HgF2 + BeI2 -> HgI2 + BeF2}$, *K* > 1.

**Aplicações:**

- **Ocorrência de minérios:** Al, Ca e Ti como óxidos e carbonatos; Hg, Cu, Pb e Ag como sulfetos.
- **Toxicidade:** $\ce{Hg^{2+}}$ e $\ce{Cd^{2+}}$ atacam grupos –SH de proteínas.
- **Solubilidade:** AgI muito menos solúvel que AgF.
- **Isomeria de ligação:** $\ce{SCN-}$ liga-se pelo **S** a metais moles (Pt, Hg) e pelo **N** aos mais duros (Fe, Cr).

:::foco Onde aprofundar
Shriver e Atkins, capítulo de ácidos e bases. Huheey, Keiter e Keiter, capítulo de química ácido-base. Atkins e Jones, capítulo de ácidos e bases. Miessler, Fischer e Tarr, *Química Inorgânica*, capítulo de ácidos e bases.
:::
`;

ACERVO.resumos["2.5"] = String.raw`
:::foco O que a banca já cobrou aqui
É o tópico mais cobrado de Inorgânica: 17 questões. **Lábil e inerte** (2021/1, questão 34; 2022/1, questão 16) e mecanismos (2022/1, questões 6 e 31; 2026/2, questão 38). **Cor e série espectroquímica** (2021/1, questão 20; 2024/1, questões 20 e 41; 2026/2, questão 42). **Contagem de elétrons** (2021/1, questão 37; 2024/1, questão 1; 2026/2, questão 28). Configuração d^n^ e spin (2022/1, questões 37 e 46; 2025/1, questão 5). Isômeros *fac* e *mer* (2026/2, questão 31). Lantanídeos (2024/1, questão 34).
:::

:::ideias As quatro ideias que mais rendem
- **dⁿ = grupo – estado de oxidação** O primeiro passo de qualquer questão.
- **Inertes: d³ e d⁶ de spin baixo** Cr(III) e Co(III), sempre.
- **X < O < N < C** A série espectroquímica pelo átomo doador.
- **d⁰ e d¹⁰ são incolores** Exceto com transferência de carga, como $\ce{MnO4-}$.
:::

## Nomenclatura e isomeria

**Werner:** o metal tem valência primária (estado de oxidação) e secundária (número de coordenação). O que está dentro do colchete está **ligado**; o que está fora é contra-íon.

**Nome:** ligantes em ordem alfabética, depois o metal com o estado de oxidação. Ânion complexo termina em **-ato**. $\ce{[CoCl(NH3)5]Cl2}$: cloreto de pentaamin**cloro**cobalto(III). $\ce{K4[Fe(CN)6]}$: hexacianoferrato(II) de potássio.

| Denticidade | Exemplos |
|---|---|
| mono | $\ce{H2O}$ (aqua), $\ce{NH3}$ (amin), CO (carbonil), $\ce{Cl-}$ |
| bi | en, bipy, phen, oxalato, acac |
| tri, tetra, hexa | terpy, porfirina, **EDTA** |

| Isomeria | O que muda | Exemplo |
|---|---|---|
| ionização | qual ânion está dentro | $\ce{[CoBr(NH3)5]SO4}$ e $\ce{[CoSO4(NH3)5]Br}$ |
| hidratação | água dentro ou fora | $\ce{[Cr(H2O)6]Cl3}$ e $\ce{[CrCl(H2O)5]Cl2.H2O}$ |
| ligação | átomo doador | nitro ($\ce{-NO2}$) e nitrito ($\ce{-ONO}$) |
| coordenação | troca entre dois íons complexos | $\ce{[Co(NH3)6][Cr(CN)6]}$ |
| **geométrica** | *cis/trans*, ***fac/mer*** | $\ce{MA4B2}$, $\ce{MA3B3}$ |
| **óptica** | imagens no espelho | $\ce{[Co(en)3]^{3+}}$, *cis*-$\ce{[CoCl2(en)2]+}$ |

***fac*:** os três iguais numa face, todos a 90°. ***mer*:** num meridiano, dois deles a 180°. Tetraédricos não têm *cis/trans*.

**Geometrias:** 2, linear (d^10^: $\ce{[Ag(NH3)2]+}$); 4, tetraédrica ou **quadrado-planar (d^8^)**; 5, bipirâmide ou pirâmide quadrada; 6, octaédrica.

## Teoria do campo cristalino

Os ligantes, tratados como cargas, repelem os elétrons d. No octaedro, $d_{z^2}$ e $d_{x^2-y^2}$ apontam para os ligantes e sobem.

![Desdobramento dos orbitais d em campo octaédrico, tetraédrico e quadrado-planar](img/inorganica/r-campo.svg "No tetraedro o desdobramento é invertido e menor: 4/9 do octaédrico com os mesmos ligantes.")

| | Octaédrico | Tetraédrico |
|---|---|---|
| mais baixos | *t*~2g~ (–0,4 Δ~o~) | *e* (–0,6 Δ~t~) |
| mais altos | *e*~g~ (+0,6 Δ~o~) | *t*~2~ (+0,4 Δ~t~) |
| tamanho | Δ~o~ | Δ~t~ = 4/9 Δ~o~ |
| spin | alto ou baixo | quase sempre **alto** |

**Energia de estabilização do campo cristalino:** $EECC = (-0{,}4\,n_{t_{2g}} + 0{,}6\,n_{e_g})\Delta_o + mP$, em que *P* é a energia de emparelhamento.

[[interativo:campo]]

**Spin alto ou baixo** (só em d^4^ a d^7^): Δ~o~ < *P*, alto; Δ~o~ > *P*, baixo.

**O que aumenta Δ~o~:** ligante mais forte; **maior carga** do metal; metal da **2ª ou 3ª série** (+50% e +25%), que por isso são quase sempre de spin baixo.

**Momento magnético:** $\mu = \sqrt{n(n+2)}$ MB.

| *n* desemparelhados | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| μ (MB) | 0 | 1,73 | 2,83 | 3,87 | 4,90 | 5,92 |

**Multiplicidade:** 2*S* + 1 = *n* + 1. Não confunda com *S* = *n*/2.

**Efeito Jahn–Teller:** ocupação desigual de orbitais degenerados distorce a molécula. Forte em **d^9^** ($\ce{Cu^{2+}}$: duas ligações longas) e em d^4^ de spin alto.

**Teoria do campo ligante** (orbitais moleculares): ligantes σ sobem os *e*~g~, que ficam antiligantes. **Doadores π** ($\ce{Cl-}$, $\ce{F-}$) reduzem Δ. **Receptores π** (CO, $\ce{CN-}$) aumentam Δ.

## Série espectroquímica e cor

$$\ce{I- < Br- < S^{2-} < SCN- < Cl- < F- < OH- < H2O}\ \text{(campo fraco)}$$

$$\ce{< NCS- < NH3 < en < bipy < phen < NO2- < PPh3 < CN- < CO}\ \text{(campo forte)}$$

$\Delta_o = hc/\lambda_{max}$. **Campo mais forte absorve em λ menor.**

| Absorve (nm) | Cor absorvida | Cor vista |
|---|---|---|
| 400 a 430 | violeta | amarelo-esverdeado |
| 430 a 490 | azul | amarelo a laranja |
| 490 a 560 | verde | vermelho a púrpura |
| 560 a 590 | amarelo | violeta |
| 590 a 630 | laranja | azul |
| 630 a 750 | vermelho | verde-azulado |

| Transição | Intensidade (ε) | Exemplo |
|---|---|---|
| d–d, proibida por spin | < 1 | $\ce{[Mn(H2O)6]^{2+}}$, quase incolor |
| d–d, octaédrica (proibida por Laporte) | 1 a 100 | $\ce{[Ni(H2O)6]^{2+}}$ |
| d–d, tetraédrica | 100 a 1000 | $\ce{[CoCl4]^{2-}}$, azul intenso |
| **transferência de carga** | 1000 a 50000 | $\ce{MnO4-}$, $\ce{[Fe(phen)3]^{2+}}$ |

**Regras de seleção:** Laporte (em molécula com centro de inversão, g → g é proibida) e spin (Δ*S* = 0).

**Série nefelauxética:** redução da repulsão entre elétrons por covalência. Parâmetro *B* de Racah. **Diagramas de Tanabe–Sugano** dão Δ e *B* a partir do espectro.

## Contagem de elétrons

**dⁿ = grupo – estado de oxidação.**

| Ligante | Carga | Elétrons (modelo iônico) |
|---|---|---|
| CO, $\ce{NH3}$, $\ce{H2O}$, $\ce{PR3}$, $\ce{C2H4}$ | 0 | 2 |
| $\ce{H-}$, $\ce{X-}$, $\ce{CN-}$, $\ce{CH3-}$ | –1 | 2 |
| en, bipy, phen | 0 | 4 |
| $\ce{Cp-}$ ($\eta^5$) | –1 | 6 |
| benzeno ($\eta^6$) | 0 | 6 |
| $\ce{NO+}$ (linear) | +1 | 2 |

**Regra dos 18 elétrons:** estável quando d^n^ + doados = 18. Vale bem para **carbonilas e organometálicos** com ligantes receptores π. $\ce{Cr(CO)6}$: 6 + 12. $\ce{Fe(CO)5}$: 8 + 10. Ferroceno: 6 + 12.

**16 elétrons:** d^8^ quadrado-planar, como $\ce{[RhCl(PPh3)3]}$ (Wilkinson) e $\ce{[PtCl4]^{2-}}$.

**Número atômico efetivo:** conta **todos** os elétrons. NAE = *Z* – NOX + 2 × pares doados. $\ce{[Co(NH3)6]^{3+}}$: 27 – 3 + 12 = 36.

**Retrodoação em carbonilas:** o metal doa ao π* do CO. Mais retrodoação, C–O mais fraca e **menor** ν(CO): livre 2143; $\ce{Ni(CO)4}$ 2060; $\ce{[Co(CO)4]-}$ 1890; $\ce{[Fe(CO)4]^{2-}}$ 1790 cm^–1^.

## Labilidade e mecanismos

**Lábil** troca ligantes em menos de 1 minuto; **inerte**, devagar. É conceito **cinético**, diferente de estável (termodinâmico).

| Inertes | Lábeis |
|---|---|
| **d^3^**: Cr(III), V(II) | d^1^, d^2^ |
| **d^6^ spin baixo**: Co(III), Fe(II) com $\ce{CN-}$, Ru(II), Rh(III), Ir(III) | d^4^, d^5^, d^6^ de spin **alto** |
| d^4^ e d^5^ de spin baixo | d^7^, d^9^, d^10^ |
| d^8^ quadrado-planar: Pt(II) | d^8^ octaédrico: Ni(II), moderado |

**Mecanismos (Langford–Gray):**

| | Intermediário | Depende de quem entra? | ΔS^‡^, ΔV^‡^ |
|---|---|---|---|
| **D**, dissociativo | coordenação **menor** | não | + |
| **I~d~** | nenhum; quebra predomina | pouco | + |
| **I~a~** | nenhum; formação predomina | sim | – |
| **A**, associativo | coordenação **maior** | muito | – |

Octaédricos tendem a **I~d~**. Quadrado-planares d^8^ seguem **A**, com retenção da geometria.

**Efeito *trans*** (cinético): o ligante acelera a saída do grupo oposto. **Influência *trans*** (estrutural): o ligante alonga a ligação oposta.

CO, $\ce{CN-}$, $\ce{C2H4}$ > $\ce{PR3}$, $\ce{H-}$ > $\ce{CH3-}$ > $\ce{I-}$, $\ce{NO2-}$ > $\ce{Br-}$ > $\ce{Cl-}$ > $\ce{NH3}$ > $\ce{H2O}$

**Cisplatina:** $\ce{[PtCl4]^{2-} + 2NH3}$ dá o *cis*, porque o segundo $\ce{NH3}$ entra oposto a um $\ce{Cl-}$, de maior efeito *trans*. Partindo de $\ce{[Pt(NH3)4]^{2+}}$, sai o *trans*.

**Hidrólise básica** de aminas de Co(III): mecanismo de base conjugada (Dcb), muito rápida.

## Transferência de elétrons

- **Esfera externa:** nenhum ligante é trocado; o elétron salta. Teoria de **Marcus**: velocidade depende da reorganização. Lenta quando a distância M–L muda muito: $\ce{[Co(NH3)6]^{3+/2+}}$.
- **Esfera interna (Taube):** um **ligante ponte** une os dois metais. Exige um ligante com dois sítios doadores e um metal **lábil**.

**Fazem ponte:** halogenetos, $\ce{OH-}$, $\ce{SCN-}$, pirazina, 4,4'-bipiridina. **Não fazem:** $\ce{NH3}$ (um par só), en, **fenantrolina** e 2,2'-bipiridina (quelantes).

## Lantanídeos

- Estado **+3** dominante. Exceções: $\ce{Ce^{4+}}$ (4f^0^), $\ce{Eu^{2+}}$ (4f^7^), $\ce{Yb^{2+}}$ (4f^14^).
- **Coordenação alta**, 8 a 12, porque os íons são grandes. Ligação iônica, sem geometria preferida.
- Ácidos **duros**: preferem O e F.
- **Contração lantanídica:** o raio cai de La a Lu. Consequência: Zr ≈ Hf, Nb ≈ Ta.
- Elétrons **4f internos**: bandas estreitas, cores pouco afetadas pelo ligante, luminescência (Eu vermelho, Tb verde).
- Metais reativos: reduzem ácidos a $\ce{H2}$.

## Propriedades dos elementos

| Grupo | Pontos que caem |
|---|---|
| H | hidretos iônicos (NaH), covalentes ($\ce{CH4}$) e metálicos |
| 1 | reagem com água; Li forma $\ce{Li2O}$, Na, $\ce{Na2O2}$, K, $\ce{KO2}$ |
| 2 | Be covalente e anfótero; solubilidade dos sulfatos cai para baixo, a dos hidróxidos sobe |
| 13 | boro deficiente em elétrons ($\ce{B2H6}$); Al anfótero; Tl(I) por par inerte |
| 14 | C faz cadeias e duplas; Si prefere Si–O; Pb(II) |
| 15 | $\ce{N2}$ inerte; Haber–Bosch; $\ce{P4}$ branco, vermelho e preto |
| 16 | $\ce{O3}$ oxidante; $\ce{H2SO4}$ por contato, com $\ce{V2O5}$ |
| 17 | poder oxidante $\ce{F2 > Cl2 > Br2 > I2}$; HF fraco em água |
| 18 | $\ce{XeF2}$, $\ce{XeF4}$, $\ce{XeF6}$ |
| bloco d | vários estados de oxidação, cor, paramagnetismo, catálise |

**Estabilidade (Irving–Williams),** para íons M(II) de spin alto: Mn < Fe < Co < Ni < **Cu** > Zn.

**Bioinorgânica:** Fe na hemoglobina, Mg na clorofila, Co na vitamina $\ce{B12}$, Zn na anidrase carbônica, Cu na citocromo *c* oxidase.

:::foco Onde aprofundar
Shriver e Atkins, capítulos de compostos de coordenação, estrutura eletrônica e espectros, mecanismos de reação e bloco f. Huheey, Keiter e Keiter, capítulos de química de coordenação. Miessler, Fischer e Tarr. Lee, *Química Inorgânica não tão Concisa*. Atkins e Jones, capítulo dos metais do bloco d.
:::
`;
