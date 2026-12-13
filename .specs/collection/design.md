# Design: Collection como fonte única da montagem de uma coleção (`collection`)

- **Status:** Accepted (dono, na conversa de 2026-12-11, ao pedir o início do refactor)
- **Date:** 2026-12-11
- **Origin:** conversa com o dono em 2026-12-11. Ele pediu que `collection` seja a fonte única da montagem de uma coleção de registros, que `collection-view` saia, que os layouts continuem fora de `collection`, que este documento resolva a paginação e que `CollectionDefinition`, `CollectionAction` e `CollectionLayout` sejam centralizados e mantidos.
- **Convenção:** uma decisão do dono leva a marca "decisão do dono, 2026-12-11". O resto é a proposta final do arquiteto, que espera a aprovação do dono antes de qualquer código. Os nomes de código ficam em inglês.

## 1. Resumo

Hoje a montagem de uma coleção está dividida em dois patterns. `collection` guarda só o layout e o agrupamento escolhidos, monta a moldura e escolhe qual layout desenhar. `collection-view` importa essas peças pelo caminho dos arquivos e, por cima delas, decide o estado da tela, a paginação, a seleção e a ordem de erro e carregamento. Dois lugares decidem a mesma tela.

Decidido pelo dono em 2026-12-11:

- `collection-view` sai, e tudo o que ele decide desce para `collection`;
- o componente que o consumidor monta se chama `Collection`;
- os seis layouts continuam patterns próprios, usáveis sem `Collection` (por exemplo, o `Calendar` sozinho);
- `CollectionDefinition`, `CollectionAction` e `CollectionLayout` são centralizados e mantidos: cada nome passa a ter um só significado, no pattern `collection`.

Este documento fixa como isso fica: os nomes (seção 4), a superfície pública (seção 5), o que sai de `collection` para os layouts (seção 6), a paginação (seção 7) e a ordem da migração (seção 9).

## 2. Objetivos e não objetivos

Objetivos:

- Um só lugar decide como uma coleção de registros é montada: `Collection`.
- Um nome, um conceito: a definição, a ação e o layout de uma coleção têm um tipo cada.
- Um layout usado sozinho não importa nem instala `collection`.
- `CollectionPagination` funciona igual dentro e fora de `Collection`.
- Os 13 domínios de `blocks/data` continuam definições sem React, agora sobre `collection` (o ADR 0013 é substituído nos pontos D1 e D6, seção 10).

Não objetivos:

- Mudar a forma da definição, do mapa de partes, do estado ou da tabela de gestos de `.specs/collection-view/design.md` (Accepted). Eles mudam de casa e de nome, não de forma.
- Mudar o que um usuário vê em qualquer tela.
- Rolagem infinita (`useEndReached`): fica como está.

## 3. Fatos de hoje

