# Design: bloco único `data/finance` e registros financeiros do domínio jurídico (`finance-unified-block`)

- **Status:** Draft (o texto espera a revisão do dono)
- **Date:** 2026-11-30
- **Origin:** pedido do dono em 2026-11-30: `packages/ui/src/blocks/data/finance` vira um bloco único, sem número, espelhando `packages/ui/src/blocks/data/legal` arquivo por arquivo e nome por nome; o domínio jurídico ganha os registros financeiros.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe, ou deriva sem ter lido, leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`. Os nomes de código ficam em inglês. Cada afirmação sobre o código atual cita `arquivo:linha` lido nesta sessão; os caminhos são relativos à raiz do worktree.
- **Entregas:** PR 1 (partes 1 a 4 e 6, `data/finance`), PR 2 (parte 5, registros financeiros e dois blocos de `record-group`). O PR 2 sai depois do PR 1.
- **Alterado em 2026-12-01 (marcado `[alterado 2026-12-01]`):** os diálogos financeiros saem do `LegalRecordDialog` e viram o bloco `record-dialog/finance` (`FinanceRecordDialog`); ver 8.

## 1. Contexto

`data/finance` hoje tem quatro blocos numerados. `finance-1` e `finance-2` são o mesmo livro de transações (DataGrid e tabela) com os mesmos props e rótulos (`packages/ui/src/blocks/AGENTS.md:64`); `finance-3` é um bloco com `variant` (`entries`, `receivables`, `statement`, `clientMoney`; `finance-3/types.ts:11-15`); `finance-4` são os lançamentos do escritório em Lista, Tabela e Kanban (`finance-4/types.ts:9`). `data/legal` já é um bloco único com `context`: `legal.tsx:14-83` só despacha, `legal-collection.tsx:73` é a coleção genérica e `contexts/*.tsx` guardam uma definição por contexto (`contexts/definition.ts:76-106`).

O guardião de fronteiras trata `data/<grupo>` como um bloco só quando existe `data/<grupo>/index.ts` (`scripts/check-boundaries.ts:53-57`); hoje `data/finance/index.ts` não existe. Um bloco não importa outro bloco (`AGENTS.md`, regra Layering), por isso o `finance` leva `record-dialog-legal` como companheiro no registry, como o `legal` já faz (`packages/registry/src/manifest.ts:504`).

## 2. Decisões do dono (2026-11-30, não reabrir)

1. `data/finance` é um bloco único, sem número, item de registry `finance` (`tc96 add finance`), espelhando `data/legal` em arquivos e nomes.
2. Contextos: `entries` (Lançamentos), `receivables` (Cobrança), `statement` (Extrato), `clientMoney` (Valores de clientes), `payments` (Pagamentos).
3. Só a Tabela: a coleção de `data/shared/collection/` com `useDataTable` + `DataTable` + `CollectionPagination`, como o Legal. Sem alternador de modo, Lista, Kanban, DataGrid, densidade, rolagem infinita nem virtualização.
4. `finance-toolbar.tsx` COPIA a estrutura de `legal-toolbar.tsx` (visões à esquerda; filtros, agrupar, ordenar, colunas e Salvar preferência dentro de `ViewSettings` por `DataCollectionSettingsToolbar`; botão de criar). É copiado, não extraído para `data/shared/collection`, e nunca importado do bloco legal. Sem busca na toolbar.
5. Exportar continua: botão Exportar em `actions`, antes do botão de criar, em todo contexto que recebe `onExport`; `onExportSelected` vira item do `ActionBar`. No `statement` o rótulo continua "Exportar mês".
6. Contrato dos blocos de dados como o Legal: `pending`, `error`, `onRetry`, esqueleto próprio; pares valor/callback mantidos localmente sem valor; nunca filtra, ordena nem pagina; catálogos chegam por props; regras do consumidor chegam como booleanos no registro.
7. Removidos: `packages/ui/src/blocks/data/finance/finance-{1,2,3,4}/`, suas stories e fixtures em `apps/storybook/src/blocks/data/finance/`, e `apps/storybook/src/mocks/finance-{1,2,3}.ts`.
8. Registry: itens `finance-1..4` viram um item `finance` em `data/finance`; `itemCompanions.finance = ['record-dialog-legal']`; baseline da API pública regenerada; `packages/ui/src/blocks/AGENTS.md` e `packages/ui/src/patterns/view-switcher/AGENTS.md` atualizados.
9. Stories no formato do Legal: `Blocks/Data/Finance/{API Reference, Playground, Layouts}`, Layouts com uma story por contexto, fixtures em pt-BR, `play` para comportamento.
10. Parte 2: `application/record-group/finance/` ganha `RecordGroupFinance4` (Despesas do caso) e `RecordGroupFinance5` (Alvarás); os blocos 1 a 3 mantêm o código; o Adicionar do grupo abre o diálogo financeiro numa story de Layouts, porque um bloco não importa outro. **[alterado 2026-12-01]** O diálogo é o `FinanceRecordDialog` (decisão 11), não mais o `LegalRecordDialog`.
11. **[alterado 2026-12-01]** Os diálogos de criar e editar registros financeiros são registros da entidade Finance, não do Legal. Um bloco único, sem número, `application/record-dialog/finance` (item de registry `record-dialog-finance`); o `record-dialog/legal` volta a ter só `matters`. Três categorias de produto: LawTech, FinTech e SaaS (o dono chamou a terceira de SaaS; o `data/finance` ainda diz ERP no outro branch).

## 3. Mapa antigo → novo

Convenção de nomes: tc96-ui vence o lemind em kebab-case e uniões (`AGENTS.md`, Code conventions). Os valores de enum de domínio que espelham o banco ficam em snake_case como já estão em `finance-3/types.ts:24-31` e como o Legal faz (`no_action`, `third_party`; `legal/types.ts:53,97-105`). Visões, ordenações e ids de coluna ficam em camelCase ou kebab-case (`awaiting-closure`; `legal/types.ts:131-139`). O lemind usa `lawsuit`/`matter` com id prefixado (`matter:12`), `EntryType`, `description`, `amountCents`; o tc96-ui usa `title` como nome do registro (`LegalRecordBase`, `legal/types.ts:43-47`) e `amountCents` (`legal/types.ts:153`).

Os registros do finance passam a estender `FinanceRecordBase { id; title }` (proposed; `readOnly` não existe porque nada no bloco o lê, as regras do consumidor vêm nos booleanos `canEdit*` e `canSettle`): `description` (finance-3 entries, finance-4), `payer` (receivables), `name` (clientMoney) e `description` (statement) viram `title`; `amount` vira `amountCents`. Motivo: a coleção genérica lê `item.title` (`legal-collection.tsx:346-347,400-413`).

### 3.1 Arquivos

| Antigo | Destino | Observação |
| --- | --- | --- |
| `finance-1/finance-1.tsx`, `finance-2/finance-2.tsx` | `payments` em `contexts/payments.tsx` | Removido: DataGrid (finance-1), `maxHeight`, `endReachedThreshold`, `onLoadMore`, `loadingMore` (`finance-2.tsx:185-191`) |
| `finance-1/finance-1-columns.tsx`, `finance-2/finance-2-columns.tsx` | `contexts/payments.tsx` (`fields`) | Colunas Transação, Cliente, Valor, Status, Método, Data; removidos Canal e Risco (`finance-2-columns.tsx:114-211`) |
| `finance-{1,2}/finance-{1,2}-options.ts` | `finance-options.ts` (`financePaymentStatuses`, `financePaymentStatusAppearance`) | `defineStatusAppearance` mantido (`finance-2-options.ts:11-16`) |
| `finance-{1,2}/finance-{1,2}-selection-actions.tsx` | `finance-selection-actions.tsx` (`createPaymentsSelectionActions`) | Estornar e Sinalizar ficam; Exportar vira item (`finance-2-selection-actions.tsx:30-50`) |
| `finance-{1,2}/finance-{1,2}-skeleton.tsx` | `finance-skeleton.tsx` | Um esqueleto só, como `legal-skeleton.tsx` |
| `finance-{1,2}/finance-{1,2}-toolbar.tsx` | `finance-toolbar.tsx` | Removidos: busca, Atualizar, densidade, ordenação por tabela (`finance-2-toolbar.tsx:87-133`). O botão Exportar fica em `actions` |
| `finance-{1,2}/finance-{1,2}-view-switcher.tsx` | removido | `DataCollectionViewSwitcher` compartilhado, como o Legal (`legal-collection.tsx:569-589`) |
| `finance-{1,2}/labels.ts`, `types.ts`, `index.ts` | `labels.ts`, `types.ts`, `index.ts` | Rótulos: `channels`, `riskBands`, `risk`, `loaded`, `refresh`, `density`, `search*` removidos |
| `finance-3/finance-3.tsx` | `finance.tsx` | Despacho por `context` (`finance-3.tsx:21-30` → `legal.tsx:14-83`) |
| `finance-3/finance-3-frame.tsx` | `finance-collection.tsx` | Moldura + `DataCollection` mode `table` passam a morar na coleção genérica |
| `finance-3/finance-3-entries.tsx`, `finance-3-entries-columns.tsx`, `finance-3-entries-settings.tsx` | `contexts/entries.tsx` + `finance-toolbar.tsx` + `finance-fields.tsx` | Busca removida; `DataTableColumnsSubmenu` e `FilterRadioSubmenu` dão lugar a `ViewSettingsFieldSection` e aos submenus de filtro copiados do Legal |
| `finance-3/finance-3-receivables*.tsx` | `contexts/receivables.tsx` | Menu de linha vira `rowActions` da definição |
| `finance-3/finance-3-statement*.tsx` | `contexts/statement.tsx` | Resumo vira `subheader`; rodapé de Saldo final removido (`finance-3-statement-columns.tsx:130-142`) |
| `finance-3/finance-3-client-money.tsx` | `contexts/client-money.tsx` | |
| `finance-3/finance-3-fields.tsx`, `finance-3-format.ts` | `finance-fields.tsx` e `finance-options.ts` | `Finance3Amount` → `FinanceAmountField`; `parseFinance3Amount` é copiado, nunca importado de outro bloco |
| `finance-3/finance-3-options.ts` | `finance-options.ts` | `finance3Variants`/`finance3Views` → `financeContexts`/`financeViews` |
| `finance-3/finance-3-selection-actions.tsx` | `finance-selection-actions.tsx` | `createEntriesSelectionActions`, `createReceivablesSelectionActions` |
| `finance-3/finance-3-skeleton.tsx` | `finance-skeleton.tsx` | Células vêm das colunas visíveis (`legal-collection.tsx:527-537`) |
| `finance-3/finance-3-toolbar.tsx`, `finance-3-view-switcher.tsx`, `use-finance-3-table.ts` | `finance-toolbar.tsx`; `useDataTable` direto na coleção (`legal-collection.tsx:443-452`) | |
| `finance-3/labels.ts`, `types.ts`, `index.ts` | `labels.ts`, `types.ts`, `index.ts` | |
| `finance-4/*` | `contexts/entries.tsx` e demais | Lista, Kanban, `finance-4-records.tsx`, `Finance4Mode`, `finance4Modes`, `finance4KanbanGroupBys` removidos. Visões Todos/A receber/A pagar, direção por sinal, situações e agrupamentos migram |
| `apps/storybook/src/blocks/data/finance/finance-{1,2,3,4}/**` | `apps/storybook/src/blocks/data/finance/{api-reference,playground,layouts}.stories.tsx` e helpers | Ver seção 9 |
| `apps/storybook/src/blocks/data/finance/fixtures/finance-{1,2,3,4}.ts` | `fixtures/finance.ts`, `fixtures/owners.ts`, `fixtures/saved-views.ts` | `finance-4.ts` e `finance-3.ts` alimentam os dados novos (lidos só pelo tamanho; proposed) |
| `apps/storybook/src/mocks/finance-{1,2,3}.ts` | removido | Só as `usages.stories.tsx` antigas importam esses handlers (busca em `apps/storybook/src`: `finance[123]Handlers` só aparece nessas stories e nos próprios mocks) |

### 3.2 Exports públicos

| Antigo | Destino |
| --- | --- |
| `Finance1`, `Finance2`, `Finance3`, `Finance4` (`docs/architecture/public-api-exports.json:3019,3040,3061,3105`) | `Finance` |
| `finance3Variants`, `finance3Views`, `finance4Views`, `finance4Modes`, `finance4Sorts`, `finance4GroupBys` | `financeContexts`, `financeViews`, `financeDefaultVisibleColumns`; `financeModes`/`financeSorts` não existem (sem modo; ordenações ficam em `contexts/*`) |
| `finance3EntryKinds`/`finance4EntryKinds`, `finance4KindDirection`, `finance4FeeTypes`, `finance4Situations` | `financeEntryKinds`, `financeKindDirection`, `financeFeeTypes`, `financeSituations` (proposed) |
| `emptyFinance2Filters`, `Finance2Filters`, `Finance2Density`, `Finance2ColumnVisibility`, `Finance2Sort` | removidos: filtros por par valor/callback; sem densidade; visibilidade por `visibleColumns` |
| `Finance3Props` e uma `Finance3<Variant>Props` | `FinanceProps` e uma `Finance<Context>Props` |
| `Finance3Labels`, `Finance3LabelsOverride`, `Finance4Labels…` | `FinanceLabels`, `FinanceLabelsOverride` |

### 3.3 Props antigos

| Antigo | Destino |
| --- | --- |
| `variant` | `context` |
| `entries` (finance-4), `transactions` (finance-2), `records` (finance-3) | `records` |
| `totalCount`, `loadedCount`, `hasMore`, `onLoadMore`, `loadingMore`, `maxHeight`, `refreshing`, `onRefresh` | removidos (sem rolagem infinita nem Atualizar); paginação por `page`, `pageCount`, `pageSize`, `total` |
| `search`, `onSearchChange` | removidos (sem busca, como o Legal) |
| `density`, `onDensityChange` | removidos |
| `filters`, `onFiltersChange` (finance-2) | `stageFilter` + `methodFilter` e callbacks |
| `columnVisibility`, `onColumnVisibilityChange`, `hiddenColumns`, `onHiddenColumnsChange` | `visibleColumns`, `onVisibleColumnsChange` (colunas visíveis, não ocultas, como `legal/types.ts:526-547`) |
| `sort: {column, direction}`, `sortDirection`, `onSortChange(sort, direction)` | `sort: TSort \| null`, `onSortChange(sort)`; a direção é do consumidor (como `legal/types.ts:520`) |
| `views`, `activeViewId`, `onViewChange(id)`, `onViewCreate` (finance-2) | `view`, `onViewChange`, `counts`, `savedViews*`, `onSavedView*` |
| `views` (finance-3, escolhidas pelo consumidor) | `views?: readonly <Context>View[]`: estreita e ordena as visões fixas da definição; sem ele valem as da definição |
| `onBulkDelete` (finance-4) | `onBulkDelete(ids)` em `entries`: item destrutivo do `ActionBar`, em grupo próprio depois do grupo das demais ações |
| `kindFilter`, `onKindFilterChange` (finance-4) | mantidos em `entries`, ao lado do filtro de Tipo (`typeFilter`) |
| `accountFilter`, `typeFilter`, `feeTypeFilter`, `situationFilter` | `accountFilter`, `typeFilter`, `feeTypeFilter` (pares por contexto) e `stageFilter: TStage[]` (situação, multiseleção como o Legal) |
| `lawyers`, `lawyerFilter`, `members` | `owners`, `ownerFilter` |
| `clients`, `cases`, grupos `client` e `case` | `clients`, `cases` (`{ id, label }`) e agrupamentos `client` e `case` mantidos; o registro leva `clientId` e `caseId` (decisão do dono, G4); `clientFilter` removido |
| `onCreate` | `onCreate` (par de botão; só `entries` e `receivables`) |
| `onExport`, `onExportSelected` | `onExport`; `onExportSelected` vira item do `ActionBar` |
| `onRefund`, `onFlag` | `onBulkRefund`, `onBulkFlag` (payments) |
| `onBulkSettle(ids, accountId)`, `onBulkResponsibleChange` | `onBulkSettle`, `onBulkOwnerChange` |
| `onAccountChange`, `onCategoryChange`, `onResponsibleChange` | `onOwnerChange`, `onAccountChange` e `onCategoryChange` ficam, cada um guardado por `canEdit` do registro (decisão do dono, G3) |
| `onSavePreference(): void` (finance-3) | `onSavePreference(preference: FinancePreference)` |
| `canEdit`, `canEditDue`, `canEditAmount`, `canSettle` no registro | mantidos (`finance-3/types.ts:84-87`) |

## 4. Contratos comuns

### 4.1 Arquivos do bloco (espelho de `data/legal`)

```text
packages/ui/src/blocks/data/finance/
  index.ts                  exports públicos
  finance.tsx               despacho por context; financeDefaultVisibleColumns, financeViews
  finance-collection.tsx    a coleção genérica (Tabela)
  finance-toolbar.tsx       cópia de legal-toolbar.tsx
  finance-fields.tsx        células (valor com sinal, vencimento editável, texto, pessoas)
  finance-filter-submenu.tsx  cópia de legal-filter-submenu.tsx
  finance-options.ts        contextos, uniões, aparências (defineStatusAppearance), pick
  finance-selection-actions.tsx
  finance-skeleton.tsx
  labels.ts
  types.ts
  contexts/definition.ts    FinanceDefinition, financeField, financeFixedStages
  contexts/entries.tsx  receivables.tsx  statement.tsx  client-money.tsx  payments.tsx
```

Os nomes seguem o Legal um a um: `Finance`, `FinanceProps`, `FinanceContext`, `financeContexts`, `financeViews`, `financeDefaultVisibleColumns`, `FinanceDefinition`, `FinanceLabels`, `FinanceLabelsOverride`, `FinancePreference`, `labels.contexts.<context>`, `resolveFinanceLabels`, `defaultFinanceLabels`. Datas por `@tc96/core/helpers/date` (`DataDate` do `data/shared/properties`, como `legal-fields.tsx:132-154`); status por `defineStatusAppearance` de `@tc96/primitives/lib/vocabulary` (como `legal-options.ts:77-87`).

### 4.2 Diferenças em relação ao Legal

| Legal | Finance |
| --- | --- |
| `mode`, `modes`, `onModeChange`, Kanban, `renderKanbanRecord`, `cardColumns` | removidos; `DataCollection` sempre `mode="table"`, `DataCollectionFrame height="content"` |
| `FinancePreference` = `{ context, groupBy, sort, visibleColumns }` | sem `mode` |
| `clients`, `tags`, `phases`, arquivados, polo | removidos |
| filtros fixos no `LegalToolbar` | `FinanceToolbar` recebe `extraFilters` (submenus de escolha única), montados por `definition.filters` |
| ações em massa genéricas (`createLegalSelectionActions`) | `selectionActions` por contexto, na `FinanceDefinition` |
| sem resumo | `subheader` (resumo do `statement`) e `notice` (aviso de truncado, erro de exportação) |
| sem menu de linha | `rowActions` na definição, coluna final `actions` fixa (só `receivables`) |
| sem exportar | `onExport` em `actions` (botão `outline` com ícone, desabilitado com `exporting`), antes do criar, que é um botão simples (sem menu de opções); `exportSelected` como item |

### 4.3 `FinanceDefinition` (derivada de `LegalDefinition`, `contexts/definition.ts:76-106`)

```ts
interface FinanceDefinition<TRecord extends FinanceRecordBase, TColumn extends string, TView extends string, TSort extends string> {
  columns: readonly TColumn[]
  context: FinanceContext
  create?: (labels: FinanceLabels, view: TView) => FinanceCreateAction   // igual ao Legal
  defaultVisibleColumns: readonly TColumn[]
  fields: Record<Exclude<TColumn, 'title'>, FinanceField<TRecord>>
  getOwnerId?: (record: TRecord) => string | null
  getStageId?: (record: TRecord) => string | null
  getRowCanOpen?: (record: TRecord) => boolean                           // novo: statement só abre com entryId
  labels: (labels: FinanceLabels) => FinanceContextLabels<TColumn, TView, TSort>
  filters?, notice?, subheader?, selectionActions?, canSelect?, hasRowActions?, getOpenId?, getClientId?, getCaseId?, kind?  // ver abaixo; `mark` não existe (nenhum contexto o usa)
  rowActions?: (record: TRecord, context: FinanceFieldContext) => ReactNode // novo
  settingsColumns: readonly Exclude<TColumn, 'title'>[]
  sorts: readonly TSort[]
  stageColumn?: Exclude<TColumn, 'title'>
  stages?: (source: FinanceStageSource) => FinanceStageOption[]
  views: readonly TView[]
}
```

Saem `isArchived`, `stagesForRecord`, `stagesForView`, `LegalKindSource` (`kind` e `LegalKindSource` ficam como `FinanceKindSource`, usados pelo agrupamento `kind` de `entries`). `FinanceFieldContext` estende o `LegalFieldContext` (`definition.ts:38-50`) com `formatAmount(cents, direction)`, `accounts`, `categories`, `onDueChange`, `onAmountChange`; perde `tags`, `onTagsChange`, `onStageChange` (a situação não se edita à mão).

O que o finance exige a mais, em ordem: (1) `getRowCanOpen` e `rowActions`; (2) `subheader`, `notice`, `filters` (vira `extraFilters` da toolbar) e `selectionActions` vêm da própria `FinanceDefinition` (recebem `FinanceRuntime` ou `FinanceSelectionOptions`, que carregam os props extras do contexto), não do despacho: o despacho é um `switch` e não pode montar hooks nem formatar valores; `onExport` chega por props e `FinanceExtraProps` reúne os props opcionais de todos os contextos, como `LegalMatterExtraProps`; a definição ainda tem `getOpenId` (o extrato abre por `entryId`), `canSelect` e `hasRowActions`; (3) edição na linha de `due` e `amount`, em `finance-fields.tsx`: `FinanceDueField` (usa `DateProperty` com valor `YYYY-MM-DD`; o Legal já passa dia puro, `legal-fields.tsx:132-154`, e `DateProperty` aceita dia ou instante, `date-property.tsx:66-75`) e `FinanceAmountField` (`TextProperty editing="inline"` com `parseFinanceAmount` copiado de `finance-3-format.ts:21-36`). O ruído `T12:00:00.000Z` de `finance-3-format.ts:42` sai (proposed).

### 4.4 Rótulos

`FinanceLabels` copia a forma de `LegalLabels` (`legal/types.ts:357-412`): rótulos de carga (`errorDescription`, `retry`), `display`, `filterCount`, `clearFilters`, `filters`, `group`, `groupToggle`, `noGrouping`, `defaultSort`, `sort`, `noValue`, `owner`, `unassigned`, `allOwners`, `allStages`, `pageRange`, `paginationButtons`, `savedViews`, `savePreference`, `selectRecord`, `selectedCount`, `clearSelection`, `viewList`, `visibleColumns`, `export` ("Exportar"), `exportSelected` ("Exportar"), mais os dicionários de domínio e `contexts: FinanceContextLabelMap`. `FinanceContextLabels` = `LegalContextLabels` (`legal/types.ts:300-321`) mais `export: string`. Padrões pt-BR, vindos de `finance-3/labels.ts:12-206`, `finance-2/labels.ts:5-74` e `legal/labels.ts:300-427`.

Dicionários de domínio (valores de `finance-3/labels.ts`): `kinds`, `feeTypes`, `types`, `situations`, `chargeStatuses`, `statementKinds`, `paymentStatuses`, `paymentMethods` (`pix: Pix`, `boleto: Boleto`, `card: Cartão`), `amountName(amount, direction)`, `transferAccounts(from, to)`, `chargeFailed(day)`, `noCharge`, `noPhone`, `contact`, `issueCharge`, `reissueCharge`, `markCollected`, `rowActions(title)`, `truncated`, `settle`, `settleIn`, `assignTo`, `refund`, `flag`, `summary` (`openingBalance`, `inflow`, `outflow`, `closingBalance`, `period`, `account`), `exportError`, `exportRetry`.

Rótulos por contexto (`labels.contexts.<context>.title`): `entries` Lançamentos, `receivables` Cobrança, `statement` Extrato, `clientMoney` Valores de clientes, `payments` Pagamentos. `statement.export` = "Exportar mês"; os demais herdam "Exportar".

### 4.5 Corpo comum de `FinanceBaseProps` (proposed, deriva de `legal/types.ts:475-548`)

`className`, `collapsedGroupIds`, `context`, `counts`, `currency`, `error`, `filtered`, `groupBy`, `labels`, `locale`, `onCollapsedGroupIdsChange`, `onCreate`, `onExport`, `onGroupByChange`, `onOpen`, `onOwnerFilterChange`, `onPageChange`, `onRetry`, `onSavePreference`, `onSavedView{Create,Delete,Duplicate,Rename,Select,Update}`, `onSelectedIdsChange`, `onSortChange`, `onStageFilterChange`, `onViewChange`, `onVisibleColumnsChange`, `ownerFilter`, `owners`, `ownersLoading`, `page`, `pageCount`, `pageSize`, `pending`, `records`, `savedViewId`, `savedViewModified`, `savedViews`, `savedViewsLoading`, `savedViewsPending`, `selectedIds`, `sort`, `stageFilter`, `timeZone`, `total`, `view`, `visibleColumns`.

Comportamento herdado do Legal sem mudança: `useControllable` (`use-controllable.ts:3-18`) guarda os pares localmente sem valor; a coleção nunca filtra nem ordena; só reordena a página pelo agrupamento (`legal-collection.tsx:361-376`); a Tabela agrupada colapsa por `collapsedGroupIds`; `selectable` vem da presença de `selectedIds`, `onSelectedIdsChange` ou de um `onBulk*` (`legal-collection.tsx:378-386`).

## 5. Contextos de `data/finance`

Em todos: coluna `title` sempre visível e primeira (`legal-collection.tsx:399-413`); `settingsColumns` ordena as chaves de Colunas exibidas por assunto; valores monetários em centavos inteiros, sempre positivos, com o sinal vindo do `kind` ou do `direction` (a direção nunca depende de cor: sinal + `data-direction` + nome acessível `labels.amountName`, `finance-3-fields.tsx:105-110`).

### 5.1 `entries` (Lançamentos) ← `finance-3` entries + `finance-4`

- **Registro** `FinanceEntry`: `id`, `title` (descrição), `kind: FinanceEntryKind`, `feeType: FinanceFeeType | null`, `clientId: string | null`, `caseId: string | null`, `ownerId: string | null`, `accountId: string | null`, `counterpartAccountId?: string | null`, `categoryId: string | null`, `dueOn: string` (`YYYY-MM-DD`), `amountCents: number`, `situation: FinanceSituation`, `updatedAt?: string`, `canEdit?`, `canEditDue?`, `canEditAmount?`, `canSettle?`.
- **Uniões:** `FinanceEntryKind = 'client_money_in' | 'client_money_out' | 'expense' | 'expense_reimbursement' | 'fee' | 'other_income' | 'transfer'` (`finance-3/types.ts:24-31`); `FinanceFeeType = 'contractual' | 'success' | 'sucumbencia'` (`:35`); `FinanceSituation = 'canceled' | 'open' | 'overdue' | 'renegotiated' | 'settled'` (`:37-42`); `FinanceEntryType = 'expense' | 'income' | 'transfer'` (`:33`). Direção: `financeKindDirection` (`finance-3-options.ts:64-72`): entrada em `client_money_in`, `expense_reimbursement`, `fee`, `other_income`; saída em `client_money_out`, `expense`; `none` em `transfer`.
- **Colunas** (`FinanceEntryColumnId`): `title`, `kind`, `feeType`, `client`, `case`, `owner`, `account`, `category`, `due`, `amount`, `situation`. (`description` → `title`, `responsible` → `owner`; `payer` e `target` viram `client` e `case`, lidos dos catálogos `clients` e `cases` por `clientId` e `caseId`.)
- **Visíveis por padrão:** `title`, `kind`, `client`, `case`, `due`, `amount`, `situation` (o inverso das ocultas de `finance3DefaultHiddenColumns`, `finance-3-options.ts:128-133`).
- **`settingsColumns`:** `kind`, `feeType`, `situation`, `client`, `case`, `owner`, `account`, `category`, `due`, `amount`.
- **Visões:** `all` (Todos), `receivable` (A receber), `payable` (A pagar); o prop `views` pode estreitar e ordenar (`finance4Views`, `finance-4-options.ts:24-28`); `FinanceEntryView`. `collection` e `settled` de `finance-3` saem (a primeira é o contexto `receivables`; a segunda é o filtro de situação).
- **Ordenações:** `due`, `amount`, `updated`, `client` (`finance4Sorts`, `finance-4-options.ts:82-87`); `null` = ordem padrão. A direção é do consumidor.
- **Agrupamentos:** `FinanceGroupBy = 'case' | 'client' | 'kind' | 'owner' | 'stage'` (stage = situação). `client` e `case` de `finance-4-options.ts:96-101` ficam (G4); agrupam por `clientId` e `caseId` com os catálogos `clients` e `cases`.
- **Filtros** (em ordem na seção Filtros): Situação (`stageFilter`, multi), Tipo (`typeFilter: FinanceEntryType | null`), Tipo de lançamento (`kindFilter: FinanceEntryKind | null`, só com `onKindFilterChange`), Tipo de honorário (`feeTypeFilter`), Conta (`accountFilter`, catálogo `accounts`), Responsável (`ownerFilter`).
- **Fonte de situação (`defineStatusAppearance<FinanceSituation>`)**, copiada de `finance-3-options.ts:45-52`: `open` → `todo`, `overdue` → `blocked`, `settled` → `done`, `renegotiated` → `in-review`, `canceled` → `canceled`. `stageColumn: 'situation'`; `getStageId: situation`; sem `onStageChange` (leitura).
- **Aparência de `kind`:** `financeKindAppearance` (`finance-3-options.ts:74-91`): entradas `ArrowDownLeft` tom `success`; saídas `ArrowUpRight` tom `neutral`; `transfer` `ArrowsLeftRight` tom `neutral`. É aparência de domínio, não de status (fica fora do `vocabulary:check`, como `docs/…ui-vocabulary` §2 prevê: "direção do lançamento" fica no block).
- **Ações de linha:** edição na linha de Vencimento (`onDueChange(entryId, dueOn)`, se `canEditDue ?? canEdit`) e Valor (`onAmountChange(entryId, amountCents)`, se `canEditAmount ?? canEdit`; confirma só com valor > 0, `finance-3-fields.tsx:75-79`); Responsável (`onOwnerChange`, se `canEdit`); Conta (`onAccountChange(entryId, accountId | null)`, se `canEdit`; transferência é só leitura); Categoria (`onCategoryChange(entryId, categoryId | null)`, se `canEdit` e o tipo tem direção); abrir (`onOpen`).
- **Ações em massa** (`ActionBar`): Quitar → submenu "Quitar na conta" com `accounts` (`onBulkSettle(ids, accountId)`, só `canSettle`); Responsável → "Atribuir a" com `owners` (`onBulkOwnerChange(ids, ownerId)`, só `canEdit`); Exportar (`onExportSelected(ids)`); depois, em grupo separado, Excluir (`onBulkDelete(ids)`, destrutivo, de `finance-4`).
- **Callbacks próprios:** `onDueChange`, `onAmountChange`, `onOwnerChange`, `onBulkSettle`, `onBulkOwnerChange`, `onExportSelected`, `onTypeFilterChange`, `onKindFilterChange`, `onBulkDelete`, `onFeeTypeFilterChange`, `onAccountFilterChange`; `onCreate()`.
- **Catálogos:** `accounts`, `accountsLoading`, `categories` (`{id,label,direction?}`), `clients`, `cases` (`{id,label}`), `owners`, `ownersLoading`.
- **Rótulos** `labels.contexts.entries`: `columns`, `views` (Todos / A receber / A pagar), `sorts` (Vencimento, Valor, Atualização, Pagador), `empty`, `noResult`, `title: "Lançamentos"`, `create: "Novo lançamento"`, `loading`, `errorTitle`, `pagination`, `selectAll`, `selectionActions`, `toolbar`, `viewCountName`, `openRecord`, `emptyGroup`, `export`.

### 5.2 `receivables` (Cobrança) ← `finance-3` receivables

- **Registro** `FinanceReceivable`: `id`, `title` (pagador), `installment`, `amountCents`, `due: { label, tone }` (texto pronto: o bloco não calcula datas), `lastContact`, `charge: FinanceChargeStatus | null`, `chargeAction: 'issue' | 'reissue' | null`, `chargeFailedOn: string | null`, `canContact: boolean` (`finance-3/types.ts:106-117`).
- **Colunas:** `title`, `installment`, `amount`, `due`, `lastContact`, `charge`; coluna final `actions` (menu de linha, `enableHiding: false`, `finance-3-receivables-columns.tsx:200-217`) fora de `columns` e de `settingsColumns`.
- **Visíveis por padrão:** todas. **`settingsColumns`:** `installment`, `amount`, `due`, `lastContact`, `charge`.
- **Visões:** `all` (Todos) (proposed; a fila já é "A cobrar"). **Ordenações:** `due`, `amount`. **Agrupamentos:** `stage` (cobrança).
- **Fonte de estágio:** `FinanceChargeStatus = 'active' | 'amount_mismatch' | 'canceled' | 'paid' | 'paid_after_cancel'` com `defineStatusAppearance` de `finance-3-options.ts:119-126`: `active` → `in-progress`, `amount_mismatch` → `blocked`, `canceled` → `canceled`, `paid` → `done`, `paid_after_cancel` → `blocked`. `stageColumn: 'charge'`. Filtro: Cobrança (`stageFilter`).
- **Ações de linha** (menu `…`): Cobrar (`onContact`, desabilitado sem `canContact`, com "O cliente não tem telefone."), Marcar cobrado (`onMarkCollected([id])`), Emitir cobrança (`onIssueCharge`, só `chargeAction === 'issue'`), Reemitir cobrança (`onReissueCharge`, só `'reissue'`) (`finance-3-receivables-columns.tsx:86-115`).
- **Ações em massa:** Marcar cobrado (`onMarkCollected(ids)`), Exportar.
- **Aviso:** `truncated?: boolean` → `notice` com `Alert info` "Mostrando as 500 parcelas mais atrasadas." (`finance-3-receivables.tsx`, bloco `notice`).
- **Callbacks:** `onContact`, `onIssueCharge`, `onReissueCharge`, `onMarkCollected`, `onOpen(entryId)`, `onCreate`.
- **Rótulos:** título "Cobrança", colunas Pagador, Parcela, Valor, Vencimento, Último contato, Cobrança.

### 5.3 `statement` (Extrato) ← `finance-3` statement

- **Registro** `FinanceStatementLine`: `id`, `title` (descrição), `day`, `kind: 'opening' | 'reversal' | 'settlement' | 'transfer_in' | 'transfer_out'`, `counterpartAccount`, `category`, `reason`, `amountCents` (com sinal: positivo entrada, negativo saída), `balanceCents`, `entryId: string | null` (`finance-3/types.ts:53-58,119-130`). Aqui o valor leva o sinal no dado porque o extrato é razão (proposed: `opening` não tem direção, `finance-3-statement-columns.tsx:19-20`).
- **Colunas:** `title`, `day`, `kind`, `counterpartAccount`, `category`, `reason`, `amount`, `balance`.
- **Visíveis por padrão:** `title`, `day`, `kind`, `category`, `amount`, `balance`. **`settingsColumns`:** todas menos `title`.
- **Visões:** `all`. **Ordenações:** nenhuma (razão cronológico; `sorts: []`, o Ordenar não aparece, `legal-toolbar.tsx:198`). **Agrupamentos:** nenhum.
- **Filtros:** Conta (`accountFilter`/`onAccountFilterChange`, `accounts`), Período (`period`/`onPeriodChange`, `periods`) — ambos com "limpar" (`finance-3-statement.tsx:157-184`).
- **Estágio:** sem. **Ações de linha:** abrir só quando `entryId !== null` (`getRowCanOpen`; `onOpen(entryId)`). **Ações em massa:** nenhuma (sem seleção).
- **Resumo:** `summary?: FinanceStatementSummary { account, from, to, openingBalanceCents, inflowCents, outflowCents, closingBalanceCents }`, desenhado no `subheader` de `DataCollectionFrame` (`data-collection-frame.tsx:35-39`) como `dl` de quatro valores: Saldo inicial, Entradas, Saídas, Saldo final, mais conta e período. Os dois totais novos (Entradas, Saídas) não existem no `Finance3StatementSummary` atual (`types.ts:132-138`) (proposed). O `subheader` e o `notice` só aparecem fora de `pending` e `error`, como no `finance-3`: o resumo era a `description` da toolbar (oculta durante a carga) e o aviso de exportação ia ao frame com `loadState ? undefined : notice`.
- **Exportar:** `onExport`, `exporting`, `exportError`; botão "Exportar mês" desabilitado com `exporting`; `exportError` → `notice` `Alert error` com "Tentar de novo" (`finance-3-statement.tsx:106-125`).
- **Rótulos:** título "Extrato"; `statementKinds` de `finance-3/labels.ts:179-185`; `inflow: Entrada`, `outflow: Saída` para `settlement` pelo sinal (`finance-3-statement-columns.tsx:28-38`).

### 5.4 `clientMoney` (Valores de clientes) ← `finance-3` clientMoney

- **Registro** `FinanceClientBalance`: `id`, `title` (cliente), `balanceCents`.
- **Colunas:** `title`, `balance`. **Visíveis:** ambas. **`settingsColumns`:** `balance`. **Visões:** `all`. **Ordenações:** `title`, `balance` (proposed). **Agrupamentos, filtros, seleção, exportar:** nenhum (a menos que o consumidor passe `onExport`). **Estágio:** sem. **Ação:** `onOpen(clientId)`.
- **Rótulos:** título "Valores de clientes" (era "Dinheiro de clientes", `finance-3/labels.ts:30`); vazio "Nenhum valor de clientes em custódia."

### 5.5 `payments` (Pagamentos) ← `finance-1`/`finance-2`, em vocabulário de escritório

- **Registro** `FinancePayment`: `id`, `title` (referência do pagamento), `client: string`, `amountCents`, `status: 'failed' | 'pending' | 'refunded' | 'settled'`, `method: 'boleto' | 'card' | 'pix'`, `lastFour: string | null` (só `card`), `occurredAt: string` (instante ISO). Saem `channel`, `risk`, `chargeId`, `customer.email`, `customer.imageUrl` (`finance-2/types.ts:9-60`).
- **Colunas:** `title`, `client`, `amount`, `status`, `method`, `date`. **Visíveis:** todas. **`settingsColumns`:** todas menos `title`.
- **Visões:** `all`. **Ordenações:** `date`, `amount`, `client` (proposed). **Agrupamentos:** `stage` (status).
- **Fonte de status (`defineStatusAppearance`)**, de `finance-2-options.ts:11-16`: `settled` → `done`, `pending` → `todo`, `refunded` → `canceled`, `failed` → `blocked`. Rótulos pt-BR no masculino (proposed): Liquidado, Pendente, Estornado, Falhou. Filtros: Status (`stageFilter`), Método (`methodFilter`, Pix/Boleto/Cartão).
- **Método:** ícone + rótulo; `card` mostra "•••• 1234"; sem Apple Pay, Google Pay nem PayPal (`finance-2-columns.tsx:30-35` removido).
- **Ações em massa:** Estornar (`onBulkRefund(ids)`), Sinalizar (`onBulkFlag(ids)`), Exportar (`onExportSelected(ids)`) (`finance-2-selection-actions.tsx:30-50`). Toolbar: `onExport` em `actions`.
- **Rótulos:** título "Pagamentos"; coluna `title` "Pagamento".

### 5.6 Tabela-resumo (proposed onde marcado)

| Contexto | Registro | Colunas (id) | Visíveis por padrão | Visões | Ordenações | Agrupar | Filtros |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `entries` | `FinanceEntry` | title, kind, feeType, client, case, owner, account, category, due, amount, situation | title, kind, client, case, due, amount, situation | all, receivable, payable | due, amount, updated, client | stage, kind, client, case, owner | Situação, Tipo, Tipo de honorário, Conta, Responsável |
| `receivables` | `FinanceReceivable` | title, installment, amount, due, lastContact, charge (+ actions) | todas | all | due, amount | stage | Cobrança |
| `statement` | `FinanceStatementLine` | title, day, kind, counterpartAccount, category, reason, amount, balance | title, day, kind, category, amount, balance | all | nenhuma | nenhum | Conta, Período |
| `clientMoney` | `FinanceClientBalance` | title, balance | ambas | all | title, balance | nenhum | nenhum |
| `payments` | `FinancePayment` | title, client, amount, status, method, date | todas | all | date, amount, client | stage | Status, Método |

## 6. `FinanceProps` (união discriminada por `context`)

```ts
export type FinanceContext = 'clientMoney' | 'entries' | 'payments' | 'receivables' | 'statement'

export type FinanceProps =
  | FinanceClientMoneyProps | FinanceEntriesProps | FinancePaymentsProps
  | FinanceReceivablesProps | FinanceStatementProps

type FinanceEntriesProps = FinanceBaseProps<'entries', FinanceEntry, FinanceEntryColumnId, FinanceEntryView, FinanceEntrySort, FinanceSituation> & {
  accountFilter?: string | null; accounts?: FinanceOption[]; accountsLoading?: boolean
  categories?: FinanceCategory[]
  feeTypeFilter?: FinanceFeeType | null; typeFilter?: FinanceEntryType | null
  onAccountFilterChange?; onFeeTypeFilterChange?; onTypeFilterChange?
  onAmountChange?: (entryId: string, amountCents: number) => void
  onDueChange?: (entryId: string, dueOn: string) => void
  onOwnerChange?: (entryId: string, ownerId: string) => void
  onBulkOwnerChange?: (entryIds: string[], ownerId: string) => void
  onBulkSettle?: (entryIds: string[], accountId: string) => void
  onExportSelected?: (entryIds: string[]) => void
}
type FinanceReceivablesProps = FinanceBaseProps<'receivables', FinanceReceivable, …, FinanceChargeStatus> & {
  onContact?; onIssueCharge?; onReissueCharge?; onMarkCollected?: (ids: string[]) => void
  onExportSelected?; truncated?: boolean
}
type FinanceStatementProps = FinanceBaseProps<'statement', FinanceStatementLine, …, never> & {
  accountFilter?; accounts?; accountsLoading?; onAccountFilterChange?
  period?: string | null; periods?: FinanceOption[]; onPeriodChange?
  exportError?: boolean; exporting?: boolean; summary?: FinanceStatementSummary
}
type FinanceClientMoneyProps = FinanceBaseProps<'clientMoney', FinanceClientBalance, …, never>
type FinancePaymentsProps = FinanceBaseProps<'payments', FinancePayment, …, FinancePaymentStatus> & {
  methodFilter?: FinancePaymentMethod | null; onMethodFilterChange?
  onBulkRefund?; onBulkFlag?; onExportSelected?
}
```

`FinanceBaseProps<TContext, TRecord, TColumn, TView, TSort, TStage>` tem os campos de 4.5. Em `statement` e `clientMoney` não existem `onCreate`, `onBulk*`, `selectedIds` nem `onSelectedIdsChange` (tipados fora). A união é discriminada por `context` e o `context` é sempre controlado (o registro de um contexto não vale em outro).

## 7. Registry, API pública, AGENTS.md

### 7.1 Registry (`packages/registry/src/manifest.ts`)

- `blockNames`: remover `'finance-1'` a `'finance-4'` (linhas 408-411 do mapa de fontes; a lista de nomes está no mesmo arquivo, entre `tasks-5` e `marketing-1`) e acrescentar `'finance'`.
- `blockSources`: `finance: 'data/finance'` (como `legal: 'data/legal'`, `manifest.ts:417`).
- `itemCompanions`: `{ legal: ['record-dialog-legal'], finance: ['record-dialog-legal'] }` (`manifest.ts:503-505`). **[alterado 2026-12-01]** `finance` deve passar a `['record-dialog-finance']`; o ajuste fica no branch do `data/finance` (L13). `selectItems` já deduplica por `Set` (`manifest.ts:592-606`).
- PR 2: `blockNames` e `blockSources` ganham `record-group-finance-4` e `record-group-finance-5` (`application/record-group/finance/record-group-finance-{4,5}`), ao lado das linhas 222-224 e 447-452.
- `packages/registry/src/manifest.test.ts:93-95` ganha o teste "installs the legal record dialog with the finance block" e a verificação de companheiros já cobre nomes conhecidos (`manifest.test.ts:101-`).

### 7.2 API pública

`bun scripts/verify-public-api.ts --record` regenera `docs/architecture/public-api-exports.json`: saem `block:finance-1..4` (`Finance1` na linha 3019, `Finance2` 3040, `Finance3` 3061, `Finance4` 3105), entra `block:finance`; no PR 2 entram `block:record-group-finance-4` e `-5` e `block:record-dialog-finance` (o `block:record-dialog-legal` não muda). O diff pode trazer exports pendentes de outros PRs: dizer no resumo.

### 7.3 `AGENTS.md`

`packages/ui/src/blocks/AGENTS.md` (linhas de tabela e de regra, conferir antes de editar):

- `:64` (`data/<domain>/<domain>-{n}/`): tirar "finance 1 and 2 transactions ledger with infinite scroll (Virtualization 1)", "`finance-3`" e "`finance-4`" do trecho de exceções ao pareamento e a menção `Finance2 keeps every loaded row`.
- Nova linha depois de `:65` para `data/finance/`, modelada na de `data/legal/`: bloco único, `context`, cinco contextos, só Tabela, companheiro `record-dialog-legal`, Exportar em `actions`, sem busca.
- `:95`: acrescentar que `Finance` importa por caminho `action-bar/components/action-bar`, `collection-pagination/components/collection-pagination`, `data-table/data-table`, `data-table-select-column`, `data-table-features`, `use-data-table`, `view-settings/components`, `properties/display/date/date-property`, `properties/display/text/text-property`, `properties/display/select/select-property`, `collection/shared/components/collection-sort-submenu` (só se for usado) e as stories em `apps/storybook/src/blocks/data/finance/` (`Blocks/Data/Finance/<Page>`).
- `:121`: remover `Finance1`/`Finance2` da lista de quem usa o alternador de visões e "`Finance1` calls `onLoadMore` only with `hasMore`".
- `:124` e `:125`: `Finance3` sai das listas ("follow the `Legal` contract" e "A block with a `variant`"); o `Finance` entra como bloco que segue o contrato do Legal. Linhas lidas só pelo trecho do `grep`; conferir o texto inteiro antes de editar (proposed).
- Parágrafo novo ao lado do de `:122` (Legal) com o contrato do `Finance` (Tabela, sem busca, Exportar antes do criar, `onExportSelected` no `ActionBar`, `statement` com resumo no `subheader`).
- PR 2 **[alterado 2026-12-01]**: `:51` volta ao estado do HEAD (só `matters`) e ganha uma linha nova para `application/record-dialog/finance/`; `:53` (`finance` 4 despesas do caso, 5 alvarás).

`packages/ui/src/patterns/view-switcher/AGENTS.md:16`: remover `finance/finance-1/finance-1-view-switcher.tsx` e `finance/finance-2/finance-2-view-switcher.tsx` da lista de dependentes.

Sem mudança: `docs/architecture/layer-decision-map.md:150` (já lista `finance` e `legal` como domínios de `data/`). `.specs/date-format/design.md:25` cita `finance-3` como histórico de 2026-11-29 e fica (documento datado).

## 8. Parte 2: registros financeiros (PR 2) **[alterado 2026-12-01]**

### 8.0 Decisão do dono de 2026-12-01

Os diálogos financeiros são registros da entidade Finance, não do domínio jurídico. Por isso saem do `record-dialog/legal` (que volta ao estado do HEAD, só `matters`) e viram um bloco único por domínio: `packages/ui/src/blocks/application/record-dialog/finance/`, item de registry `record-dialog-finance`, `FinanceRecordDialog`. O texto de 8.1 a 8.4 abaixo descreve os campos e regras que continuam valendo; onde diz `LegalRecordDialog*` ou `legal-record-*`, leia `FinanceRecordDialog*` e `finance-record-*`.

- **Despacho:** `FinanceRecordDialog` despacha por `context` e `category`; as props são uma união discriminada pelos dois (`FinanceRecordDialogProps`). Cada contexto tem seu componente (`finance-record-<contexto>.tsx`) e sua definição em `contexts/`, ligados por um motor de formulário único.
- **Categorias:** `lawtech`, `fintech`, `saas`.
- **Registros por categoria e o contexto de `data/finance` que cada um alimenta:**

| Categoria | Contexto do diálogo | Registro criado | Alimenta (`data/finance`) |
| --- | --- | --- | --- |
| LawTech | `entries` (receita, despesa, transferência) | `FinanceEntry` | `entries` |
| LawTech | `caseExpenses` | `FinanceEntry` (`kind: 'expense'`, com comprovantes e `reimbursable`) | `entries` |
| LawTech | `alvaras` | alvará com divisão (honorário de êxito, reembolsos, sucumbência, repasse), recebida pelo consumidor | `entries` e `clientMoney` |
| LawTech | `clientMoney` (`received`, `transfer`) | `FinanceEntry` (`client_money_in`, `client_money_out`) | `clientMoney` |
| SaaS | `entries` (receita, despesa, transferência sem caso nem contrato) | `FinanceEntry` | `entries` |
| SaaS | `payments` (com `clients`) | `FinancePayment` | `payments` |
| SaaS | `statementAdjustments` | `FinanceStatementLine` (`kind: 'reversal'`) | `statement` |
| FinTech | `payments` | `FinancePayment` | `payments` |
| FinTech | `statementAdjustments` | `FinanceStatementLine` (`kind: 'reversal'`) | `statement` |

- **Tipo da conta:** cada opção de conta traz `type` (`bank`, `cash`, `credit_card`, `other`). O cartão de crédito aparece só onde o dinheiro sai (despesa, destino de transferência) e some onde o dinheiro entra (receita, origem de transferência); a conta padrão nunca é um cartão (`accounts.ts`, `accountsForRole`). O rótulo da opção mostra o tipo.
- **Vocabulário:** `labels.ts` guarda os rótulos padrão e `vocabulary.ts` o vocabulário pt-BR (`financeRecordDialogLabelsPtBr`) e os ícones por campo.
- **Mapa para o tipo de dados:** os valores de `onSave` espelham os nomes de `data/finance`: `FinanceRecordDialogEntryValues` leva `kind`, `amountCents`, `dueOn`, `categoryId`, `accountId`, `counterpartAccountId`, `ownerId`, `installments` como `FinanceEntry`; `FinanceRecordDialogPaymentValues` como `FinancePayment`; `FinanceRecordDialogStatementAdjustmentValues` como `FinanceStatementLine`. O bloco não importa `data/finance`.
- **Alvará:** a divisão chega como a prop `division`; ela pode devolver `forInput` (a entrada que respondeu) e o bloco trava o salvar enquanto a divisão mostrada não for da entrada atual.
- **O consumidor acrescenta:** catálogos (contas, categorias, centros de custo, responsáveis, pagadores, clientes, casos, contratos), `today`, o cálculo da divisão do alvará, o envio dos comprovantes, a persistência em `onSave` e o `canReimburse`. O bloco não busca, não grava e não numera nada.
- **Sem import entre blocos:** `record-group-finance-4` e `record-group-finance-5` não importam o diálogo; o consumidor abre o `FinanceRecordDialog` a partir da ação Adicionar do grupo.

### 8.1 Por que o diálogo precisa mudar de forma (histórico do `LegalRecordDialog`; superado por 8.0)

O texto abaixo foi escrito para estender o `LegalRecordDialog`. Ficou como registro da forma do motor genérico, que o `FinanceRecordDialog` reaproveita (união por `context`, rascunho genérico convertido só na borda, definição de contexto com controles `money`, `date`, `integer`, `files`). A parte do `LegalRecordDialogContextProps` e do alias `LegalRecordDialogProps` não vale mais: o `LegalRecordDialog` não mudou.

`LegalRecordDialog` ignora `context` ao escolher a definição: `legal-record-dialog.tsx:144` usa `legalMatterRecordDialog[formId]` sempre. O tipo é `LegalRecordDialogContext = 'matters'` (`types.ts:5`); os valores são fechados (`LegalRecordDialogValues`, `types.ts:87-90`, com `parties`); `emptyLegalRecordDialogValues` e o `onSave` de `legal-record-form.tsx:93-106` são do Caso e do Processo. Para acrescentar contextos sem quebrar o consumidor atual:

1. A união discriminada por `context` chama-se `LegalRecordDialogContextProps`: `LegalRecordDialogMattersProps` (o tipo de hoje, `context: 'matters'`), `LegalRecordDialogEntriesProps`, `LegalRecordDialogCaseExpensesProps`, `LegalRecordDialogAlvarasProps`. `LegalRecordDialogProps` continua sendo o tipo do Caso (alias de `LegalRecordDialogMattersProps`): o `Pick<LegalRecordDialogProps, 'onImport' | 'onOpenHeld' | 'onSave' | 'onSearch'>` de `legal-record-dialog-layouts.tsx` não compila sobre uma união, e as stories não podem mudar. `LegalRecordDialog` aceita a união e escolhe o contexto num `switch` (`legal-record-dialog.tsx`); o corpo do Caso foi para `legal-record-matters.tsx`.
2. O motor (`LegalRecordForm`, `LegalRecordSections`, `LegalRecordControl`) deixa de ser tipado pelo Caso: o rascunho é `LegalRecordDraft = Record<string, LegalRecordDraftValue>` (`string | number | boolean | null | File[] | partes`) e os ids de campo são `string`, em vez de genéricos; cada contexto converte o rascunho no seu tipo de valores só na borda (`onSave`). O `LegalRecordForm` recebe `initial`, `onSubmit`, `locks` (toggle travado com dica), `submitLocked`, `error` e `children` (função do rascunho, usada pelo alvará); as regras de envio ficam em `rules.ts`.
3. `contexts/definition.ts` ganha controles `money`, `date`, `integer`, `files`; por formulário `headline?: boolean` (padrão `true`; `false` em `transfer` e `alvara`), `description?: boolean` (padrão `true`; `false` nos três contextos novos, sem textarea de descrição), `anchor?: readonly string[]` (pelo menos um preenchido) e `differ?: readonly [string, string]` (os dois valores diferem); por linha `min`, `maxToday`, `visible(draft)` e `alternateLabel`. `contexts/registry.ts` é o mapa `context → formulários` (sem barrel `contexts/index.ts`); ids de campo e chaves de catálogo das definições são uniões por contexto (`LegalRecordDialogEntryFieldId` etc.), e `values.ts` converte o rascunho em cada tipo de valores campo a campo. Os rótulos novos ficam em `labels.finance` (`fields`, `feeTypes`, `files`, `division`, `reimbursableHint`) e `forms[id].headline` troca o rótulo do título.

### 8.2 `entries`

`FinanceRecordDialogEntryKind = 'expense' | 'income' | 'transfer'`; `kind` escolhe a forma, como `kind` escolhe Processo ou Caso. O lemind troca o Tipo dentro do diálogo (`entry-create-dialog.tsx`, linha Tipo); aqui o `kind` vem do chamador (proposed, G6). Seção única, sem accordion (`finance-record-sections.tsx:122-123`).

| Campo (id) | Controle | `income` | `expense` | `transfer` | Origem lemind |
| --- | --- | --- | --- | --- | --- |
| `title` (Descrição) | headline | obrigatório | obrigatório | sem headline | `description` |
| `amountCents` (Valor) | `money` | obrigatório (>0) | obrigatório | obrigatório | `amountCents` |
| `dueOn` (Vencimento; com `installments` > 1 o rótulo vira "Primeiro vencimento", mesmo valor) / `occurredOn` (Data, transfer, ≤ hoje) | `date` | obrigatório | obrigatório | obrigatório | `dueOn`, `occurredOn` |
| `payer` (Pagador) | `select` (`payers`) | obrigatório | — | — | `payer` |
| `contract` (Contrato) | `select` (`contracts`) | uma âncora entre `contract` e `target` | — | — | `contract` |
| `feeType` (Tipo de honorário) | `select` | visível com `contract`; `contractual` e `sucumbencia` (`success` não se cria à mão, `finance-vocabulary.ts` `CREATABLE_FEE_TYPE_OPTIONS`) | — | — | `feeType` |
| `target` (Caso ou processo) | `select` (`targets`, id prefixado do consumidor) | âncora opcional | obrigatório | — | `target` |
| `category` (Categoria) | `select` (`categories`, filtradas pela direção) | obrigatório | obrigatório | — | `categoryId` |
| `costCenter` (Centro de custo) | `select` | opcional | opcional | — | `costCenterId` |
| `account` (Conta) | `select` (`accounts`) | opcional | opcional | — | `accountId` |
| `owner` (Responsável) | `person` | padrão `currentUserId` (sem ele, vazio) | idem | — | `responsibleUserId` |
| `installments` (Parcelas) | `integer` ≥ 1 | padrão 1 | padrão 1 | — | `installments` |
| `fromAccount` (De) / `toAccount` (Para) | `select` (`accounts`) | — | — | obrigatórios, diferentes | `fromAccountId`, `toAccountId` |

Padrões mantidos do lemind: a única categoria da direção e a conta padrão (`isDefault`) vêm pré-selecionadas. Valores: `money` lê só pt-BR (vírgula decimal com até 2 dígitos, ponto só como milhar em grupos de três; qualquer outra coisa, sinal negativo ou acima de `MAX_SAFE_INTEGER` é inválida e trava o envio), `integer` só dígitos até 120 (`MAX_INSTALLMENTS` do lemind). Datas acima de `today`, valor não positivo, parcelas fora do limite e a mesma conta em `De` e `Para` mostram mensagem curta ligada ao campo (`labels.finance.issues`). Regras de envio de `canSubmitEntry` (`entry-draft.ts`, `canSubmitEntry`) viram `required`, `anchor` e `numberAtLeast` na definição. O modo de parcelas por contrato (`feeRows`) não é portado (G7).

Props acrescentados (`FinanceRecordDialogEntriesProps`): `kind`, `accounts`, `categories` (`{ id, label, direction? }`), `costCenters`, `payers`, `targets`, `contracts`, `owners`, `currentUserId`, `currency`, `today` (obrigatório, `YYYY-MM-DD`: limite das datas e valor inicial; o bloco não lê relógio), `values` (edição), `onSave(values: FinanceRecordDialogEntryValues, meta: { mode, kind })` (um só tipo de valores; campos que a forma não usa chegam `null`; o pagador não é preenchido pelo contrato escolhido, como faz o lemind). Rótulos: `forms.income|expense|transfer`: `createTitle` "Novo lançamento", `titleAncestor` "Lançamentos", `submit` "Criar receita" / "Criar despesa" / "Transferir", `saving` "Criando…" / "Transferindo…".

### 8.3 `caseExpenses`

Forma única `caseExpense`: `title` (headline obrigatório), `account` (obrigatório), `category` (despesa), `costCenter`, `reimbursable` (`toggle`, "Reembolsável pelo cliente"), `amountCents` (obrigatório > 0), `paidOn` (`date`, ≤ hoje), `receipts` (`files`, múltiplos). Origem: `case-expense-dialog.tsx` (campos e `submitDisabled`).

Props: `target: { id: string; label: string }` (vira `titleAncestor`), `accounts`, `categories`, `costCenters`, `canReimburse?: boolean` (regra do consumidor: sem contrato vinculado o `toggle` fica desabilitado com a dica de `FINANCE_FIELD_REFUSAL_MESSAGE['Link a contract…']`; proposed), `today`, `onSave(values: FinanceRecordDialogCaseExpenseValues)`. `receipts` chega como `readonly File[]` em `onSave`; o bloco não envia arquivo: o consumidor sobe e, se falhar, lança erro que o diálogo mostra (`errorMessage`, como `finance-record-form.tsx:101-103`). Título "Nova despesa", `submit` "Adicionar despesa", `saving` "Adicionando…".

### 8.4 `alvaras`

Forma única `alvara`, sem headline: `amountCents` (Valor recebido, obrigatório), `receivedOn` (Data, ≤ hoje), `account` (opcional, "Conta padrão"), `sucumbenciaCents`, `sucumbenciaPayer` (`select` de `sucumbenciaPayers`, as partes do processo), `alvaraNumber` (texto).

A divisão chega pronta e nunca é calculada no bloco:

```ts
interface FinanceRecordDialogAlvaraDivision {
  successFee: { amountCents: number; percent: number | null }
  reimbursements: readonly { amountCents: number; entryId: string; label: string }[]
  sucumbencia: { amountCents: number; payer: string | null } | null
  remainder: { amountCents: number; dueOn: string }
}
```

Props: `lawsuit: { id: string; title: string }` (vira `titleAncestor`), `accounts`, `sucumbenciaPayers`, `division?`, `divisionLoading?`, `divisionError?: string`, `previewDelayMs` (padrão 250, como `ALVARA_PREVIEW_DEBOUNCE_MS`), `onPreview(input: { accountId: string | null; amountCents: number; receivedOn: string; sucumbenciaCents: number | null; sucumbenciaPayer: string | null })` (chamado quando valor > 0 e data preenchida, com debounce), `onSave(values, division)`. Quem calcula é o consumidor (`previewAlvaraFn`); a divisão sai por `onPreview` e volta por `division`. O membro revisa e edita as linhas (êxito, sucumbência, repasse e vencimento, e remove reembolsos), como em `alvara-dialog.tsx`; o `onSave` leva a divisão revisada (proposed, G5). `submit` ("Confirmar divisão") fica desabilitado sem `division`, com `divisionLoading` ou sem `remainder.dueOn`. Título "Registrar alvará". Valor em branco numa linha editada vira `0`; editar o valor do êxito apaga o `percent` exibido; o `onSave` e a trava do envio exigem que a divisão mostrada tenha sido pedida para a entrada atual (comparação por chave, sem cálculo), e `edited`/chave pedida voltam a zero ao reabrir; o erro do servidor chega como `divisionError` e aparece na linha de erro do diálogo (o `onSave` que lança também).

Rótulos novos em pt-BR (de `case-expense-dialog.tsx`, `alvara-dialog.tsx`, `messages.ts`): "Honorário de êxito", "Reembolso de despesa", "Sucumbência", "Repasse ao cliente", "Vencimento do repasse", "Divisão do alvará", "Remover".

### 8.5 `application/record-group/finance/`

Convenção atual: cada bloco é um `record-group-finance-{n}.tsx` + `index.ts`; props estendem `RecordGroupBlockProps`; raiz `<RecordGroup {...recordGroupShell(...)}>`; padrões em inglês, as stories passam pt-BR (`packages/ui/src/blocks/AGENTS.md:53`; `record-group-finance-2.tsx:73-87,92-96`). Linha: 24px à esquerda (`IconFrame size="xs"`), data depois do título, à direita no máximo o que cabe no teto de 420px (`finance 2 puts the due date after the title for that reason`, AGENTS.md:53). **[alterado 2026-12-01]** O Adicionar do grupo abre o `FinanceRecordDialog` no consumidor.

**`RecordGroupFinance4` (Despesas do caso)**, registry `record-group-finance-4`:

```ts
interface RecordGroupFinance4Expense {
  actions?: readonly RecordGroupRowAction[]   // attach-receipt, reverse (destrutiva, só paga)
  amount: string                              // texto pronto
  date: string; dateLabel: string; dateTitle?: string
  description: string
  id: string
  receipts: number
  reimbursement?: 'reimbursable' | 'reimbursed'
}
interface RecordGroupFinance4Total { id: string; label: string; tone?: RecordGroupTone; value: string }
interface RecordGroupFinance4Props extends RecordGroupBlockProps {
  expenses: readonly RecordGroupFinance4Expense[]
  labels?: Partial<RecordGroupFinance4Labels>
  onExpenseAction?: (expenseId: string, actionId: string) => void
  onOpen: (expenseId: string) => void
  totals?: readonly RecordGroupFinance4Total[]   // Reembolsado, A reembolsar, Total (rodapé)
}
```

Anatomia (proposed, a partir de `case-expenses-group.tsx` do lemind e de `record-group-finance-2.tsx`): `leading` `IconFrame xs` com `ReceiptIcon`; `title` = `RecordGroupOpenTitle` + `time` da data + contagem de comprovantes ("2 comprovantes") depois do título; à direita `amount`, um `RecordStatusBadge` só quando há `reimbursement` ("Reembolsável" em aviso, "Reembolsado" em sucesso) e `RecordGroupRowMenu`, o máximo que cabe em 420px. `canRecord`: o consumidor omite `onAdd` e `actions`. Rodapé: `RecordGroupRow align="between"` por total. Rótulos padrão em inglês (`add: 'Add expense'`, `title: 'Case expenses'`, `empty: 'No expenses yet'`, `loading: 'Loading expenses'`, `rowActions`, `receipts(count)`); as stories passam pt-BR.

**`RecordGroupFinance5` (Alvarás)**, registry `record-group-finance-5`: um item por alvará.

```ts
interface RecordGroupFinance5Line { amount: string; dateLabel: string; id: string; kind: 'client_payment' | 'reimbursement' | 'success_fee' | 'sucumbencia' }
interface RecordGroupFinance5Alvara {
  actions?: readonly RecordGroupRowAction[]   // reverse (destrutiva, só sem estorno)
  amount: string; id: string
  lines: readonly RecordGroupFinance5Line[]
  number: string | null
  receivedAt: string; receivedLabel: string; receivedTitle?: string
  reversal?: { reason: string }
}
```

Anatomia (proposed): `leading` `IconFrame xs`; título "Alvará 123" (ou "Alvará nº <id>") + data de recebimento; à direita o valor recebido e `RecordStatusBadge` (neutro "Reversed" quando houver `reversal`) e `RecordGroupRowMenu`; as linhas (êxito, reembolsos, sucumbência, repasse, "Em custódia") ficam fora da linha de 420px, como `RecordGroupRow align="between"` filhas do item. O sub-bloco exato de `records/group` não foi lido: o construtor confere `packages/ui/src/patterns/records/group/AGENTS.md` antes (G8). Rótulos em inglês: `title: 'Alvarás'`, `empty: 'No alvarás registered'`, `add: 'Register alvará'` (o termo jurídico fica em português com acento, como o Legal mantém os seus; os blocos 1 a 3 não têm termo sem equivalente em inglês).

Blocos 1 a 3 mantêm o código (`record-group-finance-{1,2,3}.tsx`). Suas stories já estão em pt-BR e em vocabulário de escritório (`record-group-finance-2.stories.tsx` e `fixtures/finance-entries.tsx:15-27,60-100`; `fixtures/billing.ts:22-34`; `fixtures/finance-totals.ts:7-27`); ver G9.

## 9. Stories

### 9.1 `apps/storybook/src/blocks/data/finance/` (PR 1)

Arquivos (espelho de `apps/storybook/src/blocks/data/legal/`): `api-reference.mdx`, `api-reference.stories.tsx` (`Blocks/Data/Finance/API Reference`, `Anatomy`, tags `!autodocs !dev`), `playground.stories.tsx` (`Blocks/Data/Finance/Playground`), `layouts.stories.tsx` (`Blocks/Data/Finance/Layouts`), `finance-controls.ts`, `finance-layouts.tsx` (`ComposedFinance`), `finance-saved-views.ts`, `fixtures/finance.ts`, `fixtures/owners.ts`, `fixtures/saved-views.ts`.

- **API Reference:** import, anatomia, tabela de props por contexto (como `legal/api-reference.mdx`), tabela de registros, exports, tabela de colunas visíveis e ocultas por contexto.
- **Playground:** controles `context`, `state` (`ready|empty|pending|error`), `bulkActions`, `editable`, `openable`, `paginated`, `savedViews`, `viewCounts`, `headerActions`, `exportable`, `groupBy`, `catalogsLoading` (de `legal-controls.ts:8-21`, sem `mode`).
- **Layouts:** `Entries`, `Receivables`, `Statement`, `ClientMoney`, `Payments`, mais `EntriesPending` e `EntriesError` (G10), cada uma `render` com `<div className="h-svh p-6">` (como `legal/layouts.stories.tsx:16-22`).

`play` por story (proposed; `data-slot` do valor: `finance-amount`):

| Story | Plays |
| --- | --- |
| `Entries` | (1) valores de entrada começam com `+`, os de saída com `-`/`−`, em `data-direction`; (2) selecionar uma linha abre o `ActionBar` "Ações dos lançamentos selecionados" e "Quitar" chama `onBulkSettle(ids, contaId)`; linha sem `canSettle` mantém Quitar desabilitado; (3) trocar a visão para "A receber" chama `onViewChange('receivable')`; (4) Vencimento editável só com `canEditDue` e confirmar chama `onDueChange(id, 'AAAA-MM-DD')`; (5) Valor editável confirma `onAmountChange(id, centavos)` e rejeita 0; (6) Exportar vem antes de "Novo lançamento" no DOM e chama `onExport`; (7) Salvar preferência reporta `{ context: 'entries', groupBy, sort, visibleColumns }` sem `mode`; (8) o campo de busca não existe |
| `Receivables` | menu da linha mostra Emitir cobrança só com `chargeAction='issue'` e Reemitir só com `'reissue'`; Cobrar desabilitado sem `canContact`; Marcar cobrado na barra chama `onMarkCollected(ids)`; `truncated` mostra o aviso |
| `Statement` | o resumo mostra Saldo inicial, Entradas, Saídas e Saldo final; "Exportar mês" chama `onExport`; com `exportError` aparece o alerta e "Tentar de novo"; linha com `entryId: null` não abre |
| `ClientMoney` | uma linha por cliente com Saldo; clicar chama `onOpen(clientId)` |
| `Payments` | os cabeçalhos não incluem Canal nem Risco; método Pix, Boleto e Cartão (com "•••• 1234"); Estornar e Sinalizar chamam `onBulkRefund`/`onBulkFlag`; item Exportar chama `onExportSelected` |
| `EntriesPending` | `role="status"` "Carregando lançamentos" visível; Exibição ausente |
| `EntriesError` | "Não foi possível listar os lançamentos" e Tentar novamente chama `onRetry` |

### 9.2 PR 2

- **[alterado 2026-12-01]** As stories dos diálogos financeiros ficam em `apps/storybook/src/blocks/application/record-dialog/finance/` (`Blocks/Application/Record Dialog/Finance`), não em `legal/`, que volta ao HEAD. Os nomes abaixo continuam, trocando `LegalRecordDialog` por `FinanceRecordDialog`.
- (histórico) `apps/storybook/src/blocks/application/record-dialog/legal/`: `layouts.stories.tsx` ganha `Entry` (receita), `EntryExpense`, `EntryTransfer`, `CaseExpense`, `Alvara` (com `division` de fixture e `onPreview: fn()`); `legal-record-dialog-controls.ts` ganha `context` e `entryKind`; `fixtures/legal-record-dialog.ts` ganha `accounts`, `categories`, `costCenters`, `payers`, `targets`, `division`. `api-reference.mdx` documenta os três contextos.
- `apps/storybook/src/blocks/application/record-group/finance/record-group-finance-{4,5}/*.stories.tsx` (um por bloco, como os três atuais) e um arquivo `layouts.stories.tsx` do grupo (`Blocks/Application/Record Group/Finance/Layouts`) com `CaseExpensesWithDialog`, `AlvarasWithDialog` e `EntriesWithDialog`: o grupo e o `FinanceRecordDialog` compostos na story.
- Plays: Adicionar abre o diálogo "Nova despesa" / "Registrar alvará" / "Novo lançamento"; o submit de despesa fica desabilitado sem descrição, conta e valor; marcar Reembolsável com `canReimburse=false` fica desabilitado; no alvará `onPreview` é chamado depois do valor e da data, "Confirmar divisão" só habilita com `division`, e `onSave` recebe a divisão; transferência não aceita origem igual ao destino; receita sem pagador não habilita o submit; a linha de despesa mostra data e comprovantes depois do título e só valor + menu à direita (`getBoundingClientRect` do trailing ≤ 210px, metade de 420px) (proposed); Estornar alvará chama `onAlvaraAction(id, 'reverse')`.

## 10. Lacunas

- **[GAP G1: o diálogo é todo do Caso]** `legal-record-dialog.tsx:144` ignora `context`. Recomendo a união discriminada e o motor genérico de 8.1 (compatível com o uso atual). Decide: dono.
- **[GAP G2: título de `receivables`]** O dono nomeou "Cobrança" (Cobrança era a coluna e o grupo `RecordGroupFinance1`). Sem conflito de código, só de nome na sidebar; confirmar o rótulo "Cobrança" também para a coluna de estágio. Decide: dono. Resolvida pelo dono: o título continua "Cobrança".
- **[GAP G3: edição na linha]** O dono listou só Vencimento e Valor. `finance-3` também editava Conta, Categoria e Responsável (`finance-3-entries-columns.tsx:126-221`). Recomendo manter só `onOwnerChange` (o Legal edita o responsável) e tirar Conta e Categoria da edição. Decide: dono. Resolvida pelo dono: mantém Vencimento, Valor, Conta, Categoria e Responsável, cada um guardado pelo booleano do registro.
- **[GAP G4: agrupar por cliente e por caso]** `finance-4` agrupa por cliente e caso com catálogos de ids; o contrato do Legal e o dono pedem `payer`/`target` como texto pronto. Recomendo remover esses dois agrupamentos. Decide: dono. Resolvida pelo dono: mantém os agrupamentos; o registro leva `clientId` e `caseId` e os catálogos `clients` e `cases` chegam como `{ id, label }`.
- **[GAP G5: divisão do alvará editável]** O dono diz que a divisão chega pronta e sai por `onPreview`. O lemind deixa o membro editar as linhas antes de confirmar. Recomendo manter a edição (paridade) e deixar a validação de soma ao servidor. Decide: dono.
- **[GAP G6: tipo dentro do diálogo]** O lemind troca Receita/Despesa/Transferência no diálogo; o dono definiu `kind` como prop. Recomendo manter `kind` prop e oferecer a escolha no menu do botão de criar. Decide: dono.
- **[GAP G7: parcelas por contrato (`feeRows`)]** Não portado (decisão 3 do `finance-phase-2.md` do lemind, fora do pedido). Decide: dono.
- **[GAP G8: sub-bloco do alvará]** Anatomia das linhas do `RecordGroupFinance5` depende de uma peça de `records/group` não lida. Decide: construtor, depois de ler o AGENTS.md do pattern.
- **[GAP G9: stories 1 a 3 do record-group]** Já estão em pt-BR e em vocabulário de escritório. A mudança pedida ("mover para vocabulário jurídico") não tem alvo claro. Recomendo limitar o PR 2 a reaproveitar os fixtures novos onde fizer sentido e não alterar as stories 1 a 3. Decide: dono.
- **[GAP G10: stories de estado]** O dono pediu "uma story por contexto" nas Layouts e `play` para comportamento; estados `pending` e `error` precisam de story própria. Recomendo `EntriesPending` e `EntriesError` nas Layouts. Decide: dono. Resolvida: aceita a recomendação.
- **[GAP G11: coluna `title` primeiro no extrato]** O espelho do Legal põe `title` primeiro; o extrato lia melhor com Data primeiro. Recomendo aceitar `title` primeiro. Decide: dono. Resolvida: aceita a recomendação.
- **[GAP L12: nome da terceira categoria]** O dono chamou a categoria de SaaS no `FinanceRecordDialog`; o `data/finance` do outro branch ainda diz ERP. Pendente lá. Decide: dono, ao juntar os branches.
- **[GAP L13: companheiro do `finance`]** `itemCompanions.finance` no outro branch deve passar de `['record-dialog-legal']` para `['record-dialog-finance']`. Este branch não edita `itemCompanions.finance`. Decide: quem juntar os branches.
- **[GAP L14: Usages com o registro salvo]** A story `Usages` que mostra o registro salvo dentro da coleção `data/finance` espera a junção dos branches (um bloco não importa outro). Decide: quem juntar os branches.
