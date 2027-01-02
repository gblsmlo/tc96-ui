# Mapa de decisão das camadas

- **Status:** Draft
- **O que é cada camada e as regras dela:** [primitives](../foundations/primitives.md) (`PRIMITIVE-*`), [patterns](../foundations/patterns.md) (`PATTERN-*`) e [blocks](../foundations/blocks.md) (`BLOCK-*`). As três valem sobre este mapa. Categorias e exceções de block: [`docs/BLOCKS.md`](../BLOCKS.md).
- **Date:** 2026-11-22
- **Decidido pelo dono na conversa de 2026-11-22:** `elements` deixa de existir (Avatar, IconFrame e Text vão para `ui`); as páginas de auth são blocks (o app-shell também era, até o ADR 0019); blocks vivem em categorias (Application, Data, Charts, Solutions, AI & Agents, eCommerce, Marketing); blocks consomem patterns, nunca o inverso
- **Ainda em aberto:** ver [Decisões pendentes](#decisões-pendentes)

Este arquivo responde a uma pergunta: **onde vive um pedaço de UI novo?** Primeiro escolha a camada; se for block, escolha depois a categoria.

## Camadas

```text
pages  →  blocks  →  patterns  →  ui  →  utils          helpers: sem React; patterns e blocks podem importar
```

| Camada | Pacote | Alias no consumidor | Item do registry | Raiz do Storybook |
| --- | --- | --- | --- | --- |
| `core` | `@tc96/core` | `helpers` | nenhum | nenhum |
| `primitives` | `@tc96/primitives` | `ui` | `registry:ui` | `Primitives` |
| `patterns` | `@tc96/patterns` | `patterns` | `registry:block` (só transporte) | `Patterns` |
| `blocks` | `@tc96/blocks` | `blocks` | `registry:block` | `Blocks` |
| `locales` | `@tc96/locales` | nenhum; chega por `@tc96/ui/locales/<idioma>` | nenhum | nenhum |
| `pages` | no app do consumidor | nenhum | nenhum | nenhum |

## Barra lateral do Storybook

Decidido pelo dono em 2026-11-30. As raízes seguem a ordem do abstrato para o concreto, e cada uma só usa as anteriores.

```text
Introduction/            instalação, como usar, convenções
Foundations/             tokens: cor, tipografia, espaçamento, raio, sombra, movimento, grid
Primitives/              Button, Input, Box, Stack, Slot, Grid, Container
Patterns/
  Page/                  Main
  <outros patterns>/
Blocks/                  partes de página com conteúdo realista, para consulta
```

| Ordem | Raiz | Critério de entrada | Pode usar |
| --- | --- | --- | --- |
| 1 | `Introduction` | Texto: instalação, como usar, convenções | nada |
| 2 | `Foundations` | Tokens: cor, tipografia, espaçamento, raio, sombra, movimento, grid | nada |
| 3 | `Primitives` | Uma peça única, construída sobre a Base UI ou de layout, sem nenhum domínio do produto: `Button`, `Input`, `Box`, `Stack`, `Slot`, `Grid`, `Container` | Foundations |
| 4 | `Patterns` | Junta dois ou mais primitivos, é importado como componente (tem API e props) e serve a mais de um caso. O miolo da página fica no grupo `Patterns/Page` | Primitives |
| 5 | `Blocks` | Uma entidade para um uso, com conteúdo realista: a referência que se lê para montar a tela no app (`BLOCK-32`) | Primitives, Patterns |

### Regras que fecham a estrutura

- Cada raiz usa só as que vêm antes dela.
- O que serviria igual a outra entidade vai para `Patterns`; o que nomeia campos, textos ou ações de uma entidade vai para `Blocks` (`PATTERN-03`).
- A ordem da barra lateral fica só em `storySorts`, em `apps/storybook/.storybook/main.ts`; a documentação não a repete.

## Mapa mental

```mermaid
mindmap
  root((Onde vive?))
    ui
      Uma peça sem domínio
      COSS ou própria: Avatar, IconFrame, Text
      Varia por variant e size
      Nunca importa pattern ou block
    patterns
      Colocado por outro, em vários lugares
      Uma versão, API estável no baseline
      Varia por props
      Controlado, sem regra de negócio
      Importa ui e helpers
    blocks
      Uma entidade para um uso, com conteúdo real
      Um número por caso de uso: team-1, team-2
      Uma story que o app lê e monta com os patterns
      Usa patterns, ui e helpers
      Nunca importa outro block
      Categorias
        Application
        Auth
        Emails
        Settings
        Records
        Widgets
        Data
        AI & Agents
        Marketing
```

## Árvore de decisão

```mermaid
flowchart TD
  Q1{"Lê dados, rota, sessão ou permissão,<br/>ou aplica uma regra de negócio?"}
  Q1 -->|sim| TPL["app consumidor"]
  Q1 -->|não| Q2{"É uma peça única, sem propósito de produto?"}
  Q2 -->|sim| UI["ui"]
  Q2 -->|não| Q3{"Serviria igual a uma tela de outra entidade,<br/>ou cada app teria de escrever de novo?"}
  Q3 -->|sim| PAT["pattern"]
  Q3 -->|não, nomeia os campos, textos e ações de uma entidade| BLK["block"]
  Q3 -->|ainda não dá para saber| BLK
  BLK --> CAT{"Categoria: ver docs/BLOCKS.md"}
```

Regras de desempate, na ordem:

1. **Tamanho não decide.** `collection` e `wizard` são grandes e são patterns; um `login-1` é pequeno e é block.
2. **Prop ou variação?** Se a mudança troca a estrutura (duas colunas em vez de uma, imagem ao lado), ela é composta com as partes do pattern (`PATTERN-09`); se falta uma parte, ela entra no pattern. Um número novo de block segue `BLOCK-10`. Se troca conteúdo ou comportamento, é uma prop de pattern.
3. **Dois blocks precisam da mesma peça, ou cada app a escreveria de novo:** ela vira parte de um pattern (`PATTERN-04`). `BLOCK-19` vale só para o código dos blocks que ainda têm componente. A moldura do app, como `app-shell` e `navbar`, é sempre pattern (`BLOCK-02`).
4. **Uma peça sem domínio** (moldura de ícone, texto, avatar) é `ui`, não pattern.
5. **Na dúvida entre pattern e block, fica na story do block** (`PATTERN-05`).
6. **Uma correção vai na camada dona do problema, e só nela** (`PATTERN-06`).

## Matriz de decisão

| Critério | `ui` | pattern | block | page |
| --- | --- | --- | --- | --- |
| Pergunta que responde | "como é esta peça?" | "como funciona este pedaço de produto?" | "como mostro esta entidade, para este uso?" | "quais blocks esta tela junta, e com quais dados?" |
| Quem decide onde aparece | quem o usa | quem o usa | o app que monta a tela | a rota |
| Instâncias | muitas por tela | uma ou mais, em várias telas | uma por rota ou por seção | uma |
| Como varia | `variant`, `size` | props, slots, compound | um número por caso de uso (`BLOCK-10`) | não varia |
| Como chega ao app | dependência, `@tc96/ui` (`PRIMITIVE-06`) | dependência, `@tc96/ui` (`PATTERN-07`) | story que se lê; a tela é montada no app (`BLOCK-32`). Os que ainda têm componente: [`docs/BLOCKS.md`](../BLOCKS.md#published-categories) | é do app |
| Como uma correção chega ao app | atualizando o pacote | atualizando o pacote | só mudando a tela do app | é do app |
| Contrato público | props do componente | `index.ts` no `public-api-exports.json` | nenhum; num block que ainda tem componente, `block:<nome>` no `public-api-exports.json` | nenhum |
| Pode importar | `utils`, `core`, outro `ui` | `ui`, `helpers`, outro pattern por caminho | `ui`, `helpers`, patterns | tudo |
| Nunca importa | pattern, block | block | outro block | outra page, `AppShell` |
| Regra de negócio | nenhuma | nenhuma | nenhuma: recebe o valor pronto (`BLOCK-28`) | do app |
| Estado | só de interação | só de interação | na story, o que o app guardaria, com dados de exemplo | os dados da tela e o que está aberto |
| Textos (padrão em inglês; o consumidor troca cada um) | do consumidor | do consumidor ou `labels` | em `packages/locales`, lidos pela story e pelo app | do app |
| Testes | `play` no Storybook | `play` mais `bun test` em `core.ts` e `lib/` | nenhum (`BLOCK-20`); o axe roda em cada story | testes do app, com axe |
| Nome no registry | nome do COSS | domínio (`record-dialog`) | `BLOCK-05` a `BLOCK-09` (`login-1`) | — |
| Exemplo | `Button`, `IconFrame` | `collection`, `wizard`, `settings`, `app-shell` | `tasks-1`, `login-1` | `PageTasks` |

## Categorias de block

Caminho da story: `apps/storybook/src/blocks/<categoria>/<grupo>/`; o de um block que ainda tem componente: `packages/blocks/src/<categoria>/<grupo>/<block>/` (`BLOCK-24`), onde o grupo é o nome do block sem o número (`BLOCK-05`). A sidebar repete: `Blocks/<Categoria>/<Grupo>`, uma página por grupo, com uma story por block (`BLOCK-20`); os grupos `<assunto>-dashboard` e `<assunto>-summary` mostram só o assunto, e os de um registro ficam em `Record Group`, `Record Preview`, `Record Dialog` ou `Record Single` (`BLOCK-05`). O nome no registry não leva a categoria e é único (`BLOCK-06`).

As categorias, e como escolher uma, estão em [`docs/BLOCKS.md`](../BLOCKS.md#categories). Os blocks de cada uma, que ainda têm componente, com título e descrição, estão em `packages/registry/src/catalog.ts`.

O restante desta seção descreve os blocks de Data que ainda têm componente. Um block novo é só a story, que monta `Collection` com a definição e as partes no próprio arquivo e nos dados de exemplo.

**Um domínio de dados é uma definição, não um block montado à mão** ([ADR 0013](../../.specs/adr/0013-data-domain-as-collection-view-definition.md)). A pergunta de D1, "variação estrutural ou configuração por props?", tem aqui a segunda resposta: o domínio configura o pattern `collection` (`packages/patterns/src/collection`; era `collection-view` até o [ADR 0014](../../.specs/adr/0014-collection-as-single-source.md), 2026-12-12) e não monta toolbar, colunas, ações de seleção nem view settings. Em `packages/blocks/src/data/<domínio>/` moram:

- `<domínio>-<n>/`: um block por tipo de registro, com os arquivos abaixo; o que os blocks do domínio dividem fica no `shared/` dele.
- `<domínio>-<n>-definition.ts`: a definição, sem React, feita com `defineCollection` (ids, tamanhos, filtros, ordenações, ações, rótulos e textos); exporta `<domínio><N>Definition`.
- `<domínio>-<n>-parts.tsx`: o mapa de partes, feito com `defineCollectionParts` e indexado pelos mesmos ids (células, renderizadores, ícones e encaixes); exporta `<domínio><N>Parts`.
- `<domínio>-<n>.tsx`: o componente público fino, que monta `Collection` com os dois.

Os nomes de arquivo e de extensão foram decididos em `.specs/collection/design.md`. O consumidor importa de `@tc96/blocks/data/<domínio>/<domínio>-<n>`. O consumidor muda um domínio instalado com `extendCollection(<domínio><N>Definition, { change, remove, add })` e passa o resultado na prop `definition` do componente. As pastas `shared/table`, `shared/grid`, a moldura e a toolbar antiga de `shared/collection` saíram: nenhum domínio as usa.

## Blocks consomem patterns, nunca o inverso

Esta seção responde pela literatura e pelo mercado, não pelo projeto. O projeto aparece só no fim, como aplicação.

### O que a literatura e o mercado dizem

| Fonte | Camadas, de baixo para cima | Direção | Equivalente a block | Equivalente a pattern |
| --- | --- | --- | --- | --- |
| Atomic Design (Brad Frost, 2016) | atoms → molecules → organisms → templates → pages | cada estágio é feito do anterior | organisms de seção (header, sidebar) e templates (layout da página) | molecules e organisms reutilizáveis |
| Design System Ecosystem e Recipes (Brad Frost) | core (tokens, componentes) → recipes → smart components → produto | recipes são composições de componentes do core, com escopo de produto ou marca, e vivem fora do core | recipe: compõe o core, é específica e pode "graduar" para o core | componente do core |
| Design System Tiers (Nathan Curtis, EightShapes) | tier core → tiers de produto | o produto adota o core; o core tem a qualidade mais alta e um grupo dono | tier de produto | tier core |
| shadcn/ui | components (`registry:ui`) → blocks (`registry:block`) | o block declara os componentes em `registryDependencies` | block | component |
| COSS | primitives → particles → atoms | particles juntam primitives; atoms acrescentam integrações externas sobre particles | particle ou atom | primitive ou particle |
| Stable Dependencies Principle (Robert C. Martin) | do mais volátil para o mais estável | dependa na direção da estabilidade; o que muda muito fica em cima e depende do que muda pouco | volátil: muda com o caso de uso | estável: API pública |
| Acyclic Dependencies Principle (Robert C. Martin) | — | o grafo de dependências entre componentes publicados não pode ter ciclo | — | — |

### Conclusão

**Sim: block consome pattern, e o inverso é um erro em todas as fontes.** Em todos os modelos, o nível composto e específico é feito do nível genérico e reutilizável. O block é uma composição com escopo de produto, que muda com o caso de uso, ou seja, volátil. O pattern é reutilizável e tem API, ou seja, estável. Um pattern que importasse um block violaria o SDP (dependeria de algo menos estável) e, como blocks já importam patterns, também o ADP (criaria um ciclo).

### Ressalvas da literatura

As fontes confirmam a direção, mas não confirmam tudo o que está implícito nela:

1. **Na literatura, "pattern" não fica necessariamente abaixo de block.** No GOV.UK e no Home Office, pattern é uma orientação para resolver um problema, às vezes de página inteira ("page patterns"). Nesse vocabulário, um fluxo de login seria um pattern. A regra vale pela **composição**, não pelo nome: o que é mais composto depende do que é menos composto. O tc96 usa "pattern" no sentido de componente composto e reutilizável (organism, particle), e isso precisa estar escrito, porque quem vem do GOV.UK lê diferente.
2. **A direção do import não é a direção do processo.** Frost diz que os estágios do Atomic Design não são uma sequência linear: desenha-se a página e extraem-se os organisms. Um block pode nascer antes do pattern que um dia vai consumir.
3. **A literatura prevê promoção para baixo.** Uma recipe bem-sucedida "gradua" para o core. Então a regra completa tem duas partes: o block importa o pattern, e o block reaproveitado vira pattern. Nenhuma fonte prevê o caminho contrário, de pattern para block.
4. **No SDP, a estabilidade se mede por quem depende, não pelo nome da camada.** Um pattern que ninguém usa é instável na prática. Um pedaço de block de que muitos blocks precisam já se comporta como estável e deve descer para pattern.
5. **O vocabulário varia entre fontes; a direção, não.** O COSS chama de "atoms" a camada de cima, o contrário do Atomic Design. Não vale importar o nome de uma camada de outra fonte sem conferir a posição dela.
6. **A literatura tem uma camada acima das composições:** os smart components de Frost e os atoms do COSS, que acrescentam lógica e integração com serviços. Um provider de autenticação ficaria aí. O tc96 não entrega essa camada: ela fica no consumidor, e por isso os blocks de auth são só controlados.

### Como o tc96 aplica

O `bun run lint` (zonas de `bunfig.toml`) impede que `patterns` importe `blocks`. O `bun run blocks:check` confere o que um block importa (`BLOCK-03`, `BLOCK-19`). Apontamentos para a regra valer na prática:

1. **"Pode consumir" não é "deve consumir".** Um block pode usar só `ui`; os blocks de auth vão usar `form`, `field`, `otp-field` e `card`, sem nenhum pattern.
2. **Import por arquivo, não pelo barrel** (ADR 0005 D3). Pelo barrel, o item levaria todos os patterns.
3. **Lacuna: os blocks entram no interior dos patterns.** Os editores de fluxo importam `flow/canvas/composition/flow-canvas/flow-canvas`, `flow/canvas/core` e outros caminhos internos (`packages/ui/src/blocks/AGENTS.md`, Dependents). Renomear um arquivo interno de um pattern quebra o block. Proposta: um block só importa o `index.ts` do pattern, o `core.ts` ou `composition/<nome>/index.ts`, e a revisão passa a recusar os demais caminhos.
4. **A atualização de um pattern checa os blocks instalados.** Ao instalar ou atualizar um pattern, a checagem de compatibilidade do CLI compila também os arquivos `.ts` e `.tsx` da pasta de blocks do consumidor (`packages/registry/src/check-compatibility.ts`, `dependents`) e relata só os erros que a atualização causa: o que o block já tinha de errado antes não aparece. Quando o consumidor atualiza `flow-canvas`, o `flow-2` que ele já tem é compilado junto.
5. **Um pattern não sabe que blocks existem:** nenhum slot, default ou label pensado para um block específico. Se um pattern precisa de algo que só um block tem, isso desce para o pattern ou para `ui`.
6. **O block é controlado** (`BLOCK-12`). No auth, isso quer dizer `onSubmit(values)`, `pending`, `error` e `renderLink`, sem provider de autenticação dentro do block.

## Decisões pendentes

| # | Decisão | Recomendação | Alternativa |
| --- | --- | --- | --- |
| 2 | Página de Marketing feita de seções | a página copia as seções que usa (block não importa block) | permitir que um block de página importe blocks de seção da mesma categoria |
| 4 | A navegação de período do calendário (hoje, anterior, próximo, título e a troca entre dia, semana e mês) está escrita no `Calendar1`, na story dele e em um app, contra `PATTERN-04` | levar para o pattern do calendário, como partes | deixar em cada tela |
| 3 | Lacuna 3: blocks importando o interior dos patterns | a revisão aceita só `index.ts`, `core.ts` e `composition/<nome>/index.ts` | ficar como está |

Já decidido: os editores de fluxo são blocks; em 2026-11-24 o dono os moveu de `ai-agents/flow/` para `application/flow/` (`flow-1..4`), como no ReUI. Já feito na remoção de `elements`: os patterns dimensionam o Avatar do COSS por `--avatar-size`. Já feito no refactor do CLI: o alias é `blocks`, e quem ainda usa `aliases.templates`, o caminho `templates` do tsconfig ou `elements` recebe um aviso e continua funcionando.

## Fontes

- Brad Frost, *Atomic Design*, cap. 2: <https://atomicdesign.bradfrost.com/chapter-2/>
- Brad Frost, *The Design System Ecosystem*: <https://bradfrost.com/blog/post/the-design-system-ecosystem/>
- Brad Frost, *The Art of Design System Recipes*: <https://bradfrost.com/blog/post/the-art-of-design-system-recipes/>
- Brad Frost, *Design system components, recipes, and snowflakes*: <https://bradfrost.com/blog/post/design-system-components-recipes-and-snowflakes/>
- Nathan Curtis, *Design System Tiers*: <https://medium.com/eightshapes-llc/design-system-tiers-2c827b67eae1>
- shadcn/ui, `registry-item.json` e Blocks: <https://ui.shadcn.com/docs/registry/registry-item-json>, <https://ui.shadcn.com/docs/blocks>
- COSS, docs e particles: <https://coss.com/ui/docs>, <https://coss.com/ui/particles>
- Home Office Design System, Patterns: <https://design.homeoffice.gov.uk/design-system/patterns>
- GOV.UK, componentes e patterns: <https://designnotes.blog.gov.uk/2018/11/05/how-we-document-components-and-patterns-in-the-gov-uk-design-system/>
- Robert C. Martin, Stable Dependencies Principle: <https://khalilstemmler.com/wiki/stable-dependency-principle/>; Acyclic Dependencies Principle: <https://condor.depaul.edu/mwright1/se450/lectures/class-07-004.html>
