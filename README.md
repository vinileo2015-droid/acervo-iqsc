# Acervo IQSC

## ▶ [Abrir a plataforma](https://vinileo2015-droid.github.io/acervo-iqsc/)

Plataforma de estudo com questões de provas anteriores da Pós-Graduação em Química do IQSC/USP, separadas pelas áreas e pelos tópicos do edital. Cada questão tem resolução detalhada, e cada tópico tem um resumo.

Material de estudo independente, sem vínculo com a USP. As questões e os gabaritos são do IQSC/USP. As resoluções e os resumos não são oficiais.

Os resumos foram conferidos por busca dirigida (valores de tabela e afirmações principais) com livros abertos: Flowers, *Chemistry: Atoms First 2e*; McMurry, *Organic Chemistry*, 10ª ed.; Clark, *Biology 2e*; Harvey, *Analytical Chemistry 2.1*; LibreTexts, *Inorganic Chemistry*; e Jakubowski e Flatt, *Fundamentals of Biochemistry*. Todos têm licença Creative Commons, indicada na página de cada livro. O texto dos resumos é próprio. Os livros comerciais citados em "Onde aprofundar" são indicação de leitura e não foram consultados. As seções de leitura gratuita ficam em `dados/leituras.js`.

## Situação

| Área | Questões | Resumo |
|---|---|---|
| Química Analítica | 47 | completo (1.1 a 1.5) |
| Química Inorgânica | 39 | completo (2.1 a 2.5) |
| Química Orgânica | 47 | completo (3.1 a 3.4) |
| Bioquímica | 47 | completo (4.1 a 4.5) |
| Físico-Química | 55 | completo (5.1 a 5.3) |

Provas usadas: 2021/1 (A), 2022/1 (V), 2024/1 (A), 2025/1 e 2026/2.

## Gabarito oficial e questões anuladas

Quando a letra publicada pelo IQSC contradiz a química, o campo `oficial` guarda a letra publicada e `correta` guarda a resposta certa. A plataforma mostra as duas e explica a diferença. Questões anuladas têm `anulada: true`. Casos discutíveis seguem o gabarito oficial e trazem uma ressalva.

## Publicar no GitHub Pages

Em **Settings > Pages**, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`. Não há etapa de compilação.

## Acrescentar conteúdo

- `dados/areas.js`: áreas, tópicos e data da prova.
- `dados/*-questoes.js`: uma chamada `Q(...)` por questão, com enunciado, alternativas, resposta e resolução.
- `dados/*-resumo.js`: resumos em markdown simples. Fórmulas químicas em `$\ce{H2SO4}$`.
- `js/interativos.js`: partes interativas. No resumo, use uma linha `[[interativo:nome]]`.
- `img/<área>/`: figuras recortadas das provas (`2021-q04...`), esquemas (`r-`), mecanismos (`m-`), orbitais e mapas de potencial (`x-`) e capas (`h-`).

Os orbitais e os mapas de potencial eletrostático foram calculados com PySCF (B3LYP/6-31G\*; ânions com 6-31+G\*) e renderizados com PyVista.

Cada arquivo novo em `dados/` precisa de uma linha `<script>` no `index.html`, antes de `js/app.js`.

## Respostas salvas

Ficam no navegador de quem usa (localStorage). Em **Revisão** dá para guardar uma cópia e abri-la em outro aparelho.

## Componentes de terceiros

KaTeX e mhchem (licença MIT) e a fonte Atkinson Hyperlegible Next (SIL OFL 1.1), em `vendor/`.