| Fato | Fonte |
| --- | --- |
| `collection` guarda só `{ layout, groupBy }` e não busca, ordena nem persiste | `packages/ui/src/patterns/collection/AGENTS.md`, seção Overview |
| `collection-view` importa sete arquivos de `collection` pelo caminho: o frame, o outlet, `collection-action`, `selection-actions`, `use-latest-callback`, o provider e os tipos | `packages/ui/src/patterns/collection-view/AGENTS.md`, seção Dependents |
| `collection-view` tem 6.163 linhas fora dos testes; só o compound tem 924 | `wc -l` em `packages/ui/src/patterns/collection-view` (2026-12-11) |
| Regras que só existem em `collection-view`: o estado da tela (layout, agrupamento, página, tamanho de página, seleção, ordenação, filtro, visão), o agrupamento de reserva do kanban, a ordem erro → esqueleto → recarregando → vazio, a paginação escondida no kanban e a barra de seleção sobre lista, galeria, kanban e calendário | `packages/ui/src/patterns/collection-view/AGENTS.md`, seção Invariants |
| Os 13 domínios de `blocks/data` usam `collection-view` em 103 arquivos | `grep -rlE` por `collection-view` e `CollectionView` em `packages/ui/src/blocks/data` (2026-12-11) |
| Hoje `CollectionDefinition` é o tipo dos registros que um layout recebe: `records`, `getKey`, `getLabel`, `groupings` e `loadingLabel` | `packages/ui/src/patterns/collection/types/collection.ts` |
| `ListView`, `GalleryView` e `CalendarView` recebem esse tipo na prop `collection` | `list-view/components/list-view.tsx:50`, `gallery/components/gallery-view.tsx:30`, `calendar/composition/calendar-view/calendar-view.tsx:54` |
| A definição sem React de `collection-view` se chama `CollectionViewInput`, e o relato de `onAction` se chama `CollectionViewAction` | `collection-view/types/definition.ts`; `collection-view/types/state.ts:116` |
| O botão principal da toolbar se chama `Action` (exportado de `collection/shared`), não `CollectionAction`: o nome `CollectionAction` está livre | `collection/shared/index.ts:1-2`; `collection/shared/components/collection-action.tsx` |
| `CollectionLayout` já é a lista dos seis layouts; `collection-view` tem `CollectionViewLayoutIds<D>`, os layouts que uma definição declara | `collection/types/layout.ts`; `collection-view/core.ts` |
| Os layouts importam `collection/shared` e `collection/types` pelo caminho: data-grid 15 arquivos, data-table 10, list-view 4, gallery 2, kanban 2, calendar 1 | `grep` em `packages/ui/src/patterns/<layout>` (2026-12-11) |
| Fora de `collection` e `collection-view`, só a paginação e o template `agenda` usam `CollectionProvider`, `CollectionFrame*`, `CollectionLayoutOutlet` ou `useCollectionPreferences` | `grep` em `packages` e `apps` (2026-12-11); `apps/storybook/src/templates/agenda/` |
| `CollectionPagination` importa `useCollectionBusy` de `collection/store/collection-busy`, embora o guia dela diga "never imports a pattern" | `collection-pagination/components/collection-pagination.tsx:25`; `collection-pagination/AGENTS.md`, seção Map |
| Quem decide se a paginação aparece é o rodapé de `collection-view`: `definition.pagination === true` e `pageCount` definido; o compound ainda a esconde no kanban | `collection-view/components/collection-view-footer.tsx:34`; `collection-view/AGENTS.md`, seção Invariants |
| A `DataGrid` desenha a própria paginação só quando a tabela pagina sozinha; com `enablePagination` desligado, que é o padrão, não desenha | `data-grid/components/data-grid.tsx:210`; `data-table/use-data-table.ts:127`, `:300` |
| A galeria não desenha paginação no código; o guia da paginação ainda diz que ela fica "under the Gallery layout" | `grep Pagination` em `packages/ui/src/patterns/gallery` (2026-12-11); `collection-pagination/AGENTS.md`, abertura |
| Uma cópia de `collection` com outro nome não funciona: a paginação e os layouts leem o contexto do `collection` original | teste da cópia `collection-frame`, 2026-12-11 (descartada) |

## 4. Nomes

### 4.1 Os três nomes centrais

| Nome | Significado único depois da mudança | Hoje |
| --- | --- | --- |
| `CollectionDefinition` | a definição sem React que `defineCollection` devolve e que `Collection` recebe em `definition`; é a restrição de todo tipo genérico (`D extends CollectionDefinition`) | `CollectionViewInput` |
| `CollectionAction<D>` | o relato que `onAction` recebe: `run`, `create`, `move`, `savedView`, `savePreference`, `retry`, `reorder` e as ações de registro | `CollectionViewAction<D>` |
| `CollectionLayout` | a lista dos seis layouts, `calendar`, `datagrid`, `datatable`, `gallery`, `kanban` e `list`; `CollectionLayoutIds<D>` é o subconjunto que uma definição declara | `CollectionLayout` e `CollectionViewLayoutIds<D>` |

Os tipos da mesma família seguem o nome central:

- ação: `CollectionActionInput`, `CollectionActionIds<D>`, `CollectionActionScope`, `CollectionRecordAction<D>`;
- layout: `CollectionLayoutsInput`, `CollectionLayoutIds<D>`.

### 4.2 O que cede o nome

