/* Questões de Química Inorgânica. Uma chamada Q(...) por questão. Formato descrito em organica-questoes.js e areas.js. */
(function () {
const r = String.raw;
const Q = ACERVO.Q(2);
const F = "img/inorganica/";

/* ==================== 2.1 Química geral ==================== */
Q("2024/1", 31, "2.1", "Penetração orbital", "configuracao-eletronica-e-tabela-periodica", {
enunciado: r`Qual a ordem correta de efeito de penetração orbital entre os orbitais atômicos s, p, d e f, e a respectiva correlação com distribuição eletrônica nos elementos químicos?`,
alt: { a: "Todos propiciam igual penetração orbital e não existe correlação com a distribuição dos elétrons nos elementos", b: "s > p > d > f; e com isso se explica a distribuição dos elétrons nos elementos químicos", c: "s < p < d < f; e com isso se explica que os elementos dos blocos *d* e *f* são facilmente oxidados por oxigênio molecular.", d: "s > p = d = f; e por isso o orbital *s* é sempre o primeiro a ser populado por elétrons e a população eletrônica nos demais orbitais depende do período do elemento na tabela periódica.", e: "s = p > d = f; e por isso os elementos dos blocos *s* e *p* são abundantes e não-metálicos e os elementos dos blocos *d* e *f* são menos abundantes e metálicos." }, correta: "b",
curta: "Quanto menor o l, mais o elétron chega perto do núcleo: s > p > d > f.",
pede: r`Ordenar a penetração e dizer o que ela explica.`,
passos: r`1. **Penetrar** é ter probabilidade de estar perto do núcleo, dentro das camadas internas.
2. **Quem penetra mais?** O orbital s tem densidade diferente de zero **no** núcleo. Nos p, d e f há um nó ali, e a densidade perto do núcleo cai conforme *l* cresce. Ordem: **s > p > d > f**.
3. **Consequência:** quem penetra sente maior carga efetiva e fica com **menor energia**. Por isso, na mesma camada, *E*(s) < *E*(p) < *E*(d) < *E*(f).
4. **Explica a distribuição eletrônica:** o 4s penetra tanto que é preenchido antes do 3d no K e no Ca. A tabela periódica tem o formato que tem por causa disso.
5. No **hidrogênio** não há outros elétrons para blindar, e 2s e 2p têm a mesma energia.`,
porque: { a: r`A penetração é diferente, e é ela que separa as subcamadas em energia.`, b: r`**Correta.**`, c: r`Ordem invertida.`, d: r`p, d e f não são iguais.`, e: r`s e p não são iguais, e a abundância não decorre disso.` },
guarde: r`Penetra mais → blinda melhor os outros → é menos blindado → energia menor. Blindagem: s > p > d > f também.` });

Q("2025/1", 32, "2.1", "Fórmulas por balanço de carga", "estados-de-oxidacao-e-formulas", {
enunciado: r`A fórmula do pirofosfato de cálcio é $\ce{Ca2P2O7}$. As fórmulas do pirofosfato de sódio e do pirofosfato de ferro(III) (pirofosfato férrico), são, respectivamente:`,
alt: { a: r`$\ce{Na2P2O7}$ e $\ce{Fe2P2O7}$`, b: r`$\ce{Na2P2O7}$ e $\ce{Fe4P2O7}$`, c: r`$\ce{Na4P2O7}$ e $\ce{Fe2P2O7}$`, d: r`$\ce{Na2P2O7}$ e $\ce{Fe4(P2O7)3}$`, e: r`$\ce{Na4P2O7}$ e $\ce{Fe4(P2O7)3}$` }, correta: "e",
curta: "Dois Ca²⁺ dão +4, então o ânion é P₂O₇⁴⁻: quatro Na⁺, ou quatro Fe³⁺ para três ânions.",
pede: r`Descobrir a carga do ânion pela fórmula dada e usá-la com outros cátions.`,
passos: r`1. **Carga do ânion:** 2 $\ce{Ca^{2+}}$ = +4. Logo $\ce{P2O7^{4-}}$.
2. **Confira pelos números de oxidação:** 2(+5) + 7(–2) = –4. Certo: P é +5.
3. **Sódio (+1):** precisa de 4. $\ce{Na4P2O7}$.
4. **Ferro(III):** cruze as cargas: $\ce{Fe^{3+}}$ e $\ce{P2O7^{4-}}$ dão $\ce{Fe4(P2O7)3}$. Confira: 4 × 3 = 3 × 4 = 12.
5. **De onde vem o ânion:** dois fosfatos perdem uma água, $\ce{2HPO4^{2-} -> P2O7^{4-} + H2O}$.`,
porque: { a: r`Nos dois a carga não fecha: $\ce{Na2}$ dá só +2, e $\ce{Fe2P2O7}$ seria ferro(**II**).`, b: r`Nenhuma fecha.`, c: r`O sódio está certo, mas $\ce{Fe2P2O7}$ é pirofosfato **ferroso**, Fe(II).`, d: r`O ferro está certo, o sódio não.`, e: r`**Correta.**` },
guarde: r`Cruze as cargas e simplifique. Sufixo **-oso** é o menor estado de oxidação; **-ico**, o maior: ferroso $\ce{Fe^{2+}}$, férrico $\ce{Fe^{3+}}$.` });

Q("2025/1", 38, "2.1", "Energia de ionização no grupo", "propriedades-periodicas", {
enunciado: r`A primeira energia de ionização do átomo de carbono é 11,2 eV. Você espera que a primeira energia de ionização do átomo de silício seja:

Informação: números atômicos de carbono e silício: 6 e 14. Os dois são do mesmo grupo da Tabela Periódica.`,
alt: { a: "Maior que 11,2 eV, pois o átomo de silício é maior do que o átomo de carbono", b: "Maior que 11,2 eV, pois o átomo de silício é menor do que o átomo de carbono", c: "Menor que 11,2 eV, pois o átomo de silício é maior do que o átomo de carbono", d: "Menor que 11,2 eV, pois o átomo de silício é menor do que o átomo de carbono", e: "O mesmo valor, uma vez que ambos os átomos apresentam a mesma configuração eletrônica de valência" }, correta: "c",
curta: "Descendo o grupo, o elétron de valência fica mais longe e mais blindado: sai com menos energia.",
pede: r`Acertar duas coisas: o sentido da mudança e a razão dela.`,
passos: r`1. **Configurações:** C, [He] 2s^2^ 2p^2^. Si, [Ne] 3s^2^ 3p^2^.
2. **Raio:** o Si usa a **terceira** camada. É maior: 111 pm contra 77 pm.
3. **Blindagem:** os 10 elétrons internos do Si cancelam boa parte da carga nuclear.
4. **Resultado:** o elétron 3p é mais fácil de retirar. O valor medido é **8,15 eV**.`,
porque: { a: r`O motivo está certo, a conclusão não: maior raio **diminui** a energia de ionização.`, b: r`Erra as duas partes.`, c: r`**Correta.**`, d: r`A conclusão está certa, mas o Si é maior.`, e: r`Mesma configuração **de valência** dá química parecida, não energias iguais.` },
guarde: r`Energia de ionização: **cresce** para a direita e para cima. Raio atômico: o contrário. As duas andam em sentidos opostos.` });

Q("2025/1", 44, "2.1", "Configuração do cromo", "configuracao-eletronica-e-tabela-periodica", {
enunciado: r`A configuração eletrônica para o átomo de cromo é:

Informação: número atômico do átomo de cromo: 24`,
alt: { a: "[Ar] 4s^2^ 3d^4^", b: "[Ar] 4s^1^ 3d^5^", c: "[Ar] 3d^4^ 4s^2^", d: "[Ar] 3d^5^ 4s^1^", e: "[Ar] 3d^6^ 4s^0^" }, correta: "d",
curta: "O cromo foge da regra: subcamada d semipreenchida, 3d⁵ 4s¹.",
pede: r`Lembrar a exceção mais famosa do princípio do aufbau.`,
passos: r`1. **Pelo diagrama**, Z = 24 daria [Ar] 3d^4^ 4s^2^.
2. **Na realidade** um elétron do 4s passa ao 3d: **[Ar] 3d^5^ 4s^1^**.
3. **Por quê?** 3d e 4s têm energias muito próximas. Com seis elétrons em seis orbitais, todos desemparelhados, há mais estabilização por **troca** e nenhuma repulsão de emparelhamento.
4. **Mesma ideia no cobre:** [Ar] 3d^10^ 4s^1^, e não 3d^9^ 4s^2^. Vale também para Mo, Ag e Au, mas **não** para o W (5d^4^ 6s^2^).
5. **Efeito medido:** o Cr gasoso tem 6 elétrons desemparelhados.`,
porque: { a: r`É o que o diagrama prevê, mas não o que se observa.`, b: r`É a **mesma** configuração da (d), escrita em outra ordem. Veja a ressalva.`, c: r`Igual à (a), em outra ordem.`, d: r`**Correta**, escrita na ordem usual, por camada.`, e: r`Não ocorre no átomo neutro.` },
ressalva: r`(b) e (d) são a mesma configuração, e (a) e (c) também. A banca quis a escrita em ordem de camada (3d antes de 4s), que é a recomendada, porque depois de ocupado o 3d fica abaixo do 4s. Por isso o 4s é o primeiro a sair na ionização.`,
guarde: r`Cr 3d^5^ 4s^1^, Cu 3d^10^ 4s^1^. Escreva por **camada**: 3s, 3p, **3d**, 4s.` });

Q("2026/2", 23, "2.1", "Meia-vida do carbono-11", "quimica-nuclear", {
enunciado: r`O período de meia-vida do $\ce{^{11}C}$, produzido artificialmente e utilizado em pesquisa, é de 20 minutos. Quanto de uma amostra de $\ce{^{11}C}$ permanece após 3 horas?`,
alt: { a: "1/2", b: "1/9", c: "1/512", d: "1/19683", e: "1/8" }, correta: "c",
curta: "3 horas são 9 meias-vidas: (1/2)⁹ = 1/512.",
pede: r`Contar meias-vidas e elevar 1/2 a esse número.`,
passos: r`1. **Mesma unidade:** 3 h = 180 min.
2. **Número de meias-vidas:** 180/20 = **9**.
3. **Fração restante:** (1/2)^9^ = **1/512** ≈ 0,2%.
4. **Pela lei de primeira ordem:** λ = 0,693/20 = 0,0347 min^–1^; $e^{-0{,}0347\times180}$ = 0,00195. Mesmo valor.
5. **Decaimento:** $\ce{^{11}C -> ^{11}B + e+ + \nu}$. É um emissor de **pósitrons**, usado em tomografia (PET).`,
porque: { a: r`Uma meia-vida só.`, b: r`Divide por 9, como se o decaimento fosse linear.`, c: r`**Correta.**`, d: r`É (1/3)^9^: base errada.`, e: r`É (1/2)^3^: usa 3 **horas** como se fossem 3 meias-vidas.` },
guarde: r`Fração = $(1/2)^{t/t_{1/2}}$. Dez meias-vidas deixam cerca de 0,1%. Meia-vida nuclear não muda com temperatura nem com a forma química.` });
/* ==================== 2.2 Substâncias iônicas e sólidos ==================== */
Q("2024/1", 11, "2.2", "Fatores da energia reticular", "energia-reticular", {
enunciado: r`A energia da rede de um composto iônico é influenciada principalmente:`,
alt: { a: "pelo tamanho dos íons", b: "pelo número de íons no cristal", c: "pela carga dos íons", d: "pelo peso molecular dos íons", e: "pela disposição dos íons no cristal" }, correta: "c", anulada: true,
curta: "A carga entra como produto z₊z₋: dobrar as duas cargas quadruplica a energia.",
pede: r`Achar o fator de **maior** peso na energia reticular.`,
passos: r`1. **Equação simplificada:** $U \propto \dfrac{|z_+z_-|}{r_+ + r_-}$.
2. **Carga:** de NaCl (+1, –1) para MgO (+2, –2), o produto vai de 1 a 4. U passa de 787 para cerca de 3850 kJ/mol.
3. **Tamanho:** de LiF a CsI, a distância quase dobra, e U cai de 1030 para 600. Efeito menor, mas também importante.
4. **Disposição** (constante de Madelung): varia pouco, de 1,64 (ZnS) a 1,76 (CsCl).
5. A carga é o fator dominante.`,
porque: { a: r`Também influencia muito. Provável motivo da anulação.`, b: r`A energia é definida por mol.`, c: r`**Melhor resposta.**`, d: r`A massa não entra na atração eletrostática.`, e: r`Entra pela constante de Madelung, com efeito de poucos por cento.` },
ressalva: r`Foi anulada. Tanto (a) quanto (c) são fatores reais, e os livros costumam citar os dois juntos: **carga** e **tamanho**. Em 2026/2, questão 10, a banca já cobrou os dois no mesmo enunciado.`,
guarde: r`Compare primeiro o **produto das cargas**. Só em caso de empate compare os **raios**.` });

Q("2024/1", 16, "2.2", "Semicondutor tipo n", "metais-bandas-e-semicondutores", {
enunciado: r`Qual dos materiais abaixo é um semicondutor do tipo **n**?`,
alt: { a: "Silício", b: "Diamante", c: "Carbeto de silício", d: "Silício dopado com arsênio", e: "Silício dopado com gálio" }, correta: "d",
curta: "O arsênio tem um elétron de valência a mais que o silício. Esse elétron extra conduz: tipo n.",
pede: r`Comparar os elétrons de valência do dopante com os do silício.`,
passos: r`1. **Silício:** grupo 14, 4 elétrons de valência, todos em ligações.
2. **Arsênio:** grupo 15, 5 elétrons. Quatro fazem ligações; o **quinto** sobra e fica num nível logo abaixo da banda de condução.
3. Portadores **negativos** em maioria: tipo **n**.
4. **Gálio:** grupo 13, 3 elétrons. Falta um, e surge um **buraco** positivo: tipo **p**.
5. **Junção p–n:** base de diodos, transistores, LEDs e células solares.`,
porque: { a: r`Puro, é semicondutor **intrínseco**: elétrons e buracos em igual número.`, b: r`Isolante: lacuna de 5,5 eV.`, c: r`Semicondutor de lacuna larga (cerca de 3 eV). Sem dopagem não é tipo n.`, d: r`**Correta.**`, e: r`Tipo **p**.` },
guarde: r`Grupo **15** (P, As, Sb) no Si: tipo **n**, de negativo. Grupo **13** (B, Al, Ga): tipo **p**, de positivo.` });

Q("2025/1", 22, "2.2", "Previsão de raios iônicos", "raio-ionico", {
enunciado: r`Os raios iônicos dos íons $\ce{S^{2-}}$ e $\ce{Te^{2-}}$ são 1,84 e 2,21 Å, respectivamente. Qual seria a previsão para os raios iônicos para os íons $\ce{Se^{2-}}$ e $\ce{P^{3-}}$, respectivamente?

Informação: números atômicos de fósforo, enxofre, selênio e telúrio: 15, 16, 34 e 52. O fósforo é do grupo do nitrogênio e os demais são do grupo do oxigênio.`,
alt: { a: "Valor intermediário entre 1,84 e 2,21 Å e maior que 1,84 Å", b: "Valor intermediário entre 1,84 e 2,21 Å e menor que 1,84 Å", c: "Valor maior que 2,21 Å e maior que 1,84 Å", d: "Valor maior que 2,21 Å e menor que 1,84 Å", e: "Valor menor que 1,84 Å e maior que 1,84 Å" }, correta: "a",
curta: "Se fica entre S e Te no grupo; P³⁻ tem os mesmos elétrons do S²⁻ e um próton a menos: é maior.",
pede: r`Usar duas tendências: a do **grupo** e a da **série isoeletrônica**.`,
passos: r`1. **$\ce{Se^{2-}}$:** S, Se e Te são do mesmo grupo e têm a mesma carga. O raio cresce para baixo: 1,84 < *r*(Se) < 2,21. Valor real: **1,98 Å**.
2. **$\ce{P^{3-}}$ e $\ce{S^{2-}}$:** os dois têm **18 elétrons**, como o argônio.
3. **Série isoeletrônica:** quem tem menos prótons segura pior os elétrons. P (15) < S (16): $\ce{P^{3-}}$ é **maior**. Valor real: **2,12 Å**.`,
porque: { a: r`**Correta.**`, b: r`Erra o $\ce{P^{3-}}$.`, c: r`Erra o $\ce{Se^{2-}}$: não pode passar do telúrio.`, d: r`Erra os dois.`, e: r`Erra o $\ce{Se^{2-}}$.` },
guarde: r`Isoeletrônicos, do maior para o menor: $\ce{P^{3-}} > \ce{S^{2-}} > \ce{Cl-} > \ce{K+} > \ce{Ca^{2+}}$. Mais prótons, menor.` });

Q("2025/1", 26, "2.2", "Silício dopado com arsênio", "metais-bandas-e-semicondutores", {
enunciado: r`Silício dopado com arsênio é um exemplo de qual tipo de material?`,
alt: { a: "Isolante", b: "Semicondutor tipo-p", c: "Semicondutor tipo n-p", d: "Semicondutor tipo-n", e: "Semicondutor intrínseco" }, correta: "d",
curta: "Arsênio (grupo 15) doa o quinto elétron: tipo n.",
pede: r`O mesmo conceito de 2024/1, questão 16, perguntado ao contrário.`,
passos: r`1. Si: 4 elétrons de valência. As: 5.
2. O elétron que sobra ocupa um **nível doador**, cerca de 0,05 eV abaixo da banda de condução. À temperatura ambiente ele já está na banda.
3. Portador majoritário **negativo**: **tipo n**.
4. **Condutividade:** um átomo de As para cada milhão de Si aumenta a condutividade milhares de vezes.`,
porque: { a: r`A dopagem **aumenta** a condução.`, b: r`Seria com B, Al, Ga ou In.`, c: r`É a **junção** de dois materiais, não um material só.`, d: r`**Correta.**`, e: r`Intrínseco é o **puro**. Dopado é extrínseco.` },
guarde: r`Questão repetida em dois anos seguidos. **Doador** (grupo 15): n. **Aceitador** (grupo 13): p.` });

Q("2026/2", 5, "2.2", "Coordenação no NaCl", "estruturas-cristalinas", {
enunciado: r`No sólido NaCl, os íons $\ce{Cl-}$ formam um arranjo cúbico de face centrada, e os íons $\ce{Na+}$ ocupam os interstícios octaédricos. Qual é o número de coordenação de $\ce{Na+}$ e $\ce{Cl-}$ nesse sólido?`,
alt: { a: "4 e 4", b: "6 e 6", c: "8 e 8", d: "6 e 3", e: "12 e 6" }, correta: "b",
curta: "Interstício octaédrico tem 6 vizinhos, e a proporção 1:1 obriga o outro íon a ter 6 também.",
pede: r`Traduzir "interstício octaédrico" em número de vizinhos.`,
passos: r`1. **Octaédrico:** o $\ce{Na+}$ fica no centro de um octaedro de **6** $\ce{Cl-}$.
2. **Regra da estequiometria:** num composto MX, os dois números de coordenação são **iguais**. Logo o $\ce{Cl-}$ também tem 6.
3. **Conte na célula unitária:** $\ce{Cl-}$: 8 × 1/8 (vértices) + 6 × 1/2 (faces) = 4. $\ce{Na+}$: 12 × 1/4 (arestas) + 1 (centro) = 4. São 4 fórmulas por célula.
4. **Razão de raios:** 1,02/1,81 = 0,56, entre 0,414 e 0,732: octaédrico, como observado.`,
porque: { a: r`É o ZnS (blenda ou wurtzita), com interstícios **tetraédricos**.`, b: r`**Correta.**`, c: r`É o CsCl.`, d: r`6 e 3 é do rutilo, $\ce{TiO2}$, com proporção 1:2.`, e: r`12 é a coordenação entre $\ce{Cl-}$ vizinhos no arranjo cfc, não entre íons opostos.` },
guarde: r`CsCl 8:8, NaCl 6:6, ZnS 4:4, $\ce{CaF2}$ 8:4, $\ce{TiO2}$ 6:3.` });

Q("2026/2", 10, "2.2", "Maior energia reticular", "energia-reticular", {
enunciado: r`Considere os seguintes raios iônicos aproximados, em Å: $\ce{Li+}$ = 0,76; $\ce{Na+}$ = 1,02; $\ce{K+}$ = 1,38; $\ce{Mg^{2+}}$ = 0,72; $\ce{Ca^{2+}}$ = 1,00; $\ce{F-}$ = 1,33; $\ce{Cl-}$ = 1,81; $\ce{Br-}$ = 1,96; $\ce{O^{2-}}$ = 1,40.

Admitindo que a energia reticular aumenta, em módulo, com o aumento de |*z*^+^ *z*^–^| e com a diminuição da distância interiônica, qual sólido deve apresentar a maior energia reticular?`,
alt: { a: "NaCl", b: "KBr", c: "LiF", d: "CaO", e: "MgO" }, correta: "e",
curta: "MgO e CaO têm produto de cargas 4; o Mg²⁺ é menor: distância 2,12 contra 2,40 Å.",
pede: r`Calcular $|z_+z_-|/(r_+ + r_-)$ para cinco sólidos.`,
passos: r`1. **Monte a tabela:**

| Sólido | produto das cargas | distância (Å) | razão |
|---|---|---|---|
| NaCl | 1 | 2,83 | 0,35 |
| KBr | 1 | 3,34 | 0,30 |
| LiF | 1 | 2,09 | 0,48 |
| CaO | 4 | 2,40 | 1,67 |
| **MgO** | **4** | **2,12** | **1,89** |

2. **Primeiro corte, a carga:** sobram CaO e MgO.
3. **Desempate, o tamanho:** $\ce{Mg^{2+}}$ (0,72) < $\ce{Ca^{2+}}$ (1,00). Vence o MgO.
4. **Consequência:** ponto de fusão do MgO 2850 °C, contra 801 °C do NaCl. Por isso ele reveste fornos.`,
porque: { a: r`Cargas unitárias.`, b: r`A menor de todas: cargas unitárias e íons grandes.`, c: r`A maior entre os 1:1, mas ainda quatro vezes menor que a do MgO.`, d: r`Segundo lugar.`, e: r`**Correta.**` },
guarde: r`Carga manda, tamanho desempata. Energia reticular maior: sólido mais duro, mais alto ponto de fusão e, em geral, menos solúvel.` });
/* ==================== 2.3 Ligação covalente ==================== */
Q("2021/1", 1, "2.3", "Geometria do Cl₂O", "vsepr-e-geometria", {
enunciado: r`Qual afirmação sobre a molécula $\ce{Cl2O}$ está **incorreta**?`,
alt: { a: "A molécula é planar.", b: "A geometria da molécula é angular.", c: "A hibridização do átomo central é sp^3^.", d: "A molécula é apolar.", e: "A molécula não existe." }, correta: "d", anulada: true,
curta: "Molécula angular com ligações polares tem momento dipolar: não é apolar.",
pede: r`Montar a estrutura do $\ce{Cl2O}$ e julgar as frases.`,
passos: r`1. **Lewis:** O no centro, ligado a dois Cl. Elétrons: 6 + 14 = 20. O oxigênio fica com 2 ligações e **2 pares livres**.
2. **Domínios:** 4, arranjo tetraédrico, hibridização **sp^3^**. (c) certa.
3. **Geometria:** com 2 pares livres, **angular**, ângulo de 111°. (b) certa.
4. **Planar?** Três átomos sempre estão num plano. (a) certa.
5. **Polaridade:** os dois dipolos O–Cl não se cancelam. μ = 0,78 D. (d) **errada**.
6. **Existe?** Sim: é um gás amarelo-acastanhado, anidrido do HClO. (e) também está **errada**.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`Verdadeira.`, d: r`**Melhor resposta:** a frase é falsa.`, e: r`Também é falsa. Por isso a questão foi anulada.` },
ressalva: r`A questão foi cancelada porque tem duas afirmações incorretas, (d) e (e). O raciocínio de geometria e polaridade continua valendo: é o mesmo da água.`,
guarde: r`O ângulo no $\ce{Cl2O}$ (111°) é maior que na água (104,5°): os Cl são volumosos e se repelem.` });

Q("2022/1", 41, "2.3", "Hibridização do enxofre", "hibridizacao", {
enunciado: r`Sugira as hibridizações dos átomos de enxofre para as espécies $\ce{SO2}$, $\ce{SO3}$ e $\ce{SF6}$, respectivamente:`,
alt: { a: "sp^2^, sp^2^ e sp^3^d^2^", b: "sp, sp^2^ e sp^3^", c: "sp, sp^2^ e sp^3^d", d: "sp, sp^2^ e sp^3^d^2^", e: "sp^2^, sp^3^ e sp^3^d^2^" }, correta: "a",
curta: "3, 3 e 6 domínios. No SO₂ o par livre conta.",
pede: r`Contar domínios eletrônicos ao redor do S em três espécies.`,
passos: r`1. **$\ce{SO2}$:** 2 átomos + **1 par livre** = 3 domínios: **sp^2^**. Angular, 119°.
2. **$\ce{SO3}$:** 3 átomos, sem par livre = 3 domínios: **sp^2^**. Trigonal plana, 120°.
3. **$\ce{SF6}$:** 6 átomos = 6 domínios: **sp^3^d^2^**. Octaédrica, 90°.`,
porque: { a: r`**Correta.**`, b: r`Trata o $\ce{SO2}$ como linear, esquecendo o par livre.`, c: r`Mesmo erro, e sp^3^d são 5 domínios.`, d: r`Mesmo erro no $\ce{SO2}$.`, e: r`$\ce{SO3}$ não tem par livre: são 3 domínios, não 4. Quem é sp^3^ é o $\ce{SO3^{2-}}$.` },
ressalva: r`Cálculos modernos mostram que os orbitais d quase não participam no $\ce{SF6}$: a ligação é mais bem descrita por orbitais moleculares com ligações de três centros. "sp^3^d^2^" é um rótulo para **seis domínios**, e é o que a prova espera.`,
guarde: r`Domínios: 2 sp, 3 sp^2^, 4 sp^3^, 5 sp^3^d, 6 sp^3^d^2^. Dupla conta **um** domínio. Par livre conta **um**.` });

Q("2024/1", 37, "2.3", "Menor simetria", "simetria-e-grupos-pontuais", {
enunciado: r`No contexto da simetria molecular e teoria de grupos, qual grupo pontual representa uma molécula sem elementos de simetria?`,
alt: { a: r`*D*~nh~`, b: r`*O*~h~`, c: r`*C*~s~`, d: r`*T*~d~`, e: r`*C*~2v~` }, correta: "c",
curta: "O grupo sem simetria é C₁. Entre as opções, Cₛ é o de menor simetria (só um plano).",
pede: r`Conhecer os grupos de baixa simetria.`,
passos: r`1. **Definição:** sem nenhum elemento além da identidade (*E*), o grupo é ***C*~1~**. Exemplo: CHFClBr.
2. ***C*~1~ não está nas alternativas.** Veja a simetria de cada uma:

| Grupo | Elementos | Exemplo |
|---|---|---|
| *C*~s~ | um plano | HOCl, $\ce{CH2ClBr}$ |
| *C*~2v~ | *C*~2~ e 2 planos | $\ce{H2O}$ |
| *D*~nh~ | *C*~n~, n *C*~2~, σ~h~ e mais | $\ce{BF3}$, benzeno |
| *T*~d~ | 24 operações | $\ce{CH4}$ |
| *O*~h~ | 48 operações | $\ce{SF6}$ |

3. A opção mais próxima de "sem simetria" é ***C*~s~**, e é o gabarito.`,
porque: { a: r`Simetria alta: eixo principal, eixos perpendiculares e plano horizontal.`, b: r`A maior simetria da lista.`, c: r`**Resposta do gabarito**, por exclusão.`, d: r`Simetria alta, do tetraedro.`, e: r`Tem um eixo e dois planos.` },
ressalva: r`A rigor, a resposta seria ***C*~1~**. O grupo *C*~s~ **tem** um elemento de simetria, o plano. Provavelmente houve troca de *C*~1~ por *C*~s~ na digitação. Guarde a definição correta para outra prova.`,
guarde: r`***C*~1~:** nada. ***C*~s~:** só um plano. ***C*~i~:** só um centro de inversão.` });

Q("2025/1", 10, "2.3", "Moléculas C₂ᵥ", "simetria-e-grupos-pontuais", {
enunciado: r`Qual par contém moléculas que pertencem ao mesmo grupo pontual *C*~2v~?`,
alt: { a: "Água e acetona", b: "Acetona e amônia", c: "Metano e amônia", d: "Água e metano", e: "Trifluoreto de boro e metano" }, correta: "a",
curta: "As duas têm um eixo C₂ e dois planos de espelho que o contêm.",
pede: r`Achar o grupo pontual de cada molécula.`,
passos: r`1. **Água:** eixo *C*~2~ que divide o ângulo H–O–H; dois planos σ~v~ (o da molécula e o perpendicular). ***C*~2v~**.
2. **Acetona:** eixo *C*~2~ ao longo da C=O; planos: o do esqueleto e o perpendicular, que troca as metilas. ***C*~2v~** (na conformação mais estável).
3. **Amônia:** *C*~3~ e 3σ~v~: ***C*~3v~**.
4. **Metano:** ***T*~d~**.
5. **$\ce{BF3}$:** *C*~3~, 3*C*~2~, σ~h~: ***D*~3h~**.`,
porque: { a: r`**Correta.**`, b: r`Amônia é *C*~3v~.`, c: r`*T*~d~ e *C*~3v~.`, d: r`Metano é *T*~d~.`, e: r`*D*~3h~ e *T*~d~.` },
guarde: r`Outras *C*~2v~: $\ce{SO2}$, $\ce{CH2Cl2}$, formaldeído, clorobenzeno, $\ce{SF4}$, $\ce{ClF3}$.` });

Q("2025/1", 16, "2.3", "Comprimento da ligação Cl–O", "comprimento-e-energia-de-ligacao", {
enunciado: r`O comprimento das ligações covalentes simples corresponde, normalmente, às somas dos raios covalentes dos átomos ligados entre si. Sabendo-se que os raios covalentes dos átomos de oxigênio e de cloro em ligações simples são 66 e 99 pm, respectivamente, espera-se que o comprimento de ligação O–Cl no composto $\ce{HClO4}$, seja:`,
alt: { a: "Não se pode prever uma vez que o composto é um ácido forte, e a regra não pode ser aplicada", b: r`Maior que 165 pm porque o íon molecular $\ce{ClO4-}$ é aniônico e existe repulsão entre os átomos de oxigênio e de cloro`, c: "Não se pode prever devido ao caráter eletronegativo do átomo de oxigênio, e a regra não pode ser aplicada", d: "144 pm devidas às ligações duplas", e: "165 pm, independente da presença de ligações duplas" }, correta: "d",
curta: "A soma dos raios dá 165 pm para ligação simples. Com caráter de dupla, ela fica mais curta: 144 pm.",
pede: r`Comparar o valor da ligação simples com o de uma ligação de ordem maior.`,
passos: r`1. **Ligação simples:** 66 + 99 = **165 pm**.
2. **Estrutura de Lewis do $\ce{ClO4-}$:** pode ser escrita com três Cl=O e um Cl–O^–^, com ressonância entre as quatro posições. Ordem média: 7/4 = 1,75.
3. **Regra:** maior ordem de ligação, **menor** comprimento. O valor deve ficar **abaixo** de 165 pm.
4. Só (d), 144 pm, está abaixo. É o valor medido no íon perclorato.`,
porque: { a: r`Força ácida não impede estimar distância.`, b: r`Conclusão oposta ao observado.`, c: r`A regra funciona bem para ligações com O. Basta considerar a ordem.`, d: r`**Correta.**`, e: r`Ignora o efeito da dupla.` },
ressalva: r`No $\ce{HClO4}$ molecular há **duas** distâncias: cerca de 141 pm para os três oxigênios terminais e 164 pm para o Cl–OH. Os 144 pm são do ânion $\ce{ClO4-}$, em que as quatro ligações são iguais.`,
guarde: r`Mais ligação: **mais curta e mais forte**. Compare sempre com a soma dos raios covalentes simples.` });

Q("2026/2", 19, "2.3", "Clatratos de metano", "forcas-intermoleculares", {
enunciado: r`Os clatratos de metano são sólidos cristalinos nos quais moléculas de $\ce{CH4}$ ficam aprisionadas em cavidades formadas por moléculas de água. Qual alternativa descreve corretamente a natureza dessas estruturas?`,
alt: { a: r`O $\ce{CH4}$ forma ligações covalentes C–O com a rede de água.`, b: r`A rede de água é estabilizada por ligações de hidrogênio, enquanto o $\ce{CH4}$ é mantido nas cavidades principalmente por interações de van der Waals.`, c: r`O sólido é iônico, formado por $\ce{CH4+}$ e $\ce{OH-}$.`, d: r`O $\ce{CH4}$ atua como forte aceitador de ligação de hidrogênio.`, e: "A estabilidade do clatrato independe de pressão e temperatura." }, correta: "b",
curta: "Gaiola de água unida por ligações de hidrogênio; metano apolar preso por van der Waals.",
pede: r`Identificar a força que atua em cada parte da estrutura.`,
passos: r`1. **Hospedeiro:** a água forma gaiolas, como o gelo, unidas por **ligações de hidrogênio** O–H···O.
2. **Hóspede:** o metano é apolar, sem H ligado a F, O ou N e sem par livre. Só lhe restam forças de **van der Waals** (London).
3. **Por que não escapa?** A gaiola é pequena. Sem o hóspede, ela colapsa.
4. **Condições:** só são estáveis em **pressão alta e temperatura baixa**, como no fundo do mar e no permafrost. Ao aquecer, liberam metano.`,
porque: { a: r`Clatrato é associação **física**. Não há ligação covalente nova.`, b: r`**Correta.**`, c: r`Nenhum íon se forma.`, d: r`O metano não tem par livre para aceitar.`, e: r`Depende muito das duas.` },
guarde: r`Ligação de hidrogênio exige **H em F, O ou N** e um **par livre** do outro lado. C–H de alcano não serve.` });

Q("2026/2", 25, "2.3", "CO₂, CO₂⁻ e Walsh", "orbitais-e-diagramas-de-walsh", {
enunciado: r`A molécula neutra $\ce{CO2}$ é linear. O ânion radical $\ce{CO2-}$ apresenta geometria angular, que pode ser racionalizada por diagramas qualitativos de orbitais moleculares, incluindo diagramas de Walsh. Qual alternativa está correta?`,
alt: { a: r`$\ce{CO2}$ é angular e pertence ao grupo *C*~2v~; $\ce{CO2-}$ é linear e pertence ao grupo *D*~∞h~.`, b: r`$\ce{CO2}$ é linear e pertence ao grupo *D*~∞h~; $\ce{CO2-}$ é angular, pertence aproximadamente ao grupo *C*~2v~ e possui um elétron desemparelhado em orbital de caráter π* antiligante.`, c: r`$\ce{CO2}$ e $\ce{CO2-}$ são ambos lineares e diamagnéticos.`, d: r`A adição de um elétron a $\ce{CO2}$ aumenta a ordem de ligação C–O e mantém obrigatoriamente a simetria *D*~∞h~.`, e: r`O $\ce{CO2-}$ é tetraédrico porque o carbono passa a ter quatro regiões de densidade eletrônica equivalentes.` }, correta: "b",
curta: "O 17º elétron entra num π* que se estabiliza muito quando a molécula dobra: CO₂⁻ é angular, com 134°.",
pede: r`Usar o número de elétrons de valência para prever se uma molécula $\ce{AB2}$ é linear ou angular.`,
passos: r`1. **Conte os elétrons de valência:** $\ce{CO2}$, 4 + 12 = **16**. $\ce{CO2-}$, **17**.
2. **Regra de Walsh para $\ce{AB2}$:** até 16, **linear**. De 17 a 20, **angular**. 22, linear de novo ($\ce{I3-}$, $\ce{XeF2}$).
3. **Por quê?** O LUMO do $\ce{CO2}$ é um par degenerado π* (2π~u~). Ao dobrar, um deles ganha caráter s no carbono e **cai muito de energia**. Com um elétron nele, compensa dobrar.
4. **Simetria:** linear simétrica com centro de inversão, *D*~∞h~. Angular simétrica, *C*~2v~.
5. **Comparações:** $\ce{NO2}$ também tem 17 (134°); $\ce{O3}$ e $\ce{SO2}$, 18 (117 e 119°).`,
porque: { a: r`Troca as duas espécies.`, b: r`**Correta.**`, c: r`Com 17 elétrons, é obrigatoriamente **paramagnético**.`, d: r`Elétron em antiligante **diminui** a ordem, e a simetria cai.`, e: r`Com três átomos não há tetraedro. Os domínios são três: dois O e o elétron desemparelhado.` },
guarde: r`Triatômicas: **16** elétrons, linear ($\ce{CO2}$, $\ce{N2O}$, $\ce{N3-}$). **17 a 20**, angular ($\ce{NO2}$, $\ce{O3}$, $\ce{OF2}$).` });
/* ==================== 2.4 Ácidos e bases ==================== */
Q("2021/1", 11, "2.4", "Teoria HSAB", "pearson-duros-e-moles", {
enunciado: r`Utilizando-se do conceito ácido-base de Pearson (Teoria HSAB – *hard-soft-acid-base*) indique se a constante de equilíbrio para as reações abaixo serão menores que a unidade (<1) ou maiores que a unidade (>1).

(1) $\ce{CdI2(s) + CaF2(s) -> CdF2(s) + CaI2(s)}$

(2) $\ce{[CuI4]^{2-} + [CuCl4]^{3-} -> [CuCl4]^{2-} + [CuI4]^{3-}}$

(3) $\ce{NH2- + H2O -> NH3 + OH-}$`,
alt: { a: "I) >1; II) <1; III) >1", b: "I) <1; II) >1; III) >1", c: "I) >1; II) >1; III) >1", d: "I) <1; II) >1; III) <1", e: "I) <1; II) <1; III) >1" }, correta: "b",
curta: "Duro com duro, mole com mole: 1 já está do lado certo, 2 vai para lá, e 3 é ácido-base de Brønsted favorável.",
pede: r`Ver de que lado de cada equação os pares estão combinados (duro–duro e mole–mole).`,
passos: r`1. **Classifique:** moles: $\ce{Cd^{2+}}$, $\ce{Cu+}$, $\ce{I-}$. Duros: $\ce{Ca^{2+}}$, $\ce{F-}$. Intermediários: $\ce{Cu^{2+}}$. $\ce{Cl-}$ é mais duro que $\ce{I-}$.
2. **Reação 1:** os **reagentes** já têm Cd–I (mole–mole) e Ca–F (duro–duro). A reação desfaria os bons pares: ***K* < 1**.
3. **Reação 2:** ache o estado do cobre. $\ce{[CuI4]^{2-}}$ e $\ce{[CuCl4]^{2-}}$ têm Cu(II); os 3–, Cu(I). Nos produtos, Cu(I) fica com $\ce{I-}$ e Cu(II) com $\ce{Cl-}$: ***K* > 1**.
4. **Reação 3:** $\ce{NH2-}$ é base muito mais forte que $\ce{OH-}$. p*K*~a~ de $\ce{NH3}$ 38 e da água 15,7: *K* ≈ 10^22^, ***K* > 1**.`,
porque: { a: r`Erra as duas primeiras.`, b: r`**Correta.**`, c: r`Erra a primeira.`, d: r`Erra a terceira: o amideto arranca H^+^ da água por completo.`, e: r`Erra a segunda.` },
guarde: r`**Duro:** pequeno, muito carregado, pouco polarizável. **Mole:** grande, pouco carregado, polarizável. Semelhante prefere semelhante.` });

Q("2021/1", 33, "2.4", "Evolução dos conceitos de ácido", "definicoes-de-acido-e-base", {
enunciado: r`O primeiro conceito de ácido surgiu na antiguidade, quando eram consideradas como "ácidos" substâncias/materiais com sabor azedo (*acetum*, em latim). Considerando a evolução e a abrangência dos conceitos ácido-base nos séculos XIX e XX, atualmente **não** é um conceito para definir ácidos:`,
alt: { a: "ácidos são substâncias que contêm oxigênio em sua fórmula química", b: "são substâncias capazes de doar ao menos um par de elétrons livre", c: "são capazes de doar prótons", d: r`se ionizam em água gerando $\ce{H+}$`, e: r`em solução, compõe um par conjugado com a base produzida, quando doam $\ce{H+}$` }, correta: "b",
curta: "Quem doa par de elétrons é a base de Lewis. O ácido de Lewis recebe.",
pede: r`Achar a frase que não define **ácido** em nenhuma teoria.`,
passos: r`1. **Arrhenius (1884):** ácido gera $\ce{H+}$ em água. (d) é conceito válido.
2. **Brønsted–Lowry (1923):** ácido doa próton. (c) e (e) são válidos.
3. **Lewis (1923):** ácido **recebe** par de elétrons. A frase (b), "doar par", define a **base**.
4. **Lavoisier (1777):** ácidos contêm oxigênio. (a) é uma definição histórica de ácido, abandonada depois do HCl (Davy, 1810).
5. O gabarito aponta (b), porque nunca definiu ácido.`,
porque: { a: r`Está superada, mas **já foi** uma definição de ácido.`, b: r`**Correta.** É definição de **base** de Lewis.`, c: r`Brønsted–Lowry.`, d: r`Arrhenius.`, e: r`Brønsted–Lowry, com a ideia de par conjugado.` },
ressalva: r`A palavra "atualmente" deixa a (a) também defensável: ter oxigênio não define ácido hoje. A banca preferiu (b), que troca ácido por base e é errada em qualquer época.`,
guarde: r`**Lewis:** ácido **A**ceita, base doa. **Brønsted:** ácido doa (o próton), base aceita. O que se doa é diferente.` });

Q("2026/2", 15, "2.4", "HF líquido e SbF₅", "sistemas-de-solventes", {
enunciado: r`O HF líquido pode dissolver fluoretos por forte interação com $\ce{F-}$, formando o ânion bifluoreto, $\ce{[FHF]-}$ ou $\ce{[HF2]-}$. Em misturas HF/$\ce{SbF5}$, o $\ce{SbF5}$ atua como ácido de Lewis forte, aceitando $\ce{F-}$ e favorecendo a formação de espécies altamente ácidas. Qual alternativa descreve corretamente esses processos?`,
alt: { a: r`O HF dissolve fluoretos apenas por forças de London, e o $\ce{SbF5}$ atua como base de Lewis.`, b: r`O $\ce{F-}$ pode atuar como base de Lewis e aceitador de ligação de hidrogênio; o HF pode formar $\ce{[FHF]-}$; e o $\ce{SbF5}$ atua como ácido de Lewis ao aceitar $\ce{F-}$ para formar espécies como $\ce{[SbF6]-}$.`, c: r`O ânion $\ce{[FHF]-}$ é formado pela união de duas moléculas neutras de HF, sem participação de $\ce{F-}$.`, d: r`A mistura HF/$\ce{SbF5}$ é pouco ácida porque o $\ce{SbF5}$ neutraliza completamente o HF.`, e: "O HF não forma ligações de hidrogênio, pois o flúor é muito eletronegativo." }, correta: "b",
curta: "F⁻ doa par ao H e ao Sb. Ao prender F⁻, o SbF₅ deixa H₂F⁺ livre: superácido.",
pede: r`Aplicar os conceitos de Lewis e de ligação de hidrogênio num solvente não aquoso.`,
passos: r`1. **Autoionização do HF:** $\ce{3HF <=> H2F+ + HF2-}$.
2. **Fluoreto dissolvido:** $\ce{F- + HF -> [F-H-F]-}$. É a ligação de hidrogênio **mais forte** que se conhece (cerca de 165 kJ/mol), simétrica e linear.
3. **Com $\ce{SbF5}$:** $\ce{2HF + SbF5 -> H2F+ + SbF6-}$. O Sb recebe o par do $\ce{F-}$: **ácido de Lewis**.
4. **Resultado:** sobra $\ce{H2F+}$, doador de próton fortíssimo. É o **ácido fluorantimônico**, superácido que protona até alcanos.`,
porque: { a: r`Erra a força e o papel do $\ce{SbF5}$.`, b: r`**Correta.**`, c: r`O ânion precisa do $\ce{F-}$: duas moléculas neutras não dão carga –1.`, d: r`É o contrário: a mistura é dos meios mais ácidos conhecidos.`, e: r`A eletronegatividade do F é justamente o que torna forte a ligação de hidrogênio.` },
guarde: r`**Superácido** = ácido de Brønsted + ácido de Lewis que captura a base conjugada. Outro exemplo: $\ce{HSO3F}$/$\ce{SbF5}$, o "ácido mágico".` });

Q("2026/2", 30, "2.4", "Força de ácidos e bases de Lewis", "lewis-forca-e-impedimento", {
enunciado: r`A força dos ácidos e das bases de Lewis varia conforme a estrutura molecular e os efeitos dos substituintes. Assinale a alternativa que apresenta uma comparação **INCORRETA** entre as séries de compostos:`,
alt: { a: r`O trimetilborano, $\ce{B(CH3)3}$, é um ácido de Lewis mais forte do que o trifluorborano, $\ce{BF3}$, porque os grupos metila puxam os elétrons do boro por efeito indutivo.`, b: r`Na série de aminas metiladas em fase gasosa, a basicidade de Lewis aumenta na ordem $\ce{NH3 < CH3NH2 < (CH3)2NH < (CH3)3N}$ devido ao efeito indutivo doador dos grupos alquila.`, c: r`O composto $\ce{BF3}$ é um ácido de Lewis mais fraco do que o $\ce{BCl3}$ porque os átomos de flúor doam densidade eletrônica para o boro por ressonância.`, d: "Frente a um ácido de Lewis muito volumoso, a trietilamina é uma base pior do que a trimetilamina devido ao maior impedimento estérico das suas cadeias.", e: r`O composto $\ce{B(C6F5)3}$ é um ácido de Lewis muito mais forte do que o $\ce{B(C6H5)3}$ porque os átomos de flúor retiram muita densidade eletrônica do centro de boro.` }, correta: "a",
curta: "Metila doa elétrons: torna o boro menos ácido. O BF₃ é o mais forte dos dois.",
pede: r`Achar a comparação em que o efeito eletrônico está invertido.`,
passos: r`1. **Ácido de Lewis forte** tem o centro **pobre** em elétrons e orbital vazio disponível.
2. **Metila é doadora** (indutivo e hiperconjugação). Enriquece o boro: $\ce{B(CH3)3}$ é **mais fraco** que $\ce{BF3}$. A frase (a) erra a conclusão e o motivo.
3. **$\ce{BF3}$ e $\ce{BCl3}$:** ordem real $\ce{BF3 < BCl3 < BBr3}$. O F é mais eletronegativo, mas o 2p do F se sobrepõe bem ao 2p vazio do B e devolve elétrons por ressonância.
4. **Fase gasosa:** sem solvente, mais metilas, mais básica. Em água a ordem muda por causa da solvatação.
5. **Impedimento:** base e ácido volumosos não se aproximam. No extremo, são os **pares de Lewis frustrados**.`,
porque: { a: r`**É a resposta**, por ser falsa.`, b: r`Verdadeira em fase gasosa.`, c: r`Verdadeira. É a exceção clássica.`, d: r`Verdadeira.`, e: r`Verdadeira: $\ce{C6F5}$ é fortemente retirador.` },
ressalva: r`A ordem $\ce{BF3 < BCl3}$ é experimental. A explicação por retrodoação π é a dos livros clássicos e a que a banca usa na alternativa (c). Cálculos mais recentes dão peso maior às ligações σ. Isso não muda a resposta.`,
guarde: r`$\ce{BF3 < BCl3 < BBr3 < BI3}$: a ordem **contraria** a eletronegatividade, por causa da retrodoação π.` });
/* ==================== 2.5 Estrutura eletrônica, elementos e coordenação ==================== */
Q("2021/1", 20, "2.5", "Cor de complexos", "serie-espectroquimica-e-cor", {
enunciado: r`Qual dos seguintes complexos é incolor?`,
alt: { a: r`$\ce{MnO4-}$`, b: r`$\ce{[Ni(H2O)6]^{2+}}$`, c: r`$\ce{[Cu(CH3CN)4]+}$`, d: r`$\ce{[Cr(H2O)6]^{3+}}$`, e: r`$\ce{[Ti(H2O)6]^{3+}}$` }, correta: "c",
curta: "Cu(I) é d¹⁰: sem vaga nos orbitais d, não há transição d–d.",
pede: r`Achar o íon que não absorve no visível. Regra rápida: **d^0^ e d^10^** não têm transição d–d.`,
passos: r`1. **Conte os elétrons d:**

| Complexo | Metal | d^n^ | Cor |
|---|---|---|---|
| $\ce{MnO4-}$ | Mn(VII) | d^0^ | **violeta** |
| $\ce{[Ni(H2O)6]^{2+}}$ | Ni(II) | d^8^ | verde |
| $\ce{[Cu(CH3CN)4]+}$ | Cu(I) | **d^10^** | **incolor** |
| $\ce{[Cr(H2O)6]^{3+}}$ | Cr(III) | d^3^ | violeta |
| $\ce{[Ti(H2O)6]^{3+}}$ | Ti(III) | d^1^ | violeta |

2. **E o permanganato, que é d^0^?** A cor vem de **transferência de carga** do oxigênio para o manganês, permitida e muito intensa (ε ≈ 2000 L mol^–1^ cm^–1^).
3. No Cu(I) com acetonitrila, a transferência de carga cai no ultravioleta: **incolor**.`,
porque: { a: r`d^0^, mas tem transferência de carga.`, b: r`d^8^: transições d–d possíveis.`, c: r`**Correta.**`, d: r`d^3^: transições d–d.`, e: r`d^1^: uma banda em 500 nm.` },
ressalva: r`No original, a alternativa (a) está escrita "MnO~4~", sem a carga.`,
guarde: r`d^0^ ou d^10^: **incolor**, a menos que haja transferência de carga ($\ce{MnO4-}$, $\ce{CrO4^{2-}}$). Outros incolores: $\ce{Zn^{2+}}$, $\ce{Ag+}$, $\ce{Sc^{3+}}$.` });

Q("2021/1", 34, "2.5", "Lábil ou inerte", "labilidade-e-mecanismos", {
enunciado: r`Classifique, na ordem em que são apresentados, os íons complexos em lábeis ou inertes: $\ce{[Cr(CN)6]^{3-}}$; $\ce{[Fe(H2O)6]^{3+}}$; $\ce{[Fe(CN)6]^{4-}}$; $\ce{[Co(NH3)6]^{3+}}$.`,
alt: { a: "inerte; lábil; inerte; inerte", b: "inerte; lábil; inerte; lábil", c: "lábil; lábil; inerte; inerte", d: "lábil; inerte; inerte; lábil", e: "inerte; inerte; inerte; lábil" }, correta: "a",
curta: "d³ e d⁶ de spin baixo são inertes; d⁵ de spin alto é lábil.",
pede: r`Determinar d^n^ e spin de cada complexo e aplicar a regra de Taube.`,
passos: r`1. **Regra (octaédricos):** inertes são **d^3^** e os de **spin baixo d^4^, d^5^ e d^6^**. Os que têm elétrons em *e*~g~ ou poucos elétrons *t*~2g~ (d^1^, d^2^) são lábeis.
2. $\ce{[Cr(CN)6]^{3-}}$: Cr(III), d^3^. **Inerte**.
3. $\ce{[Fe(H2O)6]^{3+}}$: Fe(III), d^5^, água é campo fraco: spin **alto**, $t_{2g}^3e_g^2$. **Lábil**.
4. $\ce{[Fe(CN)6]^{4-}}$: Fe(II), d^6^, cianeto é campo forte: spin **baixo**, $t_{2g}^6$. **Inerte**.
5. $\ce{[Co(NH3)6]^{3+}}$: Co(III), d^6^, spin **baixo**. **Inerte**.`,
porque: { a: r`**Correta.**`, b: r`Co(III) com amônia é o exemplo clássico de inerte.`, c: r`Cr(III) é sempre inerte.`, d: r`Erra três.`, e: r`Fe(III) aquo troca água em milissegundos ou menos.` },
guarde: r`**Inerte não é estável.** $\ce{[Co(NH3)6]^{3+}}$ é instável em ácido (*K* ≈ 10^30^ para decompor), mas leva dias. Inerte é **cinético**; estável é **termodinâmico**.` });

Q("2021/1", 37, "2.5", "Número atômico efetivo", "contagem-de-eletrons", {
enunciado: r`Os números atômicos efetivos nos elementos centrais nos complexos de coordenação $\ce{[MnBr(CO)5]}$, íon $\ce{[Co(NH3)6]^{3+}}$ e $\ce{[TiCl4]}$ são, respectivamente:`,
alt: { a: "36; 36; 26", b: "37; 39; 30", c: "37; 36; 30", d: "18; 18; 8", e: "19; 21; 12" }, correta: "a",
curta: "NAE = elétrons do íon metálico + 2 por ligante: 24 + 12, 24 + 12 e 18 + 8.",
pede: r`Calcular o **número atômico efetivo** (NAE), que conta **todos** os elétrons em torno do metal, inclusive os internos.`,
passos: r`1. **Fórmula:** NAE = Z – (estado de oxidação) + 2 × (número de pares doados).
2. **$\ce{[MnBr(CO)5]}$:** Br^–^ e CO neutro: Mn(I). 25 – 1 = 24. Seis ligantes: 12. NAE = **36**.
3. **$\ce{[Co(NH3)6]^{3+}}$:** Co(III). 27 – 3 = 24. Seis ligantes: 12. NAE = **36**.
4. **$\ce{[TiCl4]}$:** Ti(IV). 22 – 4 = 18. Quatro ligantes: 8. NAE = **26**.
5. **Ligação com a regra dos 18:** 36 é o número do criptônio. Descontando o caroço de argônio (18), dá **18 elétrons de valência**.`,
porque: { a: r`**Correta.**`, b: r`Esquece de descontar o estado de oxidação.`, c: r`Desconta em um e esquece nos outros.`, d: r`É a contagem de **valência** (18, 18 e 8), não o NAE.`, e: r`Valência sem descontar a oxidação.` },
guarde: r`**NAE:** compara com o gás nobre (36, 54, 86). **Valência:** compara com 18. Leia qual das duas a questão pede.` });

Q("2022/1", 6, "2.5", "Ligante ponte na esfera interna", "transferencia-de-eletrons", {
enunciado: r`Em uma reação de transferência de elétrons por um mecanismo de esfera-interna, qual dos seguintes ligantes **não** poderá atuar como ligante ponte?`,
alt: { a: "1,10-fenantrolina", b: "4,4'-bipiridina", c: "pirazina", d: "cloreto", e: "bis(4-piridil)metano" }, correta: "a",
curta: "Os dois N da fenantrolina apontam para o mesmo metal: ela quela, não faz ponte.",
pede: r`Achar o ligante que não consegue se ligar a **dois metais ao mesmo tempo**.`,
passos: r`1. **Esfera interna:** os dois metais compartilham um **ligante ponte**, e o elétron passa por ele. Exemplo de Taube: $\ce{[Co(NH3)5Cl]^{2+} + Cr^{2+}}$, com ponte Co–Cl–Cr.
2. **Requisito:** ter pares livres voltados para direções diferentes.
3. **Fenantrolina:** rígida, com os dois N lado a lado, apontando para o **mesmo** ponto. É quelante bidentado.
4. **4,4'-bipiridina, pirazina e bis(4-piridil)metano:** um N em cada ponta, em lados opostos. Fazem ponte.
5. **Cloreto:** quatro pares livres num só átomo. Faz ponte.`,
porque: { a: r`**Correta.** Seus complexos só reagem por esfera **externa**.`, b: r`Ponte linear clássica. (A **2,2'**-bipiridina é que quela.)`, c: r`É a ponte do íon de Creutz–Taube, Ru–pirazina–Ru.`, d: r`Ponte do experimento de Taube.`, e: r`Faz ponte, mas transfere mal: o $\ce{CH2}$ corta a conjugação.` },
guarde: r`**Externa:** nada se rompe, salto direto (Marcus). **Interna:** ponte, um dos metais precisa ser **lábil**. Nobel para Taube (1983) e Marcus (1992).` });

Q("2022/1", 16, "2.5", "Íon cineticamente lábil", "labilidade-e-mecanismos", {
enunciado: r`Dentre os íons do bloco-d abaixo, qual íon pode ser caracterizado como cineticamente lábil?`,
alt: { a: "Rh(III)", b: "Co(II)", c: "Ru(II)", d: "Cr(III)", e: "Co(III)" }, correta: "b",
curta: "Co(II) é d⁷ com elétrons em eg: troca ligantes depressa. Os outros são d³ ou d⁶ de spin baixo.",
pede: r`Aplicar a regra dos inertes (d^3^ e d^6^ de spin baixo) a cinco íons.`,
passos: r`1. **Configurações:** Rh(III), d^6^; Co(II), **d^7^**; Ru(II), d^6^; Cr(III), d^3^; Co(III), d^6^.
2. **Spin:** Rh e Ru são da 2ª série, com Δ~o~ grande: sempre spin baixo, $t_{2g}^6$. Co(III) também, com quase todos os ligantes.
3. **EECC alta** em d^3^ (–1,2 Δ~o~) e d^6^ de spin baixo (–2,4 Δ~o~): perder um ligante custa muita energia. **Inertes**.
4. **Co(II):** $t_{2g}^5e_g^2$. Os elétrons em *e*~g~ enfraquecem as ligações. **Lábil**: troca água em 10^–6^ s.`,
porque: { a: r`Inerte.`, b: r`**Correta.**`, c: r`Inerte.`, d: r`Inerte: troca água em cerca de 5 dias.`, e: r`Inerte.` },
guarde: r`Síntese clássica: partir do Co(II) **lábil**, montar o complexo e oxidar a Co(III) **inerte**. A 2ª e a 3ª séries são mais inertes que a 1ª.` });

Q("2022/1", 31, "2.5", "Efeito trans e influência trans", "labilidade-e-mecanismos", {
enunciado: r`É correto afirmar a respeito do efeito-*trans* e da influência-*trans* que:`,
alt: { a: "a influência-*trans* é um efeito no estado fundamental, enquanto que o efeito-*trans* apresenta origem cinética", b: "o efeito-*trans* é um efeito no estado fundamental, enquanto que a influência-*trans* apresenta origem cinética", c: "ambos os efeito-*trans* e a influência-*trans* são efeitos relacionados ao estado fundamental", d: "a velocidade da reação de substituição é afetada pelo efeito-*trans*, mas não é afetada pela influência-*trans* dos ligantes", e: "ambos os efeito-*trans* e a influência-*trans* são efeitos de origem cinética" }, correta: "a",
curta: "Influência: a ligação trans fica mais longa (estrutura). Efeito: o ligante trans sai mais rápido (velocidade).",
pede: r`Separar um fenômeno **estrutural** de um **cinético**.`,
passos: r`1. **Influência *trans*:** um ligante enfraquece e alonga a ligação oposta a ele. Vê-se em raios X, IV e RMN, na molécula **parada**. É do estado fundamental, termodinâmica.
2. **Efeito *trans*:** um ligante **acelera** a troca do grupo oposto, em complexos quadrado-planares. É **cinético**.
3. **Relação:** o efeito *trans* soma duas contribuições: enfraquecer a ligação no estado fundamental (doadores σ, como $\ce{H-}$ e $\ce{CH3-}$) e **estabilizar o estado de transição** bipiramidal (receptores π, como CO e $\ce{C2H4}$).
4. **Série:** $\ce{CO}$, $\ce{CN-}$, $\ce{C2H4}$ > $\ce{PR3}$, $\ce{H-}$ > $\ce{CH3-}$ > $\ce{NO2-}$, $\ce{I-}$ > $\ce{Br-}$ > $\ce{Cl-}$ > $\ce{NH3}$ > $\ce{OH-}$ > $\ce{H2O}$.`,
porque: { a: r`**Correta.**`, b: r`Troca os dois.`, c: r`O efeito *trans* é cinético.`, d: r`A influência contribui para o efeito: ligação mais fraca sai mais rápido.`, e: r`A influência é estrutural.` },
guarde: r`Aplicação: $\ce{[PtCl4]^{2-} + 2NH3}$ dá **cisplatina**; $\ce{[Pt(NH3)4]^{2+} + 2Cl-}$ dá o **trans**. Motivo: $\ce{Cl-}$ tem maior efeito *trans* que $\ce{NH3}$.` });

Q("2022/1", 37, "2.5", "Configuração d³", "teoria-do-campo-cristalino", {
enunciado: r`Qual dos seguintes íons complexos possui o centro metálico de configuração eletrônica d^3^?`,
alt: { a: r`$\ce{[Fe(CN)6]^{3-}}$`, b: r`$\ce{[Co(OH2)6]^{2+}}$`, c: r`$\ce{[Cr(NH3)6]^{3+}}$`, d: r`$\ce{[CoF6]^{3-}}$`, e: r`$\ce{[Ni(OH2)6]^{2+}}$` }, correta: "c",
curta: "Cr(III): grupo 6 menos 3 elétrons = d³.",
pede: r`Calcular d^n^ = (grupo) – (estado de oxidação) para cada metal.`,
passos: r`1. **Estado de oxidação:** carga total menos a carga dos ligantes.
2. **Conte:**

| Complexo | Metal | grupo – NOX | d^n^ |
|---|---|---|---|
| $\ce{[Fe(CN)6]^{3-}}$ | Fe(III) | 8 – 3 | d^5^ |
| $\ce{[Co(H2O)6]^{2+}}$ | Co(II) | 9 – 2 | d^7^ |
| $\ce{[Cr(NH3)6]^{3+}}$ | Cr(III) | 6 – 3 | **d^3^** |
| $\ce{[CoF6]^{3-}}$ | Co(III) | 9 – 3 | d^6^ |
| $\ce{[Ni(H2O)6]^{2+}}$ | Ni(II) | 10 – 2 | d^8^ |

3. Repare que em **íons** o 4s está vazio: todos os elétrons de valência são d.`,
porque: { a: r`d^5^ de spin baixo.`, b: r`d^7^ de spin alto.`, c: r`**Correta.** Três elétrons desemparelhados.`, d: r`d^6^ de **spin alto**, raro para Co(III).`, e: r`d^8^.` },
guarde: r`**d^n^ = grupo – NOX.** Grupos: Ti 4, V 5, Cr 6, Mn 7, Fe 8, Co 9, Ni 10, Cu 11, Zn 12.` });

Q("2022/1", 46, "2.5", "Multiplicidade de Fe(II) em campo forte", "teoria-do-campo-cristalino", {
enunciado: r`Qual a multiplicidade de spin (S) para um íon complexo de Fe(II) de geometria octaédrica e com ligantes de campo-forte?`,
alt: { a: "S = 0", b: "S = ½", c: "S = 1", d: "S = 2", e: "S = 3" }, correta: "c",
curta: "d⁶ de spin baixo não tem elétron desemparelhado: 2S + 1 = 2(0) + 1 = 1.",
pede: r`Calcular a **multiplicidade**, que vale 2*S* + 1, e não o spin total.`,
passos: r`1. **Fe(II):** 8 – 2 = d^6^.
2. **Campo forte, octaédrico:** Δ~o~ > energia de emparelhamento. Spin baixo: $t_{2g}^6e_g^0$.
3. **Desemparelhados:** zero. Spin total *S* = **0**.
4. **Multiplicidade:** 2*S* + 1 = **1** (singleto). É o valor do gabarito.
5. **Compare com campo fraco:** $t_{2g}^4e_g^2$, 4 desemparelhados, *S* = 2, multiplicidade **5**.`,
porque: { a: r`É o **spin total**, não a multiplicidade. Veja a ressalva.`, b: r`Exigiria número ímpar de elétrons.`, c: r`**Correta**, lida como multiplicidade = 1.`, d: r`É o spin total do caso de campo **fraco**.`, e: r`Impossível para d^6^.` },
ressalva: r`A notação do enunciado confunde: *S* costuma ser o **spin total** (aqui, 0), e a multiplicidade é 2*S* + 1 (aqui, 1). Como a pergunta fala em "multiplicidade", o valor é 1, letra (c). Quem leu *S* = 0 acertou a física e errou a questão.`,
guarde: r`Multiplicidade = **desemparelhados + 1**. Zero dá 1 (singleto), um dá 2, dois dá 3, quatro dá 5.` });

Q("2024/1", 1, "2.5", "Contagem de elétrons no catalisador de Wilkinson", "contagem-de-eletrons", {
enunciado: r`O elemento ródio (Rh) tem nove elétrons na camada de valência. Quantos elétrons na esfera de coordenação tem o íon ródio no complexo $\ce{[RhCl(PPh3)3]}$?`,
alt: { a: "8", b: "9", c: "16", d: "17", e: "18" }, correta: "c",
curta: "Rh(I) é d⁸, e quatro ligantes doam 2 elétrons cada: 8 + 8 = 16.",
pede: r`Contar os elétrons de valência do metal no complexo.`,
passos: r`1. **Modelo iônico:** Cl é $\ce{Cl-}$ e $\ce{PPh3}$ é neutro. Complexo neutro: **Rh(I)**.
2. **Elétrons d:** 9 – 1 = **8**.
3. **Ligantes:** 4 × 2 = **8**.
4. **Total:** **16**.
5. **Modelo neutro (confere):** Rh 9 + Cl 1 + 3 $\ce{PPh3}$ 6 = 16.
6. **Por que 16 e não 18?** Metais d^8^ quadrado-planares são estáveis com 16. Sobra um sítio vago, e isso o torna um bom catalisador (**Wilkinson**, hidrogenação de alcenos).`,
porque: { a: r`Só os elétrons d do Rh(I), ou só os dos ligantes.`, b: r`É o átomo neutro, sem ligantes.`, c: r`**Correta.**`, d: r`Mistura os modelos: 9 + 8.`, e: r`É a regra geral, mas d^8^ quadrado-planar é exceção.` },
guarde: r`Escolha **um** modelo e vá até o fim. Exceções de 16 elétrons: Rh(I), Ir(I), Ni(II), Pd(II), Pt(II).` });

Q("2024/1", 20, "2.5", "Cor e ligantes", "serie-espectroquimica-e-cor", {
enunciado: r`As moléculas $\ce{[Co(NH3)6]Cl3}$ e $\ce{[CoCl(NH3)5]Cl2}$ apresentam cores diferentes devido ao fato de:`,
alt: { a: "Os números de contra-íons serem diferentes", b: "Os números de oxidações dos metais serem diferentes", c: "Os ligantes das esferas de coordenações serem diferentes", d: "Os números de coordenações serem diferentes", e: "Efeitos diferentes de polaridade entre os metais e os íons cloretos" }, correta: "c",
curta: "Trocar um NH₃ por Cl⁻ reduz Δ₀, muda a luz absorvida e, com ela, a cor.",
pede: r`Comparar os dois complexos e ver o que realmente mudou ao redor do metal.`,
passos: r`1. **O que está dentro do colchete está ligado ao metal.** No primeiro, seis $\ce{NH3}$. No segundo, cinco $\ce{NH3}$ e um $\ce{Cl-}$.
2. **Iguais nos dois:** Co(III), coordenação 6, octaédricos, d^6^ de spin baixo.
3. **Série espectroquímica:** $\ce{Cl-}$ é campo **mais fraco** que $\ce{NH3}$. Δ~o~ médio diminui.
4. **Luz:** Δ~o~ menor absorve em λ **maior**: de 475 para 530 nm.
5. **Cores:** o primeiro é amarelo-alaranjado (luteo), e o segundo, vermelho-púrpura (purpureo).`,
porque: { a: r`Contra-íons ficam fora da esfera e não afetam Δ~o~.`, b: r`É Co(III) nos dois: 3 cloretos em ambos.`, c: r`**Correta.**`, d: r`6 nos dois.`, e: r`Não explica a absorção de luz.` },
guarde: r`Teste de Werner: o primeiro precipita 3 AgCl; o segundo, só 2. O cloreto **coordenado** não precipita na hora.` });

Q("2024/1", 34, "2.5", "Lantanídeos", "lantanideos", {
enunciado: r`Considerando os elementos lantanídeos, qual das afirmações a seguir **não** é verdadeira?`,
alt: { a: "O estado de oxidação mais comum para os elementos lantanídeos é +3", b: "Complexos de lantanídeos geralmente apresentam baixos números de coordenação (< 6)", c: "Os lantanídeos formam complexos estáveis com ligantes de oxigênio quelantes", d: "Todos os lantanídeos reagem com soluções ácidas e liberam hidrogênio", e: "O raio atômico dos elementos lantanídeos não aumenta ao longo do período do La ao Lu" }, correta: "b", anulada: true,
curta: "São íons grandes: a coordenação típica é 8 ou 9, e pode chegar a 12.",
pede: r`Achar a frase falsa sobre o bloco 4f.`,
passos: r`1. **+3 é o estado típico.** Exceções: $\ce{Ce^{4+}}$ (4f^0^) e $\ce{Eu^{2+}}$ (4f^7^). (a) verdadeira.
2. **Tamanho:** de 103 a 86 pm (coordenação 6). Cabem muitos ligantes: coordenação **8 e 9**. (b) **falsa**.
3. **Dureza (Pearson):** $\ce{Ln^{3+}}$ são ácidos duros e preferem O e F. Com quelantes, como acetilacetonato e EDTA, são muito estáveis. (c) verdadeira.
4. **Reatividade:** *E*° perto de –2,3 V: reduzem $\ce{H+}$ com facilidade. (d) verdadeira.
5. **Contração lantanídica:** o raio **diminui** do La ao Lu, porque os 4f blindam mal. "Não aumenta" é verdadeiro. (e).`,
porque: { a: r`Verdadeira.`, b: r`**Melhor resposta.** É a afirmação falsa.`, c: r`Verdadeira.`, d: r`Verdadeira.`, e: r`Verdadeira, com redação confusa.` },
ressalva: r`O IQSC anulou a questão sem publicar o motivo. Um possível: na alternativa (e), európio e itérbio metálicos têm raio **maior** que os vizinhos, porque são divalentes no metal. Com isso, (e) também pode ser considerada falsa.`,
guarde: r`Contração lantanídica explica por que **Zr e Hf** (e Nb e Ta) têm quase o mesmo raio e a mesma química.` });

Q("2024/1", 41, "2.5", "Série espectroquímica", "serie-espectroquimica-e-cor", {
enunciado: r`Qual é a série correta de maior efeito de campo cristalino em química de coordenação entre os ligantes indicados?`,
alt: { a: r`$\ce{H2O}$ > íon $\ce{Cl-}$ > $\ce{NH3}$`, b: r`íon $\ce{Cl-}$ > $\ce{H2O}$ > $\ce{NH3}$`, c: r`íon $\ce{Cl-}$ < $\ce{NH3}$ < $\ce{H2O}$`, d: r`$\ce{NH3}$ > $\ce{H2O}$ > íon $\ce{Cl-}$`, e: r`íon $\ce{Cl-}$ < $\ce{H2O}$ = $\ce{NH3}$` }, correta: "d",
curta: "Halogenetos são fracos, água é intermediária e amônia é mais forte.",
pede: r`Ordenar três ligantes comuns.`,
passos: r`1. **Série (fraco → forte):** $\ce{I- < Br- < S^{2-} < SCN- < Cl- < F- < OH- < H2O < NCS- < NH3 < en < bipy < phen < NO2- < PPh3 < CN- < CO}$.
2. Entre os três: $\ce{NH3 > H2O > Cl-}$.
3. **Por quê?** $\ce{Cl-}$ é **doador π**: sobe os *t*~2g~ e reduz Δ~o~. $\ce{NH3}$ é só **doador σ**: sobe os *e*~g~. CO e $\ce{CN-}$ são **receptores π**: abaixam os *t*~2g~ e aumentam Δ~o~.`,
porque: { a: r`O cloreto é o mais fraco dos três.`, b: r`Ordem inversa.`, c: r`Troca água e amônia.`, d: r`**Correta.**`, e: r`São próximos, mas não iguais.` },
guarde: r`Regra do átomo doador: **X < O < N < C**. Resolve quase toda questão de série.` });

Q("2025/1", 5, "2.5", "Máximo de elétrons desemparelhados", "teoria-do-campo-cristalino", {
enunciado: r`Qual é o número máximo de elétrons não-pareados em um complexo hexacoordenado de spin-alto, no estado fundamental?`,
alt: { a: "1", b: "3", c: "5", d: "7", e: "9" }, correta: "c",
curta: "Cinco orbitais d, um elétron em cada: d⁵ de spin alto.",
pede: r`Achar o d^n^ que maximiza os elétrons desemparelhados.`,
passos: r`1. Há **cinco** orbitais d: três *t*~2g~ e dois *e*~g~.
2. Em spin alto, pela regra de Hund, um elétron entra em cada antes de emparelhar.
3. O máximo é com um em cada: **d^5^**, $t_{2g}^3e_g^2$, com **5** desemparelhados.
4. **Exemplos:** $\ce{[Mn(H2O)6]^{2+}}$ e $\ce{[Fe(H2O)6]^{3+}}$.
5. **Momento magnético:** $\mu = \sqrt{n(n+2)} = \sqrt{35}$ = **5,92 MB**.`,
porque: { a: r`É d^1^ ou d^9^.`, b: r`É d^3^ ou d^7^.`, c: r`**Correta.**`, d: r`Só com orbitais **f**: $\ce{Gd^{3+}}$, 4f^7^.`, e: r`Não há tantos orbitais d.` },
guarde: r`Desemparelhados em spin alto: 1, 2, 3, 4, **5**, 4, 3, 2, 1, 0 para d^1^ a d^10^.` });

Q("2026/2", 28, "2.5", "Estados de oxidação do cobalto", "contagem-de-eletrons", {
enunciado: r`Quais os estados de oxidação formais do cobalto nos seguintes complexos: $\ce{[Co(NH3)6]^{3+}}$, $\ce{[CoH(CO)4]}$, $\ce{[Co(CO)4]-}$`,
alt: { a: "3+, 0, 1–", b: "3+, 0, 0", c: "3+, 3+, 2+", d: "2+, 1+, 1–", e: "3+, 1+, 1–" }, correta: "e",
curta: "NH₃ e CO são neutros; H ligado a metal conta como hidreto, H⁻.",
pede: r`Aplicar as convenções de carga de cada ligante.`,
passos: r`1. **$\ce{[Co(NH3)6]^{3+}}$:** amônia neutra. Co = **+3**.
2. **$\ce{[CoH(CO)4]}$:** CO neutro, H como $\ce{H-}$ (convenção). Co = **+1**.
3. **$\ce{[Co(CO)4]-}$:** CO neutro. Co = **–1**.
4. **Confira com a regra dos 18:** Co(I), d^8^ + 5 × 2 = 18. Co(–I), d^10^ + 4 × 2 = 18. Os dois fecham.`,
porque: { a: r`Trata o H como neutro.`, b: r`Erra o hidreto e a carga do último.`, c: r`Não fecha com as cargas.`, d: r`O primeiro é +3: a carga é toda do metal.`, e: r`**Correta.**` },
ressalva: r`O nome "hidreto" é uma **convenção**. Na prática o $\ce{[CoH(CO)4]}$ é um **ácido forte** em água: perde $\ce{H+}$ e forma $\ce{[Co(CO)4]-}$. Formalismo e comportamento não são a mesma coisa.`,
guarde: r`Neutros: CO, $\ce{NH3}$, $\ce{H2O}$, $\ce{PR3}$, en, bipy. –1: $\ce{H-}$, $\ce{X-}$, $\ce{CN-}$, $\ce{CH3-}$, $\ce{Cp-}$. NO linear conta como $\ce{NO+}$.` });

Q("2026/2", 31, "2.5", "Isomeria fac e mer", "nomenclatura-e-isomeria", {
enunciado: r`De acordo com as estruturas dos complexos de cobalto apresentadas a seguir, assinale a alternativa **INCORRETA**:

![Complexo 1: Co com três Cl em cima, atrás e à frente pela direita, e três NH3 nas outras posições. Complexo 2: Co com dois Cl opostos entre si e um terceiro ao lado, NH3 em cima e embaixo](${F}2026-q31.png)`,
alt: { a: "o estado de oxidação formal do Co é 3+ em ambos os complexos.", b: "os complexos são isômeros geométricos", c: r`o Complexo 1 corresponde ao isômero *mer*-$\ce{[Co(NH3)3Cl3]}$, enquanto o Complexo 2 corresponde ao isômero *fac*-$\ce{[Co(NH3)3Cl3]}$`, d: r`o Complexo 1 corresponde ao isômero *fac*-$\ce{[Co(NH3)3Cl3]}$, enquanto o Complexo 2 corresponde ao isômero *mer*-$\ce{[Co(NH3)3Cl3]}$`, e: "ambos os complexos são octaédricos" }, correta: "c",
curta: "No complexo 1, nenhum Cl é oposto a outro (fac). No 2, dois Cl são opostos (mer).",
pede: r`Decidir quem é *fac* e quem é *mer* e marcar a frase trocada.`,
passos: r`1. **Teste rápido:** há dois ligantes iguais **em lados opostos** (180°)? Se sim, ***mer***. Se não, ***fac***.
2. **Complexo 1:** Cl em cima, Cl atrás à direita, Cl à frente à direita. Os opostos deles são todos $\ce{NH3}$. Os três Cl formam uma **face** do octaedro: ***fac***.
3. **Complexo 2:** $\ce{NH3}$ em cima e embaixo, opostos. Cl à frente à esquerda e atrás à direita, também opostos. Os três iguais passam pelo **meridiano**: ***mer***.
4. (d) está certa, então **(c)** é a incorreta.
5. **As outras:** 3 $\ce{Cl-}$ em complexo neutro, Co(III). Seis ligantes, octaédrico. Mesma fórmula e ligações, arranjo diferente: isômeros geométricos.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`**É a resposta**, por ser falsa: troca os nomes.`, d: r`Verdadeira.`, e: r`Verdadeira.` },
guarde: r`*fac* e *mer* existem em **$\ce{MA3B3}$**; *cis* e *trans*, em **$\ce{MA4B2}$** e $\ce{MA2B2}$ quadrado-planar. Tetraédrico não tem isomeria geométrica.` });

Q("2026/2", 38, "2.5", "Mecanismos de substituição", "labilidade-e-mecanismos", {
enunciado: r`Qual das afirmações abaixo sobre mecanismos de substituição em complexos de coordenação está CORRETA?`,
alt: { a: "Em um mecanismo de intertroca dissociativo (I~d~), a quebra da ligação metal-ligante predomina sobre a formação da nova ligação.", b: "Em um mecanismo associativo (A), o intermediário formado possui menor número de coordenação que o complexo inicial.", c: "Em um mecanismo dissociativo (D), o grupo de saída se dissocia do complexo na segunda etapa do mecanismo.", d: "Em um mecanismo de intertroca associativo (I~a~), o ligante que está entrando na esfera de coordenação liga-se ao metal apenas após a saída completa do grupo de saída.", e: "Em um mecanismo associativo (A), a etapa determinante da velocidade envolve exclusivamente a dissociação prévia do grupo abandonador." }, correta: "a",
curta: "Dissociativo: quebrar vem primeiro. Associativo: ligar vem primeiro. Intertroca: os dois juntos, com um predominando.",
pede: r`Conhecer a classificação de Langford–Gray.`,
passos: r`1. **Os quatro casos:**

| Mecanismo | O que ocorre | Intermediário | ΔV^‡^ |
|---|---|---|---|
| **D** | sai primeiro | coordenação **menor** | + |
| **I~d~** | simultâneo, predomina a **quebra** | nenhum | + |
| **I~a~** | simultâneo, predomina a **formação** | nenhum | – |
| **A** | entra primeiro | coordenação **maior** | – |

2. **(a)** descreve certo o I~d~.
3. **Exemplos:** octaédricos da 1ª série, em geral I~d~ (a velocidade quase não depende de quem entra). Quadrado-planares de Pt(II), **A** (depende muito de quem entra).`,
porque: { a: r`**Correta.**`, b: r`Falsa: tem coordenação **maior**.`, c: r`Falsa: sai na **primeira** etapa, que é a lenta.`, d: r`Falsa: no intertroca os dois eventos se sobrepõem.`, e: r`Falsa: descreve o mecanismo D.` },
guarde: r`Número alto de coordenação (6): **dissociativo**, falta espaço. Baixo (4, d^8^ plano): **associativo**, sobra espaço.` });

Q("2026/2", 42, "2.5", "Série espectroquímica pelos dados", "serie-espectroquimica-e-cor", {
enunciado: r`A tabela a seguir reúne uma série de complexos de cobalto e os respectivos valores de comprimento de onda de máxima absorbância (λ~max~) no espectro de UV-vis desses complexos (referência: *J. Chem. Educ.* 1989, 66, 12, 1043):

| Complexo | λ~max~ |
|---|---|
| $\ce{[Co(NH3)5(Cl)]Cl2}$ | 530 nm |
| $\ce{[Co(NH3)5(H2O)]Cl3}$ | 495 nm |
| $\ce{[Co(NH3)5(NH3)]Cl3}$ | 475 nm |
| $\ce{[Co(NH3)5(NO2)]Cl2}$ | 460 nm |

De acordo com os resultados apresentados na tabela, indique a alternativa em que a série espectroquímica está listada na ordem decrescente de força do campo ligante.`,
alt: { a: r`$\ce{NO2-}$ > $\ce{NH3}$ > $\ce{H2O}$ > $\ce{Cl-}$`, b: r`$\ce{Cl-}$ > $\ce{H2O}$ > $\ce{NH3}$ > $\ce{NO2-}$`, c: r`$\ce{NH3}$ > $\ce{NO2-}$ > $\ce{H2O}$ > $\ce{Cl-}$`, d: r`$\ce{H2O}$ > $\ce{NH3}$ > $\ce{NO2-}$ > $\ce{Cl-}$`, e: r`$\ce{NO2-}$ > $\ce{H2O}$ > $\ce{NH3}$ > $\ce{Cl-}$` }, correta: "a",
curta: "Menor λ absorvido, maior energia, maior Δ₀, campo mais forte.",
pede: r`Converter comprimento de onda em força de campo.`,
passos: r`1. **Relação:** $\Delta_o = \dfrac{hc}{\lambda}$. Campo forte: λ **pequeno**.
2. **Ordene por λ crescente:** 460 ($\ce{NO2-}$) < 475 ($\ce{NH3}$) < 495 ($\ce{H2O}$) < 530 ($\ce{Cl-}$).
3. **Campo decrescente:** $\ce{NO2- > NH3 > H2O > Cl-}$.
4. **Em energia:** 260, 252, 242 e 226 kJ/mol.
5. Só o sexto ligante muda; os cinco $\ce{NH3}$ são comuns. Por isso a comparação é justa.`,
porque: { a: r`**Correta.**`, b: r`É a ordem de λ, não de força: inverte tudo.`, c: r`460 nm é menor que 475: o nitrito vence.`, d: r`Não segue os dados.`, e: r`Troca água e amônia.` },
guarde: r`λ~max~ **pequeno** = Δ **grande** = campo **forte**. A cor vista é a complementar da absorvida.` });
})();
