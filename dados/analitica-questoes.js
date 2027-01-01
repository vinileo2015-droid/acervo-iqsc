/* Questões de Química Analítica. Uma chamada Q(...) por questão. Formato descrito em organica-questoes.js e areas.js. */
(function () {
const r = String.raw;
const Q = ACERVO.Q(1);
const F = "img/analitica/";

/* ==================== 1.1 Erros e medidas; 1.2 Soluções ==================== */
Q("2021/1", 48, "1.1", "Média, desvio e valor verdadeiro", "exatidao-e-precisao", {
enunciado: r`Seja uma análise genérica, na qual foram obtidos os seguintes resultados: 10, 11, 11, 11, 12, expressos em unidades de medida. Com relação a esse conjunto de dados podemos afirmar:`,
alt: { a: "a média é 11 unidades e esse valor representa o valor real.", b: "a média é igual a 11 unidades e esse valor representa o valor real, pois o intervalo de variação é relativamente pequeno.", c: "a média é igual a 11 unidades, mas este valor não representa necessariamente o valor real, pois o intervalo de variação é relativamente grande.", d: "a média é igual a 11 unidades, mas esse valor não representa necessariamente o valor real, enquanto o desvio padrão poderia ser usado para avaliar o intervalo de confiança dos resultados usando, por exemplo, o teste t-Student.", e: "nenhuma alternativa é correta." }, correta: "d",
curta: "Repetir medidas informa a precisão. A exatidão só se avalia comparando com uma referência.",
pede: r`Separar **precisão** (concordância entre medidas) de **exatidão** (proximidade do valor verdadeiro).`,
passos: r`1. **Média:** (10 + 11 + 11 + 11 + 12)/5 = 55/5 = **11**.
2. **Desvio padrão:** desvios –1, 0, 0, 0, +1. $s = \sqrt{\dfrac{1 + 0 + 0 + 0 + 1}{5 - 1}} = \sqrt{0{,}5}$ = **0,71**.
3. **Intervalo de confiança de 95%**, com *t* = 2,776 para 4 graus de liberdade: $11 \pm \dfrac{2{,}776 \times 0{,}71}{\sqrt 5}$ = 11,0 ± 0,9.
4. **O que isso diz?** Que a média verdadeira **desse método** está, com 95% de confiança, entre 10,1 e 11,9.
5. **O que isso não diz?** Que o valor real é 11. Um erro sistemático, como uma balança descalibrada, deslocaria todos os resultados juntos sem aumentar o desvio.`,
porque: { a: r`Média não garante exatidão.`, b: r`Dispersão pequena indica precisão, não exatidão.`, c: r`A conclusão está certa, mas o motivo está errado: mesmo com variação pequena não haveria garantia.`, d: r`**Correta.** Une a ressalva sobre o valor real com a ferramenta estatística certa.`, e: r`A (d) está correta.` },
guarde: r`Desvio padrão mede **precisão**. Exatidão pede **padrão certificado**, método de referência ou teste de recuperação.` });

Q("2022/1", 21, "1.1", "Exatidão e validação", "exatidao-e-precisao", {
enunciado: r`Para a análise de uma determinada amostra foram feitas 25 determinações. A média resultante e o desvio padrão foram, respectivamente: 105 ± 7 unidades. Desse resultado podemos afirmar`,
alt: { a: "Os resultados são muito bons, já que apresentam desvio padrão relativamente pequeno.", b: "Se foram feitas 25 determinações, o desvio padrão deveria ser maior, há erro nas medidas.", c: "Essa média representa fielmente o valor real, pois o desvio padrão é pequeno.", d: "Essa média não representa fielmente o valor real, pois o desvio padrão é grande.", e: "Essa média não representa necessariamente o valor real, tal afirmação careceria de validação, usando-se padrões certificados." }, correta: "e",
curta: "Nenhum número de repetições prova exatidão. Para isso é preciso comparar com padrões certificados.",
pede: r`O mesmo conceito de 2021/1: o desvio padrão não diz se a média está **certa**.`,
passos: r`1. **Desvio padrão relativo:** 7/105 = 6,7%. Se isso é bom ou ruim depende do método e da concentração. Não há informação para julgar.
2. **Erro padrão da média:** $s/\sqrt n = 7/\sqrt{25}$ = 1,4. Com 25 medidas, a média é bem definida: 105 ± 2,9 (95%, *t* = 2,06).
3. **Mas bem definida não é correta.** Se o método tiver erro sistemático, a média converge para o valor errado.
4. **Como validar:** analisar um **material de referência certificado**, comparar com outro método ou fazer adição e recuperação.`,
porque: { a: r`Não dá para dizer "muito bons" sem critério. E 6,7% nem é pequeno para uma titulação.`, b: r`Falsa. O desvio padrão não cresce com *n*: ele se estabiliza perto do valor da população.`, c: r`Confunde precisão com exatidão.`, d: r`Comete o mesmo erro ao contrário: dispersão grande também não prova que a média está errada.`, e: r`**Correta.**` },
guarde: r`Aumentar *n* reduz o erro **aleatório** da média (com $1/\sqrt n$). O erro **sistemático** não diminui nunca por repetição.` });

Q("2024/1", 24, "1.2", "Padrão primário", "padroes-primarios-e-secundarios", {
enunciado: r`Um padrão primário é uma substância que deve conter a quantidade exata do analito de interesse, resultando em uma solução com concentração exatamente conhecida. Assim, um padrão primário deve:`,
alt: { a: "absorver bastante água, podendo ser higroscópico ou deliquescente", b: "apresentar composição definida e alta pureza", c: "resultar em soluções coloridas para facilitar a observação da viragem, no caso de titulações", d: "precipitar com facilidade", e: "formar complexos metálicos com facilidade, inclusive com cátions dos metais alcalino-terrosos" }, correta: "b",
curta: "Pesar tem de significar saber exatamente quantos mols há: pureza alta e fórmula definida.",
pede: r`Lembrar os requisitos de um **padrão primário**.`,
passos: r`1. **Objetivo:** pesar a substância, dissolver e conhecer a concentração **sem precisar padronizar**.
2. **Requisitos:** pureza acima de 99,9%; composição definida, inclusive a água de hidratação; estável ao ar e ao aquecimento; não higroscópico; solúvel; massa molar alta, para reduzir o erro relativo de pesagem; reação rápida e completa.
3. **Exemplos:** biftalato de potássio e ácido oxálico (para bases), $\ce{Na2CO3}$ (para ácidos), $\ce{K2Cr2O7}$ e $\ce{KIO3}$ (redox), NaCl (para $\ce{AgNO3}$), $\ce{CaCO3}$ (para EDTA).
4. **Não servem:** NaOH absorve água e $\ce{CO2}$; HCl é volátil; $\ce{KMnO4}$ se decompõe. Por isso as soluções deles são **padrões secundários**.`,
porque: { a: r`É o oposto: absorver água muda a massa sem mudar os mols.`, b: r`**Correta.**`, c: r`A cor é do indicador ou do titulante, e não é exigência.`, d: r`Deve ser solúvel.`, e: r`Não tem relação com ser padrão.` },
guarde: r`Padrão primário: **puro, estável, seco, massa molar alta**. NaOH e $\ce{KMnO4}$ sempre precisam ser padronizados.` });

Q("2025/1", 6, "1.2", "Titulação de ácido triprótico", "calculos-de-titulacao", {
enunciado: r`A titulação de 10,00 mL de uma amostra de suco de limão consumiu 28,45 mL de uma solução de NaOH com concentração 0,0248 mol/L. Considerando o ácido cítrico como componente majoritário do suco de limão e a utilização de fenolftaleína como indicador visual do ponto final desta titulação, a concentração de ácido cítrico no suco de limão é:

(Ácido cítrico: p*K*~a1~ = 3,15, p*K*~a2~ = 4,77, p*K*~a3~ = 6,40)`,
alt: { a: "0,535 mol L^–1^", b: "0,0705 mol L^–1^", c: "0,0235 mol L^–1^", d: "0,211 mol L^–1^", e: "0,0070 mol L^–1^" }, correta: "c",
curta: "A fenolftaleína vira perto de pH 9, acima dos três pKa: os três H⁺ são titulados, e divide-se por 3.",
pede: r`Decidir **quantos** hidrogênios são neutralizados até a viragem e fazer a estequiometria.`,
passos: r`1. **Viragem da fenolftaleína:** pH 8,2 a 10. O maior p*K*~a~ é 6,40, bem abaixo. Os **três** H^+^ já reagiram.
2. **Um ou vários saltos?** Os p*K*~a~ diferem por menos de 4 unidades. Aparece **um só** salto, no fim.
3. **Reação:** $\ce{H3Cit + 3OH- -> Cit^{3-} + 3H2O}$.
4. **Mols de NaOH:** 28,45 × 10^–3^ L × 0,0248 = 7,056 × 10^–4^ mol.
5. **Mols de ácido:** 7,056 × 10^–4^/3 = 2,352 × 10^–4^ mol.
6. **Concentração:** 2,352 × 10^–4^/0,01000 L = **0,0235 mol/L**.`,
porque: { a: r`Não resulta dos dados.`, b: r`0,0706: esquece de **dividir por 3**. É a pegadinha principal.`, c: r`**Correta.**`, d: r`0,212: **multiplica** por 3 em vez de dividir.`, e: r`É o número de **milimols de NaOH** dividido por 100, erro de volume.` },
guarde: r`Antes de calcular, pergunte: **quantos H^+^** reagem até esse indicador virar? Compare o pH de viragem com os p*K*~a~.` });
/* ==================== 1.3 Equilíbrios homogêneos ==================== */
Q("2021/1", 43, "1.3", "Permanganimetria", "titulacoes-redox", {
enunciado: r`Numa titulação de permanganato ($\ce{MnO4-}$) com $\ce{Fe^{2+}}$, ocorre a seguinte reação:

$$\ce{MnO4- + 5Fe^{2+} + 8H+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$$

Dessa titulação, **não** é correto afirmar:`,
alt: { a: r`O $\ce{Fe^{2+}}$ é oxidado a $\ce{Fe^{3+}}$ pelo permanganato`, b: r`O $\ce{MnO4-}$ é reduzido a $\ce{Mn^{2+}}$ pelo $\ce{Fe^{2+}}$`, c: "A estequiometria indica que 5 elétrons são necessários para promover a reação", d: "Os prótons são reduzidos produzindo água", e: "Essa reação é usada no método de Zimmermann-Reinhardt" }, correta: "d",
curta: "O H⁺ continua com número de oxidação +1 na água. Ele só captura os oxigênios do permanganato.",
pede: r`Achar a afirmação falsa. O caminho é calcular **números de oxidação**.`,
passos: r`1. **Manganês:** +7 em $\ce{MnO4-}$ → +2 em $\ce{Mn^{2+}}$. Ganha 5 elétrons: **reduz**.
2. **Ferro:** +2 → +3. Perde 1 elétron cada; são cinco: **oxida**.
3. **Hidrogênio:** +1 em $\ce{H+}$ e **+1** em $\ce{H2O}$. Não muda: não é oxidado nem reduzido.
4. **Papel do $\ce{H+}$:** juntar-se aos quatro oxigênios que saem do $\ce{MnO4-}$. Se fosse reduzido, formaria $\ce{H2}$.
5. **Zimmermann–Reinhardt:** mistura de $\ce{MnSO4}$, $\ce{H2SO4}$ e $\ce{H3PO4}$ que permite titular $\ce{Fe^{2+}}$ com permanganato **na presença de HCl**. O $\ce{Mn^{2+}}$ evita a oxidação do $\ce{Cl-}$, e o $\ce{H3PO4}$ complexa o $\ce{Fe^{3+}}$ amarelo.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`Verdadeira: 5 elétrons por $\ce{MnO4-}$.`, d: r`**É a resposta**, por ser falsa.`, e: r`Verdadeira.` },
guarde: r`Permanganato em meio **ácido**: 5 e^–^ ($\ce{Mn^{2+}}$). Meio **neutro**: 3 e^–^ ($\ce{MnO2}$). Meio **fortemente básico**: 1 e^–^ ($\ce{MnO4^{2-}}$). Ele é autoindicador.` });

Q("2022/1", 24, "1.3", "pH no ponto de equivalência", "titulacoes-acido-base", {
enunciado: r`O pH do ponto final de uma titulação de 25,00 mL de solução de ácido acetilsalicílico que foi completamente neutralizada com 15,00 mL de solução de NaOH 0,0500 mol L^–1^, sabendo que a estequiometria dessa reação é de 1:1, é:

(*K*~a~ AAS = 1 × 10^–4^, *K*~w~ = 10^–14^)`,
alt: { a: "6,0", b: "7,0", c: "8,0", d: "10,0", e: "12,0" }, correta: "c",
curta: "No ponto de equivalência só há a base conjugada, 0,0188 mol/L: pH = 8,1.",
pede: r`Calcular o pH de uma solução do **sal** de ácido fraco. Não há mais ácido nem base em excesso.`,
passos: r`1. **Mols de sal:** 15,00 × 10^–3^ × 0,0500 = 7,50 × 10^–4^ mol.
2. **Volume total:** 25,00 + 15,00 = 40,00 mL. Não esqueça a diluição.
3. **Concentração do sal:** 7,50 × 10^–4^/0,04000 = **0,01875 mol/L**.
4. **Hidrólise:** $\ce{A- + H2O <=> HA + OH-}$, com $K_b = \dfrac{K_w}{K_a} = 10^{-10}$.
5. $[\ce{OH-}] = \sqrt{K_b C} = \sqrt{10^{-10} \times 0{,}01875}$ = 1,37 × 10^–6^ mol/L.
6. pOH = 5,86 e pH = **8,14** ≈ 8.`,
porque: { a: r`pH ácido aparece no ponto de equivalência de **base fraca com ácido forte**.`, b: r`Só em ácido forte com base forte.`, c: r`**Correta.**`, d: r`Exigiria um ácido bem mais fraco, com p*K*~a~ perto de 8.`, e: r`É a região de excesso de NaOH.` },
guarde: r`Ácido fraco + base forte: equivalência **básica**. $\text{pH} = 7 + \tfrac{1}{2}(pK_a + \log C)$. Aqui: 7 + ½(4 – 1,73) = 8,14.` });

Q("2022/1", 26, "1.3", "Dicromatometria na DQO", "titulacoes-redox", {
enunciado: r`Na análise titrimétrica da Demanda Química de Oxigênio (DQO), um importante parâmetro ambiental, usa-se a seguinte reação para detectar o excesso de dicromato, após reagir com a matéria orgânica presente na amostra:

$$\ce{Cr2O7^{2-} + 6Fe^{2+} + 14H+ -> 2Cr^{3+} + 6Fe^{3+} + 7H2O}$$

Nessa reação:`,
alt: { a: "A estequiometria indica que 6 elétrons são necessários para promover a reação.", b: r`O $\ce{Cr2O7^{2-}}$ é oxidado a $\ce{Cr^{3+}}$ pelo $\ce{Fe^{2+}}$.`, c: r`O $\ce{Fe^{2+}}$ é reduzido a $\ce{Fe^{3+}}$ pelo dicromato.`, d: "O meio básico favorece essa reação.", e: "Essa reação não ocorre de forma espontânea" }, correta: "a",
curta: "Cada Cr vai de +6 a +3; são dois por dicromato: 6 elétrons, cedidos por 6 Fe²⁺.",
pede: r`Calcular a variação dos números de oxidação e julgar cinco frases.`,
passos: r`1. **Cromo em $\ce{Cr2O7^{2-}}$:** 2*x* + 7(–2) = –2, logo *x* = **+6**.
2. +6 → +3: 3 elétrons por Cr, **6 por dicromato**.
3. **Ferro:** +2 → +3: 1 elétron cada, 6 no total. Fecha.
4. **Meio:** há 14 $\ce{H+}$ nos reagentes. Pelo princípio de Le Chatelier, o meio **ácido** favorece.
5. **Espontaneidade:** *E*° = 1,38 – 0,77 = **+0,61 V** > 0. Espontânea.
6. **Na DQO:** oxida-se a matéria orgânica com excesso conhecido de dicromato a quente e titula-se o que sobrou com $\ce{Fe^{2+}}$. É uma **titulação de retorno**.`,
porque: { a: r`**Correta.**`, b: r`O dicromato é **reduzido**.`, c: r`O $\ce{Fe^{2+}}$ é **oxidado**.`, d: r`Em meio básico, o dicromato vira cromato, oxidante bem mais fraco.`, e: r`É espontânea e rápida.` },
ressalva: r`No original, a equação traz "Cr^3+^" sem o coeficiente 2, e o dicromato aparece com a carga escrita como "=". A equação foi balanceada aqui.`,
guarde: r`Dicromato: **6 elétrons**, laranja → verde, padrão **primário**, e pode ser usado em HCl diluído.` });

Q("2024/1", 9, "1.3", "pH no ponto de equivalência", "titulacoes-acido-base", {
enunciado: r`O pH no ponto de equivalência de uma titulação de ácido acético (p*K*~a~ = 4,74), com NaOH (uma base forte), é:`,
alt: { a: "nenhum pois ocorre neutralização do ácido", b: "depende do indicador utilizado", c: "pH < 7,0", d: "pH > 7,0", e: "pH = 7,0" }, correta: "d",
curta: "Sobra acetato, uma base fraca, que gera OH⁻: pH acima de 7.",
pede: r`Dizer o que existe na solução quando todo o ácido fraco reagiu.`,
passos: r`1. **Reação:** $\ce{CH3COOH + OH- -> CH3COO- + H2O}$.
2. **No ponto de equivalência** há só acetato de sódio.
3. **Hidrólise:** $\ce{CH3COO- + H2O <=> CH3COOH + OH-}$. Forma $\ce{OH-}$.
4. Com 0,05 mol/L de acetato: [$\ce{OH-}$] = $\sqrt{5{,}5\times10^{-10} \times 0{,}05}$ = 5,3 × 10^–6^ e pH = **8,7**.
5. **Indicador adequado:** fenolftaleína (8,2 a 10).`,
porque: { a: r`Toda solução aquosa tem pH.`, b: r`O **ponto final** depende do indicador; o ponto de **equivalência** é definido pela química.`, c: r`Seria base fraca titulada com ácido forte.`, d: r`**Correta.**`, e: r`Só para ácido forte com base forte.` },
ressalva: r`O gabarito oficial desta questão foi **corrigido** pelo IQSC após a prova: a resposta passou a ser (d).`,
guarde: r`O pH da equivalência segue o lado **forte**: base forte com ácido fraco, básico; ácido forte com base fraca, ácido.` });

Q("2024/1", 12, "1.3", "Tampão após adição de base", "tampoes", {
enunciado: r`Uma solução tampão foi preparada a partir da mistura de volumes iguais de solução de $\ce{NH4OH}$ 1 mol L^–1^ e solução de $\ce{NH4Cl}$ 1 mol L^–1^ em um balão volumétrico de 1,00 L. Após a adição de 0,25 mol de NaOH à solução tampão, qual é o valor do pH resultante?

Dados: *K*~b~ = 1,8 × 10^–5^; p*K*~b~ = 4,74; log 0,666 = –0,176`,
alt: { a: "7,25", b: "10,25", c: "8,26", d: "9,43", e: "9,26" }, correta: "d",
curta: "Com o log 0,666 fornecido, a banca chega a 9,26 + 0,18 = 9,43 (o cálculo completo dá 9,74).",
pede: r`Aplicar Henderson–Hasselbalch depois que a base forte consumiu parte do ácido do tampão.`,
passos: r`1. **p*K*~a~ do $\ce{NH4+}$:** 14 – 4,74 = **9,26**.
2. **Início:** 500 mL de cada solução 1 mol/L: 0,50 mol de $\ce{NH3}$ e 0,50 mol de $\ce{NH4+}$. pH = 9,26.
3. **NaOH reage com o ácido do tampão:** $\ce{NH4+ + OH- -> NH3 + H2O}$.
4. **Raciocínio da banca:** o $\ce{NH3}$ sobe para 0,75 mol, e a razão sal/base usada é 0,50/0,75 = **0,666**, o dado do enunciado. pOH = 4,74 + log 0,666 = 4,74 – 0,176 = 4,56. pH = 14 – 4,56 = **9,43 a 9,44**.
5. **Cálculo completo:** o $\ce{NH4+}$ também **diminui**, de 0,50 para 0,25 mol. pH = 9,26 + log(0,75/0,25) = 9,26 + 0,48 = **9,74**.`,
porque: { a: r`Longe do p*K*~a~: exigiria quase só $\ce{NH4+}$.`, b: r`Exigiria razão 10:1 entre $\ce{NH3}$ e $\ce{NH4+}$.`, c: r`Adicionar base não pode **baixar** o pH.`, d: r`**Resposta do gabarito.** Segue o log 0,666 fornecido.`, e: r`É o pH **antes** do NaOH.` },
ressalva: r`O cálculo que leva a 9,43 só soma a base formada e esquece de descontar o $\ce{NH4+}$ consumido. O valor rigoroso é **9,74**, que não está nas alternativas. Na prova, o dado "log 0,666" mostra qual conta a banca fez, e 9,43 é a opção mais próxima. Numa questão bem formulada, faça sempre as **duas** correções.`,
guarde: r`Base forte em tampão: **ácido diminui e base aumenta**, os dois pela mesma quantidade. Depois, $\text{pH} = pK_a + \log\dfrac{n_{base}}{n_{ácido}}$.` });

Q("2024/1", 25, "1.3", "Escolha do oxidante", "titulacoes-redox", {
enunciado: r`Os dados padrão do potencial do eletrodo são úteis para compreender a adequação de um oxidante em uma titulação redox. Algumas reações de meia célula e seus potenciais padrão são fornecidos abaixo:

| Semirreação | *E*° (V) |
|---|---|
| $\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$ | 1,51 |
| $\ce{Cr2O7^{2-} + 14H+ + 6e- -> 2Cr^{3+} + 7H2O}$ | 1,38 |
| $\ce{Fe^{3+} + e- -> Fe^{2+}}$ | 0,77 |
| $\ce{Cl2(g) + 2e- -> 2Cl-}$ | 1,40 |

Identifique a única afirmação **incorreta** em relação à determinação quantitativa do $\ce{Fe(NO3)2}$ aquoso`,
alt: { a: r`$\ce{MnO4-}$ pode ser usado em HCl aquoso`, b: r`$\ce{Cr2O7^{2-}}$ pode ser usado em HCl aquoso`, c: r`$\ce{MnO4-}$ pode ser usado em $\ce{H2SO4}$ aquoso`, d: r`$\ce{Cr2O7^{2-}}$ pode ser usado em $\ce{H2SO4}$ aquoso`, e: r`$\ce{Cr2O7^{2-}}$ pode ser usado em HCl aquoso e $\ce{H2SO4}$ aquoso` }, correta: "a",
curta: "O permanganato (1,51 V) também oxida o cloreto (1,40 V) e gasta titulante a mais. O dicromato (1,38 V) não.",
pede: r`Ver qual oxidante ataca o **cloreto** do HCl, o que estragaria a análise.`,
passos: r`1. **Os dois oxidam o $\ce{Fe^{2+}}$:** 1,51 – 0,77 = +0,74 V e 1,38 – 0,77 = +0,61 V.
2. **Permanganato e $\ce{Cl-}$:** 1,51 – 1,40 = **+0,11 V** > 0. Espontâneo: parte do $\ce{MnO4-}$ é gasta formando $\ce{Cl2}$.
3. **Dicromato e $\ce{Cl-}$:** 1,38 – 1,40 = **–0,02 V** < 0. Não oxida o cloreto nas condições padrão.
4. **Ácido sulfúrico:** o sulfato já está no estado de oxidação máximo (+6) e não é oxidado. Serve para os dois.
5. A frase incorreta é (a): o erro seria **positivo**, porque se gastaria mais titulante.`,
porque: { a: r`**É a resposta**, por ser falsa.`, b: r`Verdadeira, com os dados fornecidos.`, c: r`Verdadeira. É o meio padrão da permanganimetria.`, d: r`Verdadeira.`, e: r`Verdadeira.` },
guarde: r`Permanganimetria: use **$\ce{H2SO4}$**. Nunca HCl (é oxidado) nem $\ce{HNO3}$ (é oxidante). Com HCl, só com a mistura de Zimmermann–Reinhardt.` });

Q("2024/1", 33, "1.3", "Dureza da água com EDTA", "equilibrio-de-complexos-e-edta", {
enunciado: r`Para determinar a dureza de uma determinada amostra de água natural, uma alíquota foi titulada com solução padrão de ácido etilenodiaminotetraacético (EDTA), 0,100 mol L^–1^, tanto em pH 10, quanto em pH 12. O que se deve esperar destes procedimentos?

*K*~ps~ $\ce{Mg(OH)2}$ = 1,1 × 10^–11^ e *K*~ps~ $\ce{Ca(OH)2}$ = 5,5 × 10^–6^`,
alt: { a: "A dureza total da água será determinada nos dois casos", b: r`Em pH 10 apenas o $\ce{Ca^{2+}}$ será titulado`, c: r`Em pH 10 apenas o $\ce{Mg^{2+}}$ será titulado`, d: r`Em pH 12 apenas o $\ce{Ca^{2+}}$ será titulado`, e: "Em pH 12 nenhum dos cátions será titulado" }, correta: "d",
curta: "Em pH 12 o magnésio precipita como Mg(OH)₂ e sai da titulação. Em pH 10, os dois são titulados.",
pede: r`Calcular se os hidróxidos precipitam em cada pH.`,
passos: r`1. **pH 12:** [$\ce{OH-}$] = 10^–2^ e [$\ce{OH-}$]² = 10^–4^.
2. **$\ce{Mg^{2+}}$ que fica em solução:** 1,1 × 10^–11^/10^–4^ = **1,1 × 10^–7^ mol/L**. Praticamente tudo precipitou.
3. **$\ce{Ca^{2+}}$ que pode ficar em solução:** 5,5 × 10^–6^/10^–4^ = **0,055 mol/L**. Muito acima do que há em água natural (cerca de 10^–3^): não precipita.
4. **pH 10:** [$\ce{OH-}$]² = 10^–8^. Limite do $\ce{Mg^{2+}}$: 1,1 × 10^–3^ mol/L, e o do Ca é enorme. Os dois ficam em solução e são titulados: **dureza total**.
5. **Na prática:** pH 10 (tampão amoniacal, negro de eriocromo T) dá Ca + Mg. pH 12 (murexida ou calcon) dá Ca. A diferença é o Mg.`,
porque: { a: r`Em pH 12 o magnésio não entra na conta.`, b: r`Em pH 10 os dois são titulados.`, c: r`Idem.`, d: r`**Correta.**`, e: r`O cálcio continua em solução e é titulado.` },
guarde: r`**pH 10: Ca + Mg. pH 12: só Ca.** EDTA reage **1:1** com qualquer cátion, não importa a carga.` });

Q("2025/1", 1, "1.3", "Hidrólise de sais", "acidos-e-bases", {
enunciado: r`Uma solução foi preparada dissolvendo 0,100 mol de acetato de sódio em água suficiente para preparar 1,0 litro de solução. A solução resultante deve ter caráter:`,
alt: { a: "básico, devido à hidrólise do íon sódio", b: "básico, devido à hidrólise do íon acetato", c: "ácido, devido à hidrólise do íon sódio", d: "ácido devido à hidrólise do íon acetato", e: "neutro, pois não ocorre hidrólise, neste caso" }, correta: "b",
curta: "O acetato é base conjugada de ácido fraco e tira H⁺ da água. O sódio é espectador.",
pede: r`Identificar qual íon do sal reage com a água e o que ele produz.`,
passos: r`1. **Separe o sal:** $\ce{Na+}$ vem de base forte (NaOH); $\ce{CH3COO-}$ vem de ácido fraco.
2. **$\ce{Na+}$ não hidrolisa.** Conjugado de espécie forte é espectador.
3. **Acetato hidrolisa:** $\ce{CH3COO- + H2O <=> CH3COOH + OH-}$. Libera $\ce{OH-}$: **básico**.
4. **pH:** *K*~b~ = 10^–14^/1,8 × 10^–5^ = 5,6 × 10^–10^; [$\ce{OH-}$] = $\sqrt{5{,}6\times10^{-10}\times 0{,}100}$ = 7,5 × 10^–6^; pH = **8,9**.`,
porque: { a: r`Conclusão certa, íon errado.`, b: r`**Correta.**`, c: r`Erra o íon e o sentido.`, d: r`O acetato **recebe** H^+^, então não pode acidificar.`, e: r`Neutro seria o NaCl.` },
guarde: r`Sal de ácido **fraco** + base forte: **básico**. Ácido forte + base **fraca** ($\ce{NH4Cl}$): **ácido**. Forte + forte: neutro. Fraco + fraco: compare *K*~a~ com *K*~b~.` });

Q("2025/1", 19, "1.3", "Curva de titulação e derivada", "titulacoes-acido-base", {
enunciado: r`Os pontos de equivalência em curvas de titulação podem ser obtidos com maior precisão a partir da primeira derivada da curva de titulação. A titulação potenciométrica de 10,00 mL de uma solução de ácido poliprótico com dois hidrogênios ionizáveis e concentração 0,0500 mol L^–1^ com solução de NaOH com concentração 0,025 mol L^–1^ produziu uma curva de titulação e sua derivada com o perfil:

(p*K*~a1~ = 3,00 e p*K*~a2~ = 7,00)`,
alt: { a: "uma curva de titulação com único salto em função da baixa diferença de valor de pKas com derivada apresentando um pico com volume de equivalência único de 40,00 mL", b: "uma curva de titulação com único salto em função da baixa diferença de valor de pKas com derivada apresentando um pico com volume de equivalência único de 20,00 mL", c: "uma curva de titulação com dois saltos de pH correspondendo à titulação de cada um dos hidrogênios ionizáveis com a primeira derivada apresentando apenas um pico com volume de equivalência único de 40,00 mL", d: "uma curva de titulação com dois saltos de pH correspondendo à titulação de cada um dos hidrogênios ionizáveis com a primeira derivada apresentando dois picos correspondentes aos volumes de equivalência V~1~ = 10,00 mL e V~2~ = 20,00 mL", e: "uma curva de titulação com dois saltos de pH correspondendo à titulação de cada um dos hidrogênios ionizáveis com a primeira derivada apresentando dois picos correspondentes aos volumes de equivalência V~1~ = 20,00 mL e V~2~ = 40,00 mL" }, correta: "e",
curta: "pKa separados por 4 unidades: dois saltos. Cada H⁺ exige 20,00 mL de NaOH.",
pede: r`Duas decisões: **quantos** saltos e em **quais** volumes.`,
passos: r`1. **Quantos saltos?** Regra: se $\Delta pK_a \ge 4$ ($K_{a1}/K_{a2} \ge 10^4$), os saltos são distintos. Aqui 7,00 – 3,00 = 4,00. **Dois saltos**.
2. **Primeiro volume:** $V_1 = \dfrac{10{,}00 \times 0{,}0500}{0{,}025}$ = **20,00 mL**.
3. **Segundo volume:** outro tanto igual. *V*~2~ = **40,00 mL**.
4. **Derivada:** cada salto é um ponto de maior inclinação, ou seja, um **pico** em dpH/d*V*.
5. **Pontos notáveis:** 10 mL: pH = p*K*~a1~ = 3. 20 mL: pH ≈ (3 + 7)/2 = 5. 30 mL: pH = p*K*~a2~ = 7. 40 mL: pH ≈ 9,5.`,
porque: { a: r`Dizer "baixa diferença" está errado para ΔpK~a~ = 4.`, b: r`Idem, e o volume total também está errado.`, c: r`Dois saltos geram **dois** picos na derivada.`, d: r`Volumes pela metade: seria com NaOH 0,0500 mol/L.`, e: r`**Correta.**` },
guarde: r`Primeira derivada: **pico** na equivalência. Segunda derivada: **zero** na equivalência. ΔpK~a~ ≥ 4 para ver saltos separados.` });

Q("2026/2", 14, "1.3", "Ácido forte com base forte", "titulacoes-acido-base", {
enunciado: r`Quando um ácido forte é titulado com uma base forte:`,
alt: { a: "no ponto de equivalência, o pH é igual a 7.", b: "no ponto de equivalência, o pH é < 7.", c: "no ponto de equivalência, o pH é > 7.", d: "o pH não se altera ao longo da titulação.", e: "a reação é lenta e devemos aquecer o sistema durante a titulação." }, correta: "a",
curta: "Sobram só íons espectadores e água: pH 7 a 25 °C.",
pede: r`Saber o que resta na solução na equivalência.`,
passos: r`1. **Reação:** $\ce{H+ + OH- -> H2O}$. Os outros íons ($\ce{Na+}$, $\ce{Cl-}$) são espectadores.
2. **Na equivalência**, [$\ce{H+}$] = [$\ce{OH-}$] = $\sqrt{K_w}$ = 10^–7^. pH = 7 a 25 °C.
3. **Forma da curva:** pH quase constante no começo, e salto enorme perto da equivalência (de 4 a 10 para soluções 0,1 mol/L).
4. **Indicador:** quase qualquer um serve, porque o salto é largo.
5. **Velocidade:** a reação $\ce{H+ + OH-}$ é das mais rápidas que existem, limitada só pela difusão.`,
porque: { a: r`**Correta.**`, b: r`É base fraca com ácido forte.`, c: r`É ácido fraco com base forte.`, d: r`O pH muda, e muito. Quem resiste é tampão.`, e: r`É instantânea.` },
guarde: r`Forte com forte: **7**. Fora de 25 °C o neutro muda: a 60 °C, pH neutro é 6,5.` });

Q("2026/2", 18, "1.3", "Henderson–Hasselbalch na meia titulação", "titulacoes-acido-base", {
enunciado: r`Considerando uma titulação de um ácido fraco com uma base forte e a Equação de Henderson–Hasselbalch:`,
alt: { a: "podemos dizer que o alaranjado de metila é o melhor indicador, nestes casos (intervalo de viragem entre pH 3,2 a 4,5).", b: "o pH do sistema varia muito rapidamente, pois temos uma base forte titulando um ácido fraco.", c: "a detecção ponto final apresenta erro significativo, pois é observado em volume menor, devido à hidrólise do sal produto de neutralização.", d: "não se pode titular completamente um ácido fraco, razão pela qual este tipo de sistema é inviável.", e: "o pH de meia titulação equivale ao p*K*~a~ do ácido fraco, nesses casos." }, correta: "e",
curta: "Na metade do volume, [HA] = [A⁻], o logaritmo zera e pH = pKa.",
pede: r`Usar a equação no ponto em que **metade** do ácido virou base conjugada.`,
passos: r`1. **Equação:** $\text{pH} = pK_a + \log\dfrac{[\ce{A-}]}{[\ce{HA}]}$.
2. **Meia titulação:** metade do HA virou $\ce{A-}$. A razão é 1 e log 1 = 0.
3. pH = **p*K*~a~**. É o método experimental clássico para medir p*K*~a~.
4. **Ali o tampão é mais eficiente:** a curva fica quase horizontal, e o pH varia **devagar**.`,
porque: { a: r`A equivalência é básica (pH 8 a 9). O alaranjado viraria muito antes. Use fenolftaleína.`, b: r`Na maior parte da titulação o sistema é tampão, e o pH varia pouco.`, c: r`A hidrólise muda o **pH** da equivalência, não o volume. Com o indicador certo não há erro significativo.`, d: r`A reação com base forte é completa: *K* = *K*~a~/*K*~w~, da ordem de 10^9^.`, e: r`**Correta.**` },
guarde: r`Meia titulação: **pH = p*K*~a~**. Faixa útil do tampão: p*K*~a~ ± 1.` });
/* ==================== 1.4 Equilíbrios heterogêneos ==================== */
Q("2021/1", 40, "1.4", "Confirmação de chumbo(II)", "analise-qualitativa-de-cations", {
enunciado: r`Na análise do Grupo I de cátions, a $\ce{Ag+}$, o $\ce{Pb^{2+}}$ e o $\ce{Hg2^{2+}}$ são precipitados como seus cloretos e separados do restante da amostra por filtração. Se estiver presente na amostra, o $\ce{PbCl2}$ é separado dos demais precipitados utilizando-se água fervente, coletando-se o filtrado. Qual teste você indicaria para confirmar a presença de $\ce{Pb^{2+}}$, no filtrado?`,
alt: { a: "colocaria amônia em excesso para formar um precipitado cinza com o chumbo(II)", b: "colocaria um excesso de cloreto para garantir a precipitação do chumbo(II)", c: "adicionaria cromato ao filtrado, que formaria um precipitado amarelo com chumbo(II)", d: r`resfriaria o filtrado, resultando na chuva de ouro: formação de cristais amarelos de $\ce{PbCl2}$`, e: "Na verdade o Pb(II) não faz parte do Grupo I, dos cloretos insolúveis." }, correta: "c",
curta: "Pb²⁺ + CrO₄²⁻ dá PbCrO₄, amarelo e muito insolúvel: é o teste clássico.",
pede: r`Lembrar a marcha do Grupo I e o reagente que **confirma** chumbo.`,
passos: r`1. **Separação:** $\ce{PbCl2}$ é o único dos três cloretos que dissolve em água quente (de 10 g/L a 20 °C para 33 g/L a 100 °C).
2. **No filtrado** há $\ce{Pb^{2+}}$ e $\ce{Cl-}$.
3. **Confirmação:** $\ce{Pb^{2+} + CrO4^{2-} -> PbCrO4 v}$, **amarelo**, *K*~ps~ ≈ 3 × 10^–13^. Solúvel em NaOH.
4. **Outra opção válida:** KI, que dá $\ce{PbI2}$ amarelo. Dissolvido a quente e resfriado, forma a "chuva de ouro".`,
porque: { a: r`Amônia forma $\ce{Pb(OH)2}$, **branco**. O cinza com amônia é do mercúrio(I).`, b: r`Excesso de cloreto dissolve chumbo como $\ce{[PbCl4]^{2-}}$, e o $\ce{PbCl2}$ é branco: não confirma nada.`, c: r`**Correta.**`, d: r`Pegadinha: a chuva de ouro é do **$\ce{PbI2}$**. O $\ce{PbCl2}$ forma agulhas **brancas**.`, e: r`Faz parte, mas a precipitação é incompleta, e por isso ele reaparece no Grupo II.` },
guarde: r`Grupo I: **Pb** sai com água quente e confirma com cromato (amarelo). **Ag** sai com $\ce{NH3}$. **Hg(I)** escurece com $\ce{NH3}$.` });

Q("2022/1", 5, "1.4", "Kps e estequiometria", "solubilidade-e-kps", {
enunciado: r`Três sulfetos metálicos com fórmula estrutural $\ce{M2S}$ (I), $\ce{M'S}$ (II) e $\ce{M''S2}$ (III) apresentam *K*~ps~ no valor de 1 × 10^–12^, apresentando solubilidade em ordem crescente, do menos solúvel para o mais solúvel:`,
alt: { a: "III < I < II", b: "III = II < I", c: "II < I = III", d: "III = I < II", e: "II < III < I" }, correta: "c",
curta: "Com o mesmo Kps, o sal 1:1 dissolve 10⁻⁶ e os do tipo 2:1 ou 1:2 dissolvem 6,3 × 10⁻⁵ mol/L.",
pede: r`Converter *K*~ps~ em solubilidade para cada **estequiometria**. *K*~ps~ iguais não significam solubilidades iguais.`,
passos: r`1. **(II) 1:1:** *K*~ps~ = *s*·*s* = *s*^2^. $s = \sqrt{10^{-12}}$ = **1,0 × 10^–6^ mol/L**.
2. **(I) 2:1:** $\ce{M2S <=> 2M+ + S^{2-}}$. *K*~ps~ = (2*s*)^2^·*s* = 4*s*^3^. $s = \sqrt[3]{2{,}5\times10^{-13}}$ = **6,3 × 10^–5^ mol/L**.
3. **(III) 1:2:** três íons também. *K*~ps~ = *s*·(2*s*)^2^ = 4*s*^3^. Mesma solubilidade: **6,3 × 10^–5^ mol/L**.
4. **Ordem:** II < I = III.`,
porque: { a: r`Põe o 1:1 como o mais solúvel, o inverso.`, b: r`Iguala estequiometrias diferentes.`, c: r`**Correta.**`, d: r`Iguala certo I e III, mas inverte a ordem.`, e: r`I e III têm a mesma expressão, 4*s*^3^.` },
guarde: r`Só compare *K*~ps~ diretamente entre sais do **mesmo tipo**. 1:1, *s*^2^. 1:2 ou 2:1, 4*s*^3^. 1:3, 27*s*^4^. 2:3, 108*s*^5^.` });

Q("2022/1", 40, "1.4", "Grupo V de Vogel", "analise-qualitativa-de-cations", {
enunciado: r`O Grupo V de cátions, na classificação de Vogel, contém $\ce{NH4+}$, $\ce{Na+}$, $\ce{K+}$ e $\ce{Mg^{2+}}$. Com relação à sua análise qualitativa, podemos afirmar:`,
alt: { a: "Eles não apresentam reagente de grupo, sendo identificados pela basicidade da amônia e pelos respectivos testes de chama.", b: "Todos precipitam com sulfeto, mas apenas em meio básico.", c: "O carbonato é o reagente de separação desses cátions.", d: "Todos reagem com hexanitrocobaltato, exceto o amônio.", e: "Apenas o amônio pode ser identificado nesse grupo, pois deixa vermelho o papel de tornassol." }, correta: "a",
curta: "É o grupo dos que sobram: nenhum reagente precipita todos, então cada um tem seu teste.",
pede: r`Lembrar o que caracteriza o último grupo da marcha analítica.`,
passos: r`1. **Não há reagente de grupo:** são os íons que não precipitaram com HCl, $\ce{H2S}$ ácido, $\ce{(NH4)2S}$ nem $\ce{(NH4)2CO3}$.
2. **$\ce{NH4+}$:** aqueça com NaOH. Sai $\ce{NH3}$, que tem cheiro e deixa **azul** o tornassol vermelho. Teste feito na amostra original, porque se adiciona amônio durante a marcha.
3. **$\ce{Na+}$:** chama **amarela** intensa (589 nm).
4. **$\ce{K+}$:** chama **violeta**, vista por vidro de cobalto; ou precipitado amarelo com hexanitrocobaltato.
5. **$\ce{Mg^{2+}}$:** $\ce{MgNH4PO4}$ branco, ou laca azul com magneson. Não colore a chama.`,
porque: { a: r`**Correta**, embora simplifique o magnésio, que não dá cor à chama.`, b: r`Nenhum precipita com sulfeto.`, c: r`É o reagente do Grupo **IV** (Ca, Sr, Ba).`, d: r`$\ce{NH4+}$ e $\ce{K+}$ **reagem**; $\ce{Na+}$ e $\ce{Mg^{2+}}$ não.`, e: r`Os outros têm testes próprios, e a amônia deixa o tornassol **azul**.` },
guarde: r`Chamas: Na amarela, K violeta, Li e Sr vermelha, Ca laranja-tijolo, Ba verde-amarelada, Cu verde-azulada.` });

Q("2024/1", 5, "1.4", "Precipitação seletiva", "precipitacao-seletiva", {
enunciado: r`Em um experimento de precipitação seletiva de sulfetos, um estudante recebeu uma solução contendo 0,030 mol L^–1^ dos íons $\ce{Zn^{2+}}$ e $\ce{Hg^{2+}}$ para precipitar na forma de ZnS e HgS. O objetivo da prática é a precipitação dos íons $\ce{Hg^{2+}}$ seguida da precipitação dos íons $\ce{Zn^{2+}}$. Quais são as concentrações de íons $\ce{S^{2-}}$ necessárias para a precipitação dos íons $\ce{Hg^{2+}}$ e $\ce{Zn^{2+}}$, respectivamente?

Dados: *K*~ps~ = 1,6 × 10^–54^ (HgS) e *K*~ps~ = 1,2 × 10^–23^ (ZnS)`,
alt: { a: "5,33 × 10^–53^ mol L^–1^ e 4,00 × 10^–22^ mol L^–1^", b: "5,27 × 10^–5^ mol L^–1^ e 8,00 × 10^–15^ mol L^–1^", c: "4,23 × 10^–50^ mol L^–1^ e 3,00 × 10^–18^ mol L^–1^", d: "3,27 × 10^–52^ mol L^–1^ e 6,00 × 10^–15^ mol L^–1^", e: "6,27 × 10^–52^ mol L^–1^ e 7,00 × 10^–15^ mol L^–1^" }, correta: "a",
curta: "Divida cada Kps por 0,030.",
pede: r`Achar o sulfeto mínimo que satura a solução em cada metal.`,
passos: r`1. **Condição de início:** $Q = [\ce{M^{2+}}][\ce{S^{2-}}] = K_{ps}$.
2. **HgS:** $[\ce{S^{2-}}] = \dfrac{1{,}6\times10^{-54}}{0{,}030}$ = **5,33 × 10^–53^**.
3. **ZnS:** $[\ce{S^{2-}}] = \dfrac{1{,}2\times10^{-23}}{0{,}030}$ = **4,00 × 10^–22^**.
4. **Quem precipita primeiro?** O que exige **menos** sulfeto: HgS.
5. **A separação é completa?** Quando o ZnS começa a precipitar, sobra $[\ce{Hg^{2+}}]$ = 1,6 × 10^–54^/4,0 × 10^–22^ = 4 × 10^–33^ mol/L. Ou seja, nada.`,
porque: { a: r`**Correta.**`, b: r`Ordens de grandeza sem relação com os *K*~ps~.`, c: r`Idem.`, d: r`Idem.`, e: r`Idem.` },
guarde: r`Na prática, controla-se o $\ce{S^{2-}}$ pelo **pH**: meio ácido deixa pouco sulfeto livre e só precipita os mais insolúveis (Grupo II); meio básico precipita o resto (Grupo III).` });

Q("2024/1", 21, "1.4", "Gravimetria de ferro", "gravimetria", {
enunciado: r`Na análise gravimétrica de Fe em uma amostra de solo, após digerir a amostra e eliminar os possíveis interferentes, deve-se:`,
alt: { a: r`acidificar bem a amostra para separar o $\ce{Fe^{3+}}$ dos demais íons metálicos`, b: r`colocar um agente redutor para levar o $\ce{Fe^{3+}}$ a $\ce{Fe^{2+}}$ antes de iniciar a precipitação`, c: r`basificar o meio com $\ce{NH3}$ para formar $\ce{Fe(OH)3.xH2O}$, que será filtrado, lavado e calcinado a $\ce{Fe2O3}$, que será pesado`, d: r`adicionar o sulfato de cálcio, que irá formar $\ce{Fe2(SO4)3.xH2O}$, que será filtrado, lavado e calcinado a $\ce{Fe2O3}$, que será pesado`, e: r`adicionar ácido sulfúrico, que irá formar $\ce{Fe2(SO4)3.xH2O}$, que será filtrado, lavado e calcinado a $\ce{Fe2O3}$, que será pesado` }, correta: "c",
curta: "Amônia precipita o óxido hidratado; a calcinação dá Fe₂O₃, de composição definida.",
pede: r`Conhecer a marcha: **forma de precipitação** e **forma de pesagem**.`,
passos: r`1. **Garanta o ferro como $\ce{Fe^{3+}}$:** se preciso, oxide com $\ce{HNO3}$. O $\ce{Fe(OH)3}$ é muito menos solúvel (*K*~ps~ ≈ 10^–38^) que o $\ce{Fe(OH)2}$.
2. **Precipite** com $\ce{NH3}$, a quente: $\ce{Fe^{3+} + 3NH3 + 3H2O -> Fe(OH)3 v + 3NH4+}$.
3. **Filtre e lave** com solução diluída de $\ce{NH4NO3}$, para o precipitado não peptizar.
4. **Calcine** a cerca de 1000 °C: $\ce{2Fe(OH)3 -> Fe2O3 + 3H2O}$.
5. **Pese e calcule:** fator gravimétrico = 2 × 55,85/159,7 = **0,6994**.`,
porque: { a: r`Meio ácido **dissolve** o hidróxido.`, b: r`É o contrário: o ferro deve estar como $\ce{Fe^{3+}}$.`, c: r`**Correta.**`, d: r`Sulfato férrico é solúvel: não precipita.`, e: r`Mesmo motivo.` },
guarde: r`O hidróxido tem água variável e não serve para pesar. A **forma de pesagem** precisa de fórmula definida: $\ce{Fe2O3}$.` });

Q("2024/1", 43, "1.4", "Solubilidade do AgCl", "solubilidade-e-kps", {
enunciado: r`O cloreto de prata (AgCl) é um sal pouco solúvel com várias aplicações em química analítica, que se dissocia segundo o equilíbrio: $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Se o produto de solubilidade do AgCl é *K*~ps~ = 2,0 × 10^–10^, a 25 °C, podemos dizer que a solubilidade deste sal, nesta mesma temperatura é de:`,
alt: { a: "1,0 × 10^–10^", b: "2,0 × 10^–10^", c: "1,4 × 10^–10^", d: "1,4 × 10^–5^", e: "1,0 × 10^–5^" }, correta: "d",
curta: "Sal 1:1: s = √Kps = √(2,0 × 10⁻¹⁰) = 1,4 × 10⁻⁵ mol/L.",
pede: r`Extrair a raiz quadrada do *K*~ps~.`,
passos: r`1. Cada mol de AgCl dissolvido dá 1 $\ce{Ag+}$ e 1 $\ce{Cl-}$: ambos valem *s*.
2. *K*~ps~ = *s*^2^.
3. $s = \sqrt{2{,}0\times10^{-10}} = \sqrt{2{,}0}\times10^{-5}$ = **1,4 × 10^–5^ mol/L**.
4. **Com íon comum:** em NaCl 0,10 mol/L, *s* = 2,0 × 10^–10^/0,10 = 2,0 × 10^–9^. Sete mil vezes menos solúvel.`,
porque: { a: r`Divide por 2 em vez de tirar a raiz.`, b: r`É o próprio *K*~ps~.`, c: r`Tira a raiz do 2, mas esquece a do 10^–10^.`, d: r`**Correta.**`, e: r`Tira a raiz do 10^–10^, mas esquece a do 2.` },
guarde: r`Raiz de potência: **divida o expoente por 2**. Confira se a resposta é maior que o *K*~ps~: para números menores que 1, a raiz sempre é maior.` });

Q("2025/1", 13, "1.4", "Separação de Ag⁺ e Hg₂²⁺", "analise-qualitativa-de-cations", {
enunciado: r`Na separação dos cátions do Grupo I, segundo a classificação de Vogel, após a precipitação dos cloretos eles são separados por filtração. Após solubilizar o cloreto de chumbo(II) passando água fervente, os precipitados restantes são lavados com solução concentrada de $\ce{NH3}$. Supondo a presença dos cloretos de prata(I) e Hg(I), o que ocorre?`,
alt: { a: "Ambos se solubilizam formando os respectivos diamin-complexos.", b: "Apenas a prata reage reduzindo-se a prata elementar.", c: "Enquanto o cloreto de prata se reduz a prata elementar, forma-se o diamin-complexo de mercúrio(I).", d: "A prata forma o diamin-complexo solúvel, enquanto o cloreto de mercúrio(I) se desproporciona formando o amideto de mercúrio(II) e mercúrio elementar.", e: "O meio se torna alcalino hidrolisando ambos os precipitados." }, correta: "d",
curta: "AgCl dissolve como [Ag(NH₃)₂]⁺; Hg₂Cl₂ fica preto: Hg(NH₂)Cl branco mais Hg⁰ finamente dividido.",
pede: r`Prever a reação de cada cloreto com amônia.`,
passos: r`1. **Prata:** $\ce{AgCl(s) + 2NH3 -> [Ag(NH3)2]+ + Cl-}$. O complexo (*K*~f~ ≈ 1,7 × 10^7^) puxa o equilíbrio, e o sólido **dissolve**.
2. **Mercúrio(I):** $\ce{Hg2Cl2(s) + 2NH3 -> Hg(s) + Hg(NH2)Cl(s) + NH4+ + Cl-}$.
3. **Desproporcionamento:** um Hg(I) vai a Hg(0), **preto**, e outro a Hg(II), no amidocloreto **branco**. A mistura é cinza-escura.
4. **Confirmação da prata:** acidifique o filtrado com $\ce{HNO3}$. O $\ce{H+}$ tira a amônia do complexo, e o AgCl branco reaparece.`,
porque: { a: r`O Hg(I) não forma diamin-complexo solúvel.`, b: r`A prata não é reduzida, e o mercúrio reage.`, c: r`Troca os papéis dos dois.`, d: r`**Correta.**`, e: r`Não é simples hidrólise.` },
guarde: r`Essa questão voltou em **2026/2 (questão 2)**. Ag: dissolve. Hg(I): escurece por **desproporcionamento**.` });

Q("2025/1", 25, "1.4", "Início da precipitação de Ag₂CrO₄", "precipitacao-seletiva", {
enunciado: r`A menor concentração de íons $\ce{Ag+}$ necessária para iniciar a precipitação de $\ce{Ag2CrO4}$ em uma solução contendo $\ce{CrO4^{2-}}$ em concentração 0,01 mol L^–1^, em mol L^–1^, é:

(*K*~s~ $\ce{Ag2CrO4}$ = 1,12 × 10^–12^)`,
alt: { a: "8,00 × 10^–5^", b: "1,05 × 10^–5^", c: "1,12 × 10^–10^", d: "8,00 × 10^–10^", e: "8,00 × 10^10^" }, correta: "b",
curta: "[Ag⁺]² = 1,12 × 10⁻¹²/0,01, e a raiz dá 1,06 × 10⁻⁵ mol/L.",
pede: r`Isolar [$\ce{Ag+}$] no *K*~ps~ de um sal **2:1**, com o cromato já fixado.`,
passos: r`1. **Equilíbrio:** $\ce{Ag2CrO4 <=> 2Ag+ + CrO4^{2-}}$, com $K_{ps} = [\ce{Ag+}]^2[\ce{CrO4^{2-}}]$.
2. $[\ce{Ag+}]^2 = \dfrac{1{,}12\times10^{-12}}{0{,}01}$ = 1,12 × 10^–10^.
3. [$\ce{Ag+}$] = **1,06 × 10^–5^ mol/L**, a opção (b).
4. **Por que isso importa?** É a base do método de **Mohr**: o AgCl precipita antes, e o cromato vermelho só aparece quando o cloreto acabou.`,
porque: { a: r`Não resulta dos dados.`, b: r`**Correta.**`, c: r`É [$\ce{Ag+}$]^2^: esquece a **raiz**.`, d: r`Não resulta dos dados.`, e: r`Concentração de 10^10^ mol/L é impossível.` },
guarde: r`Aqui não se usa 4*s*^3^: o cromato vem de **outra fonte**, e sua concentração é dada. O 4*s*^3^ só vale para o sal em água pura.` });

Q("2025/1", 29, "1.4", "Água de hidratação", "gravimetria", {
enunciado: r`Na análise gravimétrica de um composto de massa molar 720 g mol^–1^ observou-se que, durante a desidratação, a amostra perdeu 5% de massa. Quantos mols de água de hidratação havia, em cada mol do composto? Considere a massa molar da água, como sendo 18 g mol^–1^.`,
alt: { a: "1,0", b: "1,5", c: "2,0", d: "2,5", e: "Não há como calcular" }, correta: "c",
curta: "5% de 720 g são 36 g de água, ou seja, 2 mols.",
pede: r`Converter porcentagem em massa em quantidade de matéria.`,
passos: r`1. **Base de cálculo:** 1 mol do composto hidratado = 720 g.
2. **Água perdida:** 0,05 × 720 = **36 g**.
3. **Mols:** 36/18 = **2,0**.
4. **Fórmula:** composto·2$\ce{H2O}$, um di-hidrato. O anidro tem 684 g/mol.`,
porque: { a: r`Daria perda de 2,5%.`, b: r`Daria 3,75%.`, c: r`**Correta.**`, d: r`Daria 6,25%.`, e: r`A massa molar basta. Não é preciso saber a massa da amostra, porque a perda é relativa.` },
guarde: r`Em termogravimetria: $n = \dfrac{\%\,\text{perda}}{100}\times\dfrac{M_{composto}}{M_{perdido}}$.` });

Q("2026/2", 2, "1.4", "Grupo I: etapa com amônia", "analise-qualitativa-de-cations", {
enunciado: r`Na análise qualitativa do Grupo I de cátions, segundo a classificação de Vogel, após precipitá-los com HCl, os sólidos são filtrados e lavados com água fervente para solubilizar o $\ce{PbCl2}$. Depois disso, uma solução de amônia é passada pelo filtro. Nessa etapa, observamos que:`,
alt: { a: "os outros cátions são oxidados a estados de oxidação mais altos e, depois, analisados.", b: r`os íons $\ce{Ag+}$ se tornam solúveis como $\ce{Ag(NH3)2+}$, enquanto os $\ce{Hg2^{2+}}$ são reduzidos a Hg°/Hg(NH~2~)Cl~2~.`, c: r`os íons $\ce{Hg2^{2+}}$ se tornam solúveis como $\ce{Hg2(NH3)2+}$, enquanto os $\ce{Ag+}$ são reduzidos a Ag°.`, d: r`ambos, $\ce{Ag+}$ e $\ce{Hg2^{2+}}$ se tornam solúveis como $\ce{Ag(NH3)2+}$ e $\ce{Hg2(NH3)2^{2+}}$ e, depois, analisados.`, e: "esse não é o passo correto neste ponto da análise." }, correta: "b",
curta: "A prata dissolve como diamin-complexo; o Hg₂Cl₂ se desproporciona e escurece no filtro.",
pede: r`A mesma etapa cobrada em 2025/1: o que a amônia faz com AgCl e $\ce{Hg2Cl2}$.`,
passos: r`1. **AgCl:** $\ce{AgCl + 2NH3 -> [Ag(NH3)2]+ + Cl-}$. Passa para o filtrado.
2. **$\ce{Hg2Cl2}$:** $\ce{Hg2Cl2 + 2NH3 -> Hg v + Hg(NH2)Cl v + NH4+ + Cl-}$. Fica no filtro, cinza-escuro.
3. **Resumo da marcha:**

| Cátion | Água quente | $\ce{NH3}$ | Confirmação |
|---|---|---|---|
| $\ce{Pb^{2+}}$ | dissolve | – | $\ce{PbCrO4}$ amarelo |
| $\ce{Ag+}$ | não | dissolve | $\ce{HNO3}$ traz de volta o AgCl |
| $\ce{Hg2^{2+}}$ | não | escurece | a própria cor |`,
porque: { a: r`Só parte do mercúrio se oxida, e outra parte se reduz.`, b: r`**Correta** em essência.`, c: r`Troca os dois cátions.`, d: r`O mercúrio(I) não fica solúvel.`, e: r`É exatamente o passo seguinte.` },
ressalva: r`A redação de (b) tem dois deslizes. O Hg(I) não é só reduzido: ele **se desproporciona** em Hg(0) e Hg(II). E o produto é Hg(NH~2~)**Cl**, com um cloro, não Cl~2~.`,
guarde: r`Mercúrio(I) com amônia: **preto** é Hg metálico, **branco** é Hg(NH~2~)Cl. Juntos, cinza-escuro.` });

Q("2026/2", 9, "1.4", "Gravimetria de ferro com amônia", "gravimetria", {
enunciado: r`Quando os íons $\ce{Fe^{3+}}$ são precipitados com amônia para a determinação gravimétrica de ferro, é **INCORRETO** afirmar que:`,
alt: { a: r`ocorre hidrólise do $\ce{Fe^{3+}}$.`, b: r`o $\ce{Fe^{3+}}$ precipita como $\ce{Fe(OH)3.xH2O}$.`, c: r`o precipitado deve ser convertido a $\ce{Fe2O3}$.`, d: "o processo de calcinação do precipitado não é necessário.", e: "o precipitado deve ser lavado com água, para eliminar o excesso de amônia." }, correta: "d",
curta: "Sem calcinar, a quantidade de água é desconhecida e a massa não diz nada sobre o ferro.",
pede: r`Achar a afirmação falsa sobre a marcha gravimétrica.`,
passos: r`1. **Precipitação:** a amônia fornece $\ce{OH-}$, e o $\ce{Fe^{3+}}$ hidratado perde prótons (hidrólise) até formar o óxido hidratado gelatinoso. (a) e (b) verdadeiras.
2. **Problema:** *x* em $\ce{Fe(OH)3.xH2O}$ é **variável**. Pesar isso não permite calcular ferro.
3. **Solução:** calcinar a cerca de 1000 °C até massa constante, obtendo $\ce{Fe2O3}$. (c) verdadeira, e portanto (d) **falsa**.
4. **Lavagem:** remove impurezas adsorvidas. (e) é aceita.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`Verdadeira.`, d: r`**É a resposta**, por ser falsa.`, e: r`Aceita como verdadeira. Veja a ressalva.` },
ressalva: r`Na prática, lava-se com solução diluída e quente de $\ce{NH4NO3}$, e não com água pura: sem eletrólito, o precipitado gelatinoso se **peptiza** (volta a coloide) e atravessa o filtro. O $\ce{NH4NO3}$ some na calcinação.`,
guarde: r`Gravimetria: precipitar, digerir, filtrar, lavar, **calcinar até massa constante**, pesar.` });
/* ==================== 1.5 Métodos instrumentais ==================== */
Q("2021/1", 5, "1.5", "Eletrodo seletivo a cloreto", "potenciometria-e-eletrodos", {
enunciado: r`Qual o potencial de um eletrodo seletivo a cloreto (em relação ao ENH), quando em contato com uma solução de [$\ce{Cl-}$] = 1,0 × 10^–4^ mol L^–1^? Considere a Eq. de Nernst e a reação de eletrodo:

$$\ce{AgCl(s) + e- <=> Ag(s) + Cl-(aq)} \qquad E^\circ = 0{,}222\ \text{V (vs. ENH)}$$`,
alt: { a: "+0,459 V", b: "–0,459 V", c: "0,00 V", d: "+0,015 V", e: "–0,015 V" }, correta: "a",
curta: "E = 0,222 – 0,0592 log(10⁻⁴) = 0,222 + 0,237 = +0,459 V.",
pede: r`Aplicar Nernst numa semirreação em que o íon aparece nos **produtos**.`,
passos: r`1. **Nernst:** $E = E^\circ - \dfrac{0{,}0592}{n}\log Q$, com *n* = 1.
2. **Quociente:** sólidos não entram. Q = [$\ce{Cl-}$] = 10^–4^.
3. log(10^–4^) = –4.
4. *E* = 0,222 – 0,0592 × (–4) = 0,222 + 0,237 = **+0,459 V**.
5. **Faz sentido?** Menos cloreto favorece a redução do AgCl. O potencial sobe.`,
porque: { a: r`**Correta.**`, b: r`Sinal trocado no resultado inteiro.`, c: r`Só no acaso de os termos se cancelarem.`, d: r`É 0,222 – 0,237 com sinal trocado: erro no sinal do logaritmo.`, e: r`É 0,222 – 0,237: usa +0,0592 log Q.` },
guarde: r`Eletrodo sensível a **ânion**: *E* **cai** 59 mV por década quando a concentração sobe. A **cátion** (*n* = 1): **sobe** 59 mV.` });

Q("2021/1", 9, "1.5", "Parâmetros do cromatograma", "cromatografia", {
enunciado: r`Considere o cromatograma de uma mistura de dois componentes genéricos, a seguir:

![Cromatograma com um pico pequeno em tm e um pico grande em tR, de largura W na base](${F}2021-q09.png)

Nesse gráfico, **não é válido** afirmar que:`,
alt: { a: "*t*~R~ é o tempo de retenção do componente da mistura que interagiu com a coluna.", b: "*t*~m~ é o tempo de retenção do componente da mistura que não interagiu com a coluna.", c: "*W* é a largura do pico medida a partir de 4 × τ, sendo τ a variância do pico do analito.", d: "*W* é a largura do pico medida pelo triângulo isósceles formado pela forma do pico e a linha base.", e: "Esses parâmetros podem ser aplicados a qualquer modalidade de cromatografia." }, correta: "c", oficial: "d",
curta: "W = 4 × desvio padrão. A variância é o desvio padrão ao quadrado.",
pede: r`Achar a definição errada entre os parâmetros de um cromatograma.`,
passos: r`1. ***t*~R~:** tempo da injeção ao topo do pico do composto retido. (a) certa.
2. ***t*~m~** (tempo morto): tempo de quem passa direto, junto com a fase móvel. (b) certa.
3. **Largura na base:** traçam-se tangentes nos pontos de inflexão do pico. Com a linha de base elas formam um **triângulo isósceles**, e a base dele é *W*. É o que o desenho mostra. (d) certa.
4. **Em pico gaussiano**, essas tangentes cortam a base em ±2σ: *W* = 4σ, em que σ é o **desvio padrão** em tempo (também escrito τ).
5. **A frase (c)** chama τ de **variância**. A variância é τ². Está errada.`,
porque: { a: r`Válida.`, b: r`Válida.`, c: r`**Correta (é a afirmação inválida).** τ é desvio padrão, não variância.`, d: r`Válida, e é a letra do gabarito oficial. É a própria construção desenhada na figura.`, e: r`Válida para gasosa, líquida e outras modalidades por eluição.` },
ressalva: r`O gabarito publicado indica (d) como a inválida. Mas a construção do triângulo é a definição usual de *W*, está desenhada na figura da prova e é a de Skoog e Harris. A frase com erro conceitual é a (c).`,
guarde: r`$W = 4\sigma$; $W_{1/2} = 2{,}35\sigma$; $N = 16\left(\dfrac{t_R}{W}\right)^2 = 5{,}54\left(\dfrac{t_R}{W_{1/2}}\right)^2$.` });

Q("2021/1", 12, "1.5", "Eletrodo combinado de vidro", "potenciometria-e-eletrodos", {
enunciado: r`Um eletrodo combinado de vidro, para medida de pH é melhor descrito por qual das alternativas abaixo:`,
alt: { a: "é um dispositivo de troca iônica, portanto íon-seletivo.", b: r`é um dispositivo que combina o eletrodo indicador de membrana, sensível à concentração de íons $\ce{H+}$ e um eletrodo interno de referência, no mesmo corpo.`, c: "é um eletrodo potenciométrico do primeiro tipo em que o material de eletrodo responde ao próprio íon em solução.", d: r`usa um tipo de vidro especial, combinado com a membrana sensível ao $\ce{H+}$`, e: r`É um tipo de eletrodo sensível ao $\ce{H+}$, portanto só opera em meio ácido.` }, correta: "b",
curta: "\"Combinado\" quer dizer indicador e referência no mesmo corpo.",
pede: r`Explicar a palavra **combinado** no nome do eletrodo.`,
passos: r`1. **Toda medida potenciométrica precisa de dois eletrodos:** um **indicador**, que responde ao analito, e uma **referência**, de potencial fixo.
2. **Indicador:** membrana fina de vidro, com troca $\ce{H+}$/$\ce{Na+}$ nas camadas hidratadas.
3. **Referência:** em geral Ag/AgCl em KCl, ligada à amostra por uma junção porosa.
4. **Combinado:** os dois num corpo só, em tubos concêntricos.
5. **Resposta:** $E = K - 0{,}0592\,\text{pH}$ a 25 °C. Calibra-se com tampões.`,
porque: { a: r`Verdadeira em parte, mas não explica o que é "combinado".`, b: r`**Correta.**`, c: r`Primeiro tipo é metal em contato com seu próprio cátion, como Cu em $\ce{Cu^{2+}}$.`, d: r`O vidro especial **é** a membrana.`, e: r`Funciona de pH 0 a 14, com pequenos desvios nos extremos.` },
guarde: r`**Erro alcalino:** em pH alto, a membrana responde também ao $\ce{Na+}$ e a leitura sai **baixa**. **Erro ácido:** em pH < 0,5, a leitura sai alta.` });

Q("2021/1", 21, "1.5", "Transporte de massa e transferência de carga", "voltametria", {
enunciado: r`Em uma medida voltamétrica há dois fenômenos importantes. A chegada do analito à camada de difusão e o processo de eletrodo propriamente dito, que ocorre na superfície eletródica. Esses fenômenos são chamados respectivamente de:`,
alt: { a: "carga da dupla camada e corrente faradaica", b: "carga da dupla camada e corrente capacitiva", c: "processo difusional e adsorção", d: "transporte de carga e transferência de massa", e: "transporte de massa e transferência de carga" }, correta: "e",
curta: "Chegar ao eletrodo é transporte de massa; trocar elétrons com ele é transferência de carga.",
pede: r`Dar o nome certo às duas etapas de um processo de eletrodo.`,
passos: r`1. **Etapa 1, a chegada:** a espécie se move do seio da solução até a superfície. É **transporte de massa**, por três mecanismos: **difusão** (gradiente de concentração), **migração** (campo elétrico) e **convecção** (agitação).
2. **Etapa 2, a reação:** elétrons passam entre eletrodo e espécie. É **transferência de carga**, que gera a corrente **faradaica**.
3. **Quem é mais lento controla a corrente.** Na voltametria analítica procura-se controle por **difusão**, porque aí a corrente é proporcional à concentração.
4. **Como se garante isso:** solução sem agitação (elimina convecção) e excesso de **eletrólito suporte** (elimina migração).`,
porque: { a: r`Carga da dupla camada não envolve a chegada do analito.`, b: r`As duas expressões se referem à mesma coisa, a corrente que não interessa.`, c: r`Adsorção pode ocorrer, mas não é o processo de eletrodo.`, d: r`Troca as palavras: pegadinha.`, e: r`**Correta.**` },
guarde: r`**Massa** se transporta; **carga** se transfere. Faradaica: reação. Capacitiva: dupla camada, é ruído de fundo.` });

Q("2021/1", 24, "1.5", "Curva analítica por emissão", "calibracao-instrumental", {
enunciado: r`O sódio é um elemento que causa problemas de hipertensão, quando ingerido em quantidades acima dos valores recomendados. Uma amostra de cachaça foi submetida à análise do seu conteúdo de $\ce{Na+}$ por espectrometria de emissão atômica, após calibração do equipamento com soluções-padrão de sódio em meio etanol:água, 40% (v/v). Os resultados são apresentados na tabela.

| Padrão $\ce{Na+}$ (mg L^–1^) | Intensidade relativa de sinal (média de 5 medidas) |
|---|---|
| 0 | 0 |
| 5,0 | 0,45 |
| 10 | 0,90 |
| 15 | 1,35 |
| 20 | 1,80 |
| amostra | 1,17 |

Qual a concentração de $\ce{Na+}$, expressa em ppm, na amostra?`,
alt: { a: "10 ppm", b: "11 ppm", c: "13 ppm", d: "15 ppm", e: "Essa resposta não segue a Lei de Lambert-Beer." }, correta: "c",
curta: "Sensibilidade de 0,09 por mg/L: 1,17/0,09 = 13 mg/L = 13 ppm.",
pede: r`Achar a inclinação da curva analítica e interpolar a amostra.`,
passos: r`1. **Linearidade:** 0,45/5 = 0,90/10 = 1,35/15 = 1,80/20 = **0,090**. Reta perfeita que passa pela origem.
2. **Equação:** sinal = 0,090 × *C*.
3. *C* = 1,17/0,090 = **13 mg/L**.
4. **Unidade:** em solução aquosa diluída, 1 mg/L ≈ 1 ppm.
5. **Por que os padrões têm 40% de etanol?** Para igualar a **matriz** da cachaça. Etanol muda a viscosidade e a nebulização, e portanto o sinal.`,
porque: { a: r`Daria sinal 0,90.`, b: r`Daria 0,99.`, c: r`**Correta.**`, d: r`Daria 1,35.`, e: r`Emissão não usa Lambert–Beer: a intensidade emitida é proporcional à concentração, e isso basta.` },
guarde: r`Lambert–Beer vale para **absorção**. Em emissão, a relação linear também existe, mas vem do número de átomos excitados.` });

Q("2021/1", 26, "1.5", "Conversão entre referências", "potenciometria-e-eletrodos", {
enunciado: r`Na medida potenciométrica de um determinado sistema em estudo, usando como indicador um eletrodo de platina e como referência um eletrodo de prata/cloreto de prata saturado, o potencial medido a 25 °C foi de *E* = +0,249 V. Sabe-se que, em relação ao eletrodo normal de hidrogênio (ENH), o eletrodo de Ag/AgCl~(sat)~ apresenta um potencial *E*°′ = +0,199 V. Qual seria o potencial medido para o sistema em estudo, em relação ao ENH?`,
alt: { a: "*E* = +0,050 V", b: "*E* = –0,050 V", c: "*E* = 0,000 V", d: "*E* = +0,448 V", e: "*E* = –0,448 V" }, correta: "d", oficial: "c",
curta: "Some os degraus: 0,249 + 0,199 = +0,448 V contra o ENH.",
pede: r`Mudar o **zero** da escala de potencial.`,
passos: r`1. **O que foi medido:** $E_{medido} = E_{sistema} - E_{ref}$.
2. **Isole:** $E_{sistema} = E_{medido} + E_{ref}$ = 0,249 + 0,199 = **+0,448 V** (vs. ENH).
3. **Imagem mental:** o ENH é o térreo. A referência está num degrau a 0,199. O sistema está 0,249 acima **desse degrau**. Do térreo, são 0,448.
4. **Conversões comuns:** Ag/AgCl saturado, some 0,199 V. Calomelano saturado, some 0,244 V.`,
porque: { a: r`Subtrai em vez de somar: 0,249 – 0,199.`, b: r`Subtrai ao contrário.`, c: r`Letra do gabarito oficial. Não há conta com esses dados que dê zero.`, d: r`**Correta.**`, e: r`Valor certo com sinal errado.` },
ressalva: r`O gabarito publicado traz (c), 0,000 V. Nenhuma operação com 0,249 e 0,199 resulta em zero. A conversão entre referências é uma soma simples, e a resposta é +0,448 V.`,
guarde: r`Para passar ao ENH, **some** o potencial da referência. Para voltar, subtraia.` });
Q("2022/1", 9, "1.5", "pH pelo potencial", "potenciometria-e-eletrodos", {
enunciado: r`Qual o pH de uma amostra, se o potencial de um eletrodo de vidro, em contato com essa solução foi de –0,1184 V (em relação ao ENH)? Considere a Eq. de Nernst e a reação de eletrodo:

$$\ce{H+(aq) + e- <=> 1/2 H2(g)} \qquad E^\circ = 0{,}0\ \text{V}$$`,
alt: { a: "1,0", b: "2,0", c: "3,0", d: "4,0", e: "Não é possível medir o pH dessa forma." }, correta: "b",
curta: "E = –0,0592 pH, então pH = 0,1184/0,0592 = 2,0.",
pede: r`Transformar Nernst numa relação direta entre *E* e pH.`,
passos: r`1. **Nernst:** $E = E^\circ - 0{,}0592\log\dfrac{1}{a_{\ce{H+}}}$, com *n* = 1 e *p*($\ce{H2}$) = 1 bar.
2. Como $\log(1/a) = \text{pH}$: $E = 0 - 0{,}0592\,\text{pH}$.
3. pH = –(–0,1184)/0,0592 = **2,0**.`,
porque: { a: r`Daria –0,0592 V.`, b: r`**Correta.**`, c: r`Daria –0,1776 V.`, d: r`Daria –0,2368 V. É o erro de quem usa *n* = 2.`, e: r`É justamente o princípio do pHmetro.` },
ressalva: r`No PDF a equação saiu como "log log *a*", por defeito de conversão. E, na prática, o eletrodo de vidro tem uma constante própria (potencial de assimetria), por isso se calibra com tampões.`,
guarde: r`A 25 °C, **59,2 mV por unidade de pH**. Essa inclinação aumenta com a temperatura.` });

Q("2022/1", 12, "1.5", "Padrão interno", "calibracao-instrumental", {
enunciado: r`A utilização de padrão interno em medidas analíticas instrumentais tem como função:`,
alt: { a: "Eliminar efeitos da complexidade da matriz", b: "Minimizar variações no momento de injeção da amostra", c: "Realizar a calibração interna do equipamento", d: "Construir a curva de calibração a partir do seu sinal para depois se efetuar a medida do analito", e: "N.d.a." }, correta: "b",
curta: "A razão analito/padrão interno não muda se você injetar um pouco mais ou um pouco menos.",
pede: r`Diferenciar **padrão interno** de outras estratégias de calibração.`,
passos: r`1. **O que é:** uma substância diferente do analito, adicionada em quantidade **igual** a todas as soluções (padrões, amostras e branco).
2. **O que se mede:** a **razão** entre os sinais do analito e do padrão interno.
3. **Por que ajuda:** se a injeção variar 5%, os dois sinais variam 5%, e a razão não muda. Também compensa perdas no preparo e oscilações do instrumento.
4. **Requisitos:** ausente na amostra, comportamento parecido com o do analito e sinal bem separado.
5. **Para efeito de matriz** a estratégia própria é a **adição de padrão**.`,
porque: { a: r`É a função da **adição de padrão**. O padrão interno ajuda pouco nisso.`, b: r`**Correta.**`, c: r`Nome parecido, conceito inexistente.`, d: r`A curva usa a razão dos sinais contra a concentração do **analito**.`, e: r`A (b) está correta.` },
guarde: r`**Padrão externo:** simples, matriz limpa. **Padrão interno:** corrige volume e flutuação. **Adição de padrão:** corrige matriz.` });

Q("2022/1", 33, "1.5", "Eletrodo de cobre e Nernst", "potenciometria-e-eletrodos", {
enunciado: r`O potencial acusado por um eletrodo indicador de cobre metálico em solução de $\ce{Cu^{2+}}$ 0,01 mol L^–1^ é:

*E*~0~ $\ce{Cu^{2+}}$/$\ce{Cu}$ = 0,34 V, assumindo que (*RT*/*F*) × 2,303 = 0,0592`,
alt: { a: "0,28 V", b: "0,40 V", c: "0,45 V", d: "0,52 V", e: "0,08 V" }, correta: "a",
curta: "E = 0,34 + (0,0592/2) log(0,01) = 0,34 – 0,059 = 0,28 V.",
pede: r`Aplicar Nernst com ***n* = 2**.`,
passos: r`1. **Semirreação:** $\ce{Cu^{2+} + 2e- -> Cu(s)}$.
2. **Nernst:** $E = 0{,}34 - \dfrac{0{,}0592}{2}\log\dfrac{1}{[\ce{Cu^{2+}}]} = 0{,}34 + 0{,}0296\log(0{,}01)$.
3. log(0,01) = –2.
4. *E* = 0,34 – 0,0592 = **0,28 V**.
5. **Faz sentido:** menos $\ce{Cu^{2+}}$, menor tendência a reduzir, menor potencial.`,
porque: { a: r`**Correta.**`, b: r`Sinal trocado: 0,34 + 0,06.`, c: r`Sinal trocado e *n* = 1: 0,34 + 0,12 = 0,46.`, d: r`Não resulta dos dados.`, e: r`Não resulta dos dados.` },
guarde: r`Cátion divalente: **29,6 mV por década**. Concentração cai, potencial cai.` });

Q("2022/1", 43, "1.5", "Caminho óptico", "espectrofotometria-e-lambert-beer", {
enunciado: r`Em espectrofotometria, a razão pela qual a absorbância de uma molécula aumenta com o aumento do caminho óptico é:`,
alt: { a: "A absorção de radiação é mais intensa pelo fato da radiação interagir com um maior número de moléculas", b: "A concentração do analito aumenta pelo aumento do volume de cela", c: "Há uma maior dispersão de luz, o que diminui a chegada de luz no detector", d: "Há uma mudança na interação da molécula com o solvente em função do maior volume, aumentando a absorção de luz", e: "N.d.a" }, correta: "a",
curta: "Cela mais longa: o feixe encontra mais moléculas pelo caminho.",
pede: r`Interpretar o *b* em $A = \varepsilon bc$.`,
passos: r`1. **Lei:** $A = \varepsilon\,b\,c$.
2. **Significado de *b*:** comprimento que a luz percorre na solução. O produto *bc* é proporcional ao número de moléculas por área do feixe.
3. Dobrar *b* dobra as moléculas no caminho e dobra *A*. Já a transmitância vai ao **quadrado**: de 50% para 25%.
4. **Uso prático:** celas de 5 ou 10 cm para soluções muito diluídas.`,
porque: { a: r`**Correta.**`, b: r`Concentração é mols por volume: encher uma cela maior com a mesma solução não a muda.`, c: r`Espalhamento é interferência, não a causa.`, d: r`O volume não altera a interação com o solvente.`, e: r`A (a) está correta.` },
guarde: r`ε depende da **molécula**, do solvente e de λ. Não depende de *b* nem de *c*.` });

Q("2022/1", 48, "1.5", "Curva analítica no visível", "calibracao-instrumental", {
enunciado: r`Uma amostra de corante vermelho foi analisada por espectrofotometria na região do visível, medindo-se o máximo de absorção em torno de 500 nm e comparando os resultados com soluções padrão, de concentração conhecida, com base na Lei de Lambert-Beer. Os resultados estão na tabela abaixo. Qual seria a concentração de corante na amostra?

| Padrão (mol L^–1^) | Absorbância (média de 5 medidas) |
|---|---|
| 0 | 0 |
| 0,0100 | 0,049 |
| 0,0200 | 0,11 |
| 0,0400 | 0,205 |
| 0,0600 | 0,31 |
| 0,0800 | 0,39 |
| amostra | 0,25 |`,
alt: { a: "0,020", b: "0,030", c: "0,040", d: "0,050", e: "Esses resultados não seguem a Lei de Lambert-Beer." }, correta: "d",
curta: "Inclinação perto de 5,0 L/mol: 0,25/5,0 = 0,050 mol/L.",
pede: r`Estimar a inclinação com dados um pouco dispersos e interpolar.`,
passos: r`1. **Razões *A*/*C*:** 4,9; 5,5; 5,1; 5,2; 4,9. Média perto de **5,1 L/mol**. É linear dentro do erro experimental.
2. *C* = 0,25/5,1 = **0,049** ≈ 0,050 mol/L.
3. **Sem conta:** 0,25 está entre 0,205 (0,040) e 0,31 (0,060), bem perto do meio: 0,050.
4. **Por que 500 nm para um corante vermelho?** A cor vista é a **complementar** da absorvida. Quem absorve verde-azulado parece vermelho.`,
porque: { a: r`Daria *A* ≈ 0,10.`, b: r`Daria *A* ≈ 0,15.`, c: r`Daria *A* = 0,205, o próprio padrão.`, d: r`**Correta.**`, e: r`As variações em torno da reta são de poucos por cento: erro experimental normal.` },
ressalva: r`No original, a tabela diz "Padrão Na^+^" e a pergunta final pede a concentração "de Na^+^, em ppm". É sobra de outra questão (2021/1, questão 24). Os dados são do corante, em mol/L.`,
guarde: r`Interpole **dentro** da faixa dos padrões e meça em λ~máx~: maior sensibilidade e menor erro se λ variar um pouco.` });

Q("2024/1", 26, "1.5", "Aplicação da absorção atômica", "espectrometria-atomica", {
enunciado: r`A espectrometria de absorção atômica pode ser utilizada para a análise de qual situação?`,
alt: { a: "Quantificação de ácido ascórbico em ácidos graxos", b: "Quantificação de gás carbônico em águas de chuva", c: "Determinação de cloro ativo em água potável", d: "Determinação de alumínio em águas residuais", e: "Quantificação de íons cloreto em água do mar" }, correta: "d",
curta: "AAS mede elementos, sobretudo metais. Só o alumínio é metal.",
pede: r`Saber que tipo de analito a AAS determina.`,
passos: r`1. **Princípio:** a amostra é atomizada, e átomos **livres** no estado fundamental absorvem luz de um λ próprio do elemento.
2. **Serve para:** metais e semimetais, cerca de 70 elementos.
3. **Não serve para:** moléculas (são destruídas na chama) nem para ametais como Cl, O e N, cujas linhas ficam no UV de vácuo, abaixo de 190 nm.
4. **Alumínio:** 309,3 nm. Usa chama de **$\ce{N2O}$–acetileno** (2700 °C), porque forma óxidos refratários que a chama de ar–acetileno não quebra.`,
porque: { a: r`Molécula orgânica: iodometria ou HPLC.`, b: r`Gás molecular: titulação ou infravermelho.`, c: r`Espécie molecular oxidante: iodometria ou DPD.`, d: r`**Correta.**`, e: r`Ânion: argentometria, eletrodo seletivo ou cromatografia de íons.` },
guarde: r`AAS responde "**quanto metal total**". Não diz em que forma química ele estava.` });

Q("2024/1", 40, "1.5", "Lei de Lambert-Beer", "espectrofotometria-e-lambert-beer", {
enunciado: r`Considerando-se o princípio da Lei de Lambert-Beer, indique a afirmação correta:`,
alt: { a: "A absorbância de uma solução de amostra é diretamente proporcional à sua concentração.", b: "O fluxo de radiação incidente deve ser policromático em vários comprimentos de onda da luz visível.", c: "A transmitância de uma solução de amostra é diretamente proporcional à sua concentração.", d: "Quando a energia radiante atravessa uma solução, a transmitância produzida aumenta exponencialmente com o aumento da concentração.", e: "A absorbância é uma medida da quantidade de luz que é transmitida por uma solução quando submetida a um único comprimento de onda do espectro." }, correta: "a",
curta: "A = εbc é linear em c. A transmitância cai exponencialmente.",
pede: r`Separar o comportamento de *A* do comportamento de *T*.`,
passos: r`1. **Definições:** $T = P/P_0$ e $A = -\log T = \varepsilon bc$.
2. ***A* contra *c*:** reta que passa pela origem. (a) certa.
3. ***T* contra *c*:** $T = 10^{-\varepsilon bc}$, queda **exponencial**. Derruba (c) e (d).
4. **Luz:** precisa ser **monocromática**, porque ε muda com λ. Derruba (b).
5. **Números para guardar:** *A* = 0, *T* = 100%; *A* = 1, *T* = 10%; *A* = 2, *T* = 1%.`,
porque: { a: r`**Correta.**`, b: r`Deve ser monocromática.`, c: r`A relação é exponencial e decrescente.`, d: r`Diminui, não aumenta.`, e: r`Mede a luz **absorvida**. A transmitida é *T*.` },
guarde: r`**Desvios da lei:** solução concentrada (acima de 0,01 mol/L), equilíbrio químico que muda a espécie, luz policromática ou luz espúria.` });

Q("2025/1", 9, "1.5", "HPLC em fase reversa", "cromatografia", {
enunciado: r`Em uma separação por cromatografia líquida de alta eficiência de **fase reversa**, dois compostos distintos, A e B, tiveram tempos de eluição *t*~A~ = 12,8 min e *t*~B~ = 18,4 min, respectivamente. A partir dos tempos de eluição, é possível afirmar que:`,
alt: { a: "B interage mais com a coluna cromatográfica sendo mais polar que A", b: "A diferença no tempo de eluição não é significativa e, portanto, não há diferença de polaridade dos compostos", c: "B interage mais com a fase móvel sendo mais apolar que A", d: "B interage mais com a coluna cromatográfica sendo mais apolar que A", e: "Não é possível inferir qualquer diferença de polaridade entre os compostos a partir dos dados apresentados." }, correta: "d",
curta: "Na fase reversa a coluna é apolar. Quem demora mais gosta mais dela: B é mais apolar.",
pede: r`Lembrar a polaridade das fases e ligar tempo a interação.`,
passos: r`1. **Fase reversa:** estacionária **apolar** (C18 ou C8 sobre sílica) e móvel **polar** (água com metanol ou acetonitrila).
2. **Semelhante retém semelhante:** composto apolar fica mais na coluna e sai depois.
3. B sai em 18,4 min, depois de A (12,8). B interage **mais com a coluna**: é **mais apolar**.
4. **Como apressar B:** aumentar o solvente orgânico na fase móvel, ou usar gradiente.`,
porque: { a: r`Seria em fase **normal** (sílica, polar).`, b: r`5,6 min de diferença é muito em HPLC.`, c: r`Quem interage mais com a fase móvel sai **antes**.`, d: r`**Correta.**`, e: r`O modo da separação foi informado: dá para inferir.` },
guarde: r`**Normal:** coluna polar, sai primeiro o apolar. **Reversa:** coluna apolar, sai primeiro o **polar**.` });

Q("2025/1", 36, "1.5", "Eventos em DSC", "analise-termica", {
enunciado: r`Como podem ser identificados os eventos de desidratação e cristalização em uma curva de calorimetria exploratória diferencial (DSC), respectivamente:`,
alt: { a: "como não há perda de massa, apenas o pico de desidratação pode ser observado, neste caso", b: "por um pico endotérmico agudo e um pico exotérmico alargado", c: "por pico exotérmico alargado e um pico endotérmico agudo", d: "por pico exotérmico agudo e um pico endotérmico agudo", e: "por pico endotérmico alargado e um pico exotérmico agudo" }, correta: "e",
curta: "Desidratar absorve calor e é gradual: endotérmico largo. Cristalizar libera calor de repente: exotérmico agudo.",
pede: r`Decidir o **sinal** e a **forma** de dois eventos térmicos.`,
passos: r`1. **Desidratação:** romper interações e evaporar água **absorve** energia. Como a água sai aos poucos, por difusão, o pico é **largo**.
2. **Cristalização:** formar uma rede ordenada **libera** energia. Ocorre numa faixa estreita de temperatura: pico **agudo**.
3. **Outros eventos:** fusão, endotérmico agudo. Transição vítrea, degrau na linha de base (sem pico). Oxidação e combustão, exotérmicos. Decomposição, varia.
4. **Com a TG ao lado** fica fácil: desidratação tem perda de massa; cristalização e fusão não têm.`,
porque: { a: r`O DSC mede **calor**, não massa. Detecta os dois.`, b: r`Sinais certos, formas trocadas.`, c: r`Sinais trocados.`, d: r`Sinais trocados.`, e: r`**Correta.**` },
guarde: r`**TG** mede massa; **DTG**, a derivada da massa; **DTA**, diferença de temperatura; **DSC**, fluxo de calor (e permite calcular ΔH pela área).` });

Q("2025/1", 42, "1.5", "Curva analítica com branco", "calibracao-instrumental", {
enunciado: r`Uma amostra de cachaça foi analisada quanto ao seu teor de sódio, usando espectrometria de emissão atômica, e foram encontrados os seguintes resultados, para uma solução em branco, três padrões e para a amostra:

| Solução | Concentração (ppm) | Leitura (unidades relativas) |
|---|---|---|
| Branco | 0 | 0,05 |
| Padrão 1 | 5,00 | 15,1 |
| Padrão 2 | 10,0 | 29,9 |
| Padrão 3 | 20,0 | 59,9 |
| Amostra | desconhecida | 45,0 |

O teor de sódio na amostra era de:`,
alt: { a: "10,0 ppm", b: "15,0 ppm", c: "20,0 ppm", d: "25,0 ppm", e: "a amostra não continha sódio" }, correta: "b",
curta: "Cada ppm vale 3 unidades: 45,0/3,0 = 15,0 ppm.",
pede: r`Obter a sensibilidade e interpolar.`,
passos: r`1. **Sensibilidade:** (59,9 – 0,05)/20,0 = **2,99 por ppm**.
2. **Desconte o branco:** 45,0 – 0,05 = 44,95.
3. *C* = 44,95/2,99 = **15,0 ppm**.
4. **Atalho:** 45,0 é a média entre 29,9 e 59,9. A concentração é a média entre 10 e 20.`,
porque: { a: r`Daria leitura 29,9.`, b: r`**Correta.**`, c: r`Daria 59,9.`, d: r`Fora da faixa dos padrões.`, e: r`A leitura é 900 vezes a do branco.` },
guarde: r`O **branco** mede o sinal sem analito. Subtraia-o sempre, e a partir dele calcule o limite de detecção (3*s*/inclinação).` });

Q("2026/2", 22, "1.5", "Lambert-Beer na determinação de ClO⁻", "espectrofotometria-e-lambert-beer", {
enunciado: r`Na determinação espectrofotométrica de $\ce{ClO-}$ em uma amostra de água de piscina, o analito foi determinado pela adição de iodato/iodeto, em meio ácido, gerando $\ce{I2}$. A absorbância da solução resultante, no comprimento de onda do máximo de absorção foi medida. O mesmo procedimento foi adotado para soluções-padrão de $\ce{ClO-}$, com os seguintes resultados:

| Solução | Concentração de $\ce{ClO-}$ (unidades arbitrárias) | Absorbância |
|---|---|---|
| Padrão 1 | 1 | 0,207 |
| Padrão 2 | 2 | 0,398 |
| Padrão 3 | 3 | 0,604 |
| Amostra | desconhecida | 0,300 |

Com base na Lei de Lambert-Beer e desses resultados, a concentração da amostra desconhecida é igual:`,
alt: { a: "à da solução Padrão 1.", b: "à da solução Padrão 2.", c: "à da solução Padrão 3.", d: "a 1,5 vezes à da solução Padrão 1.", e: "à metade da solução Padrão 2" }, correta: "d",
curta: "Cada unidade vale perto de 0,20 de absorbância: 0,300/0,20 = 1,5.",
pede: r`Verificar a proporcionalidade e interpolar.`,
passos: r`1. ***A*/*C*:** 0,207; 0,199; 0,201. Constante, perto de **0,20**. A lei é obedecida.
2. *C* = 0,300/0,20 = **1,5**.
3. Padrão 1 vale 1. Logo a amostra é **1,5 vez** o Padrão 1.
4. **Química do método:** $\ce{ClO- + 2I- + 2H+ -> Cl- + I2 + H2O}$. O $\ce{I2}$ (na verdade $\ce{I3-}$) absorve luz e é proporcional ao $\ce{ClO-}$.`,
porque: { a: r`Teria *A* = 0,207.`, b: r`Teria *A* = 0,398.`, c: r`Teria *A* = 0,604.`, d: r`**Correta.**`, e: r`Metade do Padrão 2 é 1, igual ao Padrão 1.` },
guarde: r`Sempre teste a **constância de *A*/*C*** antes de usar regra de três.` });

Q("2026/2", 29, "1.5", "Célula de três eletrodos", "voltametria", {
enunciado: r`Um sistema voltamétrico convencional usa normalmente três eletrodos, sendo:`,
alt: { a: "o eletrodo normal de hidrogênio (ENH), como eletrodo auxiliar.", b: "o eletrodo de Ag/AgCl(sat), como eletrodo de trabalho.", c: "o eletrodo combinado de vidro, como eletrodo de referência.", d: "um sistema cujo potencial é estável, como eletrodo de referência.", e: "uma peça de polímero isolante, como eletrodo auxiliar, pois nesse eletrodo não deve passar a corrente elétrica resultante do processo redox envolvido." }, correta: "d",
curta: "A referência precisa ter potencial constante, como Ag/AgCl ou calomelano.",
pede: r`Saber a função de cada um dos três eletrodos.`,
passos: r`1. **Trabalho:** onde ocorre a reação de interesse. Inerte e de área pequena: carbono vítreo, Pt, Au, Hg.
2. **Referência:** potencial **estável e conhecido**. Quase não passa corrente por ele, para não alterar seu potencial. Ag/AgCl ou ECS.
3. **Auxiliar (contraeletrodo):** fecha o circuito e conduz a corrente. Fio ou placa de Pt, grafite.
4. **Por que três, e não dois?** Se a corrente passasse pela referência, o potencial dela mudaria e haveria erro pela queda ôhmica (*iR*). O **potenciostato** controla o potencial entre trabalho e referência e mede a corrente entre trabalho e auxiliar.`,
porque: { a: r`O ENH é referência, e pouco prático no laboratório.`, b: r`Ag/AgCl é **referência**.`, c: r`O eletrodo de vidro mede pH.`, d: r`**Correta.**`, e: r`Isolante não conduz. É justamente no auxiliar que a corrente **precisa** passar.` },
guarde: r`Trabalho: **reage**. Referência: **não muda**. Auxiliar: **conduz**.` });

Q("2026/2", 35, "1.5", "Eletrodo gotejante de mercúrio", "voltametria", {
enunciado: r`Em relação ao eletrodo gotejante de mercúrio, **NÃO É CORRETO** afirmar que ele:`,
alt: { a: "apresenta uma alta reprodutibilidade de área superficial de gota a gota.", b: "funciona muito bem em ampla faixa de potenciais catódicos.", c: "funciona muito bem em uma ampla faixa de potenciais anódicos.", d: "apresenta restrições, devido aos problemas ambientais e de saúde.", e: "é muito usado em determinações polarográficas de espécies metálicas." }, correta: "c",
curta: "O mercúrio se oxida perto de +0,25 V. Ele é ótimo para reduções e péssimo para oxidações.",
pede: r`Conhecer a janela de potencial do mercúrio.`,
passos: r`1. **Lado negativo (catódico):** o $\ce{H+}$ se reduz no Hg com grande dificuldade (**sobrepotencial alto**). Dá para trabalhar até –1,0 V em meio ácido e –2,0 V em meio básico. (b) certa.
2. **Lado positivo (anódico):** o próprio mercúrio se oxida perto de **+0,25 V** (vs. ECS) e a corrente dele encobre tudo. (c) **errada**.
3. **Superfície renovada:** cada gota é nova e lisa, com área reprodutível. (a) certa.
4. **Metais:** muitos formam **amálgama**, o que facilita a redução e permite a redissolução anódica. (e) certa.
5. **Toxicidade:** limita o uso hoje. Alternativas: filmes de bismuto e eletrodos de carbono. (d) certa.`,
porque: { a: r`Verdadeira.`, b: r`Verdadeira.`, c: r`**É a resposta**, por ser falsa.`, d: r`Verdadeira.`, e: r`Verdadeira. A polarografia rendeu o Nobel de 1959 a Heyrovský.` },
guarde: r`Mercúrio: **reduções**. Para oxidações use platina, ouro, carbono vítreo ou diamante dopado com boro.` });

Q("2026/2", 40, "1.5", "Conceitos de cromatografia", "cromatografia", {
enunciado: r`Considere essas três afirmações, sobre métodos cromatográficos:

I) um processo cromatográfico é baseado em interações entre o analito e ambas, a fase estacionária e a fase móvel;

II) de forma simples, o termo "resolução" se refere à separação dos picos no cromatograma;

III) no cromatograma, o "tempo de retenção" é o tempo transcorrido entre a injeção da amostra e a detecção do analito`,
alt: { a: "apenas I e II estão corretas.", b: "apenas II e III estão corretas.", c: "apenas I e III estão corretas.", d: "todas estão incorretas.", e: "todas estão corretas." }, correta: "e",
curta: "As três são definições corretas de partição, resolução e tempo de retenção.",
pede: r`Julgar três definições.`,
passos: r`1. **I, correta.** O analito se distribui entre as duas fases, com constante $K = C_E/C_M$. Quem prefere a estacionária demora mais.
2. **II, correta.** $R_s = \dfrac{2(t_{R2} - t_{R1})}{W_1 + W_2}$. Com *R*~s~ = 1,5 a separação é praticamente completa.
3. **III, correta.** *t*~R~ vai da injeção ao **máximo** do pico.
4. Todas certas.`,
porque: { a: r`Esquece a III.`, b: r`Esquece a I.`, c: r`Esquece a II.`, d: r`Nenhuma é incorreta.`, e: r`**Correta.**` },
ressalva: r`Em cromatografia **gasosa**, a fase móvel é um gás inerte que praticamente não interage com o analito. A afirmação I vale em sentido amplo: o analito se distribui entre as duas.`,
guarde: r`Três fatores mandam na resolução: **eficiência** (*N*), **seletividade** (α) e **retenção** (*k*). Dobrar a coluna só melhora *R*~s~ por $\sqrt 2$.` });

Q("2026/2", 45, "1.5", "Princípio da absorção atômica", "espectrometria-atomica", {
enunciado: r`Em espectrometria de absorção atômica:`,
alt: { a: "os átomos são oxidados em uma chama e analisados como cátions.", b: "os átomos são excitados pelo calor da chama e a fluorescência resultante é medida.", c: "as moléculas são aquecidas na chama e seus átomos determinados por perfis de fragmentação.", d: "os átomos presentes na amostra são vaporizados, reduzidos em uma chama, convertidos aos seus respectivos estados excitados e a radiação absorvida em linhas específicas é medida.", e: "apenas metais alcalinos e alcalino-terrosos podem ser determinados por essa técnica." }, correta: "d",
curta: "A chama produz átomos livres neutros, e mede-se a luz que eles absorvem ao serem excitados.",
pede: r`Reconhecer a sequência da AAS e separá-la de técnicas parecidas.`,
passos: r`1. **Nebulização:** a solução vira aerossol.
2. **Chama ou forno de grafite:** dessolvata, vaporiza e **atomiza**. Os cátions viram átomos neutros M^0^, e é esse o sentido de "reduzidos".
3. **Lâmpada de cátodo oco** do próprio elemento emite as linhas exatas que ele absorve.
4. **Absorção:** o átomo vai do estado fundamental ao excitado. Mede-se a luz que **faltou**: $A \propto C$.
5. **Compare:** em **emissão** (fotometria de chama, ICP), a própria chama excita e mede-se a luz emitida. Em **fluorescência**, excita-se com luz e mede-se a reemissão.`,
porque: { a: r`O objetivo é ter átomos **neutros**. Ionização é interferência, evitada com excesso de Cs ou K.`, b: r`Descreve mal a emissão ou a fluorescência atômica.`, c: r`Fragmentação é espectrometria de **massas**.`, d: r`**Correta.**`, e: r`Cerca de 70 elementos podem ser determinados.` },
guarde: r`AAS precisa de **lâmpada**; emissão não precisa. Forno de grafite detecta cem vezes menos que a chama (μg/L).` });
})();