- O `CollectionDefinition` de hoje (os registros que um layout recebe) vira `CollectionRecords<TRecord>` e mora na pasta compartilhada dos layouts (seção 6). A forma não muda. A prop `collection` de `ListView`, `GalleryView` e `CalendarView` mantém o nome e troca só o tipo.
- `Action`, o botão principal da toolbar, vira interno de `collection`: só a toolbar de `Collection` o usa.

### 4.3 Regra para o resto

Todo nome público de `collection-view` troca o prefixo `CollectionView` por `Collection`. Conferido contra os 78 nomes de `docs/architecture/public-api-exports.json`, o resultado não colide com nenhum export de hoje. Há uma ressalva: `CollectionViewViewIds` (os ids das visões salvas) vira `CollectionViewIds`, que hoje é o nome de outro tipo. Esse outro tipo vira `CollectionIds` no mesmo PR, então o nome nunca aponta para dois tipos ao mesmo tempo. Os três casos da seção 4.1 seguem a própria regra:

| Hoje | Depois |
| --- | --- |
| `CollectionView` | `Collection` |
| `defineCollectionView`, `extendCollectionView` | `defineCollection`, `extendCollection` |
| `initialCollectionViewState`, `nextCollectionViewState`, `collectionViewType` | `initialCollectionState`, `nextCollectionState`, `collectionType` |
| `useCollectionViewState` (interno) | `useCollectionState` |
| `CollectionViewState`, `CollectionViewStateOf<D>`, `CollectionViewChange`, `CollectionViewProps`… | `CollectionState`, `CollectionStateOf<D>`, `CollectionChange`, `CollectionProps`… |
| `CollectionViewIds`, `CollectionViewViewIds` | `CollectionIds`, `CollectionViewIds` |
| `CollectionViewInput` | `CollectionDefinition` (4.1) |
| `CollectionViewAction` | `CollectionAction` (4.1) |
| `CollectionViewLayoutIds` | `CollectionLayoutIds` (4.1) |
| `defineCollectionParts` | igual |
| `data-slot="collection-view-body"`, `collection-view-selection-actions`, `collection-view-sort-header` | `collection-content` (decisão do dono, 2026-12-12; já aplicado), `collection-selection-actions`, `collection-sort-header`. A caixa do layout e do rodapé não vira `collection-body`: desde 2026-12-12 esse é o nome do corpo da moldura, que a contém |

### 4.4 Domínios

Cada domínio passa de `<domínio>-view.ts` (exporta `<domínio>View`) para `<domínio>-definition.ts` (exporta `<domínio>Definition`). O nome do arquivo passa a dizer o tipo que ele exporta, e "view" deixa de ter dois sentidos, porque a definição também declara `views`, as visões salvas. A fase 4 já toca esses arquivos, então a troca não abre um PR a mais. `<domínio>-parts.tsx` e `<domínio>.tsx` ficam iguais.

## 5. Superfície pública de `collection`

`Collection` é a única forma de montar uma coleção. Ficam públicos:

- `core.ts`, sem React: `defineCollection`, `extendCollection`, `initialCollectionState`, `nextCollectionState`, `collectionType` e os tipos da definição e do estado;
- `parts.ts`: `defineCollectionParts`, `CollectionProps` e os tipos das partes;
- o compound: `Collection`.

Passam a ser internos: `CollectionProvider`, `useCollectionPreferences`, `CollectionPreferences`, `CollectionFrame*`, `CollectionLayoutOutlet` e suas props, `CollectionLayoutReloading` e `Action`. Mantê-los públicos daria ao consumidor uma segunda forma de montar a mesma tela, e as regras da seção 3 voltariam a ter dois donos. Fora dos dois patterns, só o template `agenda` monta essas peças à mão (seção 3); ele migra para `Collection` na fase 4.

Estrutura da pasta:

```text
packages/ui/src/patterns/collection/
  index.ts        barrel público: core, parts e Collection
  core.ts         sem React
  parts.ts        lado React do contrato
  composition/
    collection/   Collection (hoje CollectionView)
    frame/        CollectionFrame e partes, interno
    outlet/       CollectionLayoutOutlet, interno
  components/     toolbar, Action, switcher, menu de exibição, barra de seleção, menu da linha, rodapé, erro
  hooks/          useCollectionState
  store/          CollectionProvider e CollectionBusy, internos
  lib/            regras de estado, checagens, extensão, resolvedores, projectCollection
  types/          definição, estado, mudanças, partes
```

