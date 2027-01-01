/* Estrutura da plataforma: áreas e tópicos do Anexo I dos editais 2/2026 e 1/2027 do IQSC/USP. */
window.ACERVO = {
  prova: { data: "2027-02-02T14:00:00-03:00", inscricao: "2027-01-10T23:59:00-03:00" },
  questoes: [],
  resumos: {},
  capas: {
    "1.1": { img: "img/analitica/h-11.webp", frase: "Por que um resultado muito repetido ainda pode estar errado, e como descobrir.", alt: "Distribuição normal em três dimensões com pontos de medidas espalhados em torno do pico", leg: "Distribuição normal em duas dimensões. As linhas marcam 1, 2 e 3 desvios padrão." },
    "1.2": { img: "img/analitica/h-12.webp", frase: "Concentração, diluição, padrões e a conta de toda titulação.", alt: "Balão volumétrico com solução azul até a marca e erlenmeyer com solução mais clara", leg: "O balão volumétrico contém um volume exato quando o menisco toca a marca." },
    "1.3": { img: "img/analitica/h-13.webp", frase: "pH, tampões, complexos e elétrons: o que sobra na solução a cada gota.", alt: "Bureta gotejando sobre um erlenmeyer com solução rosa", leg: "Viragem da fenolftaleína: rosa a partir de pH 8,2." },
    "1.4": { img: "img/analitica/h-14.webp", frase: "Do Kps à marcha analítica: o que precipita, em que ordem e com qual cor.", alt: "Cinco tubos de ensaio com precipitados branco, amarelo, marrom, preto e azul", leg: "Cores que ajudam a identificar: AgCl, PbCrO<sub>4</sub>, Fe(OH)<sub>3</sub>, CuS e azul da Prússia." },
    "1.5": { img: "img/analitica/h-15.webp", frase: "Potencial, corrente, luz e tempo: como cada instrumento vira concentração.", alt: "Cubeta com solução rosa atravessada por um feixe verde que sai mais fino", leg: "A solução absorve parte do feixe: entra P<sub>0</sub>, sai P. Solução rosa absorve verde." },
    "2.1": { img: "img/inorganica/h-21.webp", frase: "Configuração eletrônica, tendências periódicas, fórmulas e decaimento nuclear.", alt: "Tabela periódica em três dimensões com colunas de altura proporcional à primeira energia de ionização", leg: "Primeira energia de ionização na tabela periódica: sobe para a direita e para cima." },
    "2.2": { img: "img/inorganica/h-22.webp", frase: "Como os íons se empilham, quanto custa separá-los e o que torna um sólido condutor.", alt: "Cristal de cloreto de sódio com íons cloreto grandes e íons sódio menores alternados", leg: "NaCl: cada Na<sup>+</sup> (laranja) tem seis Cl<sup>–</sup> (verde) ao redor, e vice-versa." },
    "2.3": { img: "img/inorganica/h-23.webp", frase: "Da estrutura de Lewis ao grupo pontual: forma, polaridade e simetria.", alt: "Molécula de água com seus dois planos de espelho e o eixo de rotação", leg: "Água, grupo C<sub>2v</sub>: um eixo C<sub>2</sub> e dois planos de espelho." },
    "2.4": { img: "img/inorganica/h-24.webp", frase: "Prótons, pares de elétrons, duros e moles: quatro jeitos de olhar para a mesma reação.", alt: "Orbital vazio do trifluoreto de boro, com lóbulos grandes acima e abaixo do boro", leg: "LUMO do BF<sub>3</sub>, calculado (B3LYP/6-31G*): o orbital vazio do boro, que recebe o par da base de Lewis." },
    "2.5": { img: "img/inorganica/h-25.webp", frase: "Cor, magnetismo e reatividade dos metais de transição: o tópico mais cobrado da área.", alt: "Complexo octaédrico com seis aminas e o orbital d x2-y2 apontando para quatro delas", leg: "Num octaedro, o orbital d<sub>x²–y²</sub> aponta para os ligantes e sobe de energia." },
    "3.1": { img: "img/organica/h-31.webp", frase: "Hibridização, ressonância e aromaticidade: a base para prever onde estão os elétrons.", alt: "Orbital molecular π de menor energia do benzeno, com um lóbulo contínuo acima e outro abaixo do anel", leg: "Orbital π de menor energia do benzeno, calculado (B3LYP/6-31G*)." },
    "3.2": { img: "img/organica/h-32.webp", frase: "Como as moléculas giram, se dobram e se distinguem de suas imagens no espelho.", alt: "Dois enantiômeros do bromoclorofluorometano separados por um plano de espelho", leg: "Bromoclorofluorometano e sua imagem no espelho: não se sobrepõem." },
    "3.3": { img: "img/organica/h-33.webp", frase: "Uma função por seção: quem ataca, quem é atacado, qual produto sai e por quê.", alt: "Orbital antiligante sigma estrela do clorometano, com lóbulo atrás do carbono", leg: "LUMO do clorometano, calculado (B3LYP/6-31G*). O lóbulo à esquerda é a porta de entrada do nucleófilo na S<sub>N</sub>2." },
    "3.4": { img: "img/organica/h-34.webp", frase: "Acidez é estabilidade da base conjugada. Quase toda questão da banca se resolve com essa frase.", alt: "Mapa de potencial eletrostático do acetato, com a carga negativa dividida entre dois oxigênios", leg: "Potencial eletrostático do acetato, calculado (B3LYP/6-31+G*): a carga se divide entre dois oxigênios." },
    "4.1": { img: "img/bioquimica/h-41.webp", frase: "Vinte aminoácidos, uma ligação peptídica e a água, que empurra tudo para a forma certa.", alt: "Proteína pequena com quatro hélices alfa ligadas por voltas", leg: "Domínio C-terminal da proteína do capsídeo do HIV-1 (PDB 1A8O): só hélices α e voltas." },
    "4.2": { img: "img/bioquimica/h-42.webp", frase: "Enzima baixa a barreira, não muda o equilíbrio. O resto é Michaelis-Menten e inibidores.", alt: "Enzima conversora de angiotensina 2 em fitas, com o íon zinco do sítio ativo em destaque", leg: "Enzima conversora de angiotensina 2, ACE2 (PDB 7DDO). Em vermelho, o Zn<sup>2+</sup> do sítio ativo." },
    "4.3": { img: "img/bioquimica/h-43.webp", frase: "Nucleosídeo sem fosfato, nucleotídeo com fosfato: a banca pergunta isso quase todo ano.", alt: "Dupla hélice de DNA com as bases coloridas e a proteína repressora encaixada no sulco maior", leg: "Repressor lac encaixado no sulco maior do DNA (PDB 1LCD). Verde, A; vermelho, T; amarelo, G; azul, C." },
    "4.4": { img: "img/bioquimica/h-44.webp", frase: "Mesma glicose, ligação diferente: α vira reserva, β vira estrutura.", alt: "Modelo de esferas e bastões da beta-D-glicopiranose em cadeira", leg: "β-D-Glicopiranose. Em roxo, o carbono anomérico (C1). Todos os grupos volumosos ficam em posição equatorial." },
    "4.5": { img: "img/bioquimica/h-45.webp", frase: "Cabeça polar, cauda apolar: daí saem micelas, membranas e pontos de fusão.", alt: "Bicamada lipídica com cabeças polares para fora, caudas apolares para dentro e moléculas de colesterol", leg: "Bicamada lipídica (desenho esquemático). Em amarelo, colesterol entre as caudas." },
    "5.1": { img: "img/fisico/h-51.webp", frase: "Calor, entropia, energia livre e equilíbrio: o tópico mais cobrado da área.", alt: "Superfície tridimensional de pressão, volume e temperatura de um gás de van der Waals, com isotermas e a região de duas fases", leg: "Pressão, volume e temperatura de um fluido de van der Waals. Dentro da curva branca, líquido e vapor coexistem; no topo, o ponto crítico." },
    "5.2": { img: "img/fisico/h-52.webp", frase: "Do fóton ao diagrama de orbitais moleculares, e como a luz revela a molécula.", alt: "Orbital 3d z2, com dois lóbulos no eixo vertical e um anel no plano", leg: "Orbital 3d<sub>z²</sub> do hidrogênio, calculado. Vermelho e azul são fases opostas." },
    "5.3": { img: "img/fisico/h-53.webp", frase: "Quão rápido, por qual caminho e com qual barreira.", alt: "Superfície de energia potencial com dois vales ligados por um ponto de sela", leg: "Energia da reação H + H<sub>2</sub> (modelo LEPS). A linha branca é o caminho da reação; o ponto amarelo, o estado de transição." }
  },
  areas: [
    { id: 1, nome: "Química Analítica", topicos: {
      "1.1": "Erros e medidas em Química Analítica",
      "1.2": "Soluções e padronização de soluções",
      "1.3": "Equilíbrios em meio homogêneo: ácido-base, redox, complexos",
      "1.4": "Equilíbrios em meio heterogêneo: gravimetria, solubilidade, titulação de precipitação, separações",
      "1.5": "Métodos instrumentais: eletroquímicos, espectroscópicos, cromatográficos, térmicos" } },
    { id: 2, nome: "Química Inorgânica", topicos: {
      "2.1": "Química geral: tabela periódica, estados de oxidação, química nuclear",
      "2.2": "Substâncias iônicas: arranjos cristalinos, energia reticular, raio iônico",
      "2.3": "Ligação covalente: Lewis, grupos pontuais, VSEPR, hibridização, forças intermoleculares",
      "2.4": "Ácidos e bases: Brønsted-Lowry, Lewis, sistema de solventes, Pearson",
      "2.5": "Estrutura eletrônica, propriedades dos elementos e química de coordenação" } },
    { id: 3, nome: "Química Orgânica", topicos: {
      "3.1": "Ligações químicas em compostos orgânicos e hibridização",
      "3.2": "Análise conformacional e estereoquímica",
      "3.3": "Propriedades, reações e mecanismos das funções orgânicas",
      "3.4": "Ácidos e bases orgânicos" } },
    { id: 4, nome: "Bioquímica", topicos: {
      "4.1": "Proteínas: aminoácidos, ligação peptídica e níveis estruturais",
      "4.2": "Enzimas: propriedades, sítio ativo e cinética enzimática",
      "4.3": "Ácidos nucleicos: nucleotídeos, DNA e RNA",
      "4.4": "Carboidratos: classificação, derivação, séries D e L",
      "4.5": "Lipídeos: ácidos graxos e triacilgliceróis" } },
    { id: 5, nome: "Físico-Química", topicos: {
      "5.1": "Termodinâmica, equilíbrio químico, equilíbrio de fases e propriedades coligativas",
      "5.2": "Química quântica, estrutura atômica e molecular, espectroscopia molecular",
      "5.3": "Cinética química, dinâmica de soluções e líquidos" } }
  ]
};
/* Molde das questões: ACERVO.Q(área) devolve a função usada nos arquivos dados/*-questoes.js.
   Campos extras: oficial (letra do gabarito publicado, quando difere da resposta correta) e anulada (true). */
ACERVO.Q = area => (prova, n, topico, assunto, ancora, d) => ACERVO.questoes.push(Object.assign({ id: prova.replace("/", "-") + "-q" + String(n).padStart(2, "0"), area, prova, n, topico, assunto, ancora }, d));
