/* Questões de Físico-Química. Uma chamada Q(...) por questão. Formato descrito em organica-questoes.js e areas.js. */
(function () {
const r = String.raw;
const Q = ACERVO.Q(5);
const F = "img/fisico/";

/* ==================== 5.1 Termodinâmica, equilíbrio, fases, coligativas ==================== */
Q("2021/1", 3, "5.1", "Processo reversível", "gases-e-primeira-lei", {
enunciado: r`Qual das opções a seguir está **incorreta** sobre um processo reversível?`,
alt: { a: "O sistema permanece sempre em equilíbrio termodinâmico.", b: "O processo é extremamente lento.", c: "O processo pode ser revertido em qualquer estágio apenas fazendo uma mudança infinitesimalmente pequena na direção oposta.", d: "O processo é extremamente rápido.", e: "Os processos reversíveis podem ser realizados em tempo finito." }, correta: "d",
curta: "Reversível significa passar por estados de equilíbrio, e isso só acontece com mudanças infinitamente lentas.",
pede: r`Conhecer a definição de **processo reversível** e achar a frase que a contradiz.`,
passos: r`1. **Defina.** Num processo reversível, a diferença entre sistema e vizinhança é infinitesimal o tempo todo: $p_{ext} = p \pm dp$ e $T_{viz} = T \pm dT$.
2. **Consequência 1:** o sistema passa por uma sequência de estados de equilíbrio. Isso torna (a) verdadeira.
3. **Consequência 2:** uma mudança infinitesimal inverte o sentido. Isso torna (c) verdadeira.
4. **Consequência 3:** como a força motriz é quase nula, a velocidade também é. O processo é muito lento, o que torna (b) verdadeira e (d) **falsa**.
5. **Por que isso importa?** Na expansão, o trabalho reversível é o **maior** que o gás consegue realizar: $w = -nRT\ln(V_2/V_1)$ na isotérmica.`,
porque: { a: r`Verdadeira. É a própria definição.`, b: r`Verdadeira. Sem diferença finita de pressão ou temperatura, nada anda depressa.`, c: r`Verdadeira. É o teste prático da reversibilidade.`, d: r`**É a resposta**, por ser falsa. Processo rápido cria turbulência e gradientes, que são irreversíveis.`, e: r`Também é discutível: a rigor, o processo reversível exigiria tempo **infinito**. Veja a ressalva.` },
ressalva: r`A frase (e) também é falsa para um processo reversível ideal. A banca escolheu (d) porque ela contradiz a definição de forma frontal. Se cair de novo, marque a mais absurda.`,
guarde: r`Reversível = equilíbrio em cada passo = infinitamente lento = trabalho máximo.` });

Q("2021/1", 10, "5.1", "Espontaneidade", "energia-livre-e-potencial-quimico", {
enunciado: r`Uma reação espontânea é **impossível** se:`,
alt: { a: "ΔH é positivo e ΔS é negativo", b: "ΔH e ΔS são positivos", c: "ΔH é negativo e ΔS é positivo", d: "ΔH e ΔS são negativos", e: "nenhuma das respostas" }, correta: "a",
curta: "Com ΔH > 0 e ΔS < 0, os dois termos de ΔG são positivos em qualquer temperatura.",
pede: r`Analisar o sinal de $\Delta G = \Delta H - T\Delta S$ nas quatro combinações possíveis.`,
passos: r`1. **Critério:** a *T* e *p* constantes, espontâneo significa ΔG < 0.
2. **Lembre que *T* é sempre positiva** (em kelvin). O sinal de $-T\Delta S$ é o oposto do sinal de ΔS.
3. **Monte a tabela:**

| ΔH | ΔS | $-T\Delta S$ | ΔG |
|---|---|---|---|
| – | + | – | sempre negativo |
| + | – | + | **sempre positivo** |
| – | – | + | negativo a *T* baixa |
| + | + | – | negativo a *T* alta |

4. **Conclua:** só ΔH > 0 com ΔS < 0 nunca dá ΔG < 0.`,
porque: { a: r`**Correta.** Os dois termos pesam contra.`, b: r`É possível acima de $T = \Delta H/\Delta S$. Exemplo: fusão do gelo acima de 0 °C.`, c: r`É sempre espontânea. Exemplo: combustões que geram gás.`, d: r`É possível abaixo de $T = \Delta H/\Delta S$. Exemplo: condensação do vapor a frio.`, e: r`Existe resposta: a (a).` },
guarde: r`ΔH e ΔS de **sinais iguais**: a temperatura decide. De **sinais opostos**: a temperatura não muda nada.` });

Q("2021/1", 14, "5.1", "Lei de Hess com entalpias de solução", "termoquimica", {
enunciado: r`As entalpias de formação de $\ce{SO2(g)}$, $\ce{H2O(l)}$, $\ce{HCl(g)}$ e $\ce{H2SO4(l)}$ são –70,97, –68,32, –22,1 e –188,84 (kcal mol^–1^), respectivamente. As entalpias de solução de $\ce{SO2}$, $\ce{H2SO4}$ e $\ce{HCl}$ em solução diluída são –8,56 kcal/mol, –22,05 kcal/mol e –17,63 kcal/mol, respectivamente. Dada a seguinte reação:

$$\ce{SO2(aq) + Cl2(g) + 2H2O(l) -> H2SO4(aq) + 2HCl(aq)}$$

Qual é a mudança de entalpia para a reação?`,
alt: { a: "–74,18 kcal", b: "–78,97 kcal", c: "–46,98 kcal", d: "–43,71 kcal", e: "–87,14 kcal" }, correta: "a",
curta: "Some a entalpia de solução à de formação para cada espécie aquosa e aplique produtos menos reagentes.",
pede: r`Aplicar a lei de Hess. O detalhe é que três espécies estão em **solução aquosa**, e as entalpias de formação dadas são dos compostos **puros**.`,
passos: r`1. **Corrija cada espécie para o estado aquoso:** $\Delta_f H(aq) = \Delta_f H(puro) + \Delta_{sol}H$.
2. $\ce{SO2(aq)}$: –70,97 + (–8,56) = **–79,53**.
3. $\ce{H2SO4(aq)}$: –188,84 + (–22,05) = **–210,89**.
4. $\ce{HCl(aq)}$: –22,1 + (–17,63) = **–39,73**.
5. **Produtos:** –210,89 + 2 × (–39,73) = –290,35.
6. **Reagentes:** –79,53 + 0 + 2 × (–68,32) = –216,17. O $\ce{Cl2(g)}$ é elemento no estado padrão: vale zero.
7. **Subtraia:** –290,35 – (–216,17) = **–74,18 kcal**.`,
porque: { a: r`**Correta.**`, b: r`Não resulta dos dados com os sinais e coeficientes corretos.`, c: r`Não resulta dos dados. Sem as entalpias de solução, o erro mais comum aqui, a conta daria –25,43.`, d: r`Não resulta dos dados. Esquecer o coeficiente 2 do HCl, por exemplo, daria –34,45.`, e: r`Não resulta dos dados. Esquecer só a solução do $\ce{SO2}$ daria –82,74.` },
guarde: r`Antes de somar, confira o **estado físico** de cada espécie. Elemento no estado padrão tem $\Delta_f H^\circ = 0$.` });

Q("2021/1", 25, "5.1", "Lei de Raoult", "solucoes-e-propriedades-coligativas", {
enunciado: r`Uma solução ideal é obtida dissolvendo **n** moles de soluto não volátil e não eletrolítico em **N** moles de solvente. Se a pressão de vapor da solução for **P** e a pressão de vapor do solvente puro for **P^0^**, então:`,
alt: { a: r`$\dfrac{P^0 - P}{P} = \dfrac{n}{N}$`, b: r`$\dfrac{P^0 - P}{P^0} = \dfrac{n}{N}$`, c: r`$\dfrac{P^0 - P}{P^0} = \dfrac{N}{n}$`, d: r`$\dfrac{P^0 - P}{P} = \dfrac{N}{n}$`, e: "Nenhuma das respostas anteriores" }, correta: "a",
curta: "Partindo de P = xP⁰, dividir o abaixamento por P dá exatamente n/N.",
pede: r`Manipular a lei de Raoult até uma das formas das alternativas. A diferença entre (a) e (b) é só o denominador.`,
passos: r`1. **Lei de Raoult para o solvente:** $P = x_{solvente}P^0 = \dfrac{N}{n+N}P^0$.
2. **Inverta:** $\dfrac{P^0}{P} = \dfrac{n+N}{N} = 1 + \dfrac{n}{N}$.
3. **Passe o 1 para o outro lado:** $\dfrac{P^0}{P} - 1 = \dfrac{P^0 - P}{P} = \dfrac{n}{N}$. É a alternativa (a), **exata**.
4. **E se dividir por $P^0$?** $\dfrac{P^0-P}{P^0} = x_{soluto} = \dfrac{n}{n+N}$. O denominador é *n* + *N*, não *N*.`,
porque: { a: r`**Correta.** Vale para qualquer concentração, desde que a solução seja ideal.`, b: r`Só é aproximada, para solução muito diluída (*n* ≪ *N*). A igualdade exata seria com *n*/(*n* + *N*).`, c: r`A razão está invertida: mais soluto daria menos abaixamento.`, d: r`Mesmo erro de inversão.`, e: r`A (a) é exata.` },
guarde: r`$\Delta P/P^0 = x_{soluto}$ e $\Delta P/P = n/N$. Repare sempre no denominador.` });

Q("2021/1", 28, "5.1", "Entropia de gás ideal", "entropia-e-segunda-lei", {
enunciado: r`Quando um mol de um gás ideal, contido num recipiente fechado, é comprimido à metade de seu volume inicial e simultaneamente aquecido até duas vezes sua temperatura, a mudança na entropia nesse sistema é:`,
alt: { a: r`$C_V \ln 2$`, b: r`$C_P \ln 2$`, c: r`$R \ln 2$`, d: r`$(C_V - R)\ln 2$`, e: r`$(C_P - R)\ln 2$` }, correta: "d",
curta: "Aquecer aumenta a entropia em Cv ln 2; comprimir à metade diminui em R ln 2.",
pede: r`Calcular ΔS quando **T e V mudam ao mesmo tempo**. Entropia é função de estado, então dá para separar em duas etapas.`,
passos: r`1. **Expressão geral para 1 mol de gás ideal:**

$$\Delta S = C_V \ln\frac{T_2}{T_1} + R \ln\frac{V_2}{V_1}$$

2. **Temperatura:** $T_2/T_1 = 2$, e o primeiro termo vale $C_V\ln 2$.
3. **Volume:** $V_2/V_1 = 1/2$, e o segundo vale $R\ln(1/2) = -R\ln 2$.
4. **Some:** $\Delta S = (C_V - R)\ln 2$.
5. **Confira o sinal.** Num gás monoatômico, $C_V = \tfrac{3}{2}R$ e ΔS = +½*R* ln 2. O aquecimento pesa mais que a compressão.`,
porque: { a: r`Considera só o aquecimento a volume constante.`, b: r`Seria o aquecimento a **pressão** constante, em que o volume dobra.`, c: r`Seria a expansão isotérmica ao dobro do volume, sem aquecer.`, d: r`**Correta.**`, e: r`$C_P - R = C_V$. Essa alternativa é a (a) disfarçada.` },
guarde: r`Em função de *T* e *V*: $C_V$ e **+** *R* ln(*V*~2~/*V*~1~). Em função de *T* e *p*: $C_P$ e **–** *R* ln(*p*~2~/*p*~1~).` });

Q("2021/1", 32, "5.1", "Potencial de eletrodo", "eletroquimica", {
enunciado: r`Um metal com potencial de redução negativo, quando mergulhado na solução de seus próprios íons, tem tendência a:`,
alt: { a: "permanecer como átomos de metal", b: "tornar-se eletricamente positivo", c: "tornar-se eletricamente negativo", d: "ser depositado a partir da solução", e: "nenhuma das respostas anteriores" }, correta: "b",
curta: "Potencial de redução negativo indica tendência a oxidar: os átomos viram cátions, M → Mⁿ⁺ + ne⁻.",
pede: r`Ligar o **sinal de E°** ao sentido espontâneo da semirreação do metal.`,
passos: r`1. **Escreva a redução:** $\ce{M^{n+} + n e- -> M}$, com *E*° < 0.
2. **Converta em energia:** $\Delta G^\circ = -nFE^\circ$. Com *E*° negativo, ΔG° da redução é **positivo**: em relação ao hidrogênio, reduzir não é favorável.
3. **O sentido inverso é favorecido:** $\ce{M -> M^{n+} + n e-}$. Os átomos do metal se oxidam e passam à solução como cátions.
4. **Traduza para as alternativas:** o metal tende a virar espécie **positiva**. É essa a leitura do gabarito, (b).
5. **Exemplos:** Zn (–0,76 V), Fe (–0,44 V) e Al (–1,66 V). Os de potencial positivo, como Cu (+0,34 V) e Ag (+0,80 V), tendem a se depositar.`,
porque: { a: r`Seria o caso de um metal nobre, com potencial positivo.`, b: r`**Resposta do gabarito.** O átomo metálico perde elétrons e vira cátion.`, c: r`É o que acontece com a **placa**: os elétrons deixados para trás a deixam negativa. Veja a ressalva.`, d: r`Depósito é redução, favorecida em metais de potencial **positivo**.`, e: r`A banca aceita a (b).` },
ressalva: r`A frase é ambígua. Olhando o **átomo** que se oxida, ele fica positivo (b). Olhando a **lâmina**, ela acumula os elétrons e fica negativa em relação à solução (c). Os dois fenômenos ocorrem juntos. Siga o raciocínio do gabarito: E° negativo, metal tende a oxidar.`,
guarde: r`*E*° < 0: o metal **oxida** com facilidade. *E*° > 0: o íon **reduz** e deposita.` });

Q("2021/1", 45, "5.1", "Dissolução espontânea", "energia-livre-e-potencial-quimico", {
enunciado: r`A solubilidade de NaCl(s) em água a 25 °C é de cerca de 6 mol L^–1^. Supondo que se adiciona 1 mol de NaCl(s) a um litro de água. Para a reação:

$$\ce{NaCl(s) + H2O -> NaCl(aq)}$$`,
alt: { a: "ΔG > 0, ΔS > 0", b: "ΔG < 0, ΔS > 0", c: "ΔG > 0, ΔS < 0", d: "ΔG < 0, ΔS < 0", e: "nenhuma das respostas" }, correta: "b",
curta: "1 mol/L está abaixo da saturação, então o sal dissolve sozinho (ΔG < 0) e os íons se espalham (ΔS > 0).",
pede: r`Comparar a quantidade adicionada com a solubilidade para achar o sinal de ΔG, e depois pensar no de ΔS.`,
passos: r`1. **Compare:** 1 mol em 1 L dá 1 mol/L, bem menos que os 6 mol/L da saturação.
2. **Solução insaturada dissolve mais sal espontaneamente.** Em termos de *Q* e *K*: $Q = [\ce{Na+}][\ce{Cl-}] = 1$ e $K = 6 \times 6 = 36$. Como *Q* < *K*, $\Delta G = RT\ln(Q/K) < 0$.
3. **Entropia:** um cristal ordenado vira íons livres na solução. Para o NaCl, ΔS° ≈ +43 J K^–1^ mol^–1^.
4. **Confira com a entalpia:** a dissolução do NaCl é um pouco **endotérmica** (+3,9 kJ/mol). Ela acontece porque a entropia compensa: $T\Delta S^\circ$ ≈ 12,8 kJ/mol > 3,9.`,
porque: { a: r`ΔG > 0 só valeria acima da saturação.`, b: r`**Correta.**`, c: r`Erra os dois sinais.`, d: r`Erra a entropia. ΔS < 0 aparece em sais de íons pequenos e muito carregados, que organizam a água ao redor.`, e: r`A (b) está correta.` },
guarde: r`Abaixo da saturação: ΔG < 0. Na saturação: ΔG = 0. Acima: ΔG > 0 e o sal precipita.` });

Q("2022/1", 3, "5.1", "Funções de estado e de caminho", "gases-e-primeira-lei", {
enunciado: r`Qual das afirmações a seguir está correta?`,
alt: { a: "O calor é uma propriedade termodinâmica do sistema.", b: "Trabalho é propriedade termodinâmica do sistema.", c: "O trabalho realizado por uma força conservadora é uma função de trajetória.", d: "A realização de trabalho tende a aumentar a energia de um sistema.", e: "O calor envolvido na reação química é uma quantidade física independente do caminho." }, correta: "e",
curta: "É a lei de Hess: o calor de reação, medido a p ou V constante, só depende dos estados inicial e final.",
pede: r`Distinguir **função de estado** (*U*, *H*, *S*, *G*) de **função de caminho** (*q* e *w*).`,
passos: r`1. **Regra geral:** calor e trabalho não estão "dentro" do sistema. São energia **em trânsito** e dependem do caminho. Isso derruba (a) e (b).
2. **Força conservadora** (gravidade, mola) é, por definição, aquela cujo trabalho **não** depende do caminho. Isso derruba (c).
3. **Trabalho realizado pelo sistema** sai dele e **diminui** sua energia: $\Delta U = q + w$, com *w* < 0. Isso derruba (d).
4. **Calor de reação.** Em condições usuais ele é medido a pressão constante ($q_p = \Delta H$) ou a volume constante ($q_V = \Delta U$). Nesses casos coincide com a variação de uma função de estado e não depende do caminho. É a lei de Hess.`,
porque: { a: r`Falsa. Calor é processo, não propriedade. Um corpo não "tem" calor.`, b: r`Falsa. Mesmo motivo.`, c: r`Falsa. É o contrário da definição de força conservadora.`, d: r`Falsa. Realizar trabalho **gasta** energia interna. Receber trabalho é que a aumenta.`, e: r`**Correta**, com a condição de *p* ou *V* constante.` },
ressalva: r`A frase (e) só vale a *p* constante ou a *V* constante. Sem essa condição, *q* depende do caminho, como (a) e (b) mostram. É a melhor opção entre as cinco.`,
guarde: r`*q* e *w* dependem do caminho; a soma deles não. Exceções úteis: $q_p = \Delta H$ e $q_V = \Delta U$.` });

Q("2022/1", 14, "5.1", "Lei de Hess literal", "termoquimica", {
enunciado: r`Dadas as equações químicas:

$$\ce{C(s) + O2(g) -> CO2(g)} \qquad \Delta H^0 = -X\ \text{kJ}$$

$$\ce{2CO(g) + O2(g) -> 2CO2(g)} \qquad \Delta H^0 = -Y\ \text{kJ}$$

A entalpia de formação de carbono monóxido será:`,
alt: { a: "2X – Y", b: "(2X – Y)/2", c: "2(X – Y)/2", d: "Y – 2X", e: "(Y – 2X)/2" }, correta: "e",
curta: "Equação 1 mais metade da equação 2 invertida: –X + Y/2 = (Y – 2X)/2.",
pede: r`Montar a reação de formação do CO a partir das duas equações dadas, com letras no lugar de números.`,
passos: r`1. **Alvo:** $\ce{C(s) + 1/2 O2(g) -> CO(g)}$. Formação é sempre de **1 mol**, a partir dos elementos.
2. **O C(s) está na equação 1**, do lado certo e com coeficiente 1. Use como está: –X.
3. **O CO está na equação 2**, do lado errado e com coeficiente 2. **Inverta e divida por 2:** $\ce{CO2 -> CO + 1/2 O2}$, com +Y/2.
4. **Some:** o $\ce{CO2}$ se cancela e sobra ½ $\ce{O2}$ do lado dos reagentes. É a equação alvo.
5. $\Delta_f H = -X + \dfrac{Y}{2} = \dfrac{Y - 2X}{2}$.
6. **Teste com números reais:** X = 393,5 e Y = 566,0. Resultado: (566,0 – 787,0)/2 = –110,5 kJ/mol, o valor tabelado.`,
porque: { a: r`Sinal trocado e para 2 mol.`, b: r`Sinal trocado: daria +110,5 kJ/mol.`, c: r`Simplifica para X – Y, que esquece a divisão de Y por 2.`, d: r`É o dobro do correto: corresponde a **2 mol** de CO.`, e: r`**Correta.**` },
guarde: r`Inverteu a equação: troca o sinal. Multiplicou: multiplica ΔH. No fim, teste com valores que você conhece.` });

Q("2022/1", 19, "5.1", "Lei de Charles", "gases-e-primeira-lei", {
enunciado: r`Indique o aumento de volume, quando a temperatura de 0,6 L de um gás passa de 27 °C para 47 °C sob constante pressão?`,
alt: { a: "20 mL", b: "40 mL", c: "60 mL", d: "80 mL", e: "50 mL" }, correta: "b",
curta: "V é proporcional a T em kelvin: 600 mL × 320/300 = 640 mL, um aumento de 40 mL.",
pede: r`Usar a lei de Charles. A pergunta é sobre o **aumento**, não o volume final.`,
passos: r`1. **Converta para kelvin:** 27 + 273 = 300 K e 47 + 273 = 320 K.
2. **Pressão constante:** $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.
3. **Calcule:** $V_2 = 600 \times \dfrac{320}{300} = 640$ mL.
4. **Aumento:** 640 – 600 = **40 mL**.
5. **Atalho:** a fração de aumento é $\Delta T/T_1 = 20/300 = 1/15$, e 600/15 = 40.`,
porque: { a: r`Confunde a variação de temperatura (20 °C) com a de volume.`, b: r`**Correta.**`, c: r`Corresponderia a um aumento de 10%, ou 30 K.`, d: r`É o dobro do correto.`, e: r`Não corresponde à razão 320/300.` },
guarde: r`Gás e proporção: temperatura **sempre em kelvin**. Em Celsius, 47/27 daria um absurdo.` });

Q("2022/1", 25, "5.1", "Pressão osmótica", "solucoes-e-propriedades-coligativas", {
enunciado: r`A pressão osmótica de uma solução pode ser aumentada:`,
alt: { a: "diminuindo a temperatura da solução", b: "diluindo a solução", c: "aumentando a temperatura da solução", d: "aumentando os moles de soluto", e: "aumentando os moles de solvente" }, correta: "d",
curta: "Pressão osmótica é propriedade coligativa: cresce com a quantidade de partículas de soluto.",
pede: r`Olhar a equação de van 't Hoff e ver o que faz Π crescer.`,
passos: r`1. **Equação:** $\Pi = iCRT = \dfrac{i\,n_{soluto}}{V}RT$.
2. **Mais soluto:** *n* sobe, Π sobe.
3. **Mais solvente (ou diluição):** *V* sobe, Π cai. Isso elimina (b) e (e).
4. **Temperatura:** Π é proporcional a *T*. Baixar *T* reduz Π, o que elimina (a).
5. **Entre (c) e (d):** as duas aumentam Π. O gabarito fica com (d), que é a própria definição de propriedade coligativa.`,
porque: { a: r`Diminui Π.`, b: r`Diminui a concentração e Π.`, c: r`Também aumenta Π, mas pouco: de 25 para 35 °C, só 3%. Veja a ressalva.`, d: r`**Correta.** Dobrar o soluto dobra Π.`, e: r`Equivale a diluir.` },
ressalva: r`Pela equação, (c) também está certa. A questão tem duas respostas possíveis, e o gabarito oficial é (d). Como a pressão osmótica é uma propriedade **coligativa**, a quantidade de soluto é a variável que a banca quer ver.`,
guarde: r`Propriedade coligativa depende de **quantas** partículas há, não de quais. Quando houver dúvida, procure o soluto.` });

Q("2022/1", 28, "5.1", "Diluição de ácido sulfúrico", "energia-livre-e-potencial-quimico", {
enunciado: r`Ao se fazer a diluição de $\ce{H2SO4}$ concentrado em água observa-se aumento da temperatura da solução. Indique os sinais de ΔH, ΔS, e de ΔG para este processo?`,
alt: { a: "ΔH < 0, ΔS < 0, ΔG < 0", b: "ΔH > 0, ΔS > 0, ΔG > 0", c: "ΔH > 0, ΔS > 0, ΔG < 0", d: "ΔH > 0, ΔS < 0, ΔG > 0", e: "ΔH < 0, ΔS > 0, ΔG < 0" }, correta: "e",
curta: "Esquenta (ΔH < 0), mistura (ΔS > 0) e acontece sozinho (ΔG < 0).",
pede: r`Traduzir três observações em três sinais.`,
passos: r`1. **Temperatura sobe:** o processo **libera** calor. É exotérmico, ΔH < 0. Isso elimina (b), (c) e (d).
2. **Acontece ao misturar, sem forçar:** espontâneo, ΔG < 0. Está de acordo com (a) e (e).
3. **Entropia:** uma mistura é mais dispersa que os componentes separados, então se espera ΔS > 0.
4. **Conclusão:** com ΔH < 0 e ΔS > 0, ΔG é negativo em qualquer temperatura. Alternativa (e).`,
porque: { a: r`Erra o sinal da entropia adotado pela banca.`, b: r`ΔH > 0 resfriaria a solução.`, c: r`Mesmo erro no ΔH.`, d: r`Erra os três sinais.`, e: r`**Correta.**` },
ressalva: r`O ΔS > 0 é o argumento geral da mistura. No caso real, os íons $\ce{H3O+}$ e $\ce{SO4^{2-}}$ organizam muitas moléculas de água, e o ΔS medido pode até ficar negativo. Para a prova, use a regra da mistura.`,
guarde: r`Solução esquentou: ΔH < 0. Misturou: ΔS > 0. Aconteceu sozinho: ΔG < 0. E sempre **ácido na água**, nunca o contrário.` });

Q("2022/1", 32, "5.1", "Entropia em mudanças de fase", "entropia-e-segunda-lei", {
enunciado: r`A mudança que **não** aumenta a entropia:`,
alt: { a: "evaporação de líquido", b: "condensação", c: "sublimação", d: "fusão de sólido", e: "nenhuma das respostas anteriores" }, correta: "b",
curta: "Condensação leva gás a líquido: as moléculas ficam mais confinadas e a entropia cai.",
pede: r`Achar a mudança de fase que vai no sentido de **menos** desordem.`,
passos: r`1. **Ordene as fases:** $S_{sólido} < S_{líquido} \ll S_{gás}$.
2. **Evaporação:** líquido → gás, sobe muito.
3. **Sublimação:** sólido → gás, sobe muito.
4. **Fusão:** sólido → líquido, sobe um pouco.
5. **Condensação:** gás → líquido, **cai**.
6. **Com número:** para a água a 100 °C, $\Delta S = \Delta H/T$ = –40700/373 = –109 J K^–1^ mol^–1^.`,
porque: { a: r`Aumenta. É a mudança de maior ganho, junto com a sublimação.`, b: r`**Correta.** A entropia do **sistema** diminui.`, c: r`Aumenta.`, d: r`Aumenta. Para o gelo, +22 J K^–1^ mol^–1^.`, e: r`A (b) responde.` },
ressalva: r`A entropia do **universo** aumenta mesmo na condensação espontânea, porque o calor liberado aumenta a entropia da vizinhança. A questão fala do sistema.`,
guarde: r`Siga o gás: quem **forma** gás ganha entropia, quem **consome** gás perde. Regra de Trouton: $\Delta_{vap}S \approx$ 85 J K^–1^ mol^–1^ para líquidos comuns.` });
Q("2024/1", 3, "5.1", "Entalpia padrão de formação", "termoquimica", {
enunciado: r`A entalpia padrão de formação de uma substância`,
alt: { a: "é sempre positiva", b: "é sempre negativa", c: "é zero", d: "pode ser positiva e negativa", e: "pode ser positiva, negativa ou zero" }, correta: "e",
curta: "Negativa na maioria dos compostos, positiva em alguns e zero nos elementos em seu estado padrão.",
pede: r`Lembrar a definição de $\Delta_f H^\circ$ e pensar em exemplos dos três casos.`,
passos: r`1. **Definição:** variação de entalpia ao formar **1 mol** da substância a partir dos **elementos nos estados padrão**, a 1 bar.
2. **Zero:** o próprio elemento na forma mais estável. $\ce{O2(g)}$, $\ce{C(grafita)}$, $\ce{Hg(l)}$.
3. **Negativa:** $\ce{H2O(l)}$, –285,8; $\ce{CO2(g)}$, –393,5 kJ/mol.
4. **Positiva:** $\ce{NO(g)}$, +91; benzeno líquido, +49; $\ce{C2H2(g)}$, +227 kJ/mol.
5. Os três sinais existem. Resposta (e).`,
porque: { a: r`A água já desmente.`, b: r`NO e acetileno desmentem.`, c: r`Só vale para elementos no estado padrão.`, d: r`Quase certa, mas esquece o zero dos elementos.`, e: r`**Correta.**` },
guarde: r`Cuidado com alótropos: o ozônio (+143 kJ/mol) e o diamante (+1,9 kJ/mol) **não** são zero. Só a forma de referência é.` });

Q("2024/1", 19, "5.1", "Calorimetria de bomba", "termoquimica", {
enunciado: r`Uma quantidade de 1,6 g de amostra de $\ce{NH4NO3}$ é decomposta em uma bomba calorimétrica. A temperatura do calorímetro diminui 6,0 K. A capacidade térmica do sistema calorímetro é 1,25 kJ/K. O calor molar de decomposição do $\ce{NH4NO3}$ é:`,
alt: { a: "7,5 kJ/mol", b: "–600 kJ/mol", c: "+600 kJ/mol", d: "–375 kJ/mol", e: "+375 kJ/mol" }, correta: "e",
curta: "O calorímetro esfriou, então a reação absorveu 7,5 kJ para 0,020 mol: +375 kJ/mol.",
pede: r`Converter a variação de temperatura em calor, acertar o **sinal** e dividir pelos mols.`,
passos: r`1. **Calor trocado pelo calorímetro:** $q_{cal} = C\,\Delta T$ = 1,25 × (–6,0) = –7,5 kJ. Ele **perdeu** energia.
2. **Calor da reação:** é o oposto, $q_{r} = -q_{cal}$ = **+7,5 kJ**. A decomposição, aqui, é endotérmica.
3. **Massa molar:** 14 + 4 + 14 + 48 = 80 g/mol.
4. **Quantidade:** 1,6/80 = 0,020 mol.
5. **Por mol:** 7,5/0,020 = **+375 kJ/mol**.`,
porque: { a: r`É o calor total (7,5 kJ), sem dividir pelos mols.`, b: r`Número e sinal errados.`, c: r`O valor 600 não sai dos dados: viria de 0,0125 mol.`, d: r`Valor certo, sinal trocado. É a pegadinha: quem esfria é a vizinhança.`, e: r`**Correta.**` },
ressalva: r`Os números são fictícios. A decomposição real do nitrato de amônio é **exotérmica**, e é por isso que ele é perigoso. Além disso, a bomba tem volume constante, então o que se mede é ΔU. Responda com os dados do enunciado.`,
guarde: r`Temperatura **cai**: reação **endotérmica**, *q* > 0. O sinal da reação é sempre o contrário do calorímetro.` });

Q("2024/1", 23, "5.1", "Raoult com composição do vapor", "solucoes-e-propriedades-coligativas", {
enunciado: r`Benzeno e tolueno formam uma solução ideal. As pressões de vapor do benzeno e do tolueno são 75 mm e 25 mm, respectivamente, a 20 °C. Se as frações molares de benzeno e tolueno **no vapor** forem 0,75 e 0,25, respectivamente, a pressão de vapor da solução ideal é:`,
alt: { a: "50 mm", b: "62,5 mm", c: "30 mm", d: "40 mm", e: "100 mm" }, correta: "a",
curta: "As frações dadas são do vapor. No líquido, x = 0,50 de cada, e P = 37,5 + 12,5 = 50 mm.",
pede: r`Combinar Raoult (líquido) com Dalton (vapor). A armadilha é usar as frações do vapor como se fossem do líquido.`,
passos: r`1. **Notação:** *x* no líquido, *y* no vapor. Foram dados $y_B = 0{,}75$ e $y_T = 0{,}25$.
2. **Dalton:** $p_B = y_B P$. **Raoult:** $p_B = x_B P_B^0$. Igualando: $x_B = \dfrac{y_B P}{P_B^0}$.
3. **Some as frações do líquido:** $x_B + x_T = 1$, logo

$$\frac{1}{P} = \frac{y_B}{P_B^0} + \frac{y_T}{P_T^0} = \frac{0{,}75}{75} + \frac{0{,}25}{25} = 0{,}01 + 0{,}01 = 0{,}02$$

4. **Pressão:** *P* = 1/0,02 = **50 mm**.
5. **Confira:** $x_B$ = 0,75 × 50/75 = 0,50. Então *P* = 0,50 × 75 + 0,50 × 25 = 50.`,
porque: { a: r`**Correta.**`, b: r`É 0,75 × 75 + 0,25 × 25: usa as frações do **vapor** como se fossem do líquido. É o erro que a banca espera.`, c: r`Está perto da pressão do tolueno puro, sem conta que a justifique.`, d: r`Não satisfaz as duas leis ao mesmo tempo.`, e: r`É a soma das pressões dos puros, sem ponderar.` },
guarde: r`O vapor é sempre **mais rico no componente mais volátil**. Com *y* dado, use $1/P = \sum y_i/P_i^0$.` });

Q("2024/1", 28, "5.1", "ΔG° e constante de equilíbrio", "equilibrio-quimico", {
enunciado: r`Para uma reação reversível, se ΔG° = 0, a constante de equilíbrio da reação deve ser igual a:`,
alt: { a: "10", b: "5", c: "2", d: "1", e: "0" }, correta: "d",
curta: "ΔG° = –RT ln K. Se é zero, ln K = 0 e K = 1.",
pede: r`Aplicar $\Delta G^\circ = -RT\ln K$.`,
passos: r`1. Com ΔG° = 0 e *RT* ≠ 0, sobra ln *K* = 0.
2. $K = e^0 = 1$.
3. **Interpretação:** com todos em concentração padrão, o sistema já está em equilíbrio. Reagentes e produtos têm a mesma estabilidade.
4. **Escala a 25 °C:** cada 5,7 kJ/mol em ΔG° muda *K* por um fator de 10. Assim, ΔG° = –17,1 kJ/mol dá *K* = 1000.`,
porque: { a: r`Daria ΔG° = –5,7 kJ/mol a 25 °C.`, b: r`Daria –4,0 kJ/mol.`, c: r`Daria –1,7 kJ/mol.`, d: r`**Correta.**`, e: r`*K* = 0 exigiria ΔG° infinito. Quem marca isso confunde "ln *K* = 0" com "*K* = 0".` },
guarde: r`**ΔG = 0** define o equilíbrio, para qualquer *K*. **ΔG° = 0** quer dizer *K* = 1. Não misture os dois.` });

Q("2024/1", 32, "5.1", "Pilha de Daniell e Nernst", "eletroquimica", {
enunciado: r`A força eletromotriz padrão (EMF) de uma célula Daniell a 298 K é E~1~. Quando a concentração de $\ce{ZnSO4}$ é 1,0 mol L^–1^ e a de $\ce{CuSO4}$ é 0,01 mol L^–1^, a EMF torna-se E~2~ em 298 K. A relação correta entre E~1~ e E~2~ é:`,
alt: { a: "E~1~ = E~2~", b: "E~2~ = 0", c: "E~1~ = 0", d: "E~1~ < E~2~", e: "E~1~ > E~2~" }, correta: "e",
curta: "Diminuir o Cu²⁺, que é reagente, enfraquece a pilha: E₂ = E₁ – 0,059 V.",
pede: r`Aplicar a equação de Nernst e comparar com o valor padrão.`,
passos: r`1. **Reação da pilha:** $\ce{Zn(s) + Cu^{2+}(aq) -> Zn^{2+}(aq) + Cu(s)}$, com *n* = 2 e *E*° = 1,10 V.
2. **Quociente:** $Q = \dfrac{[\ce{Zn^{2+}}]}{[\ce{Cu^{2+}}]} = \dfrac{1{,}0}{0{,}01} = 100$.
3. **Nernst:** $E_2 = E_1 - \dfrac{0{,}0592}{2}\log 100 = E_1 - 0{,}0592$ V.
4. **Com números:** 1,10 – 0,06 = 1,04 V. Logo **E~1~ > E~2~**.
5. **Sem conta:** Le Chatelier. Menos reagente, menor tendência de reagir, menor potencial.`,
porque: { a: r`Só se *Q* = 1, ou seja, concentrações iguais.`, b: r`Só no equilíbrio, com *Q* = *K* ≈ 10^37^.`, c: r`E~1~ vale 1,10 V.`, d: r`Aconteceria se o **produto** ($\ce{Zn^{2+}}$) fosse diluído.`, e: r`**Correta.**` },
guarde: r`*Q* > 1 reduz o potencial; *Q* < 1 aumenta. Com *n* = 2, cada fator de 10 em *Q* vale 30 mV.` });

Q("2024/1", 45, "5.1", "Calor de combustão", "termoquimica", {
enunciado: r`A equação abaixo representa a queima do benzeno na presença de oxigênio:

$$\ce{C6H6(l) + 15/2 O2(g) -> 3H2O(l) + 6CO2(g)}$$

Se as entalpias padrão de formação do $\ce{C6H6(l)}$, $\ce{H2O(l)}$ e $\ce{CO2(g)}$ são 11,7, –68,1 e –94 kcal/mol, respectivamente, a quantidade de calor que será liberada por queimar 780 g de benzeno será de:`,
alt: { a: "7800 kcal", b: "780 kcal", c: "78 kcal", d: "608,4 kcal", e: "60,84 kcal" }, correta: "a",
curta: "Cada mol libera 780 kcal, e 780 g de benzeno são 10 mol: 7800 kcal.",
pede: r`Calcular a entalpia de combustão e **multiplicar pela quantidade** queimada.`,
passos: r`1. **Produtos:** 3 × (–68,1) + 6 × (–94) = –204,3 – 564 = –768,3 kcal.
2. **Reagentes:** 1 × 11,7 + 0 = 11,7 kcal.
3. **Entalpia de combustão:** –768,3 – 11,7 = **–780 kcal/mol**.
4. **Quantidade:** M($\ce{C6H6}$) = 78 g/mol, e 780/78 = **10 mol**.
5. **Calor liberado:** 10 × 780 = **7800 kcal**.`,
porque: { a: r`**Correta.**`, b: r`É o calor de **1 mol** (78 g). Armadilha: 780 aparece duas vezes, na massa e no calor.`, c: r`É a massa molar, não um calor.`, d: r`Vem de 780 × 0,78: mistura massa com energia.`, e: r`Mesma mistura, com outra casa decimal.` },
guarde: r`Termoquímica tem três passos: ΔH por mol, mols da amostra, multiplicação. Não pare no primeiro.` });

Q("2025/1", 4, "5.1", "Energia interna a volume constante", "gases-e-primeira-lei", {
enunciado: r`Um cilindro contém 2 moles de um gás ideal monoatômico a uma pressão de 4 atm e uma temperatura de 300 K. O gás é aquecido a uma temperatura de 600 K a volume constante. Calcule a variação de energia interna do gás durante este processo.`,
alt: { a: "7500 J", b: "750 J", c: "30 J", d: "47 J", e: "0 J" }, correta: "a",
curta: "ΔU = nCvΔT = 2 × 12,47 × 300 ≈ 7500 J.",
pede: r`Usar $\Delta U = nC_{V,m}\Delta T$ com o $C_V$ de gás monoatômico.`,
passos: r`1. **Gás monoatômico:** só há translação, com três graus de liberdade. $C_{V,m} = \tfrac{3}{2}R$ = 12,47 J K^–1^ mol^–1^.
2. **Variação de temperatura:** 600 – 300 = 300 K.
3. **Calcule:** ΔU = 2 × 12,47 × 300 = 7483 J ≈ **7500 J**.
4. **A pressão (4 atm) é dado de sobra.** A energia interna de um gás ideal só depende de *T*.
5. **Extra:** a *V* constante, *w* = 0, e todo o calor vira energia interna: *q* = ΔU.`,
porque: { a: r`**Correta.**`, b: r`Erro de um fator 10.`, c: r`Não corresponde a nenhuma conta com esses dados.`, d: r`Idem.`, e: r`Só se a temperatura não mudasse.` },
guarde: r`$C_{V,m}$: monoatômico 3/2 *R*, diatômico 5/2 *R*. Some *R* para obter $C_{P,m}$. Em gás ideal, **ΔU só depende de ΔT**.` });

Q("2025/1", 12, "5.1", "Expansão isotérmica", "gases-e-primeira-lei", {
enunciado: r`Um sistema termodinâmico contém 3 moles de um gás ideal diatômico a uma temperatura de 400 K. O gás expandiu-se isotermicamente de um volume inicial de 10 L para um volume final de 20 L. A pressão inicial do gás é de 2 atm. Qual a variação de energia interna desse sistema?`,
alt: { a: "100 J", b: "720 J", c: "0 J", d: "82 J", e: "44 J" }, correta: "c",
curta: "Gás ideal e temperatura constante: ΔU = 0, sem conta nenhuma.",
pede: r`Reconhecer a palavra que resolve tudo: **isotermicamente**.`,
passos: r`1. Num gás ideal não há forças entre as moléculas. A energia interna é só cinética e **depende apenas de *T***.
2. Processo isotérmico: ΔT = 0.
3. $\Delta U = nC_{V,m}\Delta T = 0$.
4. **O que aconteceu com a energia?** O gás realizou trabalho e absorveu a mesma quantidade de calor. Se fosse reversível: $w = -nRT\ln 2$ = –6,9 kJ e *q* = +6,9 kJ.
5. Volumes, pressão e "diatômico" são distrações.`,
porque: { a: r`Exigiria ΔT ≠ 0.`, b: r`Idem.`, c: r`**Correta.**`, d: r`Idem.`, e: r`Idem.` },
ressalva: r`Os dados não fecham: 3 mol a 400 K em 10 L dariam 9,8 atm, não 2 atm. Isso não afeta a resposta.`,
guarde: r`Gás ideal + isotérmico: **ΔU = 0 e ΔH = 0**, e *q* = –*w*.` });

Q("2025/1", 18, "5.1", "Lei de Boyle", "gases-e-primeira-lei", {
enunciado: r`Uma amostra de gás ideal ocupa um volume de 10,0 L a uma temperatura de 27 °C e sob uma pressão de 1,5 atm. Caso o gás seja comprimido para ocupar um volume de 5,0 L, mantendo a temperatura constante, qual será a nova pressão exercida pelo gás?`,
alt: { a: "0,3 atm", b: "3 atm", c: "20 atm", d: "21 atm", e: "1 atm" }, correta: "b",
curta: "Volume pela metade, pressão em dobro: 3 atm.",
pede: r`Aplicar a lei de Boyle, $p_1V_1 = p_2V_2$, a temperatura constante.`,
passos: r`1. $p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}5 \times 10{,}0}{5{,}0}$ = **3,0 atm**.
2. **Por que funciona?** Com metade do volume, as moléculas batem nas paredes com o dobro da frequência.
3. A temperatura (27 °C) só precisa ser constante. Não entra na conta.`,
porque: { a: r`Seria uma expansão de cinco vezes.`, b: r`**Correta.**`, c: r`Muito acima do dobro.`, d: r`Idem.`, e: r`Comprimir nunca reduz a pressão a *T* constante.` },
guarde: r`Uma equação só resolve todas: $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$. Corte o que for constante.` });

Q("2025/1", 21, "5.1", "Cálculo de Kc", "equilibrio-quimico", {
enunciado: r`Considere o equilíbrio químico abaixo, ocorrido em um recipiente fechado:

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$$

A uma certa temperatura, adicionaram-se 1,0 mol de $\ce{N2}$, 3,0 mol de $\ce{H2}$ e 0,5 mol de $\ce{NH3}$ em um recipiente de 1,0 L. Após o sistema atingir o equilíbrio, verificou-se que a concentração de $\ce{NH3}$ era 1,0 mol L^–1^. Calcule o valor da constante de equilíbrio Kc.`,
alt: { a: "0,245", b: "11,7", c: "0,117", d: "0,500", e: "24,5" }, correta: "c",
curta: "Formaram-se 0,5 mol/L de NH₃: sobram 0,75 de N₂ e 2,25 de H₂, e Kc = 1/(0,75 × 11,39) = 0,117.",
pede: r`Montar a tabela de equilíbrio sem esquecer que **já havia** produto no início.`,
passos: r`1. **Quanto se formou?** 1,0 – 0,5 = **0,5 mol/L** de $\ce{NH3}$.
2. **Tabela (mol/L):**

| | $\ce{N2}$ | $\ce{H2}$ | $\ce{NH3}$ |
|---|---|---|---|
| início | 1,0 | 3,0 | 0,5 |
| variação | –0,25 | –0,75 | +0,5 |
| equilíbrio | **0,75** | **2,25** | **1,0** |

3. **Estequiometria:** para 2 $\ce{NH3}$ gastam-se 1 $\ce{N2}$ e 3 $\ce{H2}$. Logo 0,5 exige 0,25 e 0,75.
4. **Constante:**

$$K_c = \frac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3} = \frac{1{,}0^2}{0{,}75 \times 2{,}25^3} = \frac{1}{0{,}75 \times 11{,}39} = 0{,}117$$`,
porque: { a: r`Não sai da tabela correta.`, b: r`Erro de duas casas decimais.`, c: r`**Correta.**`, d: r`É a quantidade formada, não a constante.`, e: r`Não sai da tabela correta.` },
guarde: r`Calcule a **variação** a partir do que mudou, e não do valor final. Coeficiente vira expoente.` });

Q("2025/1", 43, "5.1", "Pressão osmótica e complexação", "solucoes-e-propriedades-coligativas", {
enunciado: r`A uma solução de KI, é adicionado iodeto de mercúrio ($\ce{HgI2}$). A pressão osmótica da solução resultante irá:

Dado: **Π = *i*CRT**, em que Π é a pressão osmótica, *i* é o fator de van 't Hoff [*i* = α*n* + (1 – α)], α é o grau de dissociação, *n* é o número de íons formados por fórmula, *C* é a concentração molar e *R* é a constante dos gases.`,
alt: { a: "permanecer inalterada", b: "aumentar", c: "diminuir", d: "aumentar ou diminuir, dependendo da quantidade", e: "depender da temperatura" }, correta: "c",
curta: "HgI₂ captura iodeto e forma [HgI₄]²⁻: o número de partículas em solução cai.",
pede: r`Perceber que o sólido adicionado **reage** com a solução e contar as partículas antes e depois.`,
passos: r`1. **Reação:** $\ce{HgI2(s) + 2KI(aq) -> K2[HgI4](aq)}$. O $\ce{HgI2}$ é pouco solúvel em água, mas dissolve em excesso de iodeto.
2. **Antes:** 2 KI → 2 $\ce{K+}$ + 2 $\ce{I-}$ = **4 partículas**.
3. **Depois:** $\ce{2K+ + [HgI4]^{2-}}$ = **3 partículas**.
4. **Consequência:** menos partículas, menor *iC*, menor Π.
5. **Efeito colateral:** todas as propriedades coligativas diminuem. O ponto de congelamento, por exemplo, **sobe**. Na solução, $\ce{K2[HgI4]}$ é a base do reagente de Nessler.`,
porque: { a: r`Só se não houvesse reação.`, b: r`É o raciocínio apressado: "adicionei um sal, então aumentou".`, c: r`**Correta.**`, d: r`Enquanto houver $\ce{I-}$ livre, adicionar $\ce{HgI2}$ só reduz. O excesso fica no fundo, sem dissolver.`, e: r`A temperatura afeta o valor, não o sentido da mudança.` },
guarde: r`Complexação e associação **reduzem** o número de partículas. Dissociação **aumenta**. Conte antes de decidir.` });

Q("2026/2", 3, "5.1", "Potencial químico e temperatura", "energia-livre-e-potencial-quimico", {
enunciado: r`Qual é a razão física que explica o fato de o potencial químico de uma substância pura diminuir com o aumento da temperatura?`,
alt: { a: "Porque o aumento da temperatura implica em forças intermoleculares relativamente mais fracas, reduzindo a energia potencial por partícula e, consequentemente, reduzindo o potencial químico.", b: "Porque o aumento da temperatura desloca o equilíbrio para estados de menor energia, reduzindo o potencial químico.", c: "Porque o aumento de temperatura aumenta a entalpia do sistema e, de acordo com a definição de energia livre, diminui o potencial químico.", d: "Porque a entropia molar de uma substância pura é sempre positiva e a derivada do potencial químico com a temperatura a pressão constante é o negativo da entropia molar.", e: "Porque o aumento da temperatura aumenta a pressão de vapor e consequentemente a atividade da substância." }, correta: "d",
curta: "(∂μ/∂T)ₚ = –Sₘ, e a entropia molar é sempre positiva: μ só pode cair.",
pede: r`Lembrar que, para substância pura, $\mu = G_m$, e usar a equação fundamental.`,
passos: r`1. **Equação fundamental:** $d\mu = -S_m\,dT + V_m\,dp$.
2. **A pressão constante:** $\left(\dfrac{\partial \mu}{\partial T}\right)_p = -S_m$.
3. **Terceira lei:** $S_m > 0$ para qualquer substância acima de 0 K.
4. **Conclusão:** a inclinação de μ contra *T* é sempre **negativa**.
5. **O que isso explica:** como $S_{gás} \gg S_{líq} > S_{sól}$, a reta do gás cai mais depressa. Ela cruza a do líquido na ebulição, e a do líquido cruza a do sólido na fusão. Ganha a fase de menor μ.`,
porque: { a: r`Mistura energia potencial com energia livre. As forças entre moléculas não mudam com *T* dessa forma.`, b: r`Aquecer povoa estados de **maior** energia, não de menor.`, c: r`A entalpia aumenta, mas em $G = H - TS$ isso **aumentaria** μ. Quem vence é o termo $-TS$.`, d: r`**Correta.**`, e: r`Maior atividade daria maior μ, o oposto do observado.` },
guarde: r`Inclinação de μ contra *T*: $-S_m$. Inclinação de μ contra *p*: $+V_m$. Com essas duas você desenha qualquer diagrama de fases.` });

Q("2026/2", 17, "5.1", "Calor em expansão isobárica", "gases-e-primeira-lei", {
enunciado: r`Determine o calor, *q*, envolvido numa expansão reversível de 2 g de He(g), em que $C_{V,m} = \tfrac{3}{2}R$ e $C_{P,m} = \tfrac{5}{2}R$ são independentes da temperatura e $M_{He}$ = 4,00 g mol^–1^, sob pressão constante de 0,800 bar, de *V*~1~ = 20,0 dm^3^ a *V*~2~ = 40,0 dm^3^. *R* = 8,314 J K^–1^ mol^–1^.`,
alt: { a: "1600 J", b: "4000 J", c: "–1600 J", d: "2400 J", e: "0" }, correta: "b",
curta: "A pressão constante, q = nCpΔT = (5/2) pΔV = 2,5 × 1600 = 4000 J.",
pede: r`Achar *q* a **pressão constante**, ou seja, ΔH. Dá para resolver sem calcular temperatura.`,
passos: r`1. **Pressão constante:** $q_p = \Delta H = nC_{P,m}\Delta T$.
2. **Atalho do gás ideal:** $nR\Delta T = p\Delta V$. Logo $q_p = \tfrac{5}{2}\,p\Delta V$.
3. **pΔV em SI:** 0,800 × 10^5^ Pa × 0,0200 m^3^ = **1600 J**.
4. *q* = 2,5 × 1600 = **+4000 J**.
5. **Conferindo pelo caminho longo:** *n* = 0,500 mol; *T*~1~ = *pV*~1~/*nR* = 385 K; *T*~2~ = 770 K; *q* = 0,5 × 20,785 × 385 = 4000 J.
6. **Balanço da 1ª lei:** *w* = –1600 J e ΔU = +2400 J. Veja que os três números estão nas alternativas.`,
porque: { a: r`É o módulo do trabalho.`, b: r`**Correta.**`, c: r`É o trabalho, *w* = –*p*ΔV.`, d: r`É ΔU = *nC*~V~Δ*T*.`, e: r`Seria um processo adiabático.` },
guarde: r`Gás ideal a *p* constante: *w* = –*p*ΔV, $\Delta U = \frac{C_V}{R}p\Delta V$ e $q = \frac{C_P}{R}p\Delta V$. Lembre: 1 bar·dm^3^ = 100 J.` });

Q("2026/2", 32, "5.1", "Entalpia de formação a partir da combustão", "termoquimica", {
enunciado: r`Considere a combustão da glicina, $\ce{NH2CH2COOH}$, de acordo com a equação

$$\ce{NH2CH2COOH(s) + 9/4 O2(g) -> 2CO2(g) + 5/2 H2O(l) + 1/2 N2(g)}$$

com $\Delta_c H^\circ_{298}$ = –973,49 kJ mol^–1^, e os dados da tabela abaixo:

| Substância | $\Delta_f H^\circ_{298}$ (kJ mol^–1^) |
|---|---|
| $\ce{CO2(g)}$ | –393,509 |
| $\ce{H2O(l)}$ | –285,830 |

Determine a entalpia de formação $\Delta_f H^\circ_{298}$ para a glicina.`,
alt: { a: "–973,49 kJ mol^–1^", b: "–393,51 kJ mol^–1^", c: "–185,83 kJ mol^–1^", d: "–294,15 kJ mol^–1^", e: "–528,10 kJ mol^–1^" }, correta: "e",
curta: "Produtos somam –1501,59; subtraindo a combustão (–973,49), sobram –528,10 kJ/mol.",
pede: r`Usar Hess **ao contrário**: a entalpia da reação é dada, e a incógnita é a formação de um reagente.`,
passos: r`1. **Equação:** $\Delta_c H = \sum \Delta_f H(\text{prod}) - \sum \Delta_f H(\text{reag})$.
2. **Produtos:** 2 × (–393,509) + 2,5 × (–285,830) + 0 = –787,018 – 714,575 = **–1501,593**.
3. **Reagentes:** $\Delta_f H(\text{glicina})$ + 0. O $\ce{O2}$ e o $\ce{N2}$ valem zero.
4. **Isole:** $\Delta_f H(\text{glicina}) = -1501{,}593 - (-973{,}49)$ = **–528,10 kJ/mol**.`,
porque: { a: r`É a entalpia de combustão, não a de formação.`, b: r`É a formação de 1 mol de $\ce{CO2}$.`, c: r`Não resulta dos dados.`, d: r`Não resulta dos dados. Esquecer o ½ do coeficiente 5/2 da água, por exemplo, daria –385,19.`, e: r`**Correta.** O valor tabelado é –528,5 kJ/mol.` },
guarde: r`Combustão dada, formação pedida: $\Delta_f H = \sum \text{produtos} - \Delta_c H$.` });
/* ==================== 5.2 Quântica, estrutura atômica e molecular, espectroscopia ==================== */
Q("2021/1", 6, "5.2", "Orbitais ligantes e antiligantes", "orbitais-moleculares", {
enunciado: r`Qual das seguintes alternativas está **incorreta**:`,
alt: { a: "A densidade eletrônica em um orbital molecular é baixa na região entre os núcleos dos átomos ligados", b: "A energia do orbital molecular antiligante é maior do que aquela dos orbitais dos quais é formado", c: "Cada elétron em um orbital molecular ligante contribui para a estabilidade da molécula", d: "Um orbital molecular antiligante é formado quando os lóbulos dos orbitais atômicos que se sobrepõem apresentam sinais opostos", e: "Um orbital molecular não-ligante é um orbital que não combinou com outro orbital" }, correta: "a", oficial: "c",
curta: "No orbital ligante, a densidade se acumula entre os núcleos. É isso que mantém os átomos unidos.",
pede: r`Achar a frase errada sobre a teoria dos orbitais moleculares (TOM).`,
passos: r`1. **Combinação em fase** ($\psi_A + \psi_B$): as amplitudes se somam entre os núcleos. Resulta o orbital **ligante**, com densidade **alta** entre os átomos.
2. **Combinação fora de fase** ($\psi_A - \psi_B$): as amplitudes se cancelam e surge um **plano nodal** entre os núcleos. Resulta o orbital **antiligante**.
3. **Energia:** ligante abaixo dos orbitais atômicos, antiligante acima. Confirma (b).
4. **Elétrons no ligante** abaixam a energia total. Confirma (c).
5. **Teste (a):** a frase afirma, de modo geral, densidade **baixa** entre os núcleos. Isso só descreve o antiligante. Para "átomos ligados" é falso.`,
porque: { a: r`**Correta (é a frase falsa).** No orbital ligante ocorre o contrário.`, b: r`Verdadeira. E ele sobe um pouco mais do que o ligante desce.`, c: r`Verdadeira. Cada par em orbital ligante soma 1 à ordem de ligação. É a letra do gabarito oficial, mas a frase está certa em qualquer livro.`, d: r`Verdadeira. Sinais opostos significam interferência destrutiva.`, e: r`Verdadeira na versão simples: ele fica com a energia do orbital atômico original.` },
ressalva: r`O gabarito publicado traz (c), mas essa afirmação é verdadeira: elétron em orbital ligante estabiliza a molécula. A frase falsa é (a). O gabarito de 2021/1 tem outros casos parecidos, sinalizados nas questões correspondentes.`,
guarde: r`Em fase: **ligante**, densidade entre os núcleos. Fora de fase: **antiligante**, nó entre os núcleos.` });

Q("2021/1", 16, "5.2", "Ordem de ligação do N₂ e seus íons", "moleculas-diatomicas", {
enunciado: r`Com base na Teoria dos Orbitais Moleculares, a ordem correta de estabilidade para as espécies moleculares indicadas a seguir é:`,
alt: { a: r`$\ce{N2+ < N2 < N2- < N2^{2-}}$`, b: r`$\ce{N2^{2-} < N2- < N2 < N2+}$`, c: r`$\ce{N2^{2-} < N2- = N2+ < N2}$`, d: r`$\ce{N2 < N2+ = N2- < N2^{2-}}$`, e: r`$\ce{N2 = N2+ < N2- < N2^{2-}}$` }, correta: "c", oficial: "e",
curta: "Ordens de ligação: N₂²⁻ = 2; N₂⁻ e N₂⁺ = 2,5; N₂ = 3.",
pede: r`Calcular a **ordem de ligação** de quatro espécies e colocá-las da menos para a mais estável.`,
passos: r`1. **Preencha os orbitais de valência do $\ce{N2}$** (10 elétrons): $\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\pi_{2p}^4\,\sigma_{2p}^2$.
2. **Ordem de ligação** = (ligantes – antiligantes)/2 = (8 – 2)/2 = **3**.
3. **$\ce{N2+}$:** sai um elétron do $\sigma_{2p}$, que é ligante. (7 – 2)/2 = **2,5**.
4. **$\ce{N2-}$:** entra um elétron no $\pi^*_{2p}$. (8 – 3)/2 = **2,5**.
5. **$\ce{N2^{2-}}$:** entram dois no $\pi^*_{2p}$. (8 – 4)/2 = **2**. É igual ao $\ce{O2}$, com quem é isoeletrônico.
6. **Ordene:** $\ce{N2^{2-}}$ (2) < $\ce{N2-}$ = $\ce{N2+}$ (2,5) < $\ce{N2}$ (3).`,
porque: { a: r`Coloca o ânion 2– como o mais estável. É o de menor ordem de ligação.`, b: r`Coloca o cátion acima do $\ce{N2}$, mas tirar elétron ligante enfraquece a ligação.`, c: r`**Correta.**`, d: r`É a ordem exata de trás para frente.`, e: r`Letra do gabarito oficial. Iguala $\ce{N2}$ (3) a $\ce{N2+}$ (2,5) e põe o $\ce{N2^{2-}}$ como o mais estável. Não se sustenta.` },
ressalva: r`A letra (e) do gabarito publicado contradiz a ordem de ligação calculada pela própria TOM. Refinamento: com a mesma ordem 2,5, o $\ce{N2+}$ é um pouco mais estável que o $\ce{N2-}$, porque este tem elétrons em orbital antiligante.`,
guarde: r`No $\ce{N2}$, **qualquer** mudança no número de elétrons enfraquece a ligação: tirar perde ligante, pôr ganha antiligante.` });

Q("2021/1", 23, "5.2", "Números quânticos", "atomos-e-numeros-quanticos", {
enunciado: r`Um elétron apresenta os seguintes números quânticos *n* = 3 e *m* = 2. Em relação a essa afirmação, assinale a alternativa correta.`,
alt: { a: "deve ter número quântico de spin valor, +½", b: "deve ter número quântico de spin valor, –½", c: "deve ter *l* = 2, 3 ou 4", d: "deve ter *l* = 0, 1 ou 2", e: "deve ter *l* = 2" }, correta: "e",
curta: "m = 2 exige l ≥ 2, e n = 3 exige l ≤ 2. Só sobra l = 2.",
pede: r`Aplicar as regras dos números quânticos nos dois sentidos.`,
passos: r`1. **Regra do *l*:** vai de 0 até *n* – 1. Com *n* = 3: *l* = 0, 1 ou 2.
2. **Regra do *m*~l~:** vai de –*l* até +*l*. Para existir *m* = 2, é preciso *l* ≥ 2.
3. **Junte as duas:** *l* ≤ 2 e *l* ≥ 2. Logo *l* = **2**, um orbital 3d.
4. **Spin:** *m*~s~ é independente dos outros. Pode ser +½ ou –½.`,
porque: { a: r`Pode ser, mas não **deve**. O spin é livre.`, b: r`Mesmo motivo.`, c: r`*l* = 3 e 4 exigiriam *n* ≥ 4 e *n* ≥ 5.`, d: r`Com *l* = 0 ou 1 não existe *m* = 2.`, e: r`**Correta.**` },
guarde: r`*n* limita *l* por cima; *m* limita *l* por baixo: $|m_l| \le l \le n - 1$.` });

Q("2021/1", 31, "5.2", "Molécula de O₂", "moleculas-diatomicas", {
enunciado: r`Com base na Teoria dos Orbitais Moleculares, é correto dizer que:`,
alt: { a: r`A ordem de ligação na molécula diatômica $\ce{O2}$ é 2,5 e ela é paramagnética`, b: r`A ordem de ligação na molécula diatômica $\ce{O2}$ é 2,5 e ela é diamagnética`, c: r`A ordem de ligação na molécula diatômica $\ce{O2}$ é 1,5 e ela é paramagnética`, d: r`A ordem de ligação na molécula diatômica $\ce{O2}$ é 2 e ela é diamagnética`, e: r`A ordem de ligação na molécula diatômica $\ce{O2}$ é 2 e ela é paramagnética` }, correta: "e", oficial: "d",
curta: "Ordem 2 com dois elétrons desemparelhados nos π*: o O₂ é paramagnético. É o grande triunfo da TOM.",
pede: r`Preencher o diagrama do $\ce{O2}$, calcular a ordem e contar os elétrons desemparelhados.`,
passos: r`1. **Elétrons de valência:** 6 + 6 = 12.
2. **Preencha** (em $\ce{O2}$ e $\ce{F2}$ o $\sigma_{2p}$ fica abaixo do $\pi_{2p}$): $\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\sigma_{2p}^2\,\pi_{2p}^4\,\pi_{2p}^{*2}$.
3. **Ordem:** (8 – 4)/2 = **2**.
4. **Regra de Hund:** os dois últimos elétrons vão para **dois** orbitais $\pi^*$ de mesma energia, um em cada, com spins paralelos.
5. **Dois desemparelhados:** a molécula é **paramagnética**. Oxigênio líquido é mesmo atraído por um ímã.
6. **Compare com Lewis:** a estrutura O=O acerta a ordem 2, mas prevê tudo emparelhado, o que está errado.`,
porque: { a: r`2,5 é a ordem do $\ce{O2+}$.`, b: r`Erra a ordem e o magnetismo.`, c: r`1,5 é a ordem do $\ce{O2-}$ (superóxido).`, d: r`Letra do gabarito oficial. Acerta a ordem, erra o magnetismo.`, e: r`**Correta.**` },
ressalva: r`O gabarito publicado traz (d), "diamagnética". O paramagnetismo do $\ce{O2}$ é um fato experimental e o exemplo clássico da TOM em todos os livros da bibliografia. Em outra prova, marque **paramagnética**.`,
guarde: r`$\ce{O2+}$ 2,5 > $\ce{O2}$ 2 > $\ce{O2-}$ 1,5 > $\ce{O2^{2-}}$ 1. Tirar elétron do $\ce{O2}$ **fortalece** a ligação. Só o peróxido é diamagnético.` });

Q("2021/1", 41, "5.2", "Forma dos orbitais moleculares", "orbitais-moleculares", {
enunciado: r`De acordo com a Teoria dos Orbitais Moleculares, a forma e tamanho de um orbital molecular depende:`,
alt: { a: "Da forma e tamanho dos orbitais atômicos combinantes", b: "Do número de orbitais atômicos combinantes", c: "Da orientação dos orbitais atômicos combinantes", d: "Todas as alternativas mencionadas acima", e: "Nenhuma das alternativas mencionadas acima" }, correta: "d",
curta: "O orbital molecular é uma soma ponderada de orbitais atômicos: forma, número e orientação deles contam.",
pede: r`Pensar no método CLOA (combinação linear de orbitais atômicos).`,
passos: r`1. **CLOA:** $\psi_{OM} = c_1\phi_1 + c_2\phi_2 + \dots$ O resultado herda características de cada parcela.
2. **Forma e tamanho:** 1s + 1s dá um orbital pequeno e liso. 3s + 3s dá um grande e difuso.
3. **Número:** no benzeno, seis orbitais p formam orbitais espalhados por todo o anel. No eteno, só dois.
4. **Orientação:** p~z~ + p~z~ de frente dão σ; p~x~ + p~x~ de lado dão π.
5. Os três fatores influenciam: alternativa (d).`,
porque: { a: r`Verdadeira, mas incompleta.`, b: r`Verdadeira, mas incompleta.`, c: r`Verdadeira, mas incompleta.`, d: r`**Correta.**`, e: r`Falsa.` },
guarde: r`Orbitais atômicos se combinam bem quando têm **simetria** compatível, **energia** próxima e boa **sobreposição**.` });

Q("2021/1", 46, "5.2", "Ordem de ligação de C₂, F₂ e N₂", "moleculas-diatomicas", {
enunciado: r`Segundo a Teoria dos Orbitais Moleculares, as ordens de ligação em moléculas diatômicas homonucleares de C, F e N, respectivamente, são:`,
alt: { a: "1; 1; 3", b: "0; 1; 3", c: "2; 1; 3", d: "0; 2; 1", e: "0; 1; 2" }, correta: "c",
curta: "C₂ tem 8 elétrons de valência (ordem 2), F₂ tem 14 (ordem 1) e N₂ tem 10 (ordem 3).",
pede: r`Calcular três ordens de ligação. Atenção à ordem pedida: **C, F, N**.`,
passos: r`1. **$\ce{C2}$ (8 e^–^):** $\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\pi_{2p}^4$. Ordem (6 – 2)/2 = **2**. As duas ligações são π.
2. **$\ce{F2}$ (14 e^–^):** $\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\sigma_{2p}^2\,\pi_{2p}^4\,\pi_{2p}^{*4}$. Ordem (8 – 6)/2 = **1**.
3. **$\ce{N2}$ (10 e^–^):** $\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\pi_{2p}^4\,\sigma_{2p}^2$. Ordem (8 – 2)/2 = **3**.
4. **Atalho para o 2º período:** a ordem sobe de 1 em 1 de $\ce{B2}$ (1) a $\ce{C2}$ (2) e $\ce{N2}$ (3), e desce em $\ce{O2}$ (2), $\ce{F2}$ (1) e $\ce{Ne2}$ (0).`,
porque: { a: r`$\ce{C2}$ com ordem 1 seria o $\ce{B2}$.`, b: r`$\ce{C2}$ existe: foi observado em chamas e cometas.`, c: r`**Correta.**`, d: r`Nenhum valor confere.`, e: r`Erra $\ce{C2}$ e $\ce{N2}$.` },
guarde: r`Li 1, Be 0, B 1, C 2, N 3, O 2, F 1, Ne 0. Decore como uma montanha com o pico no N.` });

Q("2022/1", 1, "5.2", "Fundamentos da TOM", "orbitais-moleculares", {
enunciado: r`Todas as afirmações abaixo correspondem à Teoria dos Orbitais Moleculares, **exceto**:`,
alt: { a: "O número de orbitais moleculares formados é sempre igual ao número de orbitais atômicos que se combinam;", b: "O orbital molecular ligante sempre tem energia menor da dos orbitais atômicos que o forma.", c: "Os orbitais atômicos devem ter simetrias adequadas para se combinarem.", d: "O análogo dos orbitais antiligantes na Teoria de Ligação de Valência é o orbital dos pares não ligantes.", e: "A combinação de orbitais atômicos é favorecida quando eles têm energias semelhantes." }, correta: "d",
curta: "A teoria de ligação de valência não tem análogo para orbital antiligante. Par livre corresponde a orbital não ligante.",
pede: r`Reconhecer os postulados da TOM e a afirmação que não pertence a ela.`,
passos: r`1. **Conservação do número de orbitais:** *N* atômicos dão *N* moleculares. (a) verdadeira.
2. **Energia:** ligante abaixo, antiligante acima. (b) verdadeira.
3. **Simetria:** sem ela, a sobreposição líquida é zero. Um p~x~ não combina com um s ao longo de *z*. (c) verdadeira.
4. **Energia semelhante:** quanto mais próximas, maior a interação. No HF, o 1s do H combina com o 2p do F, e não com o 2s. (e) verdadeira.
5. **(d)** compara coisas diferentes. Os pares livres da ligação de valência (TLV) equivalem a orbitais **não ligantes**, com energia parecida à do átomo. O antiligante tem nó entre os núcleos e **não existe** na TLV.`,
porque: { a: r`Pertence à TOM.`, b: r`Pertence à TOM.`, c: r`Pertence à TOM.`, d: r`**É a resposta.** A analogia correta é par livre ↔ orbital **não ligante**.`, e: r`Pertence à TOM.` },
guarde: r`Essa questão se repetiu **igual** em 2024/1 (questão 6). Antiligante é exclusividade da TOM, e é por isso que ela explica o $\ce{O2}$ e os espectros eletrônicos.` });

Q("2022/1", 10, "5.2", "Energia de fótons", "origens-da-teoria-quantica", {
enunciado: r`Um fóton de 400 nm é absorvido por uma molécula de gás e então a molécula reemite dois fótons. Um fóton reemitido tem comprimento de onda de 500 nm. Assumindo que não há mudança na energia da molécula, o comprimento de onda do segundo fóton reemitido é:`,
alt: { a: "100 nm", b: "–100 nm", c: "2000 nm", d: "900 nm", e: "400 nm" }, correta: "c",
curta: "A energia se conserva, não o comprimento de onda: 1/400 = 1/500 + 1/λ, e λ = 2000 nm.",
pede: r`Conservar **energia** em fótons, com $E = hc/\lambda$.`,
passos: r`1. **Energia que entra = energia que sai:** $\dfrac{hc}{400} = \dfrac{hc}{500} + \dfrac{hc}{\lambda}$.
2. **Cancele *hc*:** $\dfrac{1}{\lambda} = \dfrac{1}{400} - \dfrac{1}{500} = \dfrac{5 - 4}{2000} = \dfrac{1}{2000}$.
3. λ = **2000 nm**, no infravermelho.
4. **Confira o sentido:** o fóton de 500 nm já levou 80% da energia. Sobrou pouco (20%), e pouca energia é λ grande.`,
porque: { a: r`É 500 – 400. Subtrair comprimentos de onda não faz sentido físico: um fóton de 100 nm teria **quatro vezes** a energia do que foi absorvido.`, b: r`λ negativo não existe.`, c: r`**Correta.**`, d: r`É 400 + 500, mesmo erro.`, e: r`Só esse fóton já teria toda a energia absorvida.` },
guarde: r`Energias somam; comprimentos de onda **não**. Somam-se os inversos: $1/\lambda_{abs} = \sum 1/\lambda_{emit}$.` });

Q("2022/1", 20, "5.2", "Ionização do alumínio", "atomos-e-numeros-quanticos", {
enunciado: r`Qual o número quântico momento angular orbital do elétron que é mais facilmente removido quando um átomo de alumínio é ionizado?`,
alt: { a: "3", b: "2", c: "1", d: "0", e: "½" }, correta: "c",
curta: "O elétron mais externo e menos preso do Al está no 3p, e p corresponde a l = 1.",
pede: r`Escrever a configuração do Al, achar o elétron que sai e traduzir em *l*.`,
passos: r`1. **Configuração (Z = 13):** [Ne] 3s^2^ 3p^1^.
2. **Quem sai primeiro?** O de maior energia: **3p**. Ele é mais blindado que o 3s, que penetra mais perto do núcleo.
3. **Traduza:** s → 0, **p → 1**, d → 2, f → 3.
4. *l* = **1**.
5. **Consequência conhecida:** a 1ª energia de ionização do Al (578 kJ/mol) é **menor** que a do Mg (738), apesar de ele ter mais prótons.`,
porque: { a: r`3 é o número quântico **principal** do elétron, não o de momento angular.`, b: r`Seria um elétron d. O Al não tem d de valência.`, c: r`**Correta.**`, d: r`Seria o 3s, que sai só na 2ª ionização.`, e: r`É o valor do número quântico de **spin**.` },
guarde: r`*l* é a letra: s 0, p 1, d 2, f 3. Leia bem o que a questão pede: *n*, *l*, *m*~l~ ou *m*~s~.` });

Q("2022/1", 34, "5.2", "Conjunto de orbitais", "atomos-e-numeros-quanticos", {
enunciado: r`Qual o conjunto de orbitais corresponde aos números quânticos *n* = 5 e *l* = 2:`,
alt: { a: "1s, 2s, 3s, 4s e 5s", b: "5p~x~, 5p~y~ e 3p~z~", c: "5s, 5p e 5d", d: "5d~xy~, 5d~xz~, 5d~yz~, 5d~z2~ e 5d~x2–y2~", e: "2p~x~, 2p~y~ e 2p~z~" }, correta: "d",
curta: "n = 5 dá o número, l = 2 dá a letra d: são os cinco orbitais 5d.",
pede: r`Traduzir números quânticos em nomes de orbitais.`,
passos: r`1. *n* = 5: quinta camada.
2. *l* = 2: subcamada **d**.
3. **Quantos orbitais?** 2*l* + 1 = **5** (*m*~l~ = –2, –1, 0, +1, +2).
4. São os cinco 5d: xy, xz, yz, z^2^ e x^2^–y^2^.
5. **Nós, para completar:** nós angulares = *l* = 2; nós radiais = *n* – *l* – 1 = 2; total = *n* – 1 = 4.`,
porque: { a: r`Têm *l* = 0 e *n* variado.`, b: r`Têm *l* = 1, e um deles nem é da camada 5.`, c: r`Misturam *l* = 0, 1 e 2. Só a parte 5d serve.`, d: r`**Correta.**`, e: r`Têm *n* = 2 e *l* = 1.` },
guarde: r`Orbitais por subcamada: 2*l* + 1. Por camada: *n*^2^. Elétrons por camada: 2*n*^2^.` });

Q("2024/1", 6, "5.2", "Fundamentos da TOM", "orbitais-moleculares", {
enunciado: r`Todas as afirmações abaixo correspondem à Teoria dos Orbitais Moleculares, **exceto**:`,
alt: { a: "o número de orbitais moleculares formados é sempre igual ao número de orbitais atômicos que se combinam", b: "o análogo dos orbitais antiligantes na Teoria de Ligação de Valência é o orbital dos pares não ligantes", c: "o orbital molecular ligante sempre tem energia menor da dos orbitais atômicos que o forma", d: "os orbitais atômicos devem ter simetrias adequadas para se combinarem", e: "a combinação de orbitais atômicos é favorecida quando eles têm energias semelhantes" }, correta: "b",
curta: "É a mesma questão de 2022/1: orbital antiligante não tem equivalente na ligação de valência.",
pede: r`Achar a afirmação que não pertence à TOM.`,
passos: r`1. **Confirme as quatro verdadeiras:** conservação do número de orbitais (a), ligante mais estável (c), simetria compatível (d) e energias próximas (e).
2. **Avalie (b):** na ligação de valência, elétrons ou estão em ligações localizadas ou são pares livres. Par livre equivale a orbital **não ligante**, que nem ajuda nem atrapalha a ligação.
3. **O antiligante é outra coisa:** tem nó entre os núcleos e, quando ocupado, **enfraquece** a ligação. A TLV não tem esse conceito.
4. **Efeito prático:** sem antiligantes, a TLV não explica por que o $\ce{He2}$ não existe nem por que o $\ce{O2}$ é paramagnético.`,
porque: { a: r`Pertence à TOM.`, b: r`**É a resposta.**`, c: r`Pertence à TOM.`, d: r`Pertence à TOM.`, e: r`Pertence à TOM.` },
guarde: r`Ligante ajuda, antiligante atrapalha, não ligante é neutro. Par livre é **não ligante**.` });

Q("2025/1", 30, "5.2", "Constante de Rydberg", "origens-da-teoria-quantica", {
enunciado: r`Considerando que a carga do elétron e do próton fossem reduzidas à metade, qual seria o novo valor da constante de Rydberg? Dado o valor da constante de Rydberg **R**:

$$R = \frac{m_e e^4}{8\epsilon_0^2 h^3 c}$$

em que *m*~e~ é a massa do elétron, *e* é a carga do elétron, ε~0~ é a permissividade do vácuo, *h* é a constante de Planck e *c* é a velocidade da luz.`,
alt: { a: r`$\dfrac{R}{2}$`, b: r`$\dfrac{R}{4}$`, c: r`$\dfrac{R}{8}$`, d: r`$\dfrac{R}{16}$`, e: r`$2R$` }, correta: "d",
curta: "A carga aparece à quarta potência: (1/2)⁴ = 1/16.",
pede: r`Ler a **potência** em que a carga aparece.`,
passos: r`1. *R* é proporcional a $e^4$. O resto não muda.
2. Troque *e* por *e*/2: $(e/2)^4 = e^4/16$.
3. *R*′ = ***R*/16**.
4. **De onde vem a 4ª potência?** A atração elétron–próton vale $q_e q_p = e \cdot e = e^2$, e a energia de Bohr depende do **quadrado** dessa atração.
5. **Efeito:** a energia de ionização do H cairia de 13,6 para 0,85 eV, e o raio de Bohr, que varia com $1/e^2$, quadruplicaria.`,
porque: { a: r`Trataria *R* como proporcional a *e*.`, b: r`Trataria como *e*^2^: esquece que a energia vai com o quadrado da atração.`, c: r`Trataria como *e*^3^.`, d: r`**Correta.**`, e: r`Reduzir a carga só pode diminuir a energia de ligação.` },
guarde: r`Em questão de proporcionalidade, leve só o expoente: metade de algo à quarta é 1/16.` });

Q("2025/1", 40, "5.2", "Espécie diatômica mais estável", "moleculas-diatomicas", {
enunciado: r`Com base na Teoria dos Orbitais Moleculares, qual espécie molecular abaixo é a mais estável?`,
alt: { a: r`$\ce{He2}$`, b: r`$\ce{He2+}$`, c: r`$\ce{Li2^{2-}}$`, d: r`$\ce{H2^{2-}}$`, e: r`$\ce{Be2}$` }, correta: "b",
curta: "Só o He₂⁺ tem ordem de ligação maior que zero: 0,5.",
pede: r`Calcular cinco ordens de ligação. Ganha a maior.`,
passos: r`1. **$\ce{He2}$ (4 e^–^):** $\sigma_{1s}^2\,\sigma_{1s}^{*2}$. Ordem 0.
2. **$\ce{He2+}$ (3 e^–^):** $\sigma_{1s}^2\,\sigma_{1s}^{*1}$. Ordem (2 – 1)/2 = **0,5**.
3. **$\ce{Li2^{2-}}$ (8 e^–^):** caroço cheio e $\sigma_{2s}^2\,\sigma_{2s}^{*2}$. Ordem 0.
4. **$\ce{H2^{2-}}$ (4 e^–^):** igual ao $\ce{He2}$. Ordem 0.
5. **$\ce{Be2}$ (8 e^–^):** igual ao $\ce{Li2^{2-}}$. Ordem 0.
6. Só (b) tem ligação líquida.`,
porque: { a: r`Ordem 0.`, b: r`**Correta.** O íon existe e foi detectado em descargas elétricas em hélio.`, c: r`Ordem 0.`, d: r`Ordem 0.`, e: r`Ordem 0 no modelo simples. Na prática há uma ligação muito fraca, de cerca de 10 kJ/mol.` },
guarde: r`Mesmo número de elétrons, mesmo preenchimento. Conte os elétrons e agrupe os isoeletrônicos.` });

Q("2025/1", 41, "5.2", "Espectro eletromagnético", "origens-da-teoria-quantica", {
enunciado: r`Qual das seguintes radiações eletromagnéticas apresenta maior frequência?`,
alt: { a: "Raios-X", b: "Raios ultravioleta", c: "Ondas de rádio", d: "Raios visíveis", e: "Raios infravermelhos" }, correta: "a",
curta: "Da menor para a maior frequência: rádio, micro-ondas, infravermelho, visível, ultravioleta, raios X, raios γ.",
pede: r`Saber a ordem das regiões do espectro.`,
passos: r`1. **Relações:** $c = \lambda\nu$ e $E = h\nu$. Maior frequência é maior energia e **menor** comprimento de onda.
2. **Ordem crescente de frequência:** rádio < micro-ondas < IV < visível < UV < **raios X** < γ.
3. Entre as opções, raios X.
4. **Ligue com a espectroscopia:** rádio, RMN; micro-ondas, rotação; IV, vibração; visível e UV, elétrons de valência; raios X, elétrons internos.`,
porque: { a: r`**Correta.** Cerca de 10^17^ a 10^19^ Hz.`, b: r`Cerca de 10^15^ a 10^16^ Hz.`, c: r`A menor de todas.`, d: r`Cerca de 4 a 8 × 10^14^ Hz.`, e: r`Abaixo do visível, como diz o prefixo "infra".` },
guarde: r`Infra = abaixo do vermelho. Ultra = acima do violeta. Energia e frequência andam juntas; λ anda ao contrário.` });

Q("2026/2", 11, "5.2", "Born–Oppenheimer", "orbitais-moleculares", {
enunciado: r`Qual é o papel da aproximação de Born–Oppenheimer na teoria do orbital molecular?`,
alt: { a: "Separar as contribuições eletrônicas e nucleares na função de onda total, permitindo o tratamento do movimento eletrônico em um campo fixo dos núcleos para uma dada geometria nuclear.", b: "Incluir a correlação entre movimentos eletrônicos e nucleares na construção dos orbitais moleculares.", c: "Impor a condição de que os orbitais moleculares sejam sempre solução exata da equação de Schrödinger para todo o sistema molecular.", d: "Desprezar as interações elétron-elétron frente às interações elétron-núcleo, permitindo que os orbitais moleculares possam ser construídos.", e: "Impedir o acoplamento com superfícies de energia potencial excitadas, permitindo a aplicação da teoria do orbital molecular ao estado eletrônico fundamental." }, correta: "a",
curta: "Núcleos são milhares de vezes mais pesados: trate-os como parados e resolva só os elétrons.",
pede: r`Saber **o que** a aproximação separa e **para que** serve.`,
passos: r`1. **Base física:** um próton pesa 1836 vezes mais que um elétron. Os elétrons se ajustam quase na hora a qualquer posição dos núcleos.
2. **Matemática:** $\Psi_{total} \approx \psi_{el}(r;R)\,\chi_{nuc}(R)$.
3. **Procedimento:** fixe a geometria *R*, resolva a parte eletrônica e obtenha *E*(*R*). Repita para outras geometrias.
4. **Resultado:** a **curva** (ou superfície) **de energia potencial**. O mínimo dá o comprimento de ligação, e a curvatura dá a frequência de vibração.
5. Sem isso, os próprios conceitos de geometria molecular e de orbital para uma geometria perderiam o sentido.`,
porque: { a: r`**Correta.**`, b: r`É o contrário: ela **despreza** esse acoplamento.`, c: r`É uma aproximação, não uma condição de exatidão.`, d: r`Isso seria o modelo de elétrons independentes, outra aproximação.`, e: r`Descreve uma consequência (aproximação adiabática), não o papel dela na construção dos orbitais.` },
guarde: r`Born–Oppenheimer separa **elétrons de núcleos**. Hartree–Fock trata **elétron com elétron** em média. Não confunda as duas.` });

Q("2026/2", 37, "5.2", "Transições no átomo de Bohr", "origens-da-teoria-quantica", {
enunciado: r`Qual das transições listadas abaixo, para um átomo de hidrogênio, de acordo com o modelo de Bohr, resulta em **emissão** com maior energia?`,
alt: { a: "*n* = 6 → *n* = 1", b: "*n* = 3 → *n* = 6", c: "*n* = 6 → *n* = 3", d: "*n* = 1 → *n* = 6", e: "*n* = 1 → *n* = 4" }, correta: "a",
curta: "Emissão é queda: só (a) e (c). Cair até n = 1 libera muito mais energia.",
pede: r`Filtrar as transições de emissão e comparar as energias.`,
passos: r`1. **Emissão:** o elétron vai de *n* maior para *n* menor. Restam (a) 6 → 1 e (c) 6 → 3. As outras são absorção.
2. **Níveis:** $E_n = -\dfrac{13{,}6}{n^2}$ eV. *E*~1~ = –13,6; *E*~3~ = –1,51; *E*~6~ = –0,38.
3. **6 → 1:** 13,6 – 0,38 = **13,2 eV** (94 nm, ultravioleta, série de Lyman).
4. **6 → 3:** 1,51 – 0,38 = 1,13 eV (1094 nm, infravermelho, série de Paschen).
5. Vence (a).`,
porque: { a: r`**Correta.**`, b: r`É absorção: o elétron sobe.`, c: r`É emissão, mas com energia doze vezes menor.`, d: r`Mesma energia da (a), porém é **absorção**. É a pegadinha.`, e: r`Também é absorção.` },
guarde: r`Os níveis se apertam para cima. Por isso o nível de **chegada** manda na energia: Lyman (*n* = 1) UV, Balmer (2) visível, Paschen (3) IV.` });

Q("2026/2", 43, "5.2", "Princípio da incerteza", "principios-da-mecanica-quantica", {
enunciado: r`Qual das afirmações abaixo melhor descreve o Princípio da Incerteza?`,
alt: { a: "É impossível saber quantos elétrons há em um átomo.", b: "É impossível determinar simultaneamente com precisão arbitrária a posição e o momento de um elétron.", c: "Matéria e energia são a mesma coisa.", d: "É impossível saber qualquer coisa com certeza.", e: "Só pode haver um único elétron em cada spin-orbital." }, correta: "b",
curta: "É o enunciado de Heisenberg: Δx·Δp ≥ ħ/2.",
pede: r`Reconhecer o princípio entre afirmações que pertencem a outras ideias.`,
passos: r`1. **Expressão:** $\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2}$.
2. **Leitura:** quanto melhor se conhece a posição, pior se conhece o momento, e vice-versa. Não é defeito do aparelho. É propriedade da natureza.
3. **Consequência para o átomo:** órbitas definidas, como as de Bohr, não podem existir. Fala-se em **orbitais** e probabilidade.
4. **Por que não notamos no dia a dia?** ħ é minúsculo (1,05 × 10^–34^ J s). Para uma bola, a incerteza é desprezível.`,
porque: { a: r`O número de elétrons se conhece exatamente.`, b: r`**Correta.**`, c: r`É a relação de Einstein, $E = mc^2$.`, d: r`Exagero. Vale só para pares de grandezas **conjugadas**.`, e: r`É o princípio de exclusão de **Pauli**.` },
guarde: r`Heisenberg: posição e momento. Pauli: dois elétrons, spins opostos. Hund: um em cada orbital degenerado antes de emparelhar.` });
/* ==================== 5.3 Cinética, soluções e líquidos, superfícies ==================== */
Q("2021/1", 19, "5.3", "Etapa determinante e ordem", "mecanismos-de-reacao", {
enunciado: r`Dada uma reação complexa: 2X + Y → Z, a qual ocorre em duas etapas:

$$\ce{X + Y ->[k_1] 2W}$$

$$\ce{X + 2W ->[k_2] Z}$$

Se *k*~1~ ≪ *k*~2~, a ordem da reação global será:`,
alt: { a: "1", b: "2", c: "3", d: "0", e: "1/2" }, correta: "b",
curta: "A primeira etapa é a lenta: v = k₁[X][Y], de segunda ordem global.",
pede: r`Identificar a **etapa determinante** e escrever a lei de velocidade dela.`,
passos: r`1. *k*~1~ ≪ *k*~2~: a **primeira** etapa é muito mais lenta.
2. A etapa lenta controla a velocidade global, como o trecho mais estreito de uma estrada.
3. Numa **etapa elementar**, os coeficientes viram expoentes: $v = k_1[\ce{X}][\ce{Y}]$.
4. **Ordem global:** 1 + 1 = **2**.
5. A segunda etapa, rápida, não aparece na lei. Repare que a ordem não é a soma dos coeficientes da equação global (2 + 1 = 3).`,
porque: { a: r`Exigiria uma etapa lenta com uma só molécula.`, b: r`**Correta.**`, c: r`É a soma dos coeficientes da equação global. Só valeria se ela fosse elementar.`, d: r`A velocidade depende das concentrações.`, e: r`Ordens fracionárias aparecem com pré-equilíbrio de dissociação ou reações em cadeia.` },
guarde: r`A ordem vem da **etapa lenta**, nunca da equação global. Coeficiente vira expoente só em etapa elementar.` });

Q("2021/1", 49, "5.3", "Teoria das colisões", "temperatura-e-energia-de-ativacao", {
enunciado: r`A teoria da colisão de reações químicas explica:`,
alt: { a: "velocidade das reações", b: "ordem das reações", c: "molecularidade das reações", d: "molecularidade e ordem das reações", e: "todos estes" }, correta: "a",
curta: "Ela calcula a velocidade a partir da frequência, da energia e da orientação das colisões.",
pede: r`Lembrar o que a teoria das colisões se propõe a prever.`,
passos: r`1. **Ideia central:** para reagir, as moléculas precisam colidir, com energia mínima *E*~a~ e orientação adequada.
2. **Expressão:** $k = P\,\sigma\,\bar v_{rel}\,N_A\,e^{-E_a/RT}$, com o fator estérico *P*, a seção de choque σ e a velocidade média relativa.
3. **Resultado:** ela prevê a **constante de velocidade** e explica o efeito da temperatura e da concentração.
4. **Ordem** é obtida **experimentalmente**. A teoria não a deduz para uma reação global.
5. **Molecularidade** é o número de espécies que colidem numa etapa elementar: é um dado de entrada da teoria, não uma previsão.`,
porque: { a: r`**Correta.**`, b: r`A ordem vem de experimento.`, c: r`Vem do mecanismo proposto.`, d: r`Pelas duas razões acima.`, e: r`Não explica as três.` },
guarde: r`**Ordem:** experimental, pode ser fração ou zero. **Molecularidade:** teórica, número inteiro (1, 2, raramente 3), só para etapa elementar.` });

Q("2022/1", 23, "5.3", "Energia de ativação", "temperatura-e-energia-de-ativacao", {
enunciado: r`Para uma determinada temperatura, a reação entre NO e $\ce{O2}$ para formar $\ce{NO2}$ é rápida, enquanto que entre CO e $\ce{O2}$ é lenta. Pode-se concluir que:`,
alt: { a: "NO é mais reativo do que CO", b: "CO é menor em tamanho do que NO", c: "NO é menor em tamanho do que CO", d: r`energia de ativação para a reação: $\ce{2NO + O2 -> 2NO2}$ é menor.`, e: r`energia de ativação para a reação: $\ce{2NO + O2 -> 2NO2}$ é alta.` }, correta: "d",
curta: "À mesma temperatura, a reação mais rápida é a que tem menor barreira.",
pede: r`Ligar velocidade a energia de ativação por Arrhenius.`,
passos: r`1. **Arrhenius:** $k = A\,e^{-E_a/RT}$. Com a mesma *T* e fatores *A* parecidos, quem decide é *E*~a~.
2. NO + $\ce{O2}$ é rápida: *E*~a~ **baixa**.
3. CO + $\ce{O2}$ é lenta: *E*~a~ **alta**.
4. **Por quê?** O NO é um radical: tem um elétron desemparelhado e reage sem precisar romper ligações fortes. O CO tem uma ligação tripla de 1072 kJ/mol.
5. **Não confunda com termodinâmica:** queimar CO libera **mais** energia (–283 kJ/mol) do que oxidar NO (–57 kJ/mol). Mesmo assim é mais lento.`,
porque: { a: r`É vaga. "Mais reativo" só repete a observação, sem a causa.`, b: r`O tamanho não explica a diferença.`, c: r`Idem.`, d: r`**Correta.**`, e: r`Energia de ativação alta daria reação lenta.` },
guarde: r`Velocidade é assunto da **barreira** (*E*~a~). Espontaneidade é assunto de **ΔG**. Uma não diz nada sobre a outra.` });

Q("2022/1", 45, "5.3", "Reações consecutivas", "mecanismos-de-reacao", {
enunciado: r`Para as reações de primeira ordem consecutivas:

$$\ce{A ->[k_1] B ->[k_2] C}$$

Em qual condição $[\ce{C}] = [\ce{A}]_0 \times (1 - e^{-k_1 t})$`,
alt: { a: "*k*~1~ < *k*~2~", b: "*k*~2~ < *k*~1~", c: "*k*~2~ ≪ *k*~1~", d: "*k*~2~ = *k*~1~", e: "*k*~1~ ≪ *k*~2~" }, correta: "e",
curta: "Se B é consumido na hora, C aparece no mesmo ritmo em que A some: k₁ é a etapa lenta.",
pede: r`Simplificar a solução exata das reações consecutivas no limite certo.`,
passos: r`1. **Solução exata:**

$$[\ce{C}] = [\ce{A}]_0\left(1 - \frac{k_2 e^{-k_1 t} - k_1 e^{-k_2 t}}{k_2 - k_1}\right)$$

2. **Teste *k*~1~ ≪ *k*~2~:** $e^{-k_2 t}$ vai a zero muito rápido e $k_2 - k_1 \approx k_2$.
3. Sobra $[\ce{C}] = [\ce{A}]_0(1 - e^{-k_1 t})$. É a expressão pedida.
4. **Sentido físico:** só aparece *k*~1~, então a **primeira** etapa controla. B é um intermediário que quase não se acumula: é a aproximação do **estado estacionário**.
5. **No limite oposto** (*k*~2~ ≪ *k*~1~), apareceria *k*~2~ no expoente.`,
porque: { a: r`Não basta ser menor. É preciso ser **muito** menor para desprezar os termos.`, b: r`Inverte as etapas.`, c: r`Daria $1 - e^{-k_2 t}$.`, d: r`Dá uma terceira expressão: $1 - (1 + kt)e^{-kt}$.`, e: r`**Correta.**` },
ressalva: r`No PDF original o expoente aparece como $e^{k_1 t}$, sem o sinal negativo. É erro de digitação: com expoente positivo, [C] seria negativa. O sinal foi corrigido aqui.`,
guarde: r`A constante que aparece na lei simplificada é a da **etapa lenta**. Intermediário muito reativo: estado estacionário.` });

Q("2022/1", 49, "5.3", "Adsorção de gases", "superficies-e-adsorcao", {
enunciado: r`A adsorção de gases na superfície sólida é geralmente exotérmica porque:`,
alt: { a: "ligações químicas são sempre formadas.", b: "o adsorvato diminui a energia superficial do adsorvente.", c: "aumenta a entropia.", d: "aumento de energia livre", e: "nenhuma das respostas anteriores" }, correta: "b",
curta: "Átomos da superfície têm ligações não satisfeitas. O gás adsorvido as compensa e a energia cai.",
pede: r`Explicar por que ΔH de adsorção é negativo.`,
passos: r`1. **Superfície tem energia extra:** os átomos de fora têm menos vizinhos que os de dentro.
2. **Quando o gás adsorve**, forma interações com esses átomos e reduz a energia superficial. Energia que cai é calor liberado.
3. **Argumento termodinâmico:** a adsorção é espontânea (ΔG < 0), mas prende o gás, com ΔS < 0. Então $\Delta H = \Delta G + T\Delta S$ **tem** de ser negativo.
4. **Consequência prática:** pela regra de Le Chatelier, aquecer **dessorve** o gás.`,
porque: { a: r`"Sempre" é falso. Na fisissorção só há forças de van der Waals.`, b: r`**Correta.**`, c: r`A entropia do gás **diminui**.`, d: r`Processo espontâneo tem **diminuição** de energia livre.`, e: r`A (b) responde.` },
guarde: r`Adsorção de gás: ΔG < 0, ΔS < 0, logo ΔH < 0. Exotérmica, e favorecida por **frio** e **pressão alta**.` });

Q("2024/1", 10, "5.3", "Teoria das colisões e temperatura", "temperatura-e-energia-de-ativacao", {
enunciado: r`De acordo com a teoria das colisões, a velocidade de reação aumenta com a temperatura devido ao:`,
alt: { a: "aumento no número de moléculas tendo energia suficiente para a reação", b: "aumento no número de colisões entre moléculas reagentes", c: "aumento na velocidade de reação das moléculas", d: "diminuição na energia de ativação de reação", e: "todas as respostas anteriores estão corretas" }, correta: "a", anulada: true,
curta: "O efeito dominante é a fração de moléculas acima de Ea, que cresce de forma exponencial.",
pede: r`Achar a **principal** causa do aumento de velocidade com a temperatura.`,
passos: r`1. **Dois efeitos reais** ao aquecer:
2. **Frequência de colisões** cresce com $\sqrt{T}$. De 298 para 308 K: $\sqrt{308/298}$ = 1,017, só **1,7%** a mais.
3. **Fração com energia suficiente**, $e^{-E_a/RT}$. Com *E*~a~ = 50 kJ/mol, de 298 para 308 K ela cresce **1,93 vez**, ou 93% a mais.
4. **Compare:** o segundo é mais de 50 vezes maior. É ele que explica a regra prática de "dobrar a cada 10 °C".
5. **A barreira *E*~a~ não muda** com a temperatura. Quem a diminui é o catalisador.`,
porque: { a: r`**Melhor resposta.** É o fator dominante.`, b: r`Acontece, mas é pequeno. Foi provavelmente o motivo da anulação: a frase é verdadeira.`, c: r`É circular: repete a pergunta.`, d: r`Falsa. *E*~a~ é praticamente constante.`, e: r`Falsa, porque (d) é falsa.` },
ressalva: r`A questão foi anulada. Tanto (a) quanto (b) descrevem efeitos reais, e o enunciado não pedia "principalmente". Se reaparecer, (a) é a resposta clássica.`,
guarde: r`Temperatura muda a **fração** de moléculas acima da barreira. Catalisador muda a **altura** da barreira.` });

Q("2024/1", 14, "5.3", "Entalpia a partir da cinética", "temperatura-e-energia-de-ativacao", {
enunciado: r`A velocidade de desaparecimento do reagente **A** na reação reversível A ⇌ B, em duas temperaturas, é dada como:

$$-\frac{d[\ce{A}]}{dt} = (2{,}0\times10^{-3}\ \text{s}^{-1})[\ce{A}] - (5{,}0\times10^{-4}\ \text{s}^{-1})[\ce{B}] \quad \text{para } T = 27{,}0\ ^\circ\text{C}$$

$$-\frac{d[\ce{A}]}{dt} = (8{,}0\times10^{-2}\ \text{s}^{-1})[\ce{A}] - (4{,}0\times10^{-3}\ \text{s}^{-1})[\ce{B}] \quad \text{para } T = 127{,}0\ ^\circ\text{C}$$

A entalpia de reação nessa faixa de temperatura é:`,
alt: { a: r`$-\dfrac{2{,}303\times8{,}314\times300\times400}{100}\times\log(50)$ J/mol`, b: r`$-\dfrac{2{,}303\times8{,}314\times300\times400}{100}\times\log(5)$ J/mol`, c: r`$\dfrac{2{,}303\times8{,}314\times300\times400}{100}\times\log(50)$ J/mol`, d: r`$\dfrac{2{,}303\times8{,}314\times300\times400}{100}\times\log(5)$ J/mol`, e: "Nenhuma das respostas anteriores" }, correta: "d",
curta: "K = k_direta/k_inversa vale 4 a 300 K e 20 a 400 K. Van 't Hoff dá ΔH = +16 kJ/mol.",
pede: r`Ligar cinética e equilíbrio ($K = k_1/k_{-1}$) e aplicar a equação de van 't Hoff.`,
passos: r`1. **Leia as constantes:** o termo de [A] é a reação direta (*k*~1~), o de [B] é a inversa (*k*~–1~).
2. **Equilíbrio a 300 K:** $K_1 = \dfrac{2{,}0\times10^{-3}}{5{,}0\times10^{-4}} = 4$.
3. **Equilíbrio a 400 K:** $K_2 = \dfrac{8{,}0\times10^{-2}}{4{,}0\times10^{-3}} = 20$.
4. **Van 't Hoff:** $\log\dfrac{K_2}{K_1} = \dfrac{\Delta H}{2{,}303R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right) = \dfrac{\Delta H}{2{,}303R}\cdot\dfrac{T_2 - T_1}{T_1T_2}$.
5. **Isole:** $\Delta H = \dfrac{2{,}303 \times 8{,}314 \times 300 \times 400}{100}\times\log 5$ = **+16,1 kJ/mol**.
6. **Confira o sinal:** *K* aumentou com a temperatura, então a reação é **endotérmica**, ΔH > 0.`,
porque: { a: r`Usa 50 e sinal negativo. Ambos errados.`, b: r`Valor certo, sinal errado: daria reação exotérmica.`, c: r`$\log(50)$ não sai dos dados: a razão $K_2/K_1$ é 20/4 = 5.`, d: r`**Correta**, com sinal positivo.`, e: r`Com (d) escrita corretamente, não se aplica.` },
ressalva: r`No PDF, as alternativas saíram com defeito: a (d) aparece com sinal negativo, "log log (5)" e a unidade cortada, o que a deixaria igual à (b). As temperaturas aparecem como "2700C" e "12700C", que são 27,0 e 127,0 °C. A (d) foi reescrita aqui na forma coerente com o gabarito oficial e com a conta.`,
guarde: r`$K = k_{direta}/k_{inversa}$ e $E_{a,dir} - E_{a,inv} = \Delta H$. *K* sobe com *T*: endotérmica.` });

Q("2025/1", 24, "5.3", "Fatores que afetam a velocidade", "velocidade-e-lei-de-velocidade", {
enunciado: r`A velocidade das reações químicas é independente da:`,
alt: { a: "molecularidade", b: "natureza dos reagentes", c: "concentração dos reagentes", d: "temperatura da reação", e: "energia de ativação" }, correta: "a",
curta: "Molecularidade é só a contagem de espécies numa etapa elementar. Os outros quatro entram na equação da velocidade.",
pede: r`Ver quais fatores aparecem na expressão da velocidade.`,
passos: r`1. **Junte as duas equações:** $v = A\,e^{-E_a/RT}\,[\ce{A}]^a[\ce{B}]^b$.
2. **Concentração:** está lá. **Temperatura:** está no expoente. **Energia de ativação:** também.
3. **Natureza dos reagentes:** define *A* e *E*~a~. Sódio reage com água na hora; ferro leva meses.
4. **Molecularidade:** descreve quantas espécies participam de uma etapa elementar. Não é uma variável que se ajusta nem mede rapidez: há reações unimoleculares rápidas e lentas.`,
porque: { a: r`**Correta.**`, b: r`Afeta, pelo valor de *E*~a~ e *A*.`, c: r`Afeta, exceto em ordem zero.`, d: r`Afeta de forma exponencial.`, e: r`Afeta de forma exponencial.` },
guarde: r`Fatores que mudam a velocidade: concentração, temperatura, catalisador, superfície de contato e natureza dos reagentes.` });

Q("2025/1", 35, "5.3", "Quimissorção", "superficies-e-adsorcao", {
enunciado: r`Qual das seguintes afirmações **não** representa uma característica da quimissorção?`,
alt: { a: "A adsorção é irreversível.", b: "A adsorção diminui com o aumento da temperatura.", c: "A adsorção é específica.", d: "A adsorção aumenta com o aumento da área superficial.", e: "A adsorção envolve a formação de ligações químicas." }, correta: "b",
curta: "Diminuir sempre com o aquecimento é marca da fisissorção. A quimissorção tem barreira e, no começo, aumenta com T.",
pede: r`Separar as características da adsorção **química** das da **física**.`,
passos: r`1. **Compare:**

| | Fisissorção | Quimissorção |
|---|---|---|
| força | van der Waals | ligação química |
| ΔH | –5 a –40 kJ/mol | –40 a –400 kJ/mol |
| especificidade | nenhuma | alta |
| camadas | várias | uma |
| reversível | sim | em geral não |
| barreira | quase nula | pode ser alta |
| efeito de *T* | **sempre diminui** | aumenta, depois diminui |

2. **Por que a quimissorção aumenta com *T* no começo?** Há uma energia de ativação a vencer. Aquecer ajuda a formar a ligação.
3. **Área superficial** aumenta os dois tipos.
4. A característica que não é da quimissorção é **(b)**.`,
porque: { a: r`É característica: a ligação é forte.`, b: r`**É a resposta.** Descreve a fisissorção.`, c: r`É característica: só certos pares gás–superfície reagem.`, d: r`Vale para as duas.`, e: r`É a definição.` },
ressalva: r`No **equilíbrio**, a quimissorção também é exotérmica e diminui a temperaturas altas. A questão se apoia no comportamento de livro: o gráfico passa por um máximo.`,
guarde: r`Física: fraca, várias camadas, reversível, prefere frio. Química: forte, **uma** camada (Langmuir), específica, precisa de ativação.` });

Q("2026/2", 8, "5.3", "Desvio da equação de Arrhenius", "temperatura-e-energia-de-ativacao", {
enunciado: r`Qual pode ser a explicação para a falha da equação de Arrhenius a baixas temperaturas?`,
alt: { a: "A baixas temperaturas, múltiplos caminhos reacionais com diferentes barreiras tornam-se relevantes, invalidando a exponencial simples com uma única energia de ativação.", b: "A baixas temperaturas, a constante pré-exponencial A torna-se fortemente dependente da temperatura devido a entropia do complexo ativado e a variação na frequência de colisões com a temperatura.", c: "A baixas temperaturas, mecanismos envolvendo tunelamento quântico através da barreira tornam-se importantes.", d: "A baixas temperaturas, a energia de ativação aumenta com a diminuição da temperatura.", e: "A baixas temperaturas, a viscosidade do meio aumenta e limita a difusão." }, correta: "c",
curta: "No frio quase nada passa por cima da barreira. Partículas leves, como H, passam através dela.",
pede: r`Saber o que acontece quando o termo $e^{-E_a/RT}$ fica desprezível.`,
passos: r`1. **Arrhenius prevê** que *k* tende a zero quando *T* tende a zero.
2. **Experimento:** em muitas reações, sobretudo transferência de H, *k* para de cair e chega a um **patamar**.
3. **Explicação:** o tunelamento tem probabilidade que quase não depende da temperatura. No frio, ele passa a ser o caminho principal.
4. **Fatores:** o tunelamento cai exponencialmente com a **largura** da barreira e com a raiz da **massa**. Por isso importa para e^–^, H e D, e quase nada para átomos pesados.
5. **Assinatura experimental:** gráfico de Arrhenius curvo e efeito isotópico $k_H/k_D$ muito acima de 7.`,
porque: { a: r`Caminhos paralelos aparecem mais em temperatura **alta**, quando barreiras maiores ficam acessíveis.`, b: r`A dependência de *A* com *T* é suave (potência de *T*) e não cria patamar no frio.`, c: r`**Correta.**`, d: r`É o contrário: a energia de ativação **aparente** diminui no frio.`, e: r`Pode ocorrer em líquidos e vidros, mas não é a explicação geral, que vale até em gases e sólidos.` },
guarde: r`Curva de Arrhenius que **achata** no frio: **tunelamento**. Procure H, D ou elétron na reação.` });

Q("2026/2", 27, "5.3", "Catálise enzimática e barreira", "catalise", {
enunciado: r`Uma enzima no corpo humano pode aumentar a velocidade de uma reação química em um milhão de vezes. Qual é o abaixamento da energia de ativação associado ao mecanismo catalisado pela enzima necessário para explicar este efeito? Considere a temperatura de 300 K e use *R* = 8,314 J K^–1^ mol^–1^.`,
alt: { a: "15 kJ mol^–1^", b: "34 kJ mol^–1^", c: "68 kJ mol^–1^", d: "4 kJ mol^–1^", e: "300 kJ mol^–1^" }, correta: "b",
curta: "ΔEa = RT ln(10⁶) = 2,494 × 13,8 ≈ 34 kJ/mol.",
pede: r`Comparar duas constantes de Arrhenius que só diferem na barreira.`,
passos: r`1. **Escreva a razão**, com o mesmo *A*: $\dfrac{k_{cat}}{k} = e^{(E_a - E_{a,cat})/RT} = e^{\Delta E_a/RT}$.
2. **Logaritmo:** $\Delta E_a = RT\ln(10^6)$.
3. *RT* = 8,314 × 300 = 2494 J/mol = 2,494 kJ/mol.
4. ln(10^6^) = 6 × 2,303 = 13,8.
5. Δ*E*~a~ = 2,494 × 13,8 = **34,5 kJ/mol**.
6. **Atalho:** a 300 K, cada fator de 10 na velocidade custa 5,74 kJ/mol. Seis fatores: 34,5.`,
porque: { a: r`Equivale a 2,494 × 6: esquece o 2,303 ao passar de log para ln.`, b: r`**Correta.**`, c: r`É o dobro: corresponderia a 10^12^ vezes.`, d: r`Daria só 5 vezes.`, e: r`É o valor da temperatura, e daria um fator absurdo.` },
guarde: r`Perto de 300 K: **5,7 kJ/mol por potência de 10**. Vale para velocidade (Δ*E*~a~) e para equilíbrio (ΔG°).` });
})();