Direção dos imports: `composition/` → `components/` → `hooks/` e `store/` → `lib/` → `types/`. `core.ts` só alcança arquivos sem React. `collection` importa os layouts e a paginação; nenhum dos dois importa `collection`.

## 6. Layouts fora de `collection`

Regra (decisão do dono, 2026-12-11): um layout funciona sem `Collection`. Hoje isso falha no import: os seis layouts importam `collection/shared` e `collection/types` (seção 3).

O código que dois ou mais layouts usam sai de `collection` e vai para `packages/ui/src/patterns/layout-shared/`. Ela não é um pattern, do mesmo tipo que `collection-pagination`:

```text
packages/ui/src/patterns/layout-shared/
  components/   cell-skeleton, editable-input-cell, row-drag-handle, row-reorder-provider, selection-actions
  hooks/        use-collapsed-groups, use-controllable-table-state, use-end-reached,
                use-latest-callback, use-loading-row-count, use-row-reorder, use-scrollbar-insets
  lib/          column-width, editable-cell, end-reached, format-value, group-runs, interactive-descendants, project-collection,
                row-reorder, skeleton-keys
  types/        CollectionRecords, CollectionGroupingDimension, CollectionGroup, CollectionOption,
                CollectionDensity, cell-skeleton, view-status (LayoutLoadingProps, hoje CollectionViewLoadingProps)
```

Direção: `collection` → layouts → `layout-shared`. `layout-shared` nunca importa um layout nem `collection`. Em `collection` fica só o que ele usa: `useDelayedBusy`, os submenus de filtro e ordenação, a busca e os presets.

Os nomes de tipo com prefixo `Collection` em `layout-shared` (`CollectionRecords`, `CollectionGroup`…) descrevem uma coleção de registros, não o pattern. Eles continuam no barrel público, reexportados pelos layouts que os usam na prop.

Junto com a pasta muda `scripts/bench-views.ts`, que importa `project-collection.ts` pelo caminho. O registry não precisa de entrada nova: ele manda uma pasta que não é pattern com cada item cujos arquivos a importam.

## 7. Paginação

### 7.1 Problemas

1. `CollectionPagination` lê o estado "ocupado" do contexto de `collection` (seção 3). Fora de `Collection` ela depende de um provider que não existe.
2. Quem decide se a paginação aparece está fora de `collection`: no rodapé de `collection-view` e numa regra do kanban no compound.
3. O guia da paginação diz que ela não importa pattern e que fica sob a galeria; o código diz o contrário nos dois pontos.

### 7.2 Desenho

- **P1. Sem componente próprio.** Decisão do dono, 2026-12-12: `CollectionPagination` sai, porque só repetia o `Pagination` de `ui`. O rodapé de `Collection` monta a barra direto com `Pagination`, `Button` e `Select` de `ui`, e mantém os botões Primeira e Última, o texto `first–last de total`, o seletor de itens por página e o estado ocupado. A conta da página e do intervalo fica em `layout-shared/lib/page-range.ts`.
- **P2. `Collection` decide.** O rodapé de `Collection` monta a paginação quando três condições valem: a definição tem `pagination: true`, o consumidor passa `pageCount` e o layout na tela não é o kanban. Ele passa `loading` com o valor que hoje vem de `useCollectionBusy`: o código do layout carregando, ou `pending`.
- **P3. Estado.** `page` e `pageSize` ficam no estado de `Collection`, como hoje em `collection-view`. As mudanças `page` e `pageSize` limpam a seleção (regra atual). `Collection` não busca: o consumidor recebe a mudança e traz a próxima página.
- **P4. Layout sozinho.** Um layout usado sem `Collection` monta o `Pagination` de `ui`. `DataGridPagination` continua sendo o atalho da `DataGrid`, também montado com as peças de `ui`, e recebe o estado ocupado só pela prop `loading`.
- **P5. Sem barra dupla.** Dentro de `Collection` só existe a barra do rodapé. A `DataGrid` não desenha a própria barra, porque `Collection` não liga `enablePagination`. A galeria não tem barra própria. Os dois fatos estão na seção 3, e nenhum layout precisa de opção nova.
- **P6. Guia.** A pasta `collection-pagination/`, seu `AGENTS.md` e a página `Patterns/CollectionPagination` saem; os guias de `collection-view`, `data-grid` e `layout-shared` descrevem a barra.

