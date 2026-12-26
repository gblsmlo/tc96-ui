# Design: Collection view (`collection-view`)

- **Status:** Accepted (dono, na conversa de 2026-12-10, ao fechar #761: aprovou o formato congelado em #803 e #804). Os itens `(proposed)` e as lacunas restantes continuam esperando a decisão dele, na fase que os usa (#763, #764, #770).
- **Date:** 2026-12-10
- **Origin:** issues #745, #746 e #747 (gblsmlo/tc96-ui). #745 pede que os 13 domínios de dados deixem de ser blocks montados à mão e passem a ser uma definição sobre uma só coleção; #746 reúne as duas decisões (este design doc e o ADR 0013); #747 pede este documento.
- **Convenção:** uma decisão do dono, tomada na conversa de 2026-12-10 (#746), leva a marca "decisão do dono, 2026-12-10 (#746)" (ou a citação das palavras dele) e vale só pelo que a marca diz. O que não leva essa marca é proposta do arquiteto; `(proposed)` a destaca onde o texto poderia passar por decisão. O que ninguém decidiu é uma lacuna (marca GAP, com quem decide). Os nomes de código ficam em inglês.

## 1. Resumo

Cada um dos 13 domínios de `packages/ui/src/blocks/data` monta, à mão, a mesma toolbar, as mesmas colunas, o mesmo menu de exibição, as mesmas ações de seleção e a mesma paginação sobre os patterns de coleção, e expõe de 5 a 46 callbacks que o consumidor liga um a um. Este documento fixa que um domínio passe a ser uma **definição de dados, sem React** (`defineCollectionView`), mais um **mapa de partes** com o que renderiza (`defineCollectionParts`: células, ícones e encaixes, mais os renderizadores de registro por layout), sobre um novo pattern, `collection-view`, que monta toda essa moldura uma vez só.

O documento fixa:

- o formato da definição e o do mapa de partes, em dois blocos de código (seção 5);
- o formato do estado da tela e como ele é controlado (seção 6);
- a regra "um gesto, uma mudança" e a tabela de gestos × mudança (seção 7);
- os pontos de extensão, que vivem no mapa de partes (seção 8);
- como um consumidor muda um domínio instalado sem editar o arquivo: `change`, `remove` e `add` (seção 9);
- a regra de corte: uma opção entra na definição só quando três ou mais domínios a repetem (seção 10);
- a definição do Inbox, o mapa de partes e a tela de um consumidor escritos contra essa API (seção 11);
- por domínio, os layouts e o mapa de partes de que ele precisa (seção 12).

Um ponto segue em aberto e é do dono (seção 21): quais issues pertencem às fases 3, 4 e 5. Os subtotais por grupo na tabela fecharam por decisão do dono, 2026-12-11 (#769): o slot `parts.slots.tableGroup` (seção 8.2). Os outros fecharam: três em #761 (seção 21) e dois por decisão do dono, 2026-12-10 (#762): um contexto é uma definição própria (#764, seção 12) e o kanban não dá dica de destino por registro (#763, seção 10.2). Nenhum código do pattern, das definições nem do CLI é escrito por esta entrega.

## 2. Estado atual

Fatos do código, com a fonte (arquivo e linha).

- **Os 13 domínios.** `packages/ui/src/blocks/data` tem 13 domínios, cerca de 32.000 linhas pela issue #745. Cada um monta toolbar, colunas, menu de exibição, ações de seleção e paginação; instalar ou atualizar um domínio copia tudo de novo.
- **Contrato atual dos blocks de dados** (`packages/ui/src/blocks/AGENTS.md:138-142`): pares valor/callback, mantidos localmente quando o valor falta; o block nunca filtra, ordena nem pagina; catálogos entram por props; regras do consumidor chegam como booleanos no registro. O guia do consumidor (`packages/skills/skills/block-write/references/collection.md:3-15`) diz o mesmo e manda o consumidor escrever um hook de estado compartilhado.
- **Pattern `collection`** (`packages/ui/src/patterns/collection/`): o barrel reexporta `composition/`, `shared/`, `store/` e `types/` (`index.ts:1-4`); `core.ts` fica fora do barrel. Há seis patterns de layout (`data-table`, `data-grid`, `list-view`, `gallery`, `kanban`, `calendar`) e os satélites `toolbar`, `view-settings`, `view-switcher`, `action-bar`, `collection-pagination` e `kanban-card`.
- **`CollectionDefinition`** (`collection/types/collection.ts:29-36`): `records`, `getKey`, `getLabel`, `groupings`, `loadingLabel?`. `CollectionLayoutOutlet` (`collection/composition/collection-layout-outlet.tsx:115-145`) recebe `collection`, `groups?`, um objeto de props por layout, `fallback?`, `onRecordChange?`, `loading`, `emptyMessage` e `renderListRecord`, `renderGalleryRecord`, `renderKanbanRecord`. `CollectionProvider` guarda layout e `groupBy`, controlado ou não (`store/collection-provider.tsx:27-82`).
- **Definições por contexto que já existem:** `LegalDefinition` (`legal/contexts/definition.ts:76-106`) e `FinanceDefinition` (`finance/contexts/definition.ts:118-149`; acrescenta `canSelect`, `selectionActions`, `rowActions`, `hasRowActions`, `getRowCanOpen`, `notice` e `filters`).
- **Código compartilhado entre domínios** (`blocks/data/shared/`): `collection/` (12 arquivos: `DataCollection`, moldura, toolbar, toolbar de ajustes, view switcher, partes do registro, estado de carga, anatomia de carga, labels, tipos, `useControllable`), `properties/`, `table/` (9 arquivos) e `grid/` (9 arquivos, importado por nenhum arquivo). Sobre `shared/collection`: inbox, documents, tasks, agenda, crm, legal, finance e projects-tasks. Sobre `shared/table`: inventory, marketing, revenue, support, team e projects-queue.
- **Instalação e atualização:** os arquivos são `create`, `unchanged` ou `conflict` por conteúdo (`packages/registry/src/files.ts:19-37`); a atualização é `tc96 add --diff` com mescla manual (`docs/architecture/tc96-ui.md:275`, `:387`); o CLI não guarda o que instalou.
- **Nomes já tomados:** `CollectionDefinition`, `DataCollectionDefinition`, `LegalDefinition`, `FinanceDefinition`, e os tipos `CollectionViewStatusProps`, `CollectionViewLoadingProps`, `CollectionViewEmptyProps`, `CollectionViewSkeletonProps` e `CollectionViewEndReachedProps`. O alias `CollectionView` foi removido em 2026-10-31 (`docs/architecture/tc96-ui.md:80`). A pasta `.specs/collection-view-status/` existe e trata dos estados de carga dos seis layouts.
- **Precedentes de definição mais valor:** `.specs/view-settings-schema/design.md` (Accepted 2026-12-05: o schema é só dados, o pacote é controlado e sem estado) e `.specs/record-properties-schema/design.md` (Draft: `defineRecordProperties`, valor e `onValueChange(next, { id })`).
- **Helper do consumidor com o mesmo nome** (`packages/skills/skills/block-write/references/collection.md:43-82`): `defineCollectionView({ key, modes, sorts, groupBys, filters, defaults })` mais `useCollectionView(view)` devolvendo `{ query, value, props }`, com URL, reinício de página e preferência `{ version, value }`.
- **Decisões em vigor.** ADR 0009 (Draft), D1 (`.specs/adr/0009-blocks-layer.md:33`): "variação estrutural é block; configuração por props é pattern"; D2: um block não importa outro; D3: categoria `data`; D9: alias `blocks`. ADR 0001 (Accepted): instalador próprio, o consumidor é dono dos arquivos. ADR 0005 (Accepted): blocks importam módulos de pattern por arquivo. Cada domínio de dados é um block sem número (dono, 2026-11-30 e 2026-12-02; `blocks/AGENTS.md:70-82`). `docs/architecture/layer-decision-map.md` (Draft): `:120` mudança de comportamento é prop de pattern; `:133` o block é editado livremente; `:150` listava 8 grupos de dados, e esta entrega corrige a linha para os 13 domínios que existem (dívida D-3, seção 3); `:190` nenhuma fonte prevê pattern importando block.
- **Testes:** não há `*.test.*` em `blocks/data/{inbox,documents,tasks}` nem em `blocks/data/shared`; os blocks são cobertos por stories em `apps/storybook/src/blocks/data/*`. Nenhuma verificação lê `.specs/`.

### 2.1 Os domínios hoje

| Domínio | Linhas / arquivos | Layouts (alternáveis) | Contextos | Callbacks `on*` nas props | Base |
| --- | --- | --- | --- | --- | --- |
| inbox | 1472 / 13 | table | 1 | 10 | shared/collection |
| documents | 2466 / 16 | table, gallery | 1 | 28 | shared/collection |
| tasks | 3239 / 16 | list, kanban, table | 1 | 35 | shared/collection |
| agenda | 1285 / 12 | calendar, list, table | 1 | 11 | shared/collection |
| crm | 3357 / 20 | contacts: list, table (variante people/companies); leads: kanban, table | 2 | contacts 20 (+1 companies); leads 25 | shared/collection |
| legal | 4831 / 19 | table + kanban em 6 contextos; publications só table | 7 | 28 base; matters 32 | shared/collection |
| finance | 4699 / 18 | table | 5 | 18 base + extras escolhidos (estimativa: entries 33, receivables 24, statement 20, clientMoney 18, payments 26) | shared/collection |
| inventory | 1257 / 13 | table | 1 | 6 (+ herdados, não lidos) | shared/table |
| marketing | 1388 / 12 | table | 1 | 6 | shared/table |
| revenue | 2732 / 20 | table | 2 (renewals, regions) | 10; 4 | shared/table |
| support | 2265 / 18 | table | 2 (tickets, rules) | 14; 4 | shared/table |
| team | 1139 / 8 | table | 1 | 3 ou mais (leitura parcial) | shared/table |
| projects | 3723 / 24 | queue: table; tasks: table, kanban | 2 | 6; 33 | queue em shared/table; tasks em shared/collection |

A contagem de callbacks é por `grep` de `on[A-Z]` no `types.ts` de cada domínio; membros herdados não entram todos. Legal corrigido em `legal-collection.tsx:175-180` (publications só em tabela).

### 2.2 O que cada domínio carrega de próprio

- **inbox:** campos read, entry, area, due e received (`inbox-fields.tsx:43-128`: `InboxReadField`, `InboxEntryField`, `InboxAreaField`, `InboxDueField`, `InboxReceivedField`); as colunas origin e reason são texto simples, sem campo (`inbox-columns.tsx:60-79`); ícones de categoria; tons de prazo (`inbox-options.ts:70-78`); ações de seleção abrir e marcar como lida; props `columnSizes`, `icons` e `dueToneClasses` (commit `29b597c7`, #744) e `viewSettingsSchema` (commit `18c52698`, 2026-12-06).
- **documents:** cartão da galeria (`documents-records.tsx:35`); ações de linha (`documents-row-actions.tsx:34`); menu de criar (`documents-create-menu.tsx:44`); faixa de fixados (`documents-pinned.tsx:25`); envio de arquivo.
- **tasks:** renderizadores de linha da lista e de cartão do kanban (`tasks-records.tsx:217`, `:274`); edição de campo na célula (status, prioridade, responsáveis, prazo, tipo, tags); criar com opções (`tasks-toolbar.tsx:171-196`).
- **agenda:** chip do calendário e linha da lista (`agenda-records.tsx:26`, `:56`); reagendar arrastando (`agenda-options.ts:39`); navegação de âncora e período; botão cancelar; sem seleção, paginação, busca nem menu de exibição.
- **crm:** campos de contato e lead; regras do quadro de estágios (`crm-leads-options.ts:45-50`); cartão do kanban; linha da lista; criar no estágio.
- **legal:** definições por contexto; kanban por estágio; criar por tipo em matters (`legal-toolbar.tsx:178`); diálogo de registro no item companheiro `application/record-dialog/legal` (`manifest.ts:425`).
- **finance:** definições por contexto com ações de seleção e de linha; aviso; marcas de contas; formatação de valor; diálogo de registro companheiro (`manifest.ts:424`).
- **inventory:** células numéricas editáveis com rascunhos, salvar e descartar no rodapé (`inventory-cells.tsx:65`, `inventory-footer.tsx`).
- **marketing:** células de métrica, sparkline. **revenue:** células de renewals, filtro de condições (`revenue-renewals.tsx:7`), linhas de agrupamento de regions. **support:** células de tickets, célula de SLA; regras com reordenar arrastando (`support-rules-columns.tsx:2`, `onRuleMove`). **team:** pilha de avatares, anel de progresso. **projects:** schema do menu de exibição de queue; campos inline, agrupamento e cartão do kanban em tasks.

## 3. Objetivos e não objetivos

### Objetivos

- Um domínio de dados é uma definição de dados sobre o pattern `collection-view`, sem React, mais um mapa de partes com as células e os renderizadores de registro do próprio domínio, mais um componente público fino que monta `CollectionView`.
- A definição serve fora da tela: validar a URL, montar a consulta no servidor e testar com `bun test` usam os mesmos filtros e ordenações (razão do dono, seção 17).
- O estado da tela é um objeto só; um gesto do usuário reporta uma mudança só (seções 6 e 7).
- O consumidor liga dois handlers por tela (`onStateChange` e `onAction`) em vez de 5 a 46 callbacks, mais uma função por ação que ele mesmo acrescentar (proposed).
- Cada ponto em que um domínio troca o que é seu (célula, renderizador de registro, controle extra, ícone) tem nome e assinatura no mapa de partes (seção 8).
- Uma opção só entra na definição quando três ou mais domínios a repetem (seção 10).
- O consumidor muda um domínio instalado sem editar o arquivo, com `change`, `remove` e `add` (seção 9).

### Não objetivos

- Qualquer código: pattern, definições e CLI são das issues #749 a #780.
- A migração dos domínios, a reescrita da referência da skill `block-write/references/collection.md` e a atualização de `AGENTS.md`, `layer-decision-map.md`, `blocks/AGENTS.md` e `tc96-ui.md` (#779).
- O ADR 0013, que registra a emenda ao ADR 0009 (D1) para a categoria `data`.
- Densidade, data grid e células editáveis: ficam em #770, que as trouxe (seções 8.1 e 10.4).
- Transportar a definição do servidor para a tela ou serializá-la: a definição não importa React e roda no servidor (seção 5), mas esta entrega não define o transporte (proposed).
- Buscar, filtrar, ordenar, paginar ou persistir dentro do pattern: o pattern continua controlado (`AGENTS.md` da raiz, "Components are controlled").
- Dívidas D-2 a D-6 do levantamento: decisão do dono, 2026-12-10 (#746): "Resolva as dívidas durantes o fluxo de implementacao, sem nova tarefas." Elas são corrigidas dentro do fluxo desta entrega, sem issues novas, e não fazem parte deste documento. D-1 (`shared/grid` sem uso) fica em #777, onde já está.

## 4. O que consome

| Item | De | Onde está definido |
| --- | --- | --- |
| `CollectionLayout`, `CollectionDensity` | pattern `collection` | hoje em `collection/types/collection.ts:4-11`; `core.ts` as importa de `collection/types/layout.ts`, arquivo sem React que #749 cria (reutilizadas, não redeclaradas) |
| `CollectionPaginationButtonLabels` | pattern `collection-pagination` | `collection-pagination/components/collection-pagination` |
| `CollectionDefinition` (entrada do pattern `collection`) | pattern `collection` | `collection/types/collection.ts:29-36` |
| Layouts `data-table`, `data-grid` (#770), `list-view`, `gallery`, `kanban`, `calendar` | patterns de layout | cada pasta; importados por caminho |
| `toolbar`, `view-settings`, `view-switcher`, `action-bar`, `collection-pagination` | satélites | cada pasta |
| `surfaces/state` e os tipos de `collection-view-status` | patterns | `.specs/collection-view-status/design.md` |
| `defineViewSettings`, `ViewSettingsMenu` | pattern `view-settings` | `.specs/view-settings-schema/design.md` |
| `propertyIcons`, `stateLabels` e demais vocabulário | `@tc96/primitives/lib/vocabulary` | `packages/ui/src/lib/vocabulary.ts` |
| Formatação de data | `@tc96/core/helpers/date` | `AGENTS.md` da raiz, regra de datas |
| Componentes COSS e `Text`, `IconFrame` | `@tc96/primitives/<component>` | `packages/ui/src/components` |

Arestas novas (proposed): `blocks/data/<d>` importa `patterns/collection-view` por arquivo (ADR 0005 D3); `patterns/collection-view` importa os patterns da tabela acima por caminho. Um pattern importar outro pattern é permitido: o mesmo nível de camada passa em `scripts/check-boundaries.ts:113-114`, a matriz "Pode importar" do mapa de camadas diz o mesmo (`docs/architecture/layer-decision-map.md:135`) e a entrada `core` resolve por `packages/ui/package.json:18` (`./patterns/*/core`). Nenhum pattern importa um block (`bun run boundaries:check`).

## 5. A definição e o mapa de partes

Decisão do dono, 2026-12-10 (#746): a definição é só dados, mais um mapa de células separado.

> A definição não deve importar React. Ela guarda ids, tamanhos, filtros, ordenações, ações e textos. As células, os ícones e os encaixes ficam em um segundo objeto, indexado pelos mesmos ids.

A definição (`defineCollectionView`, em `core.ts`) não importa React. O mapa de partes (`defineCollectionParts`, em `parts.ts`) guarda as células, os ícones e os encaixes (decisão do dono) e, por proposta do arquiteto (proposed), também os renderizadores de registro por layout, a célula de seleção e as opções de apresentação. É indexado pelos ids da definição.

### 5.1 O formato

O bloco abaixo é o formato desenhado em #747. #761 o congelou com as remoções e o acréscimo das seções 10.1 a 10.4; o código (`patterns/collection-view/types/*.ts`) é a fonte do formato congelado.

Os dois blocos abaixo são o formato público de `core.ts` e de `parts.ts`; as seções 6, 7 e 9 apontam para eles e não repetem cópias parciais. O componente `CollectionView` não está nos blocos: vive em `composition/collection-view/collection-view.tsx` (seção 14.1).

Compilou sem erro (`bunx tsc --noEmit --strict`, TypeScript 6.0.3 do `node_modules` do repositório) num projeto de rascunho fora do repositório, com a mesma estrutura de pastas (`packages/ui/src/patterns/...`, `packages/ui/src/blocks/data/inbox/...`, `app/`, `tests/`) e `paths` no `tsconfig.json` para `@tc96/patterns/*`, `@tc96/blocks/inbox` e `@tc96/blocks/*`, de modo que os arquivos compilam com os mesmos especificadores de import que este documento mostra. Eram stubs, com os nomes e tipos finais mas sem corpo real: `blocks/data/inbox/types.ts`, `inbox-options.ts`, `inbox-cells.tsx` e `index.ts`; `patterns/collection-view/composition/collection-view/collection-view.tsx` (um `declare function CollectionView`); `patterns/collection/types/layout.ts` (arquivo que #749 cria; no rascunho, as duas uniões de `collection/types/collection.ts:4-11`); e `app/icons.tsx`, `app/inbox-queries.ts` e `app/viewer.ts` (`types.ts` e `inbox-options.ts` são as versões sem React para as quais este design os move: `Icon` e o import do Phosphor saem deles para `inbox-parts.tsx`); todo o resto, inclusive os quatro arquivos do Inbox da seção 11, `core.ts`, `parts.ts` e os tipos reais de `@phosphor-icons/react`, é o que compilou.

```text
$ bunx tsc --noEmit --strict; echo "exit $?"
exit 0
$ grep -c "@ts-expect-error" tests/*
tests/type-tests-view.ts:13
tests/type-tests-extend.tsx:18
$ (cópia do projeto com toda linha `// @ts-expect-error` apagada) bunx tsc --noEmit --strict
exit 2; erros em tests/: 31   (31 diretivas, um erro cada, cada um nomeando a própria regra)
```

Saída 0 prova também que todo `@ts-expect-error` é usado (um sem uso é o erro TS2578); a execução sem as diretivas devolveu um erro por diretiva (por exemplo `Property '"remove.filters: another filter takes its options from this one"' is missing`), então nenhum teste negativo passa por acaso.

Prova de que a definição não importa React, com uma configuração de projeto que compila só os dois arquivos da definição. A opção é `jsx: preserve` porque `jsx: react-jsx` faz o `tsc` carregar o runtime de JSX para todo arquivo, um efeito da opção do compilador, não de um import; nenhum dos dois arquivos tem JSX:

```text
$ cat tsconfig.core.json
{ "extends": "./tsconfig.json", "compilerOptions": { "lib": ["ES2023"], "types": [], "jsx": "preserve" }, "include": [],
  "files": ["packages/ui/src/patterns/collection-view/core.ts", "packages/ui/src/blocks/data/inbox/inbox-view.ts"] }
$ bunx tsc -p tsconfig.core.json --listFiles
exit 0
files matching react: 0
.../packages/ui/src/patterns/collection/types/layout.ts
.../packages/ui/src/patterns/collection-view/core.ts
.../packages/ui/src/blocks/data/inbox/types.ts
.../packages/ui/src/blocks/data/inbox/inbox-options.ts
.../packages/ui/src/blocks/data/inbox/inbox-view.ts
```

Como o `tsconfig.base.json` do repositório usa `react-jsx`, a prova do invariante "a definição não importa React" no repositório é essa configuração à parte, não o `typecheck` principal (proposed).

`core.ts` importa `CollectionDensity` e `CollectionLayout` de um arquivo novo sem React, `packages/ui/src/patterns/collection/types/layout.ts`, que guarda só as duas uniões de `collection/types/collection.ts:4-11`. Criar o arquivo e reexportar as uniões de `types/collection.ts`, para que nenhum importador existente mude, é o primeiro passo de #749, porque `core.ts` é arquivo de #749 (proposed). A primeira linha do bloco é:

```ts
import type { CollectionDensity, CollectionLayout } from '../collection/types/layout'

declare const collectionViewTypeMark: unique symbol

export interface CollectionViewType<T> {
  readonly [collectionViewTypeMark]?: T
}

export declare function collectionViewType<T>(): CollectionViewType<T>

export type CollectionViewActionScope = 'row' | 'selection'
export type CollectionViewSortDirection = 'asc' | 'desc'
export type CollectionViewFilterValue = string | readonly string[]
export type CollectionViewWhen = { readonly [field: string]: boolean }

export type CollectionViewOptionsInput =
  | readonly string[]
  | string
  | { readonly by: string; readonly map: { readonly [parent: string]: readonly string[] } }

export interface CollectionViewRecordInput {
  readonly type: CollectionViewType<unknown>
  readonly key: string
  readonly label: string
  readonly openWhen?: CollectionViewWhen
}

export interface CollectionViewColumnInput {
  readonly id: string
  readonly size?: number
  readonly grow?: boolean
  readonly headerHidden?: boolean
  readonly align?: 'end' | 'start'
  readonly sort?: string
  readonly hideable?: boolean
  readonly hidden?: boolean
  readonly loading?: 'avatar' | 'icon' | 'pill' | 'text'
  readonly icon?: string
}

export interface CollectionViewFilterInput {
  readonly options: CollectionViewOptionsInput
  readonly multiple?: boolean
  readonly icon?: string
}

export interface CollectionViewGroupingInput {
  readonly field: string
  readonly options: CollectionViewOptionsInput
  readonly movable?: boolean
  readonly moveWhen?: CollectionViewWhen
}

interface CollectionViewActionBase {
  readonly icon?: string
  readonly when?: CollectionViewWhen
  readonly choices?: CollectionViewOptionsInput
}

export type CollectionViewActionInput =
  | (CollectionViewActionBase & { readonly on: 'row'; readonly max?: never })
  | (CollectionViewActionBase & {
      readonly on: 'selection' | readonly CollectionViewActionScope[]
      readonly max?: number
    })

export interface CollectionViewLayoutsInput {
  readonly calendar?: true
  readonly datagrid?: true
  readonly datatable?: true
  readonly gallery?: true
  readonly kanban?: { readonly groupBy: string }
  readonly list?: true
}

export interface CollectionViewSavedViewTexts {
  readonly create: string
  readonly delete: string
  readonly duplicate: string
  readonly modified: string
  readonly options: string
  readonly rename: string
  readonly savedViews: string
  readonly search: string
  readonly searchPlaceholder: string
  readonly update: string
}

export interface CollectionViewPluralText {
  readonly one: string
  readonly other: string
}

export interface CollectionViewTexts {
  readonly clearFilters: string
  readonly clearSelection: string
  readonly create: string
  readonly display: string
  readonly empty: string
  readonly emptyFiltered: string
  readonly errorDescription: string
  readonly errorTitle: string
  readonly filterCount: string
  readonly filters: string
  readonly groupBy: string
  readonly groupToggle: string
  readonly layouts: { readonly [L in CollectionLayout]: string }
  readonly loading: string
  readonly nextPage: string
  readonly noGrouping: string
  readonly openRecord: string
  readonly pageRange: string
  readonly pagination: string
  readonly previousPage: string
  readonly retry: string
  readonly savePreference: string
  readonly savedViews: CollectionViewSavedViewTexts
  readonly search: string
  readonly selectAll: string
  readonly selectRecord: string
  readonly selectedCount: CollectionViewPluralText
  readonly selectionActions: string
  readonly sortBy: string
  readonly title: string
  readonly toolbar: string
  readonly viewCountName: CollectionViewPluralText
  readonly viewList: string
  readonly visibleColumns: string
}

export type CollectionViewTextsInput = { readonly [key: string]: string | CollectionViewTextsInput }

type CollectionViewLabelMap = { readonly [id: string]: string }

export interface CollectionViewLabelsInput {
  readonly columns: CollectionViewLabelMap
  readonly sorts?: CollectionViewLabelMap
  readonly filters?: CollectionViewLabelMap
  readonly options?: { readonly [filter: string]: CollectionViewLabelMap }
  readonly groupings?: CollectionViewLabelMap
  readonly actions?: CollectionViewLabelMap
  readonly views?: CollectionViewLabelMap
  readonly create?: CollectionViewLabelMap
}

export interface CollectionViewDefaultsInput {
  readonly layout?: CollectionLayout
  readonly view?: string | null
  readonly sort?: { readonly id: string; readonly direction: CollectionViewSortDirection } | null
  readonly filters?: { readonly [filter: string]: CollectionViewFilterValue }
  readonly groupBy?: string | null
  readonly visibleColumns?: readonly string[]
  readonly density?: CollectionDensity
}

export interface CollectionViewInput {
  readonly key: string
  readonly record: CollectionViewRecordInput
  readonly layouts: CollectionViewLayoutsInput
  readonly columns: readonly CollectionViewColumnInput[]
  readonly views?: { readonly all?: boolean; readonly items: readonly string[]; readonly saved?: boolean }
  readonly sorts?: readonly string[]
  readonly filters?: { readonly [id: string]: CollectionViewFilterInput }
  readonly groupings?: { readonly [id: string]: CollectionViewGroupingInput }
  readonly actions?: { readonly [id: string]: CollectionViewActionInput }
  readonly edits?: readonly string[]
  readonly events?: { readonly [name: string]: CollectionViewType<unknown> }
  readonly create?: { readonly options?: readonly string[] }
  readonly search?: boolean
  readonly pagination?: boolean
  readonly selection?: boolean
  readonly savePreference?: boolean
  readonly density?: boolean
  readonly labels: CollectionViewLabelsInput
  readonly texts?: CollectionViewTextsInput
  readonly defaults?: CollectionViewDefaultsInput
}

type ElementOf<T> = T extends readonly (infer E)[] ? E : never
type IdsOfList<T> = ElementOf<T> extends infer I extends string ? I : never
type KeysOf<D, K extends string> = D extends { readonly [P in K]?: infer M } ? (unknown extends M ? never : keyof M & string) : never
type ValuesOf<D, K extends string> = D extends { readonly [P in K]?: infer M } ? (unknown extends M ? never : M[keyof M]) : never
type StringMember<T, K extends string> = T extends { readonly [P in K]: infer V extends string } ? V : never

export type CollectionViewColumnIds<D> = D extends { readonly columns: infer C } ? StringMember<ElementOf<C>, 'id'> : never
export type CollectionViewSortIds<D> = D extends { readonly sorts?: infer S } ? IdsOfList<S> : never
export type CollectionViewFilterIds<D> = KeysOf<D, 'filters'>
export type CollectionViewGroupIds<D> = KeysOf<D, 'groupings'>
export type CollectionViewActionIds<D> = KeysOf<D, 'actions'>
export type CollectionViewViewIds<D> = D extends { readonly views?: { readonly items: infer I } } ? IdsOfList<I> : never
export type CollectionViewLayoutIds<D> = D extends { readonly layouts: infer L } ? keyof L & CollectionLayout : never
export type CollectionViewRecordOf<D> = D extends { readonly record: { readonly type: CollectionViewType<infer R> } } ? R : never
export type CollectionViewEditFields<D> = D extends { readonly edits?: infer E } ? IdsOfList<E> & keyof CollectionViewRecordOf<D> & string : never
export type CollectionViewEventsOf<D> = D extends { readonly events?: infer E }
  ? unknown extends E
    ? Record<never, never>
    : { readonly [K in keyof E & string]: E[K] extends CollectionViewType<infer P> ? P : never }
  : Record<never, never>
export type CollectionViewTextsOf<D> = CollectionViewTexts &
  (D extends { readonly texts?: infer T } ? (unknown extends T ? unknown : NonNullable<T>) : unknown)

type CatalogName<O> = O extends string ? O : never
export type CollectionViewCatalogNames<D> =
  | CatalogName<StringMember<ValuesOf<D, 'filters'>, 'options'>>
  | CatalogName<StringMember<ValuesOf<D, 'groupings'>, 'options'>>
  | CatalogName<StringMember<ValuesOf<D, 'actions'>, 'choices'>>

export type CollectionViewIconKeys<D> =
  | CollectionViewViewIds<D>
  | (D extends { readonly views?: { readonly all: true } } ? 'all' : never)
  | (D extends { readonly columns: infer C } ? StringMember<ElementOf<C>, 'icon'> : never)
  | StringMember<ValuesOf<D, 'filters'>, 'icon'>
  | StringMember<ValuesOf<D, 'actions'>, 'icon'>

type AddedOf<D, K extends 'actions' | 'columns'> = D extends { readonly __added?: infer A }
  ? unknown extends A
    ? never
    : A extends { readonly [P in K]: infer I } ? I : never
  : never
export type CollectionViewAddedColumnIds<D> = AddedOf<D, 'columns'>
export type CollectionViewAddedActionIds<D> = AddedOf<D, 'actions'>

export interface CollectionViewIds {
  action: string
  column: string
  filter: string
  group: string
  layout: CollectionLayout
  sort: string
  view: string
}

export interface CollectionViewIdsOf<D> {
  action: CollectionViewActionIds<D>
  column: CollectionViewColumnIds<D>
  filter: CollectionViewFilterIds<D>
  group: CollectionViewGroupIds<D>
  layout: CollectionViewLayoutIds<D>
  sort: CollectionViewSortIds<D>
  view: CollectionViewViewIds<D>
}

export interface CollectionViewState<TIds extends CollectionViewIds = CollectionViewIds> {
  layout: TIds['layout']
  view: TIds['view'] | null
  savedViewId: string | null
  sort: { id: TIds['sort']; direction: CollectionViewSortDirection } | null
  filters: { readonly [K in TIds['filter']]?: CollectionViewFilterValue }
  search: string
  groupBy: TIds['group'] | null
  collapsedGroupIds: readonly string[]
  visibleColumns: readonly TIds['column'][]
  selectedIds: readonly string[]
  page: number
  density: CollectionDensity
}

export type CollectionViewDefaultsOf<TIds extends CollectionViewIds = CollectionViewIds> = Partial<
  Omit<CollectionViewState<TIds>, 'collapsedGroupIds' | 'page' | 'selectedIds'>
>

export type CollectionViewChange<TIds extends CollectionViewIds = CollectionViewIds> =
  | { type: 'layout'; layout: TIds['layout'] }
  | { type: 'view'; view: TIds['view'] | null }
  | { type: 'savedView'; savedViewId: string | null }
  | { type: 'sort'; sort: CollectionViewState<TIds>['sort'] }
  | { type: 'filter'; filter: TIds['filter']; value: CollectionViewFilterValue | null }
  | { type: 'clearFilters' }
  | { type: 'resetSettings' }
  | { type: 'search'; search: string }
  | { type: 'groupBy'; groupBy: TIds['group'] | null }
  | { type: 'collapseGroup'; groupId: string; collapsed: boolean }
  | { type: 'visibleColumns'; visibleColumns: readonly TIds['column'][] }
  | { type: 'select'; selectedIds: readonly string[]; cause?: 'action' }
  | { type: 'page'; page: number }
  | { type: 'density'; density: CollectionDensity }

export type CollectionViewRecordAction<D> =
  | { type: 'open'; id: string }
  | {
      [K in CollectionViewEditFields<D>]: { type: 'edit'; id: string; field: K; value: CollectionViewRecordOf<D>[K] }
    }[CollectionViewEditFields<D>]
  | {
      [K in keyof CollectionViewEventsOf<D> & string]: { type: 'event'; event: K; payload: CollectionViewEventsOf<D>[K] }
    }[keyof CollectionViewEventsOf<D> & string]

export type CollectionViewAction<D> =
  | CollectionViewRecordAction<D>
  | {
      type: 'run'
      action: Exclude<CollectionViewActionIds<D>, CollectionViewAddedActionIds<D>>
      ids: readonly string[]
      choice?: string | readonly string[]
    }
  | { type: 'create'; option?: string }
  | { type: 'move'; id: string; groupBy: CollectionViewGroupIds<D>; to: string | null }
  | { type: 'savedView'; operation: 'create' | 'delete' | 'duplicate' | 'rename' | 'update'; savedViewId: string | null }
  | { type: 'savePreference'; state: CollectionViewStateOf<D> }
  | { type: 'retry' }

export type CollectionViewStateOf<D> = CollectionViewState<CollectionViewIdsOf<D>>
export type CollectionViewChangeOf<D> = CollectionViewChange<CollectionViewIdsOf<D>>

type Fail<M extends string> = { readonly [P in M]: never }
type Rule<C extends boolean, M extends string> = [C] extends [true] ? unknown : Fail<M>
type Within<A, B> = [A] extends [B] ? true : false
type Exactly<O, K> = [Exclude<keyof O, K>] extends [never] ? ([Exclude<K, keyof O>] extends [never] ? true : false) : false
type Member<D, K extends string> = D extends { readonly [P in K]?: infer M } ? (unknown extends M ? Record<never, never> : NonNullable<M>) : Record<never, never>
type LabelsPart<D, K extends string> = Member<Member<D, 'labels'>, K>
type DefaultsPart<D> = Member<D, 'defaults'>
type FieldsOf<T> = T extends unknown ? keyof T & string : never
type RecordFields<D> = keyof CollectionViewRecordOf<D> & string
type Present<T, K extends string> = T extends { readonly [P in K]: infer V } ? V : never

type ParentsOf<F> = F extends { readonly options: { readonly by: infer B extends string } } ? B : never
type FilterParents<D> = ParentsOf<ValuesOf<D, 'filters'>>
type ColumnSorts<D> = D extends { readonly columns: infer C } ? StringMember<ElementOf<C>, 'sort'> : never
type KanbanGroup<D> = D extends { readonly layouts: { readonly kanban?: { readonly groupBy: infer G extends string } } } ? G : never
type WhenOf<T> = T extends { readonly when?: infer W } ? (unknown extends W ? never : FieldsOf<NonNullable<W>>) : never
type WhenFields<D> = WhenOf<ValuesOf<D, 'actions'>> | (D extends { readonly record: { readonly openWhen?: infer W } } ? (unknown extends W ? never : FieldsOf<NonNullable<W>>) : never)
type RecordKeys<D> = StringMember<Member<D, 'record'>, 'key'> | StringMember<Member<D, 'record'>, 'label'>

export type CollectionViewCheck<D> = Rule<Exactly<LabelsPart<D, 'columns'>, CollectionViewColumnIds<D>>, 'labels.columns must name every column id and no other'> &
  Rule<Exactly<LabelsPart<D, 'sorts'>, CollectionViewSortIds<D>>, 'labels.sorts must name every sort id and no other'> &
  Rule<Exactly<LabelsPart<D, 'filters'>, CollectionViewFilterIds<D>>, 'labels.filters must name every filter id and no other'> &
  Rule<Exactly<LabelsPart<D, 'actions'>, CollectionViewActionIds<D>>, 'labels.actions must name every action id and no other'> &
  Rule<
    Exactly<LabelsPart<D, 'views'>, CollectionViewViewIds<D> | (D extends { readonly views?: { readonly all: true } } ? 'all' : never)>,
    'labels.views must name every view id, plus all when views.all is true'
  > &
  Rule<Within<keyof LabelsPart<D, 'options'>, CollectionViewFilterIds<D>>, 'labels.options takes filter ids only'> &
  Rule<Within<ColumnSorts<D>, CollectionViewSortIds<D>>, 'a column sort must be a declared sort id'> &
  Rule<Within<FilterParents<D>, CollectionViewFilterIds<D> | 'view'>, 'a filter options.by must be view or another filter id'> &
  Rule<Within<KanbanGroup<D>, CollectionViewGroupIds<D>>, 'layouts.kanban.groupBy must be a grouping id'> &
  Rule<Within<RecordKeys<D>, RecordFields<D>>, 'record.key and record.label must be record fields'> &
  Rule<Within<WhenFields<D>, RecordFields<D>>, 'a when field must be a record field'> &
  Rule<Within<IdsOfList<Member<D, 'edits'>>, RecordFields<D>>, 'edits must be record fields'> &
  Rule<Within<StringMember<Member<DefaultsPart<D>, 'sort'>, 'id'>, CollectionViewSortIds<D>>, 'defaults.sort.id must be a sort id'> &
  Rule<Within<Exclude<Present<DefaultsPart<D>, 'groupBy'>, null>, CollectionViewGroupIds<D>>, 'defaults.groupBy must be a grouping id'> &
  Rule<Within<Exclude<Present<DefaultsPart<D>, 'view'>, null>, CollectionViewViewIds<D>>, 'defaults.view must be a view id'> &
  Rule<Within<keyof Member<DefaultsPart<D>, 'filters'>, CollectionViewFilterIds<D>>, 'defaults.filters takes filter ids only'> &
  Rule<Within<IdsOfList<Member<DefaultsPart<D>, 'visibleColumns'>>, CollectionViewColumnIds<D>>, 'defaults.visibleColumns takes column ids only'> &
  Rule<Within<Present<DefaultsPart<D>, 'layout'>, CollectionViewLayoutIds<D>>, 'defaults.layout must be a declared layout'>

export declare function defineCollectionView<const D extends CollectionViewInput>(
  definition: D & NoInfer<CollectionViewCheck<D>>,
): D

export type CollectionViewDeepPartial<V> = V extends readonly unknown[]
  ? V
  : V extends object
    ? { readonly [K in keyof V]?: CollectionViewDeepPartial<V[K]> }
    : V

export interface CollectionViewLabelsOf<D> {
  readonly columns: { readonly [K in CollectionViewColumnIds<D>]: string }
  readonly sorts: { readonly [K in CollectionViewSortIds<D>]: string }
  readonly filters: { readonly [K in CollectionViewFilterIds<D>]: string }
  readonly actions: { readonly [K in CollectionViewActionIds<D>]: string }
  readonly views: { readonly [K in CollectionViewViewIds<D> | 'all']?: string }
  readonly options: { readonly [K in CollectionViewFilterIds<D>]?: CollectionViewLabelMap }
}

export interface CollectionViewChangeInput<D> {
  readonly columns?: { readonly [K in CollectionViewColumnIds<D>]?: Partial<Omit<CollectionViewColumnInput, 'id'>> }
  readonly filters?: { readonly [K in CollectionViewFilterIds<D>]?: Partial<CollectionViewFilterInput> }
  readonly actions?: { readonly [K in CollectionViewActionIds<D>]?: Partial<CollectionViewActionInput> }
  readonly labels?: CollectionViewDeepPartial<CollectionViewLabelsOf<D>>
  readonly texts?: CollectionViewDeepPartial<CollectionViewTextsOf<D>>
  readonly defaults?: CollectionViewDefaultsOf<CollectionViewIdsOf<D>>
}

export interface CollectionViewRemoveInput<D> {
  readonly columns?: readonly CollectionViewColumnIds<D>[]
  readonly sorts?: readonly CollectionViewSortIds<D>[]
  readonly filters?: readonly CollectionViewFilterIds<D>[]
  readonly groupings?: readonly CollectionViewGroupIds<D>[]
  readonly actions?: readonly CollectionViewActionIds<D>[]
  readonly views?: readonly CollectionViewViewIds<D>[]
  readonly layouts?: readonly CollectionViewLayoutIds<D>[]
}

export interface CollectionViewAddInput {
  readonly columns?: readonly (CollectionViewColumnInput & { readonly after?: string })[]
  readonly sorts?: readonly string[]
  readonly filters?: { readonly [id: string]: CollectionViewFilterInput }
  readonly actions?: { readonly [id: string]: CollectionViewActionInput }
  readonly views?: readonly string[]
  readonly labels?: Partial<CollectionViewLabelsInput>
}

type MaybeRemoved<R, K extends string> = IdsOfList<Member<R, K>>
type ListIncludes<L, I> = L extends readonly unknown[] ? (number extends L['length'] ? false : I extends L[number] ? true : false) : false
type SurelyRemoved<R, K extends string, TIds> = {
  [I in TIds & string]: [ListIncludes<Member<R, K>, I>] extends [true] ? I : never
}[TIds & string]
type AddedColumns<A> = Member<A, 'columns'> extends infer C ? StringMember<ElementOf<C>, 'id'> : never
type AddedList<A, K extends string> = IdsOfList<Member<A, K>>
type AddedKeys<A, K extends string> = keyof Member<A, K> & string

type RemainingFilters<D, R> = Omit<Member<D, 'filters'>, MaybeRemoved<R, 'filters'>>
type RemainingColumnSorts<D, R> = D extends { readonly columns: infer C }
  ? StringMember<Exclude<ElementOf<C>, { readonly id: MaybeRemoved<R, 'columns'> }>, 'sort'>
  : never

export type CollectionViewExtendCheck<D, R, A> = Rule<
  Within<CollectionViewColumnIds<D> & AddedColumns<A>, never>,
  'add.columns: this id already exists; change it instead'
> &
  Rule<Within<CollectionViewSortIds<D> & AddedList<A, 'sorts'>, never>, 'add.sorts: this id already exists'> &
  Rule<Within<CollectionViewFilterIds<D> & AddedKeys<A, 'filters'>, never>, 'add.filters: this id already exists'> &
  Rule<Within<CollectionViewActionIds<D> & AddedKeys<A, 'actions'>, never>, 'add.actions: this id already exists'> &
  Rule<Within<CollectionViewViewIds<D> & AddedList<A, 'views'>, never>, 'add.views: this id already exists'> &
  Rule<
    Within<StringMember<ElementOf<Member<A, 'columns'>>, 'after'>, Exclude<CollectionViewColumnIds<D>, MaybeRemoved<R, 'columns'>> | AddedColumns<A>>,
    'add.columns after must name a column that stays'
  > &
  Rule<Exactly<Member<Member<A, 'labels'>, 'columns'>, AddedColumns<A>>, 'add.labels.columns must name every added column'> &
  Rule<Exactly<Member<Member<A, 'labels'>, 'sorts'>, AddedList<A, 'sorts'>>, 'add.labels.sorts must name every added sort'> &
  Rule<Exactly<Member<Member<A, 'labels'>, 'filters'>, AddedKeys<A, 'filters'>>, 'add.labels.filters must name every added filter'> &
  Rule<Exactly<Member<Member<A, 'labels'>, 'actions'>, AddedKeys<A, 'actions'>>, 'add.labels.actions must name every added action'> &
  Rule<
    Within<MaybeRemoved<R, 'filters'> & ParentsOf<RemainingFilters<D, R>[keyof RemainingFilters<D, R>]>, never>,
    'remove.filters: another filter takes its options from this one'
  > &
  Rule<Within<MaybeRemoved<R, 'sorts'> & RemainingColumnSorts<D, R>, never>, 'remove.sorts: a column header sorts by this one'> &
  Rule<
    Within<MaybeRemoved<R, 'sorts'> & StringMember<Member<DefaultsPart<D>, 'sort'>, 'id'>, never>,
    'remove.sorts: the definition defaults to this sort'
  > &
  Rule<Within<MaybeRemoved<R, 'groupings'> & KanbanGroup<D>, never>, 'remove.groupings: the kanban groups by this one'>

export type CollectionViewChangeCheck<D, C> = Rule<Within<keyof Member<C, 'columns'>, CollectionViewColumnIds<D>>, 'change.columns takes existing column ids only'> &
  Rule<Within<keyof Member<C, 'filters'>, CollectionViewFilterIds<D>>, 'change.filters takes existing filter ids only'> &
  Rule<Within<keyof Member<C, 'actions'>, CollectionViewActionIds<D>>, 'change.actions takes existing action ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'columns'>, CollectionViewColumnIds<D>>, 'change.labels.columns takes existing column ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'sorts'>, CollectionViewSortIds<D>>, 'change.labels.sorts takes existing sort ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'filters'>, CollectionViewFilterIds<D>>, 'change.labels.filters takes existing filter ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'actions'>, CollectionViewActionIds<D>>, 'change.labels.actions takes existing action ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'views'>, CollectionViewViewIds<D> | 'all'>, 'change.labels.views takes existing view ids only'> &
  Rule<Within<keyof Member<Member<C, 'labels'>, 'options'>, CollectionViewFilterIds<D>>, 'change.labels.options takes existing filter ids only'> &
  Rule<Within<keyof Member<C, 'texts'>, keyof CollectionViewTextsOf<D>>, 'change.texts takes existing text keys only'>

type Without<T, K extends PropertyKey> = { readonly [P in Exclude<keyof T, K>]: T[P] }

export type CollectionViewExtended<D, R, A> = Without<
  D,
  'actions' | 'columns' | 'filters' | 'groupings' | 'layouts' | 'sorts' | 'views' | '__added'
> & {
  readonly columns: readonly (
    | Exclude<ElementOf<Member<D, 'columns'>>, { readonly id: SurelyRemoved<R, 'columns', CollectionViewColumnIds<D>> }>
    | ElementOf<Member<A, 'columns'>>
  )[]
  readonly sorts: readonly (Exclude<CollectionViewSortIds<D>, SurelyRemoved<R, 'sorts', CollectionViewSortIds<D>>> | AddedList<A, 'sorts'>)[]
  readonly filters: Without<Member<D, 'filters'>, SurelyRemoved<R, 'filters', CollectionViewFilterIds<D>>> & Member<A, 'filters'>
  readonly groupings: Without<Member<D, 'groupings'>, SurelyRemoved<R, 'groupings', CollectionViewGroupIds<D>>>
  readonly actions: Without<Member<D, 'actions'>, SurelyRemoved<R, 'actions', CollectionViewActionIds<D>>> & Member<A, 'actions'>
  readonly layouts: Without<Member<D, 'layouts'>, SurelyRemoved<R, 'layouts', CollectionViewLayoutIds<D>>>
  readonly views: Without<Member<D, 'views'>, 'items'> & {
    readonly items: readonly (Exclude<CollectionViewViewIds<D>, SurelyRemoved<R, 'views', CollectionViewViewIds<D>>> | AddedList<A, 'views'>)[]
  }
  readonly __added?: {
    readonly columns: CollectionViewAddedColumnIds<D> | AddedColumns<A>
    readonly actions: CollectionViewAddedActionIds<D> | AddedKeys<A, 'actions'>
  }
}

export declare function extendCollectionView<
  const D extends CollectionViewInput,
  const C extends CollectionViewChangeInput<D> = Record<never, never>,
  const R extends CollectionViewRemoveInput<D> = Record<never, never>,
  const A extends CollectionViewAddInput = Record<never, never>,
>(
  view: D,
  extension: {
    readonly change?: C
    readonly remove?: R
    readonly add?: A
  } & NoInfer<CollectionViewExtendCheck<D, R, A> & CollectionViewChangeCheck<D, C>>,
): CollectionViewExtended<D, R, A>

export declare function initialCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
): CollectionViewStateOf<D>

export declare function nextCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewStateOf<D>,
  change: CollectionViewChangeOf<D>,
): CollectionViewStateOf<D>
```

```ts
import type { ComponentType, ReactNode } from 'react'

import type {
  CollectionViewAction,
  CollectionViewAddedActionIds,
  CollectionViewCatalogNames,
  CollectionViewChangeOf,
  CollectionViewColumnIds,
  CollectionViewIconKeys,
  CollectionViewInput,
  CollectionViewLayoutIds,
  CollectionViewRecordAction,
  CollectionViewRecordOf,
  CollectionViewStateOf,
  CollectionViewTextsOf,
  CollectionViewViewIds,
} from './core'

export type CollectionViewIcon = ComponentType<{ className?: string }>

export interface CollectionViewCatalogOption {
  readonly id: string
  readonly label: string
  readonly icon?: string
}

export type CollectionViewCatalogsOf<D> = { readonly [K in CollectionViewCatalogNames<D>]?: readonly CollectionViewCatalogOption[] }

export interface CollectionViewCellProps<D, TOptions = undefined> {
  record: CollectionViewRecordOf<D>
  labels: WidenText<D['labels']> & CollectionViewLabelsOf<D>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone?: string
  report: (action: CollectionViewRecordAction<D>) => void
}

export interface CollectionViewRecordProps<D, TOptions = undefined> extends CollectionViewCellProps<D, TOptions> {
  selected: boolean
  visibleColumns: readonly string[]
}

export interface CollectionViewSlotProps<D, TOptions = undefined> {
  state: CollectionViewStateOf<D>
  records: readonly CollectionViewRecordOf<D>[]
  labels: WidenText<D['labels']> & CollectionViewLabelsOf<D>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone?: string
  report: (action: CollectionViewAction<D>) => void
}

export type CollectionViewCell<D, TOptions = undefined> = ComponentType<CollectionViewCellProps<D, TOptions>>
export type CollectionViewRecordRenderer<D, TOptions = undefined> = ComponentType<CollectionViewRecordProps<D, TOptions>>
export type CollectionViewSlot = 'beforeRecords' | 'footer' | 'toolbarEnd' | 'toolbarStart'

type RendererLayout = 'calendar' | 'gallery' | 'kanban' | 'list'

export type CollectionViewPartsInput<D, TOptions = undefined> = {
  readonly cells: { readonly [K in CollectionViewColumnIds<D>]: CollectionViewCell<D, TOptions> }
  readonly icons?: { readonly [K in CollectionViewIconKeys<D>]?: CollectionViewIcon }
  readonly slots?: { readonly [S in CollectionViewSlot]?: ComponentType<CollectionViewSlotProps<D, TOptions>> }
  readonly selection?: CollectionViewCell<D, TOptions>
} & ([CollectionViewLayoutIds<D> & RendererLayout] extends [never]
  ? { readonly records?: never }
  : {
      readonly records: {
        readonly [L in CollectionViewLayoutIds<D> & RendererLayout]: CollectionViewRecordRenderer<D, TOptions>
      }
    }) &
  (undefined extends TOptions ? { readonly options?: TOptions } : { readonly options: TOptions })

declare const collectionViewPartsMark: unique symbol

export type CollectionViewParts<D, TOptions = undefined> = CollectionViewPartsInput<D, TOptions> & {
  readonly [collectionViewPartsMark]?: D
}

export declare function defineCollectionParts<const D extends CollectionViewInput, TOptions = undefined>(
  view: D,
  parts: CollectionViewPartsInput<NoInfer<D>, TOptions>,
): CollectionViewParts<D, TOptions>

export interface CollectionViewRun {
  readonly ids: readonly string[]
  readonly choice?: string | readonly string[]
}

type AddedActionHandlers<D> = [CollectionViewAddedActionIds<D>] extends [never]
  ? { actions?: never }
  : { actions: { readonly [K in CollectionViewAddedActionIds<D>]: (run: CollectionViewRun) => void } }

export type CollectionViewProps<D extends CollectionViewInput, TOptions = undefined> = {
  definition: D
  parts: CollectionViewParts<NoInfer<D>, TOptions>
  records: readonly CollectionViewRecordOf<D>[]
  state?: CollectionViewStateOf<D>
  defaultState?: Partial<CollectionViewStateOf<D>>
  onStateChange?: (next: CollectionViewStateOf<D>, change: CollectionViewChangeOf<D>) => void
  onAction?: (action: CollectionViewAction<D>) => void
  catalogs?: CollectionViewCatalogsOf<D>
  counts?: { readonly [K in CollectionViewViewIds<D> | 'all']?: number }
  savedViews?: readonly { id: string; label: string; icon?: ReactNode }[]
  savedViewModified?: boolean
  savedViewsPending?: boolean
  pageCount?: number
  pageSize?: number
  total?: number
  pending?: boolean
  error?: boolean
  filtered?: boolean
  locale?: string
  timeZone?: string
  slots?: { readonly [S in CollectionViewSlot]?: ReactNode }
  className?: string
} & AddedActionHandlers<D>
```

### 5.2 Como a definição escreve cada parte

Na tabela, "exemplo do dono" marca o que o dono escreveu na própria definição de exemplo; o resto é proposta do arquiteto.

| Parte | Na definição |
| --- | --- |
| A chamada | `defineCollectionView({...})`, uma chamada só, como no exemplo do dono abaixo |
| Colunas | `{ id, size, grow, headerHidden, ... }` aparecem no exemplo do dono; os demais membros (`align`, `sort`, `hideable`, `hidden`, `loading`, `icon`) são proposta |
| Ordenações | `sorts: ['newest', 'oldest', 'unread']` (ids, como no exemplo do dono); os rótulos ficam em `labels.sorts`. A direção vive em `state.sort` e em `defaults.sort` (`'asc'` quando ausente); não existe `direction` por ordenação, e um cabeçalho ordenável alterna a direção |
| Filtros | `filters: { [id]: { options, ... } }` (o formato `filters: { read: { options: [...] } }` é o do exemplo do dono). `multiple` e `icon` são proposta. `options` é uma lista de ids de opção, o nome de um catálogo, ou `{ by: 'view' \| <id de filtro>, map: { [id do pai]: ids } }` (proposed); o "tipo depende da categoria" do Inbox é `kind: { options: { by: 'view', map: inboxKindsByCategory } }`, dado que já existe (`inbox-options.ts:37-47`) |
| Ações | `actions: { [id]: { on, ... } }` (o formato `actions: { open: { on: 'row' }, markRead: { on: ['row', 'selection'] } }` é o do exemplo do dono). Decisão do dono, 2026-12-10 (#746): a ação de seleção declara quantos registros aceita (`max`). `when`, `choices` e `icon` são proposta |
| Tipo do registro | `record: { type: collectionViewType<InboxEntry>(), key: 'id', label: 'title' }`; `collectionViewType<T>()` devolve `{}` em tempo de execução e carrega `T` para os tipos (proposed) |
| Regras do registro | `record.openWhen`, `actions.when` e `groupings.moveWhen` são mapas `{ campo: boolean }`; `{ read: false }` quer dizer "aplica, a menos que o campo guarde o booleano oposto", então um campo ausente conta como permitido, como `openable?: boolean` hoje (`blocks/AGENTS.md:138-142`) (proposed) |
| Campos editáveis e eventos | `edits: ['read']` (nomes de campos do registro; o valor é tipado pelo registro) e `events: { upload: collectionViewType<readonly File[]>() }` (proposed) |
| Catálogos | os nomes usados como opções (`options: 'offices'`); o componente os recebe na prop `catalogs` (proposed) |
| Rótulos | `labels` por id (`columns`, `sorts`, `filters`, `options`, `actions`, `views`, `create`), completos por tipo (proposed) |
| Textos | `texts` para as frases do pattern e do domínio, como modelos (`'{first}–{last} de {total}'`), com formas `{ one, other }` resolvidas por `Intl.PluralRules` (hoje `selectedCount` e `viewCountName` são funções, `inbox/labels.ts:91-104`); os padrões pt-BR do pattern preenchem o que a definição não escreve (proposed) |

O exemplo do dono, a chamada de definição (a metade que define; o mapa de partes está na seção 11):

```ts
// inbox.view.ts — sem React
export const inboxView = defineCollectionView({
  columns: [
    { id: 'read', size: 44, headerHidden: true },
    { id: 'entry', size: 420 },
    { id: 'due', grow: true },
  ],
  sorts: ['newest', 'oldest', 'unread'],
  filters: { read: { options: ['read', 'unread'] } },
  actions: { open: { on: 'row' }, markRead: { on: ['row', 'selection'] } },
})
```

É o exemplo do dono com mais linhas: compilado, o mesmo `defineCollectionView` leva também `key`, `record`, `layouts` e `labels`, que o tipo exige. A versão completa do Inbox está na seção 11.

O que a definição guarda, contra o escopo de #751: id, rótulo e regra de abertura do registro (`record`), views (`views`), colunas (`columns`), ordenações (`sorts`), filtros (`filters`), agrupamentos (`groupings`), ações de linha e de seleção (`actions`), rótulos e textos (`labels`, `texts`) e padrões (`defaults`). Cada um dos demais membros é opção (seção 10) ou ponto de extensão do mapa de partes (seção 8).

`groupings.moveWhen` é o recorte por registro de um soltar no kanban: um registro que a regra recusa não é arrastável (legal, crm e projects; seção 10.1). O destino permitido por registro (`stagesForRecord`, só legal) fica fora da definição (seção 10.2).

Decisão do dono, 2026-12-10 (#762): o menu Exibição oferece no kanban todo agrupamento que a definição declara, móvel ou não, e um cartão só arrasta onde o agrupamento permite mover: num agrupamento sem `movable` nenhum cartão arrasta, e num com `movable` só o registro que `moveWhen` aceita. Desfaz o recorte de #804, que oferecia no kanban só os agrupamentos móveis. A decisão supunha que o Tasks só declarasse agrupamentos móveis, mas ele declara também Projeto (`kind`, sem `movable`): Projeto volta ao menu do kanban do Tasks, e agrupado por ele nenhum cartão arrasta.

Tipagem (proposed): na definição, um id de `defaults` fora dela e um rótulo faltando ou sobrando são erro de tipo (a guarda `D & NoInfer<CollectionViewCheck<D>>` mantém a inferência de literais). Em `extendCollectionView`, um id de primeiro nível desconhecido de coluna, filtro, ação, ordenação ou view é erro de tipo, e no estado e na união de ações um id desconhecido também; um campo de edição desconhecido é erro de tipo em `CollectionViewRecordAction`. O que o tipo de `extendCollectionView` não pega está na seção 9.5.

## 6. O estado da tela e seu controle (R3) (proposed)

O estado é `CollectionViewState<TIds>`, no bloco da seção 5 (campos: `layout`, `view`, `savedViewId`, `sort`, `filters`, `search`, `groupBy`, `collapsedGroupIds`, `visibleColumns`, `selectedIds`, `page`, `density`). `CollectionViewDefaultsOf<TIds>` é a parte que uma definição pode predefinir. Os ids vêm da definição de dados: `CollectionViewIdsOf<D>` os lê, e o estado de uma definição é `CollectionViewStateOf<D>`.

**Controle:** o estado é controlado opcionalmente como um objeto inteiro. Com `state`, o componente é controlado: desenha `state` e só reporta. Sem `state`, o componente guarda o objeto inteiro, partindo de `defaultState` por cima de `initialCollectionViewState(definition)`, e ainda reporta cada mudança. Não há controle por campo: o controle por campo é o que produz hoje de 5 a 46 callbacks. Razões para não ser só controlado: o done-when de #749 pede uma story que renderiza "só a partir de uma definição", a story de referência do `ASSEMBLY.md` precisa ser autocontida, e o contrato de hoje guarda o valor localmente quando ele falta (`blocks/AGENTS.md:138-142`; skill `collection.md:3`). Âncora e período do calendário (agenda e finance) ficam fora do estado (seção 10).

## 7. Um gesto, uma mudança (R4)

As regras 1 a 7, a tabela 7.3 e, na regra 8, tudo exceto o `max` são proposta do arquiteto. Da regra 8 o dono decidiu só que a ação declara quantos registros aceita.

### 7.1 Os tipos da mudança e da ação

`CollectionViewChange<TIds>` (o que o usuário fez ao estado da tela) e `CollectionViewAction<D>` (o que ele pede ao consumidor que faça com dados) estão no bloco da seção 5; `CollectionViewAction<D>` e `CollectionViewRecordAction<D>` recebem só a definição, sem mapa de tipos. Dois canais: `onStateChange(next, change)` para o que muda o estado da tela, e `onAction(action)` para o que pede ao consumidor que faça algo com dados (abrir, rodar uma ação, editar uma célula, mover um cartão, criar, salvar uma view, tentar de novo).

### 7.2 A regra

1. Um gesto chama `onStateChange(next, change)` no máximo uma vez e `onAction(action)` no máximo uma vez; quando chama os dois, o estado vem primeiro. `change` nomeia o que o usuário fez; `next` é o estado seguinte inteiro e pode diferir em mais de um campo. `run.action` exclui as ações que o consumidor acrescentou com `extendCollectionView`: essas vão ao handler `actions[id]({ ids, choice })` do componente, nunca a `onAction`. A regra vale do mesmo jeito: um gesto reporta no máximo uma ação, em um canal só.
2. `next` é sempre `nextCollectionViewState(definition, state, change)`. O componente nunca reporta a partir de um efeito, na montagem, nem por um gesto que não muda nada (escolher a ordenação já ativa).
3. A página volta para 1 em `view`, `savedView`, `sort`, `filter`, `clearFilters`, `resetSettings`, `search`, `groupBy` e `pageSize` (skill `collection.md`, "Page reset"). `layout` mantém view, filtros, ordenação, busca, seleção e página ("trocar de layout mantém os filtros", #758).
4. Um valor de filtro que as opções não oferecem mais em `next` é descartado (no `multiple`, saem os ids não oferecidos). Assim "trocar a categoria limpa o filtro de tipo" (#756; hoje `inbox.tsx:135-139`) vira regra da definição, sem código só do Inbox: as opções de tipo do Inbox são dado, `kind: { options: { by: 'view', map: inboxKindsByCategory } }`, e a regra lê `options.by` e `options.map`. Um filtro cujas opções estão vazias (catálogo ainda carregando) mantém o valor.
5. Trocar para `kanban` sem um `groupBy` movível define `groupBy` como `layouts.kanban.groupBy`. Mudar `groupBy` esvazia `collapsedGroupIds`. Decisão do dono, 2026-12-26: o agrupamento é de cada layout, não da coleção. `layoutGroupBy` guarda o de cada layout ao sair dele, e uma tabela sem agrupamento volta do kanban sem agrupamento.
6. **Seleção depois de uma ação de seleção: limpa.** Toda ação de seleção limpa a seleção e depois reporta: `onStateChange(next, { type: 'select', selectedIds: [], cause: 'action' })` e em seguida `onAction({ type: 'run', ... })`. É o comportamento de hoje nos três pilotos: o Inbox chama `clearSelection()` antes de `onOpen` e `onMarkRead` (`inbox-selection-actions.tsx:36,51`); Documents e Tasks embrulham cada item em `apply`, que chama `onDone()` antes do relatório (`documents-selection-actions.tsx:41-46`, `tasks-selection-actions.tsx:50-55`).
7. Criar, renomear, duplicar, atualizar e excluir uma view salva são ações, não mudanças de estado: o estado só muda quando as `savedViews` do consumidor mudam. Escolher uma view salva é mudança de estado; o consumidor aplica o estado guardado passando `state` (um block nunca aplica uma view salva, `blocks/AGENTS.md`).
8. **Limite de uma ação de seleção.** Decisão do dono, 2026-12-10 (#746): a ação declara quantos registros aceita (`max`). Proposta do arquiteto (proposed): uma ação de seleção é oferecida desabilitada quando a seleção tem mais registros que `max`, ou quando nenhum registro selecionado passa em `when`; `run.ids` traz só os registros selecionados que passam em `when`. É o Inbox de hoje: Abrir fica desabilitado, a menos que exatamente uma entrada abrível esteja selecionada (`inbox-selection-actions.tsx:21`, `:31`); Marcar como lida fica desabilitado sem entrada não lida e reporta só os ids não lidos (`:22-24`, `:45`).

### 7.3 Gesto × mudança

Gestos das toolbars, dos view switchers, das barras de ações e das áreas de registro de Inbox, Documents e Tasks. Cada gesto vira no máximo uma mudança de estado e no máximo uma ação; "nenhuma" quer dizer que o gesto não reporta nada naquele canal.

| # | Gesto (UI) | Domínios | Mudança de estado (`onStateChange`) | `next` difere em | Ação (`onAction`) |
| --- | --- | --- | --- | --- | --- |
| 1 | Escolher uma view no switcher (Inbox categoria; Documents Documentos, Links, Mídia, Notas) | inbox, documents | `view` | view; página 1; filtros não mais oferecidos descartados (Inbox: tipo fora da categoria) | nenhuma |
| 2 | Escolher "Todas as categorias" / "Todos" | inbox, documents | `view` (`null`) | view; página 1 | nenhuma |
| 3 | Escolher "todas" no view switcher de Tasks (`tasks.tsx:532`, `onSavedViewSelect(null)`) | tasks | `savedView` (`null`) | savedViewId `null`; página 1 | nenhuma |
| 4 | Escolher uma view salva | documents, tasks | `savedView` | savedViewId; página 1 | nenhuma |
| 5 | Criar, renomear, duplicar, atualizar, excluir uma view salva | documents, tasks | nenhuma | — | `savedView` com a operação |
| 6 | Trocar o layout (Tabela / Galeria; Lista / Kanban / Tabela) | documents, tasks | `layout` | layout; groupBy do layout que entra (o dele, ou o padrão); filtros, ordenação, seleção e página mantidos | nenhuma |
| 7 | Escolher uma ordenação em Ordenação | inbox, documents, tasks | `sort` | sort; página 1 | nenhuma |
| 8 | Alternar a direção da ordenação ou clicar num cabeçalho ordenável (uma coluna com `sort`; o clique inverte a direção da ordenação ativa ou escolhe a da coluna, seção 8.2) (#769) | tasks, marketing, projects, revenue, team | `sort` | sort; página 1 | nenhuma |
| 9 | Escolher um valor de filtro único (Inbox Lidas, Motivo, Recebidas; Documents criador; Tasks Status, Prioridade, Responsável, Tipo) | inbox, documents, tasks | `filter` | filters[id]; página 1 | nenhuma |
| 10 | Alternar um valor de um filtro múltiplo (Documents Tipo) | documents | `filter` (o valor é o array seguinte) | filters.type; página 1 | nenhuma |
| 11 | Limpar filtros (motivo do menu `clear`) | inbox, documents, tasks | `clearFilters` | filters → `{}`; página 1 | nenhuma |
| 12 | Redefinir (motivo do menu `reset`) | inbox, documents, tasks | `resetSettings` | sort, filters, groupBy, visibleColumns, density, pageSize → padrões da definição; página 1 | nenhuma |
| 13 | Escolher um agrupamento em Agrupar | documents, tasks | `groupBy` | groupBy; collapsedGroupIds `[]`; página 1 | nenhuma |
| 14 | Recolher ou expandir o cabeçalho de um grupo | documents, tasks | `collapseGroup` | collapsedGroupIds | nenhuma |
| 15 | Alternar uma coluna em Colunas exibidas, ou Mostrar todas (motivo `showAll`) | tasks | `visibleColumns` | visibleColumns | nenhuma |
| 16 | Salvar preferência | documents, tasks | nenhuma | — | `savePreference` com o estado |
| 17 | Novo / item do menu de criar (Nova nota, Nova página, Novo link; opções de criar de Tasks) | documents, tasks | nenhuma | — | `create` com a opção |
| 18 | Enviar arquivo | documents | nenhuma | — | `event` `upload` (do slot `toolbarEnd`) |
| 19 | Selecionar uma linha, selecionar a página, limpar a seleção (X da barra de ações) | inbox, documents, tasks | `select` | selectedIds | nenhuma |
| 20 | Ações de seleção do Inbox: Abrir (um registro abrível, `max: 1`), Marcar como lida | inbox | `select` (`[]`, causa `action`) | selectedIds `[]` | `run` `open` / `markRead` com os ids |
| 21 | Ações de seleção de Documents: Renomear (um registro), Baixar, Fixar, Excluir (`documents-selection-actions.tsx:48-82`) | documents | `select` (`[]`, causa `action`) | selectedIds `[]` | `run` `rename` / `download` / `pin` / `delete` com os ids |
| 22 | Ações de seleção de Tasks: Concluir (`tasks-selection-actions.tsx:122-128`, status `done`), Status, Prioridade, Tipo, Responsáveis, Excluir | tasks | `select` (`[]`, causa `action`) | selectedIds `[]` | `run` `complete` (sem escolha), ou `status` / `priority` / `kind` / `assignees` com `choice`, ou `delete` |
| 23 | Rodar uma ação de linha no menu da linha (Documents Abrir, Renomear, Compartilhar, Baixar, Fixar, Desafixar, Excluir) | documents | nenhuma | — | `run` com `[id]` |
| 24 | Desafixar pelo botão da faixa de fixados (`documents-pinned.tsx:83-94`, `onPinnedChange(id, false)`) | documents | nenhuma | — | `run` `unpin` com `[id]` |
| 25 | Abrir um registro (linha, título, cartão da galeria, item fixado) | inbox, documents, tasks | nenhuma | — | `open` |
| 26 | Alternar lida numa linha (ponto de lida do Inbox) | inbox | nenhuma | — | `edit` `read` |
| 27 | Mudar um campo na célula (Tasks Status, Prioridade, Responsáveis, Prazo, Tipo, Tags) | tasks | nenhuma | — | `edit` com o campo |
| 28 | Soltar um cartão do kanban em outra coluna (só um registro que `groupings.moveWhen` aceita é arrastável) | tasks | nenhuma | — | `move` |
| 29 | Mudar de página | inbox, documents, tasks | `page` | page | nenhuma |
| 30 | Tentar novamente depois de um erro | inbox, documents, tasks | nenhuma | — | `retry` |
| 31 | Escolher a altura das linhas (item `density` do menu de exibição, só nas abas tabela e data grid, com `density: true`) (#770) | inventory, marketing, projects, revenue, support, team | `density` | density; página, seleção e o resto mantidos | nenhuma |
| 32 | Confirmar um valor numa célula editável (Enter ou sair do campo; Esc desfaz sem relatar) (#770) | inventory | nenhuma | — | `edit` com o campo; o rascunho e o erro voltam nos `records` (seção 8.1) |
| 33 | Soltar uma linha em outra posição, pela alça ou pelo teclado (espaço, setas, espaço; Esc cancela sem relatar), com `reorder: true` (#769) | support | nenhuma | — | `reorder` com `id`, `fromIndex`, `toIndex` e `overId` (seção 8.2) |
| 34 | Expandir ou recolher uma linha com sub-registros (#769) | projects | `expand` | expandedIds; página, seleção e o resto mantidos | nenhuma |
| 35 | Alternar "Mostrar sub-registros" no menu de exibição (item `subRecords`, só nas abas tabela e data grid, com `subRecords.hideable`) (#769) | projects | `showSubRecords` | showSubRecords; página, seleção e expandedIds mantidos | nenhuma |
| 36 | Escolher um tamanho em "Linhas por página" no rodapé, com `pageSizes` (#769, seção 8.3) | marketing, projects, support, team | `pageSize` | pageSize; página 1 | nenhuma |

Gestos que tocam dois campos, os que o contrato cita: o #1 (view, página e filtro de tipo), o #6 (o layout mantém os filtros) e o #9 (o filtro reinicia a página). Hoje o #11 dispara um callback por filtro ativo (`inbox-toolbar.tsx:113-128`; `tasks-toolbar.tsx:368-409` chama cada `on*FilterChange` que difere); passa a ser uma mudança só. Os gestos #20 a #22 são os únicos que usam os dois canais, o estado primeiro. `resetSettings` (#12) devolve também `showSubRecords` e `pageSize` ao padrão e mantém `expandedIds`.

## 8. Pontos de extensão: o mapa de partes (R5)

Decisão do dono, 2026-12-10 (#746): células, ícones e encaixes (slots) ficam num segundo objeto, indexado pelos mesmos ids da definição, o mapa de partes (`defineCollectionParts`); a definição só nomeia ids e chaves de ícone. O resto desta seção é proposta do arquiteto (proposed): os membros `records`, `selection` e `options` do mapa, as assinaturas (o bloco `parts.ts` da seção 5) e a regra de compilação (uma coluna sem célula, ou um layout com renderizador de registro sem o renderizador, não compila). A célula de seleção tem uma resposta do dono, marcada na linha.

| Ponto | Onde | Assinatura | Domínios que precisam |
| --- | --- | --- | --- |
| Célula | `parts.cells[columnId]`, exigida para todo id de coluna | `ComponentType<CollectionViewCellProps<D, TOptions>>`: `{ record, labels, texts, catalogs, icons, options, locale, timeZone?, report(CollectionViewRecordAction<D>) }` | os 13 |
| Renderizador de registro por layout | `parts.records.list`, `.gallery`, `.kanban`, `.calendar`, exigido para cada um desses layouts que a definição declara | `ComponentType<CollectionViewRecordProps<D, TOptions>>` (props da célula mais `selected` e `visibleColumns`) | tasks, agenda, crm (lista); documents (galeria); tasks, crm, legal, projects (kanban); agenda (calendário) |
| Ação de linha e de seleção | dado na definição: `actions[id].on`, `max`, `when`, `choices` | reportada como `{ type: 'run', action, ids, choice? }` | linha: documents, finance, inventory, marketing, projects, revenue, support; seleção: crm, documents, finance, inbox, legal, projects, revenue, support, tasks |
| Ação que o consumidor acrescenta | `extendCollectionView(..., { add: { actions } })` mais a prop `actions[id]` do componente | `(run: { ids, choice? }) => void`, exigida pelo tipo | — |
| Controle extra da toolbar, conteúdo antes dos registros, rodapé | `parts.slots.toolbarStart`, `toolbarEnd`, `beforeRecords`, `footer`; conteúdo no nível da tela pela prop `slots` do componente (`ReactNode`) | `ComponentType<CollectionViewSlotProps<D, TOptions>>` com `{ state, records, labels, texts, catalogs, icons, options, locale, timeZone?, report(CollectionViewAction<D>) }` | `toolbarStart`/`toolbarEnd`: documents (menu de criar, envio), agenda (navegação de período, Cancelar), finance (Exportar), revenue (condições), marketing, support (Exportar); `beforeRecords`: documents (faixa de fixados), revenue regions (resumo), crm e finance (aviso dado pelo consumidor); `footer`: inventory (salvar e descartar rascunhos, #770), inbox (linha de erro ao marcar) |
| Cabeçalho da coluna do kanban | `parts.slots.kanbanGroup`. Decisão do dono, 2026-12-10 (#762): um ponto de extensão do mapa de partes, não uma opção, então a regra de corte não se aplica; recebe a coluna e os registros dela e pode reportar ações, como criar no estágio da coluna | `ComponentType<CollectionViewKanbanGroupProps<D, TOptions>>`: as props de um slot mais `group: { groupBy, value, label, records }`, com `value` o id da opção da coluna (`null` na coluna dos registros sem valor); desenhado no cabeçalho de cada coluna, depois dos controles da própria coluna, e só aceito por uma definição que declara o kanban | crm (soma do estágio, Novo lead em {etapa}) |
| Ícone | `parts.icons[chave]`; as chaves são os ids de view, `all` e toda string de `icon` que a definição nomeia | `ComponentType<{ className?: string }>` | inbox, crm, finance, inventory, legal, tasks |
| Célula de seleção | `parts.selection`. Decisão do dono, 2026-12-10 (#746): "Pelo mapa de partes do Projects", ou seja, o Projects tasks troca a célula de seleção no mapa de partes para a seleção só de nível superior; a definição não ganha `canSelect` | `CollectionViewCell<D, TOptions>` | projects (tasks) |
| Ajustes de apresentação das células | `parts.options` (Inbox `dueToneClasses`), tipados pelo `TOptions` das células; exigidos quando as células precisam deles | `TOptions` | inbox |
| Evento só do domínio | `events` na definição, reportado por uma célula, renderizador ou slot | `{ type: 'event', event, payload }` | documents (`upload`), agenda (`reschedule`, #763); o `ruleMove` do support virou a ação `reorder` (#769, seção 8.2) |
| Linha de grupo da tabela | `parts.slots.tableGroup`. Decisão do dono, 2026-12-11 (#769): um ponto de extensão do mapa de partes, no modelo de `kanbanGroup` | `ComponentType<CollectionViewTableGroupProps<D, TOptions>>`: as props de um slot mais `group: { groupBy, value, label, records }` e `column`; desenhado uma vez por coluna da definição depois da que leva o rótulo do grupo, nas duas tabelas, e só aceito por uma definição que declara `datatable` ou `datagrid` e um agrupamento (seção 8.2) | revenue regions (subtotais por coluna) |
| Meta de coluna do layout | removida: seu único uso era `grow`, agora um membro da coluna | — | — |

### 8.1 Rascunho e erro de uma célula editável (#770) (proposed)

Uma célula editável muda um dado, e o dado é do consumidor (seção 7.1). O rascunho (o valor que a pessoa confirmou na célula e que ainda não foi salvo) e o erro da célula (a recusa do consumidor ou do servidor) são dados do consumidor e chegam à célula como **campos do registro** que ele passa em `records`, tipados por `record.type`. O pattern não guarda, não compara e não conta rascunhos. O Inventory de hoje já desenha assim (`inventory.tsx`: `products.map((product) => ({ ...product, ...drafts[product.id], saved: product }))`); o erro, hoje na prop `cellErrors`, passa a ser mais um campo:

```ts
type InventoryEditableField = 'price' | 'stock'

interface InventoryRow extends InventoryProduct {
  readonly saved: Pick<InventoryProduct, InventoryEditableField>
  readonly errors?: { readonly [F in InventoryEditableField]?: string }
}

const inventoryView = defineCollectionView({
  record: { type: collectionViewType<InventoryRow>(), key: 'id', label: 'name' },
  edits: ['price', 'stock'],
  // ...
})
```

Um gesto, uma ação: a célula confirma o valor e reporta `report({ type: 'edit', id, field, value })`, com `field` um id de `edits` e `value` do tipo do campo no registro (`number` aqui; a célula converte o texto digitado). O consumidor guarda o rascunho e devolve `records` com o valor novo, ou devolve o registro com `errors[field]` quando recusa. Nenhuma mudança de estado: `onStateChange` não é chamado. O texto que a pessoa digita e ainda não confirmou, com a validação a cada tecla, é estado do campo dentro da célula e não sai dela. Salvar e descartar os rascunhos ficam no rodapé: `parts.slots.footer`, que reporta um `event` declarado em `events`, ou o `slots.footer` da tela quando a contagem passa da página na tela, porque o pattern recebe só uma página.

| Canal | Por que sim ou não |
| --- | --- |
| campo do registro (escolhido) | já existe: `records` é do consumidor e cada célula já recebe `record`; tipado pelo registro e sem React; nada novo no formato |
| estado (`state.drafts`, `state.errors`) | não: o estado é da tela, não dos dados. `savePreference` o grava, `resetSettings` o redefine e o hook o guarda quando não controlado, então o pattern passaria a guardar dados; e uma edição reportaria nos dois canais, contra a regra 1 da seção 7.2 |
| opção do mapa de partes (`parts.options`) | não: o mapa de partes é declarado uma vez, no módulo; `options` são ajustes de apresentação, e uma opção que muda a cada edição recria as colunas da tabela inteira |
| slot | não para a célula: um slot desenha uma vez por tela (ou por coluna do kanban), não por célula; serve ao rodapé de salvar e descartar |

Estados ilegais: `edit.field` só aceita ids de `edits` e `value` só o tipo do campo, então o relato de um rascunho de campo não editável não compila; o consumidor tipa `errors` pela mesma união de `edits`, então um erro só existe para uma célula editável; e, como o pattern não guarda cópia do rascunho, não há duas fontes que possam divergir. A célula desenha o próprio editor; o campo de texto e número que as duas tabelas já usam (`collection/shared/components/editable-input-cell`) serve, com a mensagem de erro, `aria-invalid` e `data-invalid` na célula. A story `Patterns/CollectionView/DataGrid` (#770) mostra uma edição e uma edição recusada.

### 8.2 Ordenação pelo cabeçalho, linha de grupo, reordenar e sub-registros (#769)

Decisão do dono, 2026-12-11 (#769): o pattern ganha quatro coisas que Marketing, Revenue, Support, Team e Projects desenham hoje, para que cada tela fique como está: a ordenação pelo cabeçalho, um slot da linha de grupo da tabela, reordenar linhas e linhas expansíveis com sub-registros. A regra de corte (seção 10) não se aplica a elas, por essa decisão. As formas abaixo, os nomes e as regras de tipo são proposta do arquiteto (proposed); o que o dono fixou está citado em cada item.

**1. Ordenação pelo cabeçalho.** Do dono: o cabeçalho de uma coluna declarada ordena, e o clique reporta a mesma mudança `sort` do menu Exibição, então só existe um estado de ordenação. `columns[i].sort` volta como o bloco da seção 5.1 o escreve:

```ts
interface CollectionViewColumnInput {
  // ...
  readonly sort?: string // o id de uma ordenação de `sorts`
}
```

- O clique no cabeçalho de uma coluna com `sort` reporta `onStateChange(next, { type: 'sort', sort })`, uma vez, e nenhuma ação. Se `state.sort.id` já é a ordenação da coluna, a direção inverte; senão a direção é a que o menu Exibição reporta ao escolher a mesma ordenação: a de `defaults.sort` quando é a ordenação padrão, senão `asc` (`lib/header-sort.ts`). A mudança segue as regras da seção 7.2 (página 1, seleção limpa); o cabeçalho não limpa a ordenação, como o menu também não.
- O cabeçalho é um botão com o rótulo da coluna e a seta da direção; a `th` da tabela e a `columnheader` do data grid levam `aria-sort` (`ascending` ou `descending`) só na coluna cuja `sort` é `state.sort.id`. A tabela não ordena: a instância roda com `manualSorting`, e o estado de ordenação do TanStack só espelha `state.sort` para o `aria-sort`.
- Tipo: `a column sort must be a declared sort id`; `a column with a hidden header cannot sort` (um cabeçalho escondido não tem onde clicar). No `extend`: `remove.sorts: a column header sorts by this one`, `change.columns[id].sort` só aceita ids de ordenação e `add.columns[i].sort` só uma ordenação que fica ou uma acrescentada. A execução confere as mesmas regras em `defineCollectionView`.
- Fato do código: Marketing, Revenue renewals, Team e Projects queue ordenam hoje pelo submenu Ordenação do menu Exibição (`DataGridSortSubmenu`, `marketing-toolbar.tsx:81`; `projects-queue-toolbar.tsx:156-164`); o cabeçalho do `DataTable` é texto (`data-table.tsx`, `flexRender(header.column.columnDef.header)`), e as colunas desses domínios passam `header: title(id)`. O clique no cabeçalho é novo nessas telas; a ordenação pelo menu continua.

**2. Slot da linha de grupo da tabela.** Do dono: um slot da linha de grupo da tabela e do data grid, no modelo de `parts.slots.kanbanGroup`, tipado, que recebe o grupo (`groupBy`, `value`, `label`, `records`) e preenche células por coluna, para os subtotais ficarem sob as suas colunas.

```ts
interface CollectionViewTableGroupProps<D, TOptions> extends CollectionViewSlotProps<D, TOptions> {
  group: {
    readonly groupBy: CollectionViewGroupIds<D>
    readonly value: string // o id da opção; a tabela não abre grupo para registros sem valor
    readonly label: string
    readonly records: readonly CollectionViewRecordOf<D>[] // os do grupo na página
  }
  column: CollectionViewColumnIds<D> // a coluna sob a qual a célula desenha
}

parts.slots.tableGroup?: ComponentType<CollectionViewTableGroupProps<D, TOptions>>
```

- Com o slot, a linha de grupo das duas tabelas tem uma célula por coluna visível (o `renderGroupCell` que `DataTable` e `DataGrid` já têm): o rótulo, a seta e a contagem ficam na primeira coluna que não é `select`, `actions` nem `drag`, e o slot desenha uma vez em cada coluna da definição depois dela; nas colunas `select`, `actions` e `drag` nada desenha. Sem o slot a linha de grupo é a de hoje, uma célula só.
- `value` é `string`, não `string | null` como no kanban: a tabela junta um registro sem valor ao grupo aberto (`getRowGroup` devolve `null`) e não desenha linha para ele. O id é o valor do campo do agrupamento no primeiro registro do grupo (todos os registros de uma linha de grupo têm o mesmo rótulo); sem registro, a reserva é a tabela de ida e volta de `lib/group-labels.ts`. `records` são os registros do grupo na página, recolhido ou não, como as contagens; um sub-registro (item 4) não entra.
- Tipo: o slot só é aceito por uma definição que declara `datatable` ou `datagrid` e ao menos um agrupamento; nas outras ele é `never`. Ele reporta pelo mesmo `report` de todo slot; o pattern não acrescenta nada ao estado por ele.

**3. Reordenar linhas.** Do dono: reordenar é opcional e vale no layout de tabela; cada movimento reporta uma ação por `onAction`, com as posições; o pattern nunca reordena os registros, o consumidor passa o novo array; o teclado e os nomes acessíveis de hoje ficam.

```ts
interface CollectionViewInput {
  // ...
  readonly reorder?: boolean
}

// em CollectionViewAction<D>, só quando D declara `reorder: true`
{ type: 'reorder'; id: string; fromIndex: number; toIndex: number; overId: string }
```

- `fromIndex` e `toIndex` são posições em `records` (a página que o consumidor passou, na ordem dada); `overId` é o registro sobre o qual a linha caiu, a referência estável. É a forma de `onRuleMove` do Support (`{ ruleId, fromIndex, toIndex, overRuleId }`) com os nomes do vocabulário de ações (`id` como em `open`, `move` e `edit`). O nome é `reorder`, não `move`: `move` já é a ação do kanban, com `groupBy` e `to` do agrupamento, e uma união com dois `move` de formas diferentes obrigaria o consumidor a estreitar duas vezes.
- Um gesto, uma ação: soltar a linha em outra posição, pelo ponteiro ou pelo teclado (espaço pega, setas movem, espaço ou Tab soltam, Esc cancela; o sensor do `RowDragHandle` que o Support já usa), reporta uma `reorder` e nenhuma mudança de estado. Soltar no lugar, cancelar ou soltar fora não reporta nada. A linha volta: só `records` novos a movem.
- A alça vem da coluna `drag` de `createDataTableRowDragColumn`, a primeira da tabela, com o nome `texts.reorder.handle` e o cabeçalho `texts.reorder.column`; as falas do arrasto (`instructions`, `start`, `over`, `drop`, `cancel`) são `texts.reorder.*`, com `{label}`, `{position}` e `{total}`. O vocabulário dá os padrões neutros em gênero; o Support troca por `texts` ("Regra {label} pega na posição...").
- As alças ficam desabilitadas sem `onAction`, enquanto a tela tem uma ordenação (`state.sort` não nulo), um agrupamento (`state.groupBy`) ou carrega: a ordem na tela não é a dos dados.
- Tipo e execução: `reorder needs the datatable layout`; `reorder draws on the datatable only; remove the datagrid layout` (a coluna `drag` seria uma coluna morta no data grid, cuja alça procura outra linha); `reorder cannot combine with sub-records` (com a árvore, as posições contam sub-registros e deixam de ser índices de `records`); o id `drag` fica reservado (só execução, como `select` e `actions`). No `extend`: `remove.layouts: reorder draws on the datatable`.

**4. Linhas expansíveis com sub-registros.** Do dono: uma linha expande para mostrar os seus sub-registros abaixo dela; `expanded` é estado controlado com uma mudança por clique; o botão é o `DataTableExpandToggle`; o arquiteto decide se a chave "Mostrar subtarefas" é estado do pattern ou um slot do domínio.

```ts
interface CollectionViewRecordInput {
  // ...
  readonly subRecords?: {
    readonly field: string // o campo do registro com a lista de sub-registros, do mesmo tipo
    readonly hideable?: boolean // oferece "Mostrar sub-registros" no menu Exibição
  }
}

interface CollectionViewState {
  // ...
  expandedIds: readonly string[]
  showSubRecords: boolean
}

type CollectionViewChange =
  // ...
  | { type: 'expand'; id: string; expanded: boolean }
  | { type: 'showSubRecords'; showSubRecords: boolean }

interface CollectionViewDefaultsInput {
  // ...
  readonly showSubRecords?: boolean // padrão true
}
```

- O clique no botão de uma linha reporta `{ type: 'expand', id, expanded }` uma vez, e nenhuma ação; a mudança guarda o id em `expandedIds` (ou o tira) e mantém o resto, a seleção e a página inclusive. `expandedIds` aceita o id de um sub-registro, que também expande. Como `collapsedGroupIds`, fica fora de `defaults` e `resetSettings` não o limpa.
- O botão é o `DataTableExpandToggle`, desenhado pelo pattern em volta da célula da primeira coluna visível que não é `select`, `actions` nem `drag`, nas duas tabelas, com o recuo da profundidade e o nome `texts.expandRecord` ou `texts.collapseRecord` (`{label}`, o rótulo do registro). O data grid desenha o mesmo botão da tabela: os dois são iguais, menos o `data-slot`.
- Os sub-registros vêm de `record[subRecords.field]`, nos `records` que o consumidor passa; o pattern os desenha abaixo do pai só nas tabelas. Um sub-registro não está em `records`, então, pela regra "a seleção é uma página", não é selecionável: a caixa dele fica desabilitada e selecionar o pai não o seleciona.
- **A chave "Mostrar subtarefas" é estado do pattern** (`state.showSubRecords`, a mudança `showSubRecords`), não um slot. Razões: (1) é uma preferência de exibição da tela, como `density` e `visibleColumns`, não um dado: `savePreference` a grava e `resetSettings` a devolve ao padrão, como o Projects faz hoje com a chave no schema do menu (`projects-queue-schema-ui.ts:104-118`, `defaults.subtasks: true`); (2) a chave está hoje dentro do menu Exibição, e o menu é desenhado pelo pattern e não tem slot, então um slot a tiraria do lugar e a tela deixaria de ser a de hoje; (3) ela decide se o pattern monta a árvore (`getSubRows`), uma decisão de desenho do pattern: com ela desligada, as linhas não têm botão nem recuo, e o consumidor não precisa tirar os sub-registros dos `records` (hoje o Projects os tira, `projects-queue.tsx:112-115`). Com `subRecords.hideable: true`, o menu Exibição oferece o item `subRecords` (rótulo `texts.showSubRecords`) só nas abas `datatable` e `datagrid`, as únicas que desenham a árvore; sem `hideable` o item não aparece e o estado continua `true`, salvo `defaults.showSubRecords` ou um estado passado. A mudança mantém página e seleção.
- Tipo: `record.subRecords.field must name a record field that holds a list of records` (o campo, sem `undefined`, é uma lista do tipo do registro). Tipo e execução: `sub-records need the datatable or the datagrid layout`; no `extend`, `remove.layouts: sub-records need the datatable or the datagrid layout`.
- Numa tabela agrupada, um sub-registro segue o pai: `getRowGroup` devolve `null` para um registro que não está em `records`, então ele entra no grupo aberto e fica fora da contagem e dos `records` do `tableGroup`.
- Com a árvore, o data grid tem `role="treegrid"` (fato da story `SubRecords`); a tabela continua `table`.
- Fato do código: `useTable` do TanStack junta as opções novas sobre as anteriores (`@tanstack/react-table` 9.2.4, `useTable.js:59-62`), então o `getSubRows` que `useDataTable` deixa de passar quando a árvore desliga ficaria no lugar. O pattern passa `getSubRows` sempre por `tableOptions`, com uma função vazia quando `showSubRecords` é `false`.

| Acréscimo | Definição (`types/definition.ts`) | Estado (`types/state.ts`) | Mapa de partes (`types/parts.ts`) | Relato |
| --- | --- | --- | --- | --- |
| ordenação pelo cabeçalho | `columns[i].sort` | — (usa `sort`) | — | `onStateChange` `sort` |
| linha de grupo | — | — | `slots.tableGroup` | o que o slot reportar |
| reordenar | `reorder`, `texts.reorder` | — | — | `onAction` `reorder` |
| sub-registros | `record.subRecords`, `defaults.showSubRecords`, `texts.expandRecord`, `texts.collapseRecord`, `texts.showSubRecords` | `expandedIds`, `showSubRecords` | — | `onStateChange` `expand` e `showSubRecords` |

As stories `Patterns/CollectionView/HeaderSort`, `TableGroup`, `Reorder` e `SubRecords` mostram cada gesto com o seu relato.

### 8.3 Linhas por página (#769)

Decisão do dono, 2026-12-11 (PR #815): o rodapé ganha o seletor "Linhas por página", com `pageSize` no estado do pattern, como a densidade entrou: o tamanho no estado, um padrão em `defaults`, as opções declaradas na definição, uma mudança `{ type: 'pageSize', pageSize }` que também volta `page` para 1, o texto do rótulo, o seletor só quando a definição declara as opções, e `savePreference` e `resetSettings` tratando o tamanho como a densidade. Team, Marketing, Support e Projects mostram o seletor hoje, pelo `DataGridPagination` de `data-grid` (`team.tsx:154-156`, `marketing.tsx:176-178`, `support-tickets.tsx:322-324`, `projects-queue.tsx:159-161`). O dono recusou tirar a página e o tamanho do estado para um slot do rodapé (PR #816). Os nomes e as regras de tipo abaixo são proposta do arquiteto (proposed).

```ts
interface CollectionViewInput {
  // ...
  readonly pagination?: boolean
  readonly pageSizes?: readonly number[] // as opções do seletor; pede `pagination: true`
}

interface CollectionViewDefaultsInput {
  // ...
  readonly pageSize?: number // um de `pageSizes`; sem ele, o primeiro
}

type CollectionViewPageSizes<D> = D extends { readonly pageSizes?: infer S } ? ElementOf<S> & number : never

interface CollectionViewIds {
  // ...
  pageSize: number | null
}

interface CollectionViewIdsOf<D> {
  // ...
  pageSize: [CollectionViewPageSizes<D>] extends [never] ? null : CollectionViewPageSizes<D>
}

interface CollectionViewState<TIds> {
  // ...
  pageSize: TIds['pageSize']
}

type CollectionViewChange<TIds> =
  // ...
  | (TIds['pageSize'] extends null ? never : { type: 'pageSize'; pageSize: Exclude<TIds['pageSize'], null> })

interface CollectionViewTexts {
  // ...
  readonly pageSize: string // `collection.pageSize`: "Linhas por página" / "Rows per page"
}
```

- Com `pageSizes: [10, 20, 50]`, `state.pageSize` é `10 | 20 | 50` e começa em `defaults.pageSize` ou no primeiro tamanho. Sem `pageSizes`, `state.pageSize` é `null` e a mudança `pageSize` não existe no tipo.
- Escolher um tamanho reporta `onStateChange(next, { type: 'pageSize', pageSize })` uma vez, e nenhuma ação; `next` tem o tamanho, a página 1 e a seleção vazia (seção 7.2, "a seleção é uma página"). É o `DataGridPagination` de hoje, que também volta à primeira página (`data-grid-pagination.tsx`, `setPageIndex(0)`). O tamanho que já está na tela, ou um que a definição não oferece, não muda nada.
- O seletor aparece só com `pageSizes`, e o rodapé só existe com `pagination: true` e `pageCount`. O rodapé é o `CollectionPagination` que o `DataGridPagination` dos quatro domínios já desenha: o rótulo e o `Select` à esquerda, o recorte e os botões à direita. Sem `pageSizes`, o rodapé fica como era.
- O consumidor busca a página com `state.page` e `state.pageSize`. Com `pageSizes`, a prop `pageSize` do `CollectionView` é `never`, e o recorte do rodapé (`21–30 de 45`) lê `state.pageSize`; sem `pageSizes`, a prop continua sendo o tamanho do recorte.
- `savePreference` leva `pageSize` no estado, e `resetSettings` o devolve ao padrão. O seletor fica fora do menu Exibição, e o menu só habilita "Redefinir" e "Salvar preferência" quando o próprio valor difere dos padrões (`isViewSettingsModified`). Por isso `ViewSettingsMenu` ganhou a prop opcional `modifiedOutside`, e o pattern a passa quando `state.pageSize` difere do padrão: os dois itens se habilitam como depois de uma troca de densidade.
- Tipo: `pageSizes needs pagination`, `pageSizes needs at least one size` e `defaults.pageSize must be one of pageSizes`. No `extend`, `change.defaults.pageSize` só aceita um de `pageSizes`. A execução confere as mesmas regras em `defineCollectionView`, e também tamanhos inteiros positivos e sem repetição.
- Fato do código: Team e Marketing juntam às opções o `pageSize` que recebem (`pageSizeChoices`, `shared/table/table-state.ts:26-31`); Support e Projects não. No pattern o tamanho é sempre um de `pageSizes`, então um domínio que aceita um tamanho fora da lista o junta a `pageSizes` na própria definição.

A story `Patterns/CollectionView/PageSize` mostra a troca (uma mudança, página 1), "Salvar preferência" com o tamanho e "Redefinir" de volta ao padrão.

## 9. Mudar um domínio instalado sem editá-lo

`extendCollectionView(view, { change, remove, add })` devolve uma definição nova e nunca altera a base (#751). Decisão do dono, 2026-12-10 (#746): "Os três: alterar, remover e acrescentar", com verbos separados e não um mapa único em que "id que existe altera, id novo acrescenta". Do dono também são os membros do exemplo dele: `change.columns`, `remove.columns`, `remove.filters`, `add.columns` (com `after`), `add.filters` e `add.actions`. Os outros membros são proposta do arquiteto (proposed):

- `change`: `columns` (do dono); proposta: `filters` e `actions` (parciais por id que existe), `labels` e `texts` (parcial profundo) e `defaults`.
- `remove`: `columns` e `filters` (do dono); proposta: `sorts`, `groupings`, `actions`, `views` e `layouts`, sempre ids que existem. Decisão do dono: a prop `categories` do Inbox sai e o consumidor tira categorias "pelo remove do extend"; que o membro seja `remove.views` é proposta.
- `add`: `columns` (com `after`), `filters` e `actions` (do dono); proposta: `sorts` e `views`, e `labels` para todo id acrescentado.

O exemplo do dono, com uma linha a mais, `labels` (a forma que o tipo aceita):

```ts
extendCollectionView(inboxView, {
  change: { columns: { entry: { size: 320 } } },
  remove: { columns: ['origin'], filters: ['received'] },
  add: {
    columns: [{ id: 'office', after: 'area', grow: true }],
    filters: { office: { options: 'offices' } },
    actions: { archive: { on: ['row', 'selection'] } },
    labels: { columns: { office: 'Escritório' }, filters: { office: 'Escritório' }, actions: { archive: 'Arquivar' } },
  },
})
```

É o exemplo do dono com uma linha a mais, `labels`: o que se acrescenta aparece na tela (cabeçalho, menu de filtros, barra de ações), e o texto mora na definição; sem rótulo, o único texto possível seria o id cru (`office`), então o tipo exige um rótulo para cada id acrescentado. Sem a linha `labels`, o tipo recusa o exemplo (`Property '"add.labels.columns must name every added column"' is missing`). A exigência de rótulo para cada id acrescentado é do arquiteto (proposed): a razão é que a definição guarda os textos, como o dono escreveu ("Ela guarda ids, tamanhos, filtros, ordenações, ações e textos").

### 9.1 Por que verbos separados (dono)

> Eu recomendo permitir acrescentar. Sem isso, toda coluna ou filtro que só um consumer precisa volta a exigir mudança no tc96 e reinstalação, que é o problema de hoje.

> Protege a atualização. Se o tc96 renomear entry, o change do consumer vira erro de tipo. Com mapa único, o mesmo código passaria a "acrescentar" uma coluna fantasma sem aviso.

> Colisão aparece na hora. Se o tc96 lançar depois uma coluna office, o add do consumer falha na definição, em vez de um sobrescrever o outro em silêncio.

### 9.2 O que cada acréscimo exige do consumidor (dono)

| Acrescenta | Precisa entregar |
| --- | --- |
| coluna | o campo no registro e a célula no mapa de células |
| filtro ou ordenação | só os dados; quem filtra e ordena já é o consumer |
| ação | a função correspondente em actions |

Os tipos cobram cada um, segundo o dono: coluna nova sem célula, ou ação nova sem função, não compila. As partes de uma view estendida (proposed): `defineCollectionParts(extended, { ...inboxParts, cells: { ...inboxParts.cells, office: OfficeCell } })`. As células tipadas para a view instalada são atribuíveis às partes da view estendida (mesmo registro, textos, edições e eventos), conferido em `type-tests-extend.tsx`. A prop `actions` do componente, indexada exatamente pelos ids das ações acrescentadas, é a forma proposta de cobrar a função.

### 9.3 O que o `extend` não faz (dono)

- Não muda regra de comportamento, como "abrir marca como lido". Isso é da definição do tc96 (e, para esse caso, do servidor do consumidor: decisão do dono, "No servidor do consumidor").
- Não remove o que outra parte usa. Tirar o filtro de categoria com o filtro de tipo dependendo dele é erro de tipo.
- Não muda a estrutura da tela. Um controle extra na toolbar entra por encaixe no mapa de partes (`parts.slots`); uma tela diferente é outra definição.

### 9.4 Um caso real que o `extend` cobre (dono)

Remoção por permissão, na hora de renderizar: o Lemind hoje esconde a categoria "monitoramento" de quem não pode abrir falhas (`lemind/apps/admin/src/features/inbox/components/inbox-screen.tsx:24`, citado pelo dono, não aberto aqui). Por isso o `extend` é uma função pura e barata, que o consumidor pode chamar dentro da tela com base no usuário, e não só uma vez no arquivo de configuração (a tela está na seção 11).

### 9.5 O que o tipo faz cumprir e o que a execução confere (proposed)

Esta tabela é do arquiteto. A garantia do tipo é mais estreita que "todo id": ela vale para ids de primeiro nível, num literal ou numa variável.

| Regra | Erro de tipo | Verificação em tempo de execução em `defineCollectionView` / `extendCollectionView` |
| --- | --- | --- |
| um rótulo para todo id de coluna, ordenação, filtro, ação e view, e nenhum rótulo para id desconhecido | sim (`labels.columns must name every column id and no other`, ...) | — |
| a ordenação de um cabeçalho de coluna, o `options.by` de um filtro, `layouts.kanban.groupBy` e todo id de `defaults` apontam para ids declarados | sim (a guarda `D & NoInfer<Check<D>>` mantém a inferência de literais) | — |
| `record.key`, `record.label`, `edits`, `when` e `openWhen` nomeiam campos do tipo do registro | sim | — |
| `max` só numa ação oferecida na seleção | sim para `on: 'row'`; **não** para `on: ['row']` escrito como array | sim |
| ids duplicados dentro de uma definição (duas colunas `entry`) | **não** | sim, lança |
| `change` com um id de primeiro nível que não existe: `change.columns`, `change.filters`, `change.actions`, `change.labels.columns`, `.sorts`, `.filters`, `.actions`, `.views`, `.options` (ids de filtro) e as chaves de primeiro nível de `change.texts` | sim, num literal e numa variável: `change` é um genérico `const C` conferido pela guarda `CollectionViewChangeCheck` (`change.columns takes existing column ids only`, `change.texts takes existing text keys only`, ...) | sim, lança |
| `change` com uma chave desconhecida abaixo do primeiro nível ou fora da lista acima: dentro do patch de uma coluna, filtro ou ação (`{ entry: { size: 1, sise: 2 } }`); chave aninhada de texto (`texts.savedViews.creat`); chave de rótulo de opção (`labels.options.read.unred`); chave de `labels.groupings`; membro com erro de digitação (`lables`); id desconhecido em `defaults.filters` | **não**, num literal nem numa variável | proposta: `extendCollectionView` lança (proposed); #751 decide se fecha no tipo (seção 20) |
| `remove` só com ids existentes | sim (as listas de `remove` são tipadas pelos ids; um `string[]` é erro de tipo) | sim, lança |
| `add` com um id que já existe (coluna, ordenação, filtro, ação, view) | sim (`add.columns: this id already exists; change it instead`) | sim, lança |
| `add.labels` nomeia todo id acrescentado | sim | — |
| `add.columns[i].after` nomeia uma coluna que fica ou uma acrescentada antes | sim | sim, lança |
| uma coluna acrescentada tem a célula no mapa de partes | sim, em `defineCollectionParts` e de novo na prop `parts` do componente | — |
| uma ação acrescentada tem a função | sim: a prop `actions` do componente é exigida e indexada exatamente pelos ids das ações acrescentadas | — |
| `remove` não tira um filtro de que outro filtro que fica toma as opções (`options.by`) | sim | sim, lança |
| `remove` não tira uma ordenação que o cabeçalho de uma coluna que fica usa, que o `defaults.sort` nomeia, nem o agrupamento que o kanban usa | sim | sim, lança |
| `remove` não tira todos os layouts | **não** | sim, lança |
| a entrada vem de `any`, de um cast ou de JavaScript puro | **não** | sim: só a execução confere |

Casos de teste de tipo negativos desta rodada: `const ch = { columns: { entry: { size: 1 }, title: { size: 2 } } }; extendCollectionView(inboxView, { change: ch })` falha com `Property '"change.columns takes existing column ids only"' is missing`; uma chave de texto de primeiro nível desconhecida passada por variável falha; `const widened: string[] = ['origin']; extendCollectionView(inboxView, { remove: { columns: widened } })` falha com `Type 'string[]' is not assignable to type 'readonly ("read" | "entry" | … )[]'`. O caso `{ entry: { size: 1, sise: 2 } }` compila e a chave `sise` é ignorada; o mesmo vale para os outros casos da linha "chave desconhecida abaixo do primeiro nível".

Tipagem de uma remoção decidida na renderização: só uma remoção certa em todo ramo estreita os ids. `remove: { views: canOpenFailures ? [] : ['monitoring'] }` mantém `monitoring` no tipo do estado, porque o tipo de array `readonly 'monitoring'[]` pode estar vazio; `remove: { views: ['monitoring'] }` (uma tupla) o tira do tipo. Conferido por duas igualdades de tipo em `type-tests-extend.tsx`. As verificações de dependência usam a leitura oposta (tudo o que pode ser removido), então uma remoção condicional de um filtro de que outro filtro depende continua sendo erro de tipo.

### 9.6 Custo da chamada por renderização

Medido no protótipo de execução (`extend-runtime.ts`, as verificações acima mais a mesclagem; `bun bench.ts`, definição do Inbox, uma mudança, três remoções, três acréscimos):

```text
columns read,entry,area,office,reason,due,received | views tasks,deadlines,court | base untouched true
refused: extendCollectionView: remove.sorts: the definition defaults to newest
refused: extendCollectionView: add.columns: entry already exists
refused: extendCollectionView: change.columns: unknown id title
refused: extendCollectionView: add.columns: after origin names no column that stays
100000 calls in 217.9 ms = 2.18 µs per call
```

Devolve um objeto novo a cada chamada e nunca altera a base. Um consumidor que passa o resultado a um filho memoizado envolve a chamada em `useMemo`, com a chave do que decide a remoção (a permissão); o pattern só lê a definição, então uma identidade nova por renderização custa as derivações, não um reinício do estado.

### 9.7 Cópia instalada e o ADR

Editar a cópia instalada continua possível (ADR 0001: o consumidor é dono dos arquivos); o ADR registra que uma cópia editada reporta `conflict` no próximo `tc96 add` até #780. Isto contradiz, para a categoria `data`, ADR 0009 D1 ("edita como ponto de partida") e `layer-decision-map.md:133`; o ADR 0013 emenda D1 (proposed).

## 10. Regra de corte (R6)

**Regra (#747):** uma opção entra na definição só quando três ou mais domínios a repetem; qualquer outra passa por uma célula, um renderizador de registro, um slot ou um evento do mapa de partes.

**Método:** presença de um token em `packages/ui/src/blocks/data/<domain>` (pastas `shared` excluídas), por `grep -rl -e "<token>" --include='*.ts' --include='*.tsx' . | sed 's|^\./||' | cut -d/ -f1 | grep -v '^shared$' | sort -u`, rodado no worktree, mais os fatos da tabela 2.1. A presença de um token é um indicador grosso: conta o domínio que cita um nome, não o que usa o comportamento.

**Recontagem (#761):** nos três domínios já movidos (inbox, documents, tasks) a contagem leu o que cada definição declara e o que o pattern desenha (um arquivo que não é teste em `collection-view/{lib,components,composition}` lê o membro); um domínio planejado conta só onde a seção 10.1 ou a 12 o nomeia. O dono aceitou cada recomendação da recontagem (#761): o formato congela só o que a tela desenha (seção 10.4), `labels.anyValue` entra (10.1), `filters.options` `{ by, map }` e as decisões do dono passam pela tabela 10.3, `columns.hidden` sai e `create.options` fica.

### 10.1 Opções mantidas (cada uma com três ou mais domínios)

Cada linha é o membro de dado de uma opção que já existia; as contagens não mudam, porque cada membro é a mesma opção em forma de dado.

| Opção | Domínios (evidência) |
| --- | --- |
| `record.key`, `record.label` | os 13 (`getRowId\|getKey`) |
| `record.openWhen` | documents, finance, inbox (`getRowCanOpen\|canOpen`) |
| `layouts` (uma opção só: quais layouts um domínio oferece) | os 13. As chaves não são opções: são os seis patterns de layout que o repositório já entrega (`CollectionLayout`, `collection/types/collection.ts:5-11`), então a regra de corte não se aplica por chave. Uso de hoje por chave: datatable 13, datagrid 6 (#770), kanban 4, list 3, gallery 1 (documents), calendar 1 (agenda). O formato congelado tinha só as quatro chaves que a tela desenhava, `datatable`, `list`, `gallery` e `kanban`; `calendar` voltou com #763 e `datagrid` com #770 (seção 10.4), e as seis chaves estão no formato. O que uma chave carrega (registro da lista, registro da galeria, cartão do kanban, item do calendário) vai ao mapa de partes (`parts.records`) |
| `layouts.kanban.groupBy` (o id do agrupamento do kanban) | 4: tasks, crm, legal, projects (os domínios de kanban) |
| `columns`, `labels.columns` | os 13 |
| `columns.size` | os 13 (`size:`) |
| `columns.align` | 11: agenda, crm, documents, finance, inventory, legal, marketing, projects, revenue, support, tasks (`align`) |
| `columns.hideable`, `defaults.visibleColumns` | 8 por `enableHiding` (finance, inventory, marketing, projects, revenue, support, tasks, team) e `visibleColumns` (finance, legal, tasks). `columns.hidden` dizia o mesmo que `defaults.visibleColumns` e saiu (decisão do dono, 2026-12-10 (#761)) |
| `columns.loading` | 8: agenda, crm, documents, finance, inbox, legal, projects, tasks (`ColumnSkeletons\|LoadingAnatomy`) |
| `columns.icon` (e as chaves de `parts.icons`) | 6: crm, finance, inbox, inventory, legal, tasks (`propertyIcons\|icons?:`) |
| `views.items` (views declaradas) | inbox (categorias), documents (`DocumentsView`), legal (Todos, Processos, Casos; `blocks/AGENTS.md`). Opcional desde #761: o tasks só tem `all` e não escreve mais `items: []` |
| `views.saved` | 8: crm, documents, finance, legal, projects, tasks (`savedViews`), e support, revenue (`blocks/AGENTS.md`, switcher em `tickets`, `renewals`) |
| `sorts` | 11 (`onSortChange`) |
| `filters` | 9 (`FilterChange`) |
| `filters.multiple` | 6: agenda, crm, documents, finance, legal, projects (props de filtro tipadas como array) |
| `filters.options` (lista ou nome de catálogo) | listas em inbox, documents e tasks; catálogos em documents, tasks, legal, finance (`people`). A forma `{ by, map }` não passa da regra e está na tabela 10.3 |
| `groupings` | 7 (`onGroupByChange`) |
| grupos recolhidos (estado) | 7 (`onCollapsedGroupIdsChange`) |
| `groupings.movable` (soltar no kanban) | tasks, crm, legal, projects (domínios de kanban; `onStageChange\|onOwnerChange` em crm, finance, legal) |
| `groupings.moveWhen` (recusa por registro de um soltar) | legal (`legal-collection.tsx:507-515`), crm (`crm-leads.tsx:298`), projects (`projects-tasks.tsx:408-409`) |
| `actions` com `on` incluindo `selection` | 9 (`selectionActions`) |
| `actions` com `on` incluindo `row` | 7 (`rowActions\|RowActions`) |
| `actions.when` | 8 (`canEdit\|canDelete\|canSettle\|editable\|openable`) |
| `actions.choices` | 7: crm, finance, legal, projects, revenue, support, tasks (`choices\|submenu` nas ações de seleção) |
| `create` | 10 (`onCreate`) |
| `create.options`, `labels.create` | documents (`documents-create-menu.tsx:44`), legal (criar por tipo, `legal-toolbar.tsx:178`), tasks (`tasks-toolbar.tsx:171-196`). Depois de movido, o documents desenha o próprio menu em `slots.toolbarEnd` (porque Enviar arquivo é um evento) e conta pelo comportamento; fica (decisão do dono, 2026-12-10 (#761)) |
| `pagination` | 7 (`pageCount`) |
| `selection` | 9 (`enableRowSelection\|canSelect`) |
| `savePreference` | 10 (`onSavePreference\|onSave`) |
| `counts` do componente | crm, documents, finance, inbox, legal (`counts?:`) |
| `filtered` do componente | 8 (`filtered?:`) |
| `locale`, `timeZone` do componente | 9 (`timeZone`) |
| `key` | todo domínio que guarda uma preferência ou uma URL (10 por `onSavePreference\|onSave`; skill `collection.md:51`) |
| `views.all` (o item "todos") | inbox (Todas as categorias), documents (Todos), tasks (todas, `tasks.tsx:532`) |
| `labels.anyValue` (o rótulo da escolha "qualquer valor" de um filtro de uma escolha, por id de filtro; sem ele, `texts.anyValue`) | 3: inbox (Leitura Todas, Motivo Todos, Recebida Qualquer data), documents (Criado por Todas), tasks (Prioridade Todas; Status, Responsável e Projeto Todos). Os três misturam nomes de filtro femininos e masculinos, então um só texto lê errado em metade deles (decisão do dono, 2026-12-10 (#761)) |
| `filters.icon`, `groupings.field`, `groupings.options`, `actions.icon`, `labels.sorts`, `labels.filters`, `labels.options`, `labels.groupings`, `labels.actions`, `labels.views`, `texts` | membros não contados: cada um segue a opção mãe acima (`sorts`, `views`, `filters`, `groupings`, `actions`, `labels`), que já passa do corte |
| `labels` | os 13 |
| `defaults` | os 13 (o padrão de `useControllable` ou de estado de cada block, por exemplo `inbox.tsx:100-131`) |

**Pontos de extensão, não opções** (a regra não os conta; a seção 8 lista quem precisa de cada um). Saíram das opções e foram para o mapa de partes: `columns.cell` → `parts.cells`, os renderizadores de `layouts.<chave>` → `parts.records`, `slots` → `parts.slots`, `icons` → `parts.icons` (a definição guarda só as chaves de ícone, como strings) e `options` (os ajustes de apresentação do domínio) → `parts.options`. `edits` e `events` seguem na definição como declarações de tipo, e `record.type` também; não são opções contadas (proposed).

### 10.2 Opções rejeitadas (menos de três domínios) e por onde passam

A tabela é proposta do arquiteto, exceto as linhas em que o texto cita uma decisão do dono (`canSelect` por linha, destinos permitidos por registro, "abrir uma entrada a marca como lida" e escolha múltipla em ação em massa).

| Opção | Domínios | Passa por |
| --- | --- | --- |
| `notice` do componente | crm, finance (2) | `parts.slots.beforeRecords` ou a prop `slots` da tela, com o conteúdo dado pelo consumidor; a linha fixa de erro ao marcar do Inbox é a prop `markError` do componente `Inbox`, renderizada no slot `footer` |
| `columns.meta` | documents, inbox | saiu do formato: seu único conteúdo era `grow`, hoje um membro da coluna (tabela 10.3) |
| `direction` por ordenação | — | removido do formato: a direção vive em `state.sort` e em `defaults.sort` |
| `sorts.toggleDirection` | marketing, projects, revenue, support, tasks, team (6, contagem de antes) | saiu do formato: a direção vive em `state.sort`. A recontagem de #761 o manteve fora: uma direção padrão por ordenação teria um domínio só (o tasks antigo; inbox e documents põem a ordem no id, `newest` e `oldest`) |
| `canSelect` por linha (só tasks de nível superior) | projects (1) | decisão do dono, 2026-12-10 (#746), "Pelo mapa de partes do Projects": `parts.selection` do mapa de partes do Projects; a definição não ganha opção. `parts.selection` saiu do formato em #761 e volta com o PR que move o Projects (seção 10.4) |
| faixa de registros fixados | documents | `parts.slots.beforeRecords` e ações `run` `pin` / `unpin` |
| envio de arquivo | documents | `parts.slots.toolbarEnd` e `events.upload` |
| âncora e período do calendário | agenda, finance (seletor de período) (2) | estado do consumidor e `parts.slots.toolbarStart` (#763) |
| reagendar arrastando | agenda | `parts.records.calendar` e `events.reschedule` (#763) |
| reordenar regras arrastando | support (`onRuleMove`) | decisão do dono, 2026-12-11 (#769): `reorder: true` e a ação `reorder` (seção 8.2) |
| destinos permitidos por registro (`stagesForRecord`) | legal (1) | fora do formato. Decisão do dono, 2026-12-10 (#762), para #763: "Consumidor recusa, sem dica". A ação `move` chega ao consumidor, que ignora um estágio que o registro não aceita; o cartão volta à coluna, porque só `records` novos o movem; as colunas não dão dica durante o arrasto |
| rascunhos editáveis com salvar e descartar | inventory (`drafts`) | `report({ type: 'edit' })` da célula, o rascunho e o erro como campos dos `records` (seção 8.1) e `parts.slots.footer` (#770) |
| filtro de condições | revenue | `parts.slots.toolbarEnd` |
| linhas de subtotal por grupo | revenue, crm (2) | no kanban, `parts.slots.kanbanGroup` (decisão do dono, 2026-12-10 (#762): o slot cobre a soma por estágio e o botão de criar no estágio do crm; seção 8); na tabela, `parts.slots.tableGroup` (decisão do dono, 2026-12-11 (#769); seção 8.2) |
| classes de tom de prazo, ícone de categoria por célula | inbox (`columnSizes`, `dueToneClasses`: só inbox) | `parts.options` (mapa de tipos do domínio) e `parts.icons` |
| "abrir uma entrada a marca como lida" | inbox (#756) | decisão do dono, 2026-12-10 (#746), "No servidor do consumidor": o servidor do consumidor, em `open`; o texto de #756 é ajustado depois, com #756, não por esta entrega |
| escolha múltipla em ação em massa | nenhum (a barra de seleção manda uma escolha só, `collection-view-selection-bar.tsx`) | fora do formato: `choice` é uma `string` na ação `run` e em `CollectionViewRun` (decisão do dono, 2026-12-10 (#761)); entra quando um domínio precisar. O `tone: 'destructive'` da mesma lacuna entrou (tabela 10.3) |

### 10.3 Opções que não passam pela regra de corte

| Opção | Domínios | Por que está no formato |
| --- | --- | --- |
| `columns.grow` | documents, inbox (2) | aparece no exemplo do dono: `{ id: 'due', grow: true }`. `size` e `grow` são independentes: mudar o `size` de uma coluna por change não desliga o `grow` dela (decisão do dono, 2026-12-10 (#761)) |
| `columns.headerHidden` | inbox (1) | aparece no exemplo do dono: `{ id: 'read', size: 44, headerHidden: true }` |
| `actions.max` | inbox (1) | decisão do dono, 2026-12-10 (#746): "Limite na ação: selection { max: 1 }" |
| `filters.options` `{ by, map }` (as opções de um filtro dependem da view ou de outro filtro) | inbox (1; legal planejado, "filtros por view", seção 10.1) | decisão do dono, 2026-12-10 (#761): tirá-lo levaria a regra "descartar o valor que as opções não oferecem" (seção 7.2) para dentro do inbox e, depois, do legal |
| `actions.tone: 'destructive'` | documents, tasks (2) | decisão do dono, 2026-12-10 (#761); o row menu e a barra de seleção o desenham |
| `CollectionViewCatalogOption.imageUrl` | documents, tasks (2; crm e legal planejados) | decisão do dono, 2026-12-10 (#761); as células dos dois domínios o leem para o avatar de uma pessoa do catálogo |

### 10.4 Fora do formato até a tela desenhar

Decisão do dono, 2026-12-10 (#761): o formato congela só os membros que a tela desenha. Os membros abaixo eram declarados e nunca desenhados; cada um volta no PR que o desenha, e um membro opcional acrescentado depois não quebra um consumidor. A issue de cada linha vem da seção 12 (proposed).

| Membro que saiu | Quem o pede (seção 10.1 antes de #761, seção 12) | Volta com |
| --- | --- | --- |
| `columns.sort` (ordenação pelo cabeçalho) | 7: inventory, marketing, projects, revenue, support, tasks, team | #769 (voltou) |
| `search` (o membro da definição, `state.search`, a mudança `search` e `texts.search`) | 6: crm, projects, support, inventory, marketing, revenue | #764 |
| `parts.selection` | projects (decisão do dono, 2026-12-10 (#746), tabela 10.2) | #764 |
| `layouts.calendar` (e o seu nome em `texts.layouts`) | agenda | #763 |

`columns.hidden` também saiu (decisão do dono, 2026-12-10 (#761)), mas não volta: `defaults.visibleColumns` diz as colunas visíveis de início.

Já voltaram: `layouts.calendar` com #763; `density` (o membro da definição, `state.density`, a mudança `density` e `defaults.density`) e `layouts.datagrid` (e o seu nome em `texts.layouts`) com #770, como o bloco da seção 5.1 os escreve. A diferença é o nome da união: o código a declara como `CollectionViewDensity` em `types/definition.ts`, com os mesmos três valores de `CollectionDensity`, porque `core.ts` não alcança arquivo fora da própria pasta (`core.test.ts`). `texts.density` (o nome do item) e `texts.densities` (o nome de cada altura) entraram com ela. `columns.sort` não voltou em #770: o pedido de #770 não o inclui. Voltou com #769, como o bloco da seção 5.1 o escreve: o id de uma ordenação de `sorts`, desenhado como o botão do cabeçalho (seção 8.2). Também com #769 entraram `pageSizes`, `defaults.pageSize`, `state.pageSize`, a mudança `pageSize` e `texts.pageSize` (seção 8.3).

## 11. A definição do Inbox, o mapa de partes e a tela de um consumidor (R7, R14)

Os arquivos abaixo são o exemplo do arquiteto contra a API da seção 5 (proposed). A definição fica em `blocks/data/inbox/inbox-view.ts`, o mapa de partes em `blocks/data/inbox/inbox-parts.tsx` e as props e o componente `Inbox` em `inbox.tsx`. Compilaram juntos com os stubs descritos na seção 5.1, com os mesmos especificadores de import que o documento mostra. As decisões do dono que eles mostram estão na primeira tabela do fim da seção.

As colunas do exemplo são as que o Inbox tem hoje em `inbox-columns.tsx:30-96`:

- a coluna de seleção (`createDataTableSelectColumn`) vira `selection: true`, sem coluna na definição;
- `read`, `entry`, `area`, `due` e `received` têm um campo hoje (`InboxReadField`, `InboxEntryField`, `InboxAreaField`, `InboxDueField`, `InboxReceivedField`, `inbox-fields.tsx:43-128`); cada um vira a célula `Inbox<X>Cell` de mesmo nome (`InboxReadCell`, `InboxEntryCell`, `InboxAreaCell`, `InboxDueCell`, `InboxReceivedCell`) no mapa de partes;
- `origin` e `reason` não têm campo hoje: são texto simples escrito na própria coluna (`inbox-columns.tsx:60-79`). Entram no mapa de partes como duas células de texto simples, `InboxOriginCell` e `InboxReasonCell` (proposed), em vez de sumirem.

`packages/ui/src/blocks/data/inbox/inbox-view.ts`, sem React:

```ts
import { collectionViewType, defineCollectionView } from '@tc96/patterns/collection-view/core'
import { inboxCategories, inboxKindsByCategory } from './inbox-options'
import type { InboxEntry } from './types'

export const inboxView = defineCollectionView({
  key: 'inbox',
  record: { type: collectionViewType<InboxEntry>(), key: 'id', label: 'title', openWhen: { openable: true } },
  layouts: { datatable: true },
  views: { all: true, items: inboxCategories },
  columns: [
    { id: 'read', size: 44, headerHidden: true },
    { id: 'entry', size: 420 },
    { id: 'area', size: 160, grow: true },
    { id: 'origin', size: 140, grow: true },
    { id: 'reason', size: 220, grow: true },
    { id: 'due', grow: true },
    { id: 'received', size: 120, grow: true },
  ],
  sorts: ['newest', 'oldest', 'unread'],
  filters: {
    read: { options: ['unread', 'read'] },
    kind: { options: { by: 'view', map: inboxKindsByCategory } },
    received: { options: ['today', 'last7', 'last30'] },
  },
  actions: {
    open: { on: ['row', 'selection'], max: 1, when: { openable: true } },
    markRead: { on: ['row', 'selection'], when: { read: false } },
  },
  edits: ['read'],
  pagination: true,
  selection: true,
  defaults: { sort: { id: 'newest', direction: 'desc' } },
  labels: {
    columns: { read: 'Lida', entry: 'Entrada', area: 'Área', origin: 'Origem', reason: 'Motivo', due: 'Prazo', received: 'Recebida' },
    sorts: { newest: 'Mais recentes', oldest: 'Mais antigas', unread: 'Não lidas primeiro' },
    filters: { read: 'Leitura', kind: 'Tipo', received: 'Recebidas' },
    options: {
      read: { unread: 'Não lidas', read: 'Lidas' },
      received: { today: 'Hoje', last7: 'Últimos 7 dias', last30: 'Últimos 30 dias' },
    },
    actions: { open: 'Abrir', markRead: 'Marcar como lida' },
    views: { all: 'Todas as categorias', tasks: 'Tarefas', deadlines: 'Prazos', court: 'Tribunais', monitoring: 'Monitoramento' },
  },
  texts: { title: 'Caixa de entrada', markError: 'Não foi possível marcar como lida.', noDue: 'Sem prazo' },
})
```

Os textos de rótulo acima são provisórios, para o exemplo; #756 os toma de `inbox/labels.ts` (`defaultInboxLabels`, `blocks/data/inbox/labels.ts:5`), onde `columns`, `sorts`, `categories`, `kinds` e os rótulos de filtro já existem. Os rótulos das opções de `kind` vêm de `labels.options.kind` (os nove rótulos de `InboxKind`), fora do exemplo por tamanho; o tipo não exige rótulos de opção (`labels.options` é parcial).

`packages/ui/src/blocks/data/inbox/inbox-parts.tsx`, só o que renderiza:

```tsx
import { CalendarDotsIcon, GavelIcon, ListChecksIcon, PulseIcon, TrayIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection-view/parts'
import {
  InboxAreaCell,
  InboxDueCell,
  InboxEntryCell,
  InboxOriginCell,
  InboxReadCell,
  InboxReasonCell,
  InboxReceivedCell,
} from './inbox-cells'
import { inboxDueToneClasses } from './inbox-options'
import { inboxView } from './inbox-view'

export const inboxParts = defineCollectionParts(inboxView, {
  cells: {
    read: InboxReadCell,
    entry: InboxEntryCell,
    area: InboxAreaCell,
    origin: InboxOriginCell,
    reason: InboxReasonCell,
    due: InboxDueCell,
    received: InboxReceivedCell,
  },
  icons: { all: TrayIcon, court: GavelIcon, deadlines: CalendarDotsIcon, monitoring: PulseIcon, tasks: ListChecksIcon },
  options: { dueToneClasses: inboxDueToneClasses },
})
```

Cada célula de `inbox-cells.tsx` é tipada `CollectionViewCell<typeof inboxView, InboxPartsOptions>` (`InboxPartsOptions` em `types.ts`: `{ dueToneClasses: Readonly<Record<InboxDueTone, string | undefined>> }`, e `inboxDueToneClasses` em `inbox-options.ts` é anotado com ele, porque `options` infere o tipo de opções das células a partir desse valor). A célula de lida reporta `{ type: 'edit', id, field: 'read', value: !record.read }`, tipado por `edits: ['read']`.

`packages/ui/src/blocks/data/inbox/inbox.tsx`:

```tsx
import type { ReactNode } from 'react'
import type { CollectionViewInput } from '@tc96/patterns/collection-view/core'
import { CollectionView } from '@tc96/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewParts, CollectionViewProps } from '@tc96/patterns/collection-view/parts'
import { inboxParts } from './inbox-parts'
import { inboxView } from './inbox-view'
import type { InboxPartsOptions } from './types'

export type InboxProps<D extends CollectionViewInput = typeof inboxView> = Omit<
  CollectionViewProps<D, InboxPartsOptions>,
  'definition' | 'parts'
> & {
  definition?: D
  parts?: CollectionViewParts<NoInfer<D>, InboxPartsOptions>
  markError?: boolean
}

/** The inbox of one user: the installed definition over `CollectionView`, with the fixed mark-error line in the footer. */
export function Inbox<const D extends CollectionViewInput = typeof inboxView>(props: InboxProps<D>): ReactNode
// biome-ignore lint/suspicious/noExplicitAny: TypeScript cannot relate the generic props of the overload to one implementation type
export function Inbox({ definition, markError, parts, slots, ...props }: InboxProps<any>) {
  const footer = markError ? <p role="alert">{inboxView.texts.markError}</p> : slots?.footer
  const mounted = {
    ...props,
    definition: definition ?? inboxView,
    parts: parts ?? inboxParts,
    slots: { ...slots, footer },
  } as unknown as CollectionViewProps<typeof inboxView, InboxPartsOptions>
  return <CollectionView {...mounted} />
}
```

`Inbox` tem corpo: uma sobrecarga mantém o tipo público genérico; a implementação recebe `InboxProps<any>` e faz um cast único para `CollectionViewProps<typeof inboxView, InboxPartsOptions>`, porque o TypeScript não relaciona as props genéricas condicionais (os handlers de `actions`) a um só tipo de implementação (sem o cast: `TS2322 … is not assignable to type 'IntrinsicAttributes'`, depois `TS2394`). A linha de erro ao marcar lê `inboxView.texts.markError`: o que isso significa para um consumidor que muda esse texto é a lacuna da seção 20 (`decides: dono em #756`).

A tela de um consumidor (parecida com a do Lemind; `Inbox` mantém o caminho de import; a categoria "monitoramento" sai para quem não pode abrir falhas, `lemind/apps/admin/src/features/inbox/components/inbox-screen.tsx:24`, citado pelo dono, não aberto aqui). Arquivo `app/inbox-screen.tsx` no projeto de rascunho:

```tsx
import { Inbox, inboxParts, inboxView } from '@tc96/blocks/inbox'
import {
  type CollectionViewAction,
  type CollectionViewStateOf,
  extendCollectionView,
  initialCollectionViewState,
} from '@tc96/patterns/collection-view/core'
import { defineCollectionParts } from '@tc96/patterns/collection-view/parts'
import { useMemo, useState } from 'react'
import { CourtIcon } from './icons'
import { useInboxMutations, useInboxPage } from './inbox-queries'
import { useViewer } from './viewer'

const lemindInbox = extendCollectionView(inboxView, {
  change: {
    columns: { entry: { size: 480 } },
    labels: { views: { court: 'Tribunais' } },
    texts: { title: 'Caixa de entrada' },
  },
})

const lemindParts = defineCollectionParts(lemindInbox, {
  ...inboxParts,
  icons: { ...inboxParts.icons, court: CourtIcon },
})

export function InboxScreen() {
  const { canOpenFailures } = useViewer()
  const view = useMemo(
    () => extendCollectionView(lemindInbox, { remove: { views: canOpenFailures ? [] : ['monitoring'] } }),
    [canOpenFailures],
  )
  const [state, setState] = useState<CollectionViewStateOf<typeof view>>(() => initialCollectionViewState(view))
  const page = useInboxPage(state)
  const mutations = useInboxMutations()

  const handleAction = (action: CollectionViewAction<typeof view>) => {
    switch (action.type) {
      case 'open':
        mutations.open(action.id)
        return
      case 'run':
        if (action.action === 'open' && action.ids[0]) mutations.open(action.ids[0])
        if (action.action === 'markRead') void mutations.markRead(action.ids)
        return
      case 'edit':
        void mutations.setRead(action.id, action.value)
        return
      case 'retry':
        page.refetch()
        return
    }
  }

  return (
    <Inbox
      counts={page.counts}
      definition={view}
      error={page.isError}
      markError={mutations.markError}
      onAction={handleAction}
      onStateChange={(next) => setState(next)}
      pageCount={page.pageCount}
      pageSize={25}
      parts={lemindParts}
      pending={page.isPending}
      records={page.entries}
      state={state}
      timeZone="America/Sao_Paulo"
      total={page.total}
    />
  )
}
```

O servidor marca uma entrada como lida quando a abre (decisão do dono, "No servidor do consumidor"). O exemplo de acréscimo do dono (coluna `office` depois de `area`, filtro `office` do catálogo `offices`, ação `archive`) está na seção 9, com a linha `labels`: a tela passa `catalogs={{ offices }}`, `actions={{ archive: ({ ids }) => … }}` e partes com `cells: { ...inboxParts.cells, office: OfficeCell }`; faltar a função ou a célula é erro de tipo (testes `missingHandler`, `staleParts`).

As props de `Inbox` são as de `CollectionViewProps` (seção 5: `definition`, `parts`, `records`, `state`, `defaultState`, `onStateChange`, `onAction`, `actions` (só para ações acrescentadas), `catalogs`, `counts`, totais de página, `pending`, `error`, `locale`, `timeZone`, `slots` e as demais) mais a prop própria `markError`. `notice` não é prop do componente (seção 10.2).

Onde cada decisão do dono aparece no Inbox:

| Comportamento do Inbox | Onde |
| --- | --- |
| categoria por usuário | `views` da definição e `counts` do componente; a prop `categories` deixa de existir e o consumidor tira categorias "pelo remove do extend" (decisão do dono, 2026-12-10 (#746)); que o membro seja `remove.views` é proposta |
| abrir em massa só com um registro | `actions.open.max: 1` (decisão do dono, 2026-12-10 (#746): "Limite na ação: selection { max: 1 }") |
| "abrir marca como lida" | o servidor do consumidor, em `open` (decisão do dono, 2026-12-10 (#746): "No servidor do consumidor") |
| mapa de partes do Inbox trocado pelo consumidor | o consumidor parte do mapa de partes exportado, `inboxParts`, e troca só as entradas que quer (decisão do dono, 2026-12-10 (#746): "Exportar o mapa de partes") |

Onde cada outro comportamento do Inbox aparece (proposed):

| Comportamento do Inbox | Onde |
| --- | --- |
| categoria | `views` da definição e `counts` do componente |
| filtros de tipo, lida e recebida | `filters` (o tipo é restrito pela categoria por `options.by` e descartado pela regra 4 da seção 7.2) |
| três ordenações | `sorts` |
| abrir | `record.openWhen`, ação `open` |
| marcar como lida | ação `markRead` e `edit` `read` na linha |
| seleção | `selection: true` |
| paginação | `pagination: true`, `pageCount`, `pageSize`, `total` (sem `pageSizes`, então sem o seletor "Linhas por página", seção 8.3) |
| erro ao marcar | prop `markError` do componente `Inbox`, desenhada no slot `footer` |
| estados de carga | `pending`, `error` e `retry` |
| ícones de categoria | `parts.icons` |
| tons de prazo | `parts.options.dueToneClasses` |
| largura, ícone e textos do consumidor | `extendCollectionView` (`change`) e o espalhamento de `inboxParts` (#756) |

## 12. Domínios (R8)

Os layouts são os de hoje, da tabela 2.1. Os contextos ficam dentro do seu domínio. A coluna "Mapa de partes" nomeia `parts.cells`, `parts.records`, `parts.slots`, `parts.selection` e `parts.options`; as ações de linha e de seleção são dado da definição (`actions`). A tabela é proposta do arquiteto (proposed); duas linhas citam uma decisão do dono, 2026-12-10 (#746): `actions.open.max: 1` no Inbox ("Limite na ação") e `parts.selection` no Projects tasks ("Pelo mapa de partes do Projects").

| Domínio | Contextos | Layouts | Mapa de partes | Espera |
| --- | --- | --- | --- | --- |
| inbox | 1 | datatable | 7 células (read com `edit`, entry, area, origin, reason, due com tom, received); 5 ícones; `options.dueToneClasses`; slot `footer` para a linha fixa de erro ao marcar (a prop `markError` do componente `Inbox`); na definição, `actions.open.max: 1` (decisão do dono) | — (fase 2, #756) |
| documents | 1 | datatable, gallery | células; `records.gallery`; ações de linha (na definição); `slots.beforeRecords` (fixados); `slots.toolbarEnd` (menu de criar, `events.upload`) | #758 (galeria) |
| tasks | 1 | list, kanban, datatable | células com `edit` (status, prioridade, responsáveis, prazo, tipo, tags); `records.list`; `records.kanban`; `move`; `create.options`; `choices` da seleção (na definição) | #758, #763 |
| agenda | 1 | calendar, list, datatable | `records.calendar`; `records.list`; `slots.toolbarStart` (âncora, período); `events` reschedule e cancel; sem seleção, paginação, busca nem menu de exibição | #763 |
| crm | 2: contacts (list, datatable; variante people/companies), leads (kanban, datatable) | list, kanban, datatable | células; `records.list`; `records.kanban`; `move` (estágio); criar no estágio; busca; `slots.beforeRecords` (aviso) | #764, #758, #763 |
| legal | 7: seis com datatable e kanban; publications só datatable (`legal-collection.tsx:175-180`) | datatable, kanban | definições por contexto; `records.kanban`; `move` (estágio, responsável); criar por tipo (`create.options`); ação de seleção Desarquivar (na definição); diálogo de registro companheiro (`manifest.ts:425`) aberto pelo consumidor em `open` | #764, #763 |
| finance | 5 | datatable | definições por contexto; células com `edit` (vencimento, valor, status); ações de linha e de seleção (na definição); `slots.beforeRecords` (aviso); `slots.toolbarEnd` (Exportar); diálogo de registro companheiro (`manifest.ts:424`) | #764 |
| inventory | 1 | datatable (hoje no data grid, `shared/table`) | células numéricas editáveis com rascunhos; `slots.footer` | #770 (células editáveis, densidade, data grid) |
| marketing | 1 | datatable (data grid) | células de métrica, sparkline; ações de linha (na definição); `slots.toolbarEnd` (Exportar); `pageSizes: [10, 20, 50]` | #770, #769 |
| revenue | 2: renewals, regions | datatable (data grid) | renewals: células, views salvas, `slots.toolbarEnd` (condições), `columns.sort`; regions: linhas de agrupamento com `slots.tableGroup` (subtotais por coluna), sem paginação, sem ordenação | #764, #770, #769 |
| support | 2: tickets, rules | datatable (data grid) | tickets: células (SLA), views salvas, busca, `pageSizes: [10, 20, 50]`; rules: células, `reorder: true` e `texts.reorder` com o texto "regra" | #764, #770, #769 |
| team | 1 | datatable (data grid) | células de pilha de avatares e anel de progresso; salvar preferência; densidade; `pageSizes: [10, 20, 50]` | #770, #769 |
| projects | 2: queue (datatable), tasks (datatable, kanban) | datatable, kanban | queue: células, densidade, `pageSizes: [5, 10, 20]`, `columns.sort`, `record.subRecords` (`field: 'subtasks'`, `hideable: true`) e `texts.expandRecord`, `collapseRecord`, `showSubRecords`; tasks: células com `edit`, agrupamento, `records.kanban`, busca, e `parts.selection` trocada para a seleção só de nível superior (decisão do dono) | #764, #763, #770 (células editáveis), #769 |

**Contextos.** Decisão do dono, 2026-12-10 (#762), para #764: "Definição própria". Cada contexto é um `defineCollectionView` com registro, colunas e filtros próprios, e o domínio exporta uma definição por contexto e um mapa delas (`legalViews = { matters: legalMattersView, … }`). O resto desta nota é proposta do arquiteto (proposed), feita na story `Patterns/CollectionView/Contexts` (#764):

- O domínio exporta também um mapa de partes por contexto (`defineCollectionParts` de cada definição). O componente do domínio recebe a prop discriminada `context`, como hoje (`legal.tsx:16`, `crm.tsx:12`, `finance.tsx:13`), e monta `CollectionView` com a definição e as partes desse contexto e com `key` igual ao contexto.
- O consumidor guarda `{ context, state }`. Trocar de contexto é uma só atualização do consumidor, para `{ context: <seguinte>, state: initialCollectionViewState(<definição do seguinte>) }`; o pattern não reporta nada na troca, porque não reporta ao montar. O tipo dessa união é um tipo mapeado sobre o mapa de definições, escrito pelo consumidor; o pattern não exporta um auxiliar para ele, porque uma página que mostra um contexto só, como todo template de hoje, usa `CollectionViewStateOf<typeof legalMattersView>`.
- A `key` existe para o estado não controlado: o estado guardado nasce da definição uma vez, na montagem (`use-collection-view-state.ts`), então, sem ela, o contexto seguinte herda as colunas visíveis do anterior e a tabela não desenha nenhuma coluna (a story `UncontrolledContextSwitch` falha assim). Ela não é a identidade da definição, porque uma definição estendida dentro da tela (seção 9.4) é um objeto novo a cada chamada.
- Nenhum seletor de contexto entra no pattern nem no block: a página do consumidor escolhe o contexto pela prop (`matters-template.tsx:125` monta `<Legal context="matters" />`), e os templates não mudam o que mostram. O formato congelado (#803, #804) não ganha membro.

**Densidade, data grid e células editáveis** entraram com #770: `layouts.datagrid` desenha a mesma instância de tabela do `datatable` com o data grid, `density: true` oferece a altura das linhas nas duas abas e `state.density` a guarda, e uma célula editável reporta `edit` e lê o rascunho e o erro do próprio registro (seção 8.1). O data grid não tem botão de abrir na linha: a célula abre o registro com `report({ type: 'open' })`. O menu do cabeçalho do data grid (ocultar, fixar, mover) fica desligado, porque mudaria as colunas fora do estado; uma coluna some só pelo item `columns` do menu de exibição. A story `Patterns/CollectionView/DataGrid` mostra os quatro gestos.

**Toolbar, menu Exibição e barra de seleção do pattern.** Decisão do dono, 2026-12-10 (#762): CRM, Legal e Finance aceitam a toolbar, o menu Exibição e a barra de seleção do `CollectionView` no lugar dos seus: um menu Exibição só, "Redefinir", "Salvar preferência" desabilitado até uma mudança e a chave de ordem decrescente. As ordenações que trazem a direção no id (`name_asc` / `name_desc`) viram uma ordenação por campo com a direção em `state.sort`, então os ids de ordenação que o consumidor recebe mudam. O aviso que o consumidor dá (`notice`) passa pelo slot `beforeRecords`, abaixo da toolbar, e a busca que precisar ficar é desenhada por `parts.slots.toolbarStart`.

## 13. O nome da função de definição (R13)

Decisão do dono, 2026-12-10 (#746): o nome é **`defineCollectionView`**. O quadro chama a função de definição por esse nome (done-when de #745; #751, #756, #759, #760). A skill publicada `packages/skills/skills/block-write/references/collection.md:43-82` já documenta, no lado do consumidor, um `defineCollectionView({ key, modes, sorts, groupBys, filters, defaults })` com `useCollectionView(view)` devolvendo `{ query, value, props }`: outro formato, com o mesmo nome. A referência da skill é reescrita em #779 para que o hook receba a definição do tc96.

A razão é do arquiteto; o dono escolheu o nome: o helper da skill é código que o consumidor escreve na sua própria feature, não um import do tc96; portanto nenhum import do consumidor quebra. Todo campo que ele declara (`modes`, `sorts`, `groupBys`, `filters`, `defaults`) passa a morar na definição do domínio.

Custo registrado: até #779 sair e o consumidor migrar, um agente que segue a skill publicada escreve um `defineCollectionView` local com outro formato; um arquivo que importa os dois precisa de um alias de import; e o export de domínio `tasksView` colidiria com o nome do exemplo da skill.

Alternativa descartada: um nome novo (`defineDataView`), ao custo de editar cinco done-whens do quadro e de um pattern cujo componente (`CollectionView`) e cujo construtor deixam de compartilhar o nome.

## 14. Superfície pública e colocação

Esta seção é proposta do arquiteto (proposed), salvo onde cita uma decisão do dono.

### 14.1 Colocação

Pattern novo `patterns/collection-view`, acima do pattern `collection`, dos seis layouts e dos satélites, e abaixo de `blocks`. Um pattern pode importar outro por caminho (`scripts/check-boundaries.ts:113-114`; `docs/architecture/layer-decision-map.md:135`, matriz "Pode importar"; a entrada `core` resolve por `packages/ui/package.json:18`).

Arquivos do pattern:

| Caminho | Guarda | Importa React |
| --- | --- | --- |
| `packages/ui/src/patterns/collection/types/layout.ts` | `CollectionDensity` e `CollectionLayout`, as duas uniões de `collection/types/collection.ts:4-11`, reexportadas por `types/collection.ts` para que nenhum importador mude | não (#749) |
| `packages/ui/src/patterns/collection-view/index.ts` | barrel público: reexporta `composition/`, `core.ts` e `parts.ts` | — |
| `.../collection-view/core.ts` | `defineCollectionView`, `extendCollectionView`, `initialCollectionViewState`, `nextCollectionViewState`, `collectionViewType` e todo tipo da primeira metade do bloco da seção 5 | não |
| `.../collection-view/parts.ts` (arquivo novo na raiz, irmão de `core.ts`) | `defineCollectionParts` e os tipos da segunda metade (`CollectionViewProps` incluído) | só tipo (`ComponentType`, `ReactNode`); sem JSX, sem hook |
| `.../collection-view/composition/collection-view/collection-view.tsx`, `index.ts` | `CollectionView`, o composto que o consumidor monta | sim |
| `.../collection-view/components/` | blocos de construção, nunca públicos: toolbar, view switcher com views salvas, ponte de ajustes, barra de seleção, rodapé, moldura, estado de carga, construtor de colunas (`collection-view-columns.tsx`: colunas da definição para colunas do data-table); a moldura, o view switcher, as partes do registro, o estado de carga e a anatomia de carga vêm de `blocks/data/shared/collection/` | sim |
| `.../collection-view/hooks/use-collection-view-state.ts` | estado inteiro opcionalmente controlado; um relatório por gesto | sim |
| `.../collection-view/lib/` | funções puras, com `bun test` ao lado de cada uma: `define-collection-view.ts`, `define-collection-parts.ts`, `extend-collection-view.ts` (as verificações de execução da tabela da seção 9), `next-collection-view-state.ts`, `resolve-texts.ts` (modelos e plurais), `resolve-view-settings.ts` | só `define-collection-parts.ts`, e só tipo |
| `.../collection-view/types/` | contratos compartilhados, com `index.ts`; `core.ts` e `parts.ts` os reexportam | não |
| `.../collection-view/AGENTS.md`, `composition.graph.json` | guia do pattern, grafo | #754 |
| `apps/storybook/src/patterns/collection-view/collection-view.stories.tsx` | `Patterns/CollectionView` | #752, #754 |
| `packages/registry/src/manifest.ts` | `patternNames` e `patternSources['collection-view'] = 'collection-view'` | #754 |
| `packages/ui/package.json` | `"./patterns/*/parts": "./src/patterns/*/parts.ts"` ao lado de `"./patterns/*/core"` (`:18`), e a mesma entrada no que `tc96 init` escreve | #754 |

`layout.ts` não existe no repositório; até #749 criá-lo, `core.ts` não pode ser escrito como mostrado. `parts.ts` é um arquivo de raiz que a lista "Pattern structure" do `AGENTS.md` da raiz não tem; ele entra na lista de limpeza (#779) com o `AGENTS.md`.

Pasta de um domínio, com o Inbox de exemplo:

| Caminho | Guarda | De hoje |
| --- | --- | --- |
| `blocks/data/inbox/inbox-view.ts` | `inboxView`, a definição, sem React | novo |
| `blocks/data/inbox/inbox-parts.tsx` | `inboxParts`, o mapa de partes: células, ícones, `options.dueToneClasses` | novo |
| `blocks/data/inbox/inbox-cells.tsx` | as sete células: `InboxReadCell`, `InboxEntryCell`, `InboxAreaCell`, `InboxDueCell` e `InboxReceivedCell` (dos cinco campos `InboxReadField`, `InboxEntryField`, `InboxAreaField`, `InboxDueField`, `InboxReceivedField`) e `InboxOriginCell` e `InboxReasonCell` (texto simples, hoje escrito na própria coluna) | `inbox-fields.tsx` e `inbox-columns.tsx:60-79` |
| `blocks/data/inbox/inbox.tsx` | `Inbox`, que monta `CollectionView` com `inboxView` e `inboxParts`; a prop própria `markError` desenha a linha fixa de erro ao marcar no slot `footer` | reescrito |
| `blocks/data/inbox/inbox-options.ts`, `labels.ts`, `types.ts`, `index.ts`, `composition.graph.json` | catálogos, textos pt-BR padrão, tipos de registro, barrel, grafo | mantidos |
| removidos | `inbox-columns.tsx`, `inbox-toolbar.tsx`, `inbox-selection-actions.tsx`, `inbox-footer.tsx`, `inbox-schema-ui.ts`, `inbox-schema-defaults.ts` | done-when de #756 |

Movimentos dentro da pasta (#756): `inboxCategoryIcons` e o import de `@phosphor-icons/react` saem de `inbox-options.ts` (`:1-8`, `:70-76`) para `inbox-parts.tsx`, de modo que `inbox-options.ts` fica sem React; o import do tipo `Icon` em `types.ts:1` sai com a prop `icons` (`types.ts:139`).

### 14.2 Fluxo

1. A tela do consumidor monta o componente do domínio (`<Inbox>` ou `<CollectionView definition={inboxView} parts={inboxParts}>`), passando: a definição (instalada, ou estendida com `extendCollectionView`), o mapa de partes (o instalado, ou um com entradas trocadas), `records` (a página, já filtrada, ordenada e paginada pelo servidor do consumidor), `state` (ou nada, seção 6), catálogos (`people`, `kinds`, `tags`), `counts`, totais de página, estados de carga (`pending`, `error`), `actions` (só para ações que o consumidor acrescentou), `slots` (conteúdo da tela, como o aviso de uma mutação), `locale` e `timeZone`.
2. `CollectionView` resolve a definição e o mapa de partes: textos (modelos e plurais, padrões pt-BR com mudanças do consumidor), mapa de ícones, colunas (as células de `parts.cells` para as colunas do data-table), schema do menu de exibição (para `ViewSettingsMenu`, por `defineViewSettings`), itens do view switcher, ações de seleção e de linha (para os grupos do `ActionBar`).
3. Ele monta, pelos patterns existentes: moldura, toolbar (view switcher à esquerda, slots do mapa de partes, menu de exibição, criar), o layout ativo (tabela, data grid, lista, galeria, kanban ou calendário; os quatro últimos de #758 e #763, o data grid de #770), a barra de seleção, o rodapé (paginação, slot `footer`) e os estados de carga, vazio e erro (tipos de `collection-view-status`).
4. Um gesto vira exatamente uma `change`. Se muda o estado da tela, o componente calcula `next = nextCollectionViewState(definition, state, change)` e chama `onStateChange(next, change)` uma vez. Se pede ao consumidor que faça algo com dados, chama `onAction(action)` uma vez, ou o handler `actions[id]` quando a ação foi acrescentada pelo consumidor.
5. O consumidor guarda `next` (estado do React, URL, preferência), busca de novo com ele e devolve `records` e `state`. O pattern nunca busca, filtra, ordena, pagina nem persiste.
6. Recusa e falha: as regras do consumidor chegam como booleanos no registro, lidos por `when` e `openWhen` (`blocks/AGENTS.md:138-142`); uma carga que falha é `error` mais `onAction({ type: 'retry' })`; uma mutação que falha é conteúdo que o componente de domínio ou o consumidor põe no slot `footer` ou `beforeRecords` (crm, finance, inbox).

### 14.3 Exports

Todos os exports são públicos também pelo `index.ts`.

| Export | Camada | Público porque |
| --- | --- | --- |
| `CollectionView` | composição (componente) | o consumidor e cada componente de domínio o montam |
| `CollectionViewProps` | `parts.ts` (tipo) | os componentes de domínio derivam as suas props dele |
| `defineCollectionView` | `core.ts` | cada domínio constrói a definição com ela (#745, #751) |
| `defineCollectionParts` | `parts.ts` | cada domínio, e um consumidor que estende uma view, constrói o mapa de partes com ela |
| `extendCollectionView` | `core.ts` | o consumidor muda um domínio instalado sem editá-lo (#751) |
| `initialCollectionViewState` | `core.ts` | um consumidor controlado parte do estado da definição |
| `nextCollectionViewState` | `core.ts` | o consumidor reproduz uma mudança no servidor ou num hook de URL; testes (#750) |
| `collectionViewType` | `core.ts` | a definição leva o tipo do registro e dos eventos como dado |

Tipos de `core.ts`: `CollectionViewType`, `CollectionViewActionScope`, `CollectionViewSortDirection`, `CollectionViewFilterValue`, `CollectionViewWhen`, `CollectionViewOptionsInput`, `CollectionViewRecordInput`, `CollectionViewColumnInput`, `CollectionViewFilterInput`, `CollectionViewGroupingInput`, `CollectionViewActionInput`, `CollectionViewLayoutsInput`, `CollectionViewSavedViewTexts`, `CollectionViewReorderTexts` (#769), `CollectionViewPluralText`, `CollectionViewTexts`, `CollectionViewTextsInput`, `CollectionViewLabelsInput`, `CollectionViewDefaultsInput`, `CollectionViewInput`, `CollectionViewColumnIds`, `CollectionViewSortIds`, `CollectionViewFilterIds`, `CollectionViewGroupIds`, `CollectionViewActionIds`, `CollectionViewViewIds`, `CollectionViewLayoutIds`, `CollectionViewRecordOf`, `CollectionViewEditFields`, `CollectionViewEventsOf`, `CollectionViewTextsOf`, `CollectionViewCatalogNames`, `CollectionViewIconKeys`, `CollectionViewAddedColumnIds`, `CollectionViewAddedActionIds`, `CollectionViewIds`, `CollectionViewIdsOf`, `CollectionViewState`, `CollectionViewDefaultsOf`, `CollectionViewChange`, `CollectionViewRecordAction`, `CollectionViewAction`, `CollectionViewStateOf`, `CollectionViewChangeOf`, `CollectionViewCheck`, `CollectionViewDeepPartial`, `CollectionViewLabelsOf`, `CollectionViewChangeInput`, `CollectionViewRemoveInput`, `CollectionViewAddInput`, `CollectionViewExtendCheck`, `CollectionViewChangeCheck`, `CollectionViewExtended`.

Tipos de `parts.ts`: `CollectionViewIcon`, `CollectionViewCatalogOption`, `CollectionViewCatalogsOf`, `CollectionViewCellProps`, `CollectionViewRecordProps`, `CollectionViewSlotProps`, `CollectionViewTableGroupProps` (#769), `CollectionViewCell`, `CollectionViewRecordRenderer`, `CollectionViewSlot`, `CollectionViewPartsInput`, `CollectionViewParts`, `CollectionViewRun`, `CollectionViewProps`.

Privado: os auxiliares das guardas (`Fail`, `Rule`, `Within`, `Exactly`, `Member`, ...) e tudo em `components/`, `hooks/` e `lib/` (os resolvedores são testados por `bun test` importando o arquivo, não pelo barrel). `CollectionViewCheck`, `CollectionViewExtendCheck` e `CollectionViewChangeCheck` são públicos porque um wrapper de domínio que repassa uma definição genérica os nomeia. `CollectionLayout` e `CollectionDensity` são reutilizados de `collection/types/layout.ts` (criado por #749, com as uniões de `collection/types/collection.ts:4-11`), não redeclarados.

Saem da lista do primeiro rascunho: `CollectionViewTypes`, `CollectionViewOverride`, `CollectionViewColumn`, `CollectionViewFilterDefinition`, `CollectionViewSortDefinition`, `CollectionViewGroupingDefinition`, `CollectionViewActionDefinition`, `CollectionViewOption`, `CollectionViewLabels` (agora `CollectionViewTexts`), `CollectionViewSavedViewLabels`, `CollectionViewResolvedLabels`, `CollectionViewResolvable`, `CollectionViewResolveContext`, `CollectionViewOptionSource`, `CollectionViewFilterContext`, `CollectionViewEditAction`, `CollectionViewEventAction`, `CollectionViewRecordDefinition`, `CollectionViewLayouts`, `CollectionViewTypesOf`, `CollectionViewActionOf` (agora `CollectionViewAction<D>`) e `AnyCollectionViewDefinition` (agora `CollectionViewInput`).

Decisão do dono, 2026-12-10 (#746): "Exportar o mapa de partes". Cada pasta de domínio exporta o mapa de partes (`inboxParts`, de `inbox-parts.tsx`), e o consumidor parte dele e troca só as entradas que quer. As células não são exportadas uma a uma; o consumidor chega a elas por `inboxParts.cells.<id>` e troca entradas por espalhamento.

O resto do que cada pasta de domínio exporta é proposta (proposed, #756): a definição (`inboxView`, de `inbox-view.ts`, sem React), o componente (`Inbox`) e o tipo das props (`InboxProps`), `InboxPartsOptions`, os tipos de registro e de rótulos (`InboxEntry`, `InboxLabels`, ...) e os catálogos que o consumidor mapeia para os valores do servidor (`inboxCategories`, `inboxKinds`, `inboxKindsByCategory`, `inboxSorts`).

Importar a definição sem React de fora da tela (proposed, #754 e #756): o barrel `@tc96/blocks/inbox` também exporta `Inbox` e `inboxParts`, então um servidor ou validador de URL que quer só os dados importa o arquivo da definição. `package.json:32` mapeia `./blocks/*` só para `*/index.ts`, então #754 acrescenta `"./blocks/*-view": "./src/blocks/*-view.ts"` (no repositório, `@tc96/blocks/data/inbox/inbox-view`) e a entrada equivalente no que `tc96 init` escreve (instalado, `@tc96/blocks/inbox/inbox-view`).

Verificação de nome: nenhum dos nomes novos está tomado.

```text
grep -rnoE "(defineCollectionParts|collectionViewType|CollectionViewParts[A-Za-z]*|CollectionViewTexts[A-Za-z]*|CollectionViewInput|CollectionViewCell[A-Za-z]*|CollectionViewRun)" packages apps docs/architecture/public-api-exports.json --include=*.ts --include=*.tsx --include=*.json --include=*.md | grep -v node_modules | wc -l
0
```

Dos nomes do primeiro rascunho, só existiam `CollectionViewStatusProps`, `CollectionViewLoadingProps`, `CollectionViewEndReachedProps`, `CollectionViewSkeletonProps` e `CollectionViewEmptyProps`. `CollectionView` foi um alias removido em 2026-10-31 (`docs/architecture/tc96-ui.md:80`) e volta com outro significado.

## 15. Invariantes e erros que o consumidor vê (proposed)

- O pattern controlado nunca busca, filtra, ordena, pagina nem persiste.
- Um gesto chama `onStateChange` no máximo uma vez e `onAction` no máximo uma vez (seção 7.2).
- `next` é sempre o resultado de `nextCollectionViewState`; não há relatório a partir de efeito, da montagem nem de gesto sem efeito.
- Uma ação aparece quando a definição a declara e `when` permite; deixa de depender de "só quando o callback é passado". O consumidor esconde uma com `extendCollectionView(view, { remove: { actions: [id] } })`.
- `core.ts` e todo `<d>-view.ts` não importam React: `grep -nE "from '(react|@phosphor-icons/react)'" packages/ui/src/patterns/collection-view/core.ts packages/ui/src/blocks/data/*/*-view.ts` não devolve nada, e `tsc -p` de uma configuração só com esses arquivos (seção 5.1) lista 0 arquivos de React.
- As regras do `extend` valem por tipo (um `*.type-test.ts` de casos `@ts-expect-error`, sob `bun run typecheck`) e em tempo de execução (`bun test packages/ui/src/patterns/collection-view/lib`), nos limites da seção 9.5.

| Situação | O que o consumidor vê |
| --- | --- |
| id de primeiro nível desconhecido (coluna, filtro, ação, ordenação, view) em `change`, `remove` ou `add.columns[i].after`, ou no estado e na união de ações; campo de edição desconhecido | erro de tipo |
| chave desconhecida abaixo do primeiro nível de `change` (dentro do patch de uma coluna, filtro ou ação; chave aninhada de `texts`; chave de rótulo de opção; `labels.groupings`; membro com erro de digitação; id desconhecido em `defaults.filters`) | não é erro de tipo, num literal nem numa variável; proposta: `extendCollectionView` lança em tempo de execução, e #751 decide se fecha no tipo |
| id de `defaults` fora da definição, em `defineCollectionView` | erro de tipo |
| `add` com um id que já existe | erro de tipo, e erro lançado em tempo de execução |
| coluna acrescentada sem célula no mapa de partes, ou ação acrescentada sem função em `actions` | erro de tipo |
| `remove` de algo que outra parte usa (filtro de que outro depende, ordenação de um cabeçalho ou do `defaults.sort`, agrupamento do kanban) | erro de tipo, e erro lançado em tempo de execução |
| ids duplicados numa definição, `max` com `on: ['row']`, remover todos os layouts, uma coluna `drag` com `reorder: true` | erro lançado em tempo de execução, só |
| `reorder` sem `datatable` ou com `datagrid` ou com `record.subRecords`; `record.subRecords` sem tabela; `columns[i].sort` que não é uma ordenação ou com `headerHidden` (#769) | erro de tipo, e erro lançado em tempo de execução |
| `pageSizes` sem `pagination: true` ou vazio; `defaults.pageSize` fora de `pageSizes` (#769) | erro de tipo, e erro lançado em tempo de execução |
| um tamanho de `pageSizes` que não é inteiro positivo, ou repetido | erro lançado em tempo de execução, só |
| carga que falha | `error` mais `onAction({ type: 'retry' })` |
| mutação que falha | conteúdo no slot `footer` ou `beforeRecords`, posto pelo componente de domínio ou pelo consumidor (no Inbox, a prop `markError`) |

## 16. Decisões de fronteira

- **Onde vive uma definição (R10) (proposed).** ADR 0013 (`.specs/adr/0013-<slug>.md`, escrito na mesma entrega) registra a emenda do ADR 0009 (D1) para a categoria `data` e o lugar da definição. Uma pasta, `packages/ui/src/blocks/data/<domain>/`, com a definição em `<domain>-view.ts` (sem React, exporta `<domain>View`) e o mapa de partes em `<domain>-parts.tsx` (exporta `<domain>Parts`), os dois exportados pelo `index.ts` da pasta. O dono escreveu `inbox.view.ts` e `inbox.parts.tsx`; os arquivos são kebab-case e levam o nome do que exportam (`AGENTS.md` da raiz, "Pattern structure"), daí `inbox-view.ts` exportando `inboxView`.
- **Caminhos de import (proposed).**

| | Repositório | Instalado (configuração padrão tc96-mono) |
| --- | --- | --- |
| Domínio | `@tc96/blocks/data/inbox` (`packages/ui/package.json:32` `"./blocks/*"`) | `<blocks alias>/inbox`, padrão `@tc96/blocks/inbox` (`registry/src/manifest.ts:633` `withoutBlockCategory`, `:695`) |
| Pattern | `@tc96/patterns` (barrel), `@tc96/patterns/collection-view/core` e `@tc96/patterns/collection-view/parts` (`package.json` `"./patterns/*/core"` e a entrada nova `"./patterns/*/parts"`) | `<patterns alias>`, `<patterns alias>/collection-view/core` e `<patterns alias>/collection-view/parts` |

- **O import do consumidor muda? Não (proposed).** O domínio mantém a pasta, o nome do item no registry e o alias; `import { Inbox } from '@tc96/blocks/inbox'` continua resolvendo. O item do registry ganha `collection-view` como dependência, e `vocabulary:check` continua cobrindo as pastas de domínio porque elas não se movem.
- **As props de `Inbox`.** Decisão do dono, 2026-12-10 (#746): "Trocar de uma vez". As props antigas saem numa versão só, sem período deprecated; o Lemind migra junto com essa versão (consequência, #756). As props novas (proposed): `definition?`, `parts?`, `state`, `defaultState`, `onStateChange`, `onAction`, `actions` (só para ações acrescentadas), `catalogs`, `counts`, as props de página e de carga, `markError`. Saem: `categories` (decisão do dono: "Pelo remove do extend"), `columnSizes`, `icons`, `dueToneClasses`, `viewSettingsSchema`, `defineInboxViewSettings`, `inboxViewSettingsSchema` e os pares valor/callback por campo. O Lemind monta `Inbox` com `columnSizes`, `icons` e `dueToneClasses` (adicionadas no commit `29b597c7`, #744) e com `viewSettingsSchema`, `defineInboxViewSettings` e `inboxViewSettingsSchema` (adicionados no commit `18c52698`, 2026-12-06). Essa quebra pertence a #756, não a esta entrega.
- **"Abrir uma entrada a marca como lida":** decisão do dono, 2026-12-10 (#746), "No servidor do consumidor". O pattern reporta `open`; o servidor do consumidor marca a entrada como lida. O texto de #756 é ajustado depois, com #756, não por esta entrega.
- **Um domínio deixa de ser block na categoria `data` (proposed).** Um item de `data` é uma definição de dados sobre o pattern `collection-view` (configuração por props, portanto não é block pelo critério do próprio D1), mais um mapa de partes com as células e os renderizadores do domínio e um componente público fino que monta `CollectionView`. Não tem variações numeradas e não carrega toolbar, colunas, ações de seleção nem montagem do menu de exibição. "Block" mantém o significado de D1 nas demais categorias (auth, shell, card).
- **O pattern** `packages/ui/src/patterns/collection-view/` é um item novo de pattern no registry (#754).
- **Lista de limpeza (ADR 0013, fase de limpeza, R11):** `AGENTS.md` e `docs/architecture/layer-decision-map.md` (pedidos por #748); `packages/ui/src/blocks/AGENTS.md` e `docs/architecture/tc96-ui.md` (lista de #779); a referência da skill `packages/skills/skills/block-write/references/collection.md` fica em #779; as entradas novas de `packages/ui/package.json` e o arquivo de raiz `parts.ts` na lista "Pattern structure" do `AGENTS.md` da raiz.
- **Estado do ADR.** Decisão do dono, 2026-12-10 (#746): o ADR 0013 nasce com Status `Proposed`, como pede #748; o repositório usa Draft, Accepted e Superseded nos ADRs existentes.

## 17. Alternativas consideradas

| Alternativa | Por que perdeu |
| --- | --- |
| Definição carregando componentes (células, renderizadores de registro, slots e ícones dentro da definição) | Razões do dono, 2026-12-10 (#746), quatro. (1) A regra do repositório já pede isso: o `core.ts` de um pattern é a parte sem React, para uso sem renderizar (`AGENTS.md` da raiz, "Pattern structure"); uma definição com componentes não pode morar ali. (2) A definição passa a servir fora da tela: validar a URL, montar a consulta no servidor e testar com `bun test` usam os mesmos filtros e ordenações. Inferência do dono: o Lemind ganha com isso, porque hoje mantém listas próprias de ordenação e filtro ao lado da rota (`features/tasks/route/search.ts`, `TASKS_COLLECTION_SORTS`). (3) Trocar uma célula não toca a definição: o consumidor substitui uma entrada do mapa e o resto continua igual ao tc96. (4) A atualização fica legível: uma mudança de dados aparece como diferença de dados, sem estar misturada com JSX |
| Um mapa só no `extendCollectionView`, em que um id que existe altera e um id novo acrescenta | Razões do dono, 2026-12-10 (#746): quando o tc96 renomeia `entry`, o `change` do consumidor vira em silêncio uma coluna fantasma nova; quando o tc96 lança depois uma coluna `office`, um sobrescreve o outro em silêncio. Com verbos separados, o primeiro vira erro de tipo e o segundo falha na definição |
| Manter cada domínio como block e descer só as peças compartilhadas | É o estado de hoje: `blocks/data/shared/collection/` (12 arquivos) e `shared/table/` (9) já guardam as peças compartilhadas (seção 2), e os 13 domínios ainda as ligam com 5 a 46 callbacks cada; mantém os callbacks por campo e o custo de cópia na atualização. Responde a uma pergunta que o ADR 0013 tinha em aberto |
| Função controladora por domínio (`useInbox(...)` devolvendo as props do pattern) | cada domínio repete a lógica de estado; o consumidor continua ligando um controlador por domínio; presa ao React, logo não testável como estado puro; nada a estender sem editar |
| Instalador com arquivo de lock (manter os blocks e fazer o CLI lembrar o que escreveu) | resolve atualização segura, não as cerca de 32.000 linhas repetidas nem os 5 a 46 callbacks; fica como fase 7 (#780), quando um consumidor estiver em produção |
| Definições dentro do pattern (`patterns/collection-view/domains/<d>`) | muda o import do consumidor; patterns não carregam regras de negócio (`AGENTS.md` da raiz) |
| Uma camada e um alias novos (`views/` ou `domains/`) | muda o alias do `components.json` de todo consumidor, o custo que o ADR 0009 D9 já pagou uma vez |

As linhas 3 a 7 são análise do arquiteto (proposed); só as duas primeiras citam razões do dono.

Nota do arquiteto sobre a primeira linha: a objeção do primeiro rascunho a separar células da definição, "dois arquivos concordam por id em string, sem checagem de tipo", não se sustenta, porque o mapa de partes é tipado pelos ids da view, então uma célula faltando, sobrando ou renomeada é erro de tipo (proposed).

Tradeoff que vem de decisão do dono, 2026-12-10 (#746):

- Dois arquivos por domínio (`<d>-view.ts`, `<d>-parts.tsx`), aceitos por uma definição que roda sem React (o dono pediu "um segundo objeto" para células, ícones e encaixes).

Tradeoffs aceitos (proposed):

- Uma ação acrescentada reporta a `actions[id]`, não a `onAction`: um segundo lugar para ler uma execução, aceito para que um handler faltando seja erro de tipo, como o dono pediu ("ação nova sem função, não compila").
- `collectionViewType<T>()` é uma chamada dentro de dado, aceita porque é o único jeito de levar o tipo do registro sem a chamada curried.
- Textos são modelos com `{name}` e `{ one, other }`, não funções: uma interpolação é dado que o consumidor pode mudar.
- `when` só testa booleanos do registro: uma regra que precisa de cálculo chega como um booleano do registro que o consumidor calcula, que já é o contrato dos blocks de dados (`blocks/AGENTS.md:138-142`).
- Erros de tipo longos: cada guarda nomeia a própria regra como uma propriedade faltando (`Property '"add.columns: this id already exists; change it instead"' is missing`), aceitos no lugar de aceitar em silêncio.
- Ids duplicados, `max` em `on: ['row']` e remover todos os layouts são erros só de execução.
- Estado inteiro opcionalmente controlado: um consumidor que quer controlar um campo guarda o objeto inteiro.
- Durante as fases 2 a 5, o antigo `blocks/data/shared/collection` e as cópias movidas para o pattern coexistem; saem em #777.

## 18. Preocupações transversais e indicadores

| Risco | Medida | Comando | Meta |
| --- | --- | --- | --- |
| Callbacks por domínio continuam altos | membros `on*` das props do domínio | `grep -cE "^\s+on[A-Z][A-Za-z]*\??:" packages/ui/src/blocks/data/inbox/types.ts` | Inbox de 10 para 0 em `types.ts` (as props vêm de `CollectionViewProps`: `onStateChange`, `onAction`) |
| A montagem continua no domínio | arquivos de montagem presentes | `ls packages/ui/src/blocks/data/inbox \| grep -E "toolbar\|columns\|selection-actions\|schema-ui\|footer"` | vazio (#756) |
| Tamanho do domínio | linhas por pasta de domínio | `wc -l packages/ui/src/blocks/data/inbox/*.ts* \| tail -1` | abaixo da linha de base (Inbox 1472); reportado por fase, não é um portão |
| Um gesto, vários relatórios | chamadas por gesto nas plays | `cd apps/storybook && bunx vitest run --project=storybook src/patterns/collection-view` (as plays afirmam `toHaveBeenCalledTimes(1)`) | 1 `onStateChange` por gesto |
| Regras do próximo estado | testes puros | `bun test packages/ui/src/patterns/collection-view` | gesto de dois campos, limpar filtros e descarte do tipo por view cobertos (#750) |
| A definição importa React | `grep` da seção 15 e `tsc -p` de uma configuração só com `core.ts` e os `*-view.ts` (`jsx: preserve`, `--listFiles`) | `grep -nE "from '(react\|@phosphor-icons/react)'" packages/ui/src/patterns/collection-view/core.ts packages/ui/src/blocks/data/*/*-view.ts` | vazio, e 0 arquivos de React na listagem (proposed) |
| As regras do `extend` deixam de valer | os casos `@ts-expect-error` e os testes de `lib/extend-collection-view` | `bun run typecheck` sobre os testes de tipo, e `bun test packages/ui/src/patterns/collection-view/lib` | passa |
| Custo do `extend` | o laço de `bench.ts` movido para `lib/extend-collection-view.bench.ts` (roda sob demanda, não no CI) | `bun lib/extend-collection-view.bench.ts` | abaixo de 10 µs por chamada para o Inbox (proposed); 2,18 µs medido no protótipo |
| Opção que se multiplica | toda opção usada por 3 ou mais domínios | o laço de `grep` da seção 10, repetido em #761 | cada opção mantida em 3 ou mais domínios, ou movida para o mapa de partes |
| Camadas | o pattern nunca importa um block | `bun run boundaries:check` | passa |
| API pública | exports gravados | `bun run public-api:check` | passa, linha de base atualizada em #754 e por domínio |
| Mudança visível | stories e templates de domínio | `cd apps/storybook && bunx vitest run --project=storybook src/blocks/data/inbox` | passa sem mudança visual (#756) |
| Pastas pareadas | `shared/table` e `shared/grid` removidas | `ls packages/ui/src/blocks/data/shared` | sem `table` nem `grid` (#777) |
| Tempo de render | benchmark de views existente | `bun run bench:views` (`package.json:48`, rodado em release) | sem regressão |

Outras preocupações: JSDoc em inglês em todo componente exportado e prop pública (`bun run docs:check`); `composition.graph.json` do pattern e de cada domínio (`bun run composition:check`); baseline de `public-api-exports.json` atualizada; stories com `play` em Storybook para o comportamento visível, `bun test` só para `core.ts` e `lib/`.

## 19. Plano

Fases de #745 e as seções que cada uma consome. Os números de issue são os que o levantamento e o plano citam; a ordem é `(proposed)` e não é decisão do dono (nenhuma ordem foi aprovada).

| Fase | Entrega | Issues citadas | Seções deste documento |
| --- | --- | --- | --- |
| 1 | o pattern `collection-view`: definição, mapa de partes, estado, mudanças, extensão, story a partir de uma definição, plays, registry; `collection/types/layout.ts` (#749); as duas entradas novas de `package.json` (`./patterns/*/parts`, `./blocks/*-view`) e as entradas de `tc96 init` | #749, #750, #751, #752, #754 | 5, 6, 7, 8, 9, 14 |
| 2 | Inbox sobre o pattern | #756 | 11, 16 |
| 3 a 5 | os demais domínios, um por vez, com os layouts que faltam (lista e galeria, kanban e calendário, contextos, data grid, densidade e células editáveis) e a recontagem da regra de corte | #758, #761, #763, #764, #770 | 8, 10, 12 |
| 6 | limpeza: pastas `shared/collection`, `shared/table`, `shared/grid`; documentos e a referência da skill | #777, #779 | 16 (lista de limpeza) |
| 7 | instalador com lock | #780 | 17 |

`[GAP: quais issues pertencem às fases 3, 4 e 5, e a ordem entre elas — decides: dono em #745, depois que #754 e #756 saírem]` O plano só liga a cada domínio as issues de que ele espera (seção 12).

## 20. Onde isto pode estar errado

- **Não aberto na fonte, tomado do levantamento:** contagens de linhas e arquivos da tabela 2.1; contagens de callbacks dos domínios que não são o Inbox; os campos por contexto de `LegalDefinition` e `FinanceDefinition`; os comportamentos de Agenda, CRM, Legal e Finance; a ligação dos templates; que `shared/grid` não é usado; `.specs/view-settings-schema/design.md` seção 12, `.specs/record-properties-schema/design.md`, ADR 0001, 0005 e 0010; `layer-decision-map.md:133,150,190`; os testes de instalação do CLI.
- **A tabela de corte conta presença de token por `grep`, não comportamento:** um domínio pode citar `align` ou `enableSorting` sem usar, e um comportamento sob outro nome passa. As contagens de galeria, calendário e `canSelect` por linha apoiam-se no levantamento e em dois `grep`; a primeira contagem de `search` perdeu três domínios por olhar só `types.ts`, e a de ordenação pelo cabeçalho contava o inbox, que só tem `enableSorting: false`. A recontagem de #761 leu as definições dos três domínios movidos e o que o pattern desenha; os dez domínios ainda não movidos seguem contados por token.
- **Stubs na compilação:** quais arquivos eram stubs está na frase da seção 5.1; #756 escreve as células reais e mantém os rótulos reais de `inbox/labels.ts`. A ligação real de `ViewSettingsMenu`, `ActionBar` e data-table não foi compilada.
- **O tipo de `extendCollectionView` é mais estreito do que "todo id":** ele rejeita ids de primeiro nível desconhecidos (colunas, filtros, ações, `labels.columns`, `.sorts`, `.filters`, `.actions`, `.views`, `.options` por id de filtro, chaves de primeiro nível de `texts`), num literal ou numa variável. Não rejeita, num literal nem numa variável: uma chave desconhecida dentro do patch de uma coluna, filtro ou ação (`{ entry: { size: 1, sise: 2 } }`), uma chave aninhada de texto (`texts.savedViews.creat`), uma chave de rótulo de opção (`labels.options.read.unred`), chaves de `labels.groupings`, um membro com erro de digitação (`lables`) e ids desconhecidos em `defaults.filters`. Proposta (proposed): `extendCollectionView` lança em tempo de execução nesses casos; #751 decide se os fecha também no tipo.
- **`layout.ts` não existe no repositório:** até #749 criá-lo, `core.ts` não pode ser escrito como mostrado.
- **`Inbox` lê `inboxView.texts.markError`:** resolvido em #756: o `Inbox` lê o texto da definição que recebeu, com `inboxView.texts.markError` como reserva (seção 22); a lacuna fechou (decisão do dono, 2026-12-10 (#761)).
- **A assinatura de implementação `InboxProps<any>` e o cast** ficam dentro de `Inbox`; a sobrecarga pública continua totalmente tipada (a tela e os testes `missingHandler` e `staleParts` compilam contra ela).
- **O custo de checagem de tipos das guardas** nos 13 domínios e nas views estendidas não foi medido; as guardas dependem de `NoInfer` e de parâmetros de tipo `const` (TypeScript 5.4 ou mais; o repositório tem 6.0.3).
- **Ids duplicados, `max` com `on: ['row']` e remover todos os layouts** são erros só de execução; um cast ou JavaScript puro contorna toda regra de tipo e encontra só as verificações de execução.
- **Uma remoção condicional mantém os ids no tipo** (só remoções certas estreitam), então o tipo do estado é mais largo que o conjunto real para aquele usuário; as verificações de dependência tratam uma remoção possível como feita.
- **A semântica de `when`** ("a menos que o campo guarde o booleano oposto") é a leitura do arquiteto de `openable !== false` e `!read` de hoje; um domínio cuja regra precisa de cálculo deve acrescentar um booleano ao registro.
- **`sorts.toggleDirection` saiu do formato e `labels.options` não é exigido pelo tipo;** a recontagem de #761 manteve os dois assim (tabela 10.2).
- **`size` e `grow` de uma coluna:** independentes (decisão do dono, 2026-12-10 (#761)): mudar o `size` por change não desliga o `grow`, e um consumidor que quer os dois diz `{ size: 320, grow: false }`; o código já os tratava assim (`resolve-collection-view-columns.ts`).
- **O formato congelado deixa de fora o que a tela não desenha (seção 10.4):** um domínio movido antes do PR que desenha a busca ou a ordenação pelo cabeçalho perde esse gesto até lá (o calendário voltou com #763, a densidade e o data grid com #770), como o tasks perdeu a ordenação pelo cabeçalho ao ser movido. A ordenação pelo cabeçalho voltou com #769.
- **`parts.ts` e as entradas `./patterns/*/parts` e `./blocks/*-view` de `package.json` são propostas.** Não verificado, para #754: como `tc96 init` as trata e como a reescrita de caminho instalado de `registry/src/manifest.ts:633` trata um import de subarquivo como `inbox-view`.
- **O custo de execução (2,18 µs) é de um protótipo numa máquina** (`bun bench.ts`), não da implementação do construtor.
- **Não abertos:** `inbox-screen.tsx:24` e `features/tasks/route/search.ts` do Lemind (citados pelo dono).
- **A regra 4 da seção 7.2** (descartar o valor de filtro que as opções não oferecem) pode apagar um valor válido quando um catálogo chega tarde com uma lista parcial não vazia.
- **A sonda `arch-monorepo` não rodou:** o repositório não é cortado por capacidade e esta entrega não muda código.

## 21. Lacunas

- [GAP: quais issues pertencem às fases 3, 4 e 5, e a ordem entre elas — decides: dono em #745, depois que #754 e #756 saírem] (seção 19)

Fechadas por decisão do dono, 2026-12-11 (#769):

- Os subtotais por grupo na tabela passam pelo slot `parts.slots.tableGroup`, no modelo de `kanbanGroup` (seções 8, 8.2 e 10.2).

Fechadas por decisão do dono, 2026-12-10 (#762):

- Um contexto é uma definição própria: "Definição própria" (#764; seção 12).
- O kanban não dá dica de destino por registro: "Consumidor recusa, sem dica"; `stagesForRecord` fica fora do formato (#763; seção 10.2).
- O cabeçalho da coluna do kanban é o slot `parts.slots.kanbanGroup`, que recebe a coluna e os registros dela e pode reportar ações; ele cobre a soma por estágio e o botão de criar no estágio do crm. Os subtotais da tabela continuam em #770 (seções 8 e 10.2; ao mover o CRM, #766).
- O kanban oferece de novo todo agrupamento declarado; um cartão só arrasta onde o agrupamento permite mover (seção 5.2; #766).
- A toolbar, o menu Exibição e a barra de seleção do pattern valem para CRM, Legal e Finance, com as ordenações por campo no lugar das que trazem a direção no id (seção 12; #766).

Fechadas em #761:

- `size` e `grow` de uma coluna são independentes (decisão do dono, 2026-12-10 (#761); seções 10.3 e 20).
- O `Inbox` lê `texts.markError` da definição que recebeu (decisão do dono, 2026-12-10 (#761); seções 20 e 22).
- `tone: 'destructive'` numa ação entra no formato e a escolha múltipla em ação em massa fica fora: `choice` é uma `string` (decisão do dono, 2026-12-10 (#761); seções 10.2 e 10.3).
- `CollectionViewCatalogOption.imageUrl` fica no formato (decisão do dono, 2026-12-10 (#761); seção 10.3).

## 22. Lições do piloto do Inbox (#756)

- **Linha fixa de `markError` respeita `extendCollectionView`:** `Inbox` lê `(definition ?? inboxView).texts?.markError` com fallback para `inboxView.texts.markError` e mantém qualquer `slots?.footer` passado pelo consumidor abaixo do alerta.
- **Textos usados dentro de células ficam em `texts`:** como `CollectionViewCellProps` recebe `texts` e `icons` (e não `definition.labels`), rótulos lidos pelas células (`categories`, `origins`, `markRead`, `markUnread`, `noDue`, `noDueMark`) ficam em `inboxView.texts`, aproveitando o merge profundo de objetos aninhados em `extendCollectionView`. Superada em #761: células, renderizadores de registro e slots recebem `labels` da definição ativa, então um rótulo que já está em `labels` não é copiado em `texts`; `texts` guarda só o que `labels` não tem.
- **Ícones em células:** `CollectionViewIcon` é `ComponentType<{ className?: string }>`, então `InboxAreaCell` envolve o ícone em `<span aria-hidden="true">` em vez de passar `aria-hidden` diretamente ao componente de ícone.
- **Ações em massa desabilitadas durante reload:** `CollectionView` passa `reloading={pending && records.length > 0}` para `CollectionViewSelectionBar`, preservando a regra de desabilitar ações em massa enquanto os registros recarregam no lugar.
- **Alargamento de literais em `CollectionViewTextsOf`:** como `defineCollectionView` usa `const D`, os valores de `texts` vinham como literais (`'Inbox'`), o que impedia `extendCollectionView(..., { change: { texts } })` de aceitar outra `string`; `CollectionViewTextsOf` agora alarga folhas `string` recursivamente preservando as chaves conhecidas.

