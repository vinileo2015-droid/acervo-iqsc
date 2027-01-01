# Acervo IQSC

Plataforma de estudo com questões de provas anteriores da Pós-Graduação em Química do IQSC/USP, separadas pelas áreas e pelos tópicos do edital. Cada questão tem resolução detalhada, e cada tópico tem um resumo.

Material de estudo independente, sem vínculo com a USP. As questões e os gabaritos são do IQSC/USP. As resoluções e os resumos não são oficiais.

## Situação

| Área | Questões | Resumo |
|---|---|---|
| Química Orgânica | 47 | completo (3.1 a 3.4) |
| Físico-Química, Analítica, Inorgânica, Bioquímica | em preparação | em preparação |

Provas usadas: 2021/1 (A), 2022/1 (V), 2024/1 (A), 2025/1 e 2026/2.

## Publicar no GitHub Pages

Em **Settings > Pages**, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`. Não há etapa de compilação.

## Acrescentar conteúdo

- `dados/areas.js`: áreas, tópicos e data da prova.
- `dados/*-questoes.js`: uma chamada `Q(...)` por questão, com enunciado, alternativas, resposta e resolução.
- `dados/*-resumo.js`: resumos em markdown simples. Fórmulas químicas em `$\ce{H2SO4}$`.
- `js/interativos.js`: partes interativas. No resumo, use uma linha `[[interativo:nome]]`.
- `img/`: figuras recortadas das provas (`2021-q04...`), esquemas (`r-`), mecanismos (`m-`), orbitais e mapas de potencial (`x-`) e capas (`h-`).

Os orbitais e os mapas de potencial eletrostático foram calculados com PySCF (B3LYP/6-31G\*; ânions com 6-31+G\*) e renderizados com PyVista.

Cada arquivo novo em `dados/` precisa de uma linha `<script>` no `index.html`, antes de `js/app.js`.

## Respostas salvas

Ficam no navegador de quem usa (localStorage). Em **Revisão** dá para guardar uma cópia e abri-la em outro aparelho.

## Componentes de terceiros

KaTeX e mhchem (licença MIT) e a fonte Atkinson Hyperlegible Next (SIL OFL 1.1), em `vendor/`.