## 8. Contrato que não muda

A forma da definição, do mapa de partes, do estado, das mudanças e da tabela de gestos, e os verbos `change`, `remove` e `add` de `.specs/collection-view/design.md` continuam iguais. Mudam só o pattern onde moram e os nomes (seção 4). Os textos padrão continuam em `@tc96/primitives/lib/vocabulary`.

## 9. Migração

Cada fase é um PR que deixa o repositório verde.

| Fase | O que muda | Quebra o consumidor? |
| --- | --- | --- |
| 1. Layouts fora | Cria `layout-shared`, move o código e os tipos da seção 6 e aponta os layouts, `collection` e `collection-view` para ela. O `CollectionDefinition` de hoje vira `CollectionRecords`, com `CollectionDefinition` como apelido marcado `@deprecated` | Não |
| 2. Paginação com `ui` | P1, P4 e P6; `CollectionPagination` sai | Sim: quem importa `CollectionPagination` passa a usar o `Pagination` de `ui` ou `DataGridPagination` |
| 3. `collection-view` desce para `collection` | Move `core.ts`, `parts.ts`, `lib/`, `hooks/`, `components/` e o compound, com os nomes da seção 4. `CollectionDefinition` deixa de ser apelido e passa a nomear a definição. `collection-view/index.ts` reexporta os nomes antigos como apelidos `@deprecated` | Sim, para quem usa o `CollectionDefinition` antigo: ele passa a se chamar `CollectionRecords` |
| 4. Consumidores | Os 13 domínios (com a troca da seção 4.4), o template `agenda`, os outros templates, as stories e o skill `block-write` passam a usar `Collection` e `defineCollection` | Muda o import dentro do repositório |
| 5. Remoção | Apaga `collection-view` e os apelidos. Os internos da seção 5 saem do barrel. Saem também o item `collection-view` do registry e a entrada dele na API pública. As stories passam de `Patterns/CollectionView` para `Patterns/Collection` | Sim, com nota de versão |

### 9.1 Estado em 2026-12-12

As cinco fases foram aplicadas no worktree `collection-ssot`, ainda sem commit e num só diff: os apelidos `@deprecated` das fases 1 e 3 não chegaram a existir, porque a fase 5 os remove. Diferenças em relação ao desenho acima:

- `composition/collection-frame.tsx`, `collection-layout-outlet.tsx` e os demais arquivos do frame e do outlet ficaram onde estavam, sem as subpastas `frame/` e `outlet/` da seção 5; `shared/` também ficou com o nome antigo.
- `core.ts` continua sendo a entrada sem React de `@tc96/patterns/collection/core` e reexporta `core-definition.ts`, que guarda a definição e o estado. O barrel exporta só `core-definition.ts`, porque os tipos e funções de calendário, data grid e kanban de `core.ts` já saem pelos barrels dos layouts e colidiriam no barrel raiz.
- `CollectionViewToolbar` virou `CollectionHeaderToolbar` (interno), porque `CollectionToolbar` já é o componente de `collection-toolbar`.
- As stories que testam as peças internas (frame, outlet, provider, `Action`) importam pelo caminho do arquivo. `package.json` ganhou `./patterns/collection/types/*` e trocou `./blocks/*-view` por `./blocks/*-definition`.
- O template `agenda` monta o block `Agenda`.

## 10. ADR

Um ADR novo (0014) substitui o ADR 0013 nos pontos D1 e D6: o domínio de dados passa a ser uma definição sobre `collection`, não sobre `collection-view`. Ele também registra duas regras: um layout nunca importa `collection`, e cada um dos três nomes centrais tem um só significado. Ele é escrito depois que o dono aprovar este documento, antes da fase 1.
