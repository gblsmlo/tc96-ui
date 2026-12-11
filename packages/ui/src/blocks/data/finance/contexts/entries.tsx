import { emptyValueLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import {
  type CollectionViewCellProps,
  defineCollectionParts,
} from '@tc96/ui/patterns/collection-view/parts'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import {
  FinanceTransferAccounts,
  financeAccountOptions,
  financeAccountsFor,
  financeAccountTypeOf,
} from '../finance-accounts'
import {
  FinanceAmountField,
  FinanceCatalogField,
  FinanceDueField,
  FinanceOwnerField,
  FinanceSelectField,
  FinanceStageField,
  FinanceTitleCell,
} from '../finance-fields'
import {
  financeCategoryDirectionOf,
  financeDefaultOptions,
  financeEntryKinds,
  financeEntryTypes,
  financeFeeTypes,
  financeIcons,
  financeKindAppearance,
  financeKindDirection,
  financeLabels,
  financeSituationAppearance,
  financeSituations,
  financeStageOptions,
  financeTexts,
} from '../finance-options'
import { FinanceExportButton } from '../finance-slots'
import type { FinanceEntry, FinancePartsOptions } from '../types'

const { kinds, situations } = financeLabels

export const financeEntriesView = defineCollectionView({
  key: 'finance-entries',
  record: {
    type: collectionViewType<FinanceEntry>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { all: true, items: ['receivable', 'payable'], saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'kind', size: 190, hideable: true, icon: 'type' },
    { id: 'feeType', size: 170, hideable: true, icon: 'feeType' },
    { id: 'client', size: 200, hideable: true, icon: 'client' },
    { id: 'case', size: 220, hideable: true, icon: 'case' },
    {
      id: 'owner',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'account', size: 190, hideable: true, icon: 'account' },
    { id: 'category', size: 180, hideable: true, icon: 'category' },
    { id: 'due', size: 140, hideable: true, icon: 'due' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount', align: 'end' },
    {
      id: 'situation',
      size: 160,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
  ],
  sorts: ['due', 'amount', 'updated', 'client'],
  filters: {
    stage: { options: financeSituations, multiple: true, icon: 'status' },
    type: { options: financeEntryTypes, icon: 'type' },
    kind: { options: financeEntryKinds, icon: 'type' },
    feeType: { options: financeFeeTypes, icon: 'feeType' },
    account: { options: 'accounts', icon: 'account' },
    owner: { options: 'owners', icon: 'person' },
  },
  groupings: {
    stage: { field: 'situation', options: financeSituations },
    kind: { field: 'kind', options: financeEntryKinds },
    client: { field: 'clientId', options: 'clients' },
    case: { field: 'caseId', options: 'cases' },
    owner: { field: 'ownerId', options: 'owners' },
  },
  actions: {
    settle: {
      on: 'selection',
      choices: 'settleAccounts',
      icon: 'settle',
      when: { canSettle: true },
    },
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'person',
      when: { canEdit: true },
    },
    exportSelected: { on: 'selection', icon: 'export' },
    delete: { on: 'selection', icon: 'delete', tone: 'destructive' },
  },
  edits: [
    'accountId',
    'amountCents',
    'categoryId',
    'dueOn',
    'ownerId',
    'situation',
  ],
  events: { export: collectionViewType<null>() },
  create: {},
  pagination: true,
  selection: true,
  savePreference: true,
  defaults: {
    visibleColumns: [
      'title',
      'kind',
      'client',
      'case',
      'due',
      'amount',
      'situation',
    ],
  },
  labels: {
    columns: {
      account: propertyLabels.account,
      amount: propertyLabels.amount,
      case: propertyLabels.case,
      category: propertyLabels.category,
      client: propertyLabels.client,
      due: propertyLabels.due,
      feeType: propertyLabels.feeType,
      kind: propertyLabels.type,
      owner: propertyLabels.owner,
      situation: propertyLabels.status,
      title: 'Descrição',
    },
    sorts: {
      due: propertyLabels.due,
      amount: propertyLabels.amount,
      updated: 'Atualização',
      client: propertyLabels.client,
    },
    filters: {
      stage: propertyLabels.status,
      type: propertyLabels.type,
      kind: propertyLabels.entryKind,
      feeType: propertyLabels.feeType,
      account: propertyLabels.account,
      owner: propertyLabels.owner,
    },
    options: {
      stage: situations,
      type: financeLabels.types,
      kind: kinds,
      feeType: financeLabels.feeTypes,
    },
    anyValue: {
      type: 'Todos',
      kind: 'Todos',
      feeType: 'Todos',
      account: 'Todos',
      owner: 'Todos',
    },
    groupings: {
      stage: propertyLabels.status,
      kind: propertyLabels.type,
      client: propertyLabels.client,
      case: propertyLabels.case,
      owner: propertyLabels.owner,
    },
    actions: {
      settle: 'Pagar',
      owner: propertyLabels.owner,
      exportSelected: 'Exportar',
      delete: 'Excluir',
    },
    views: { all: 'Todos', receivable: 'A receber', payable: 'A pagar' },
  },
  texts: {
    ...financeTexts,
    create: 'Novo lançamento',
    empty: 'Nenhum lançamento ainda.',
    emptyFiltered: 'Nenhum lançamento com esses filtros.',
    emptyGroup: 'Nenhum lançamento neste grupo.',
    errorTitle: 'Não foi possível listar os lançamentos',
    loading: 'Carregando lançamentos',
    noAccount: emptyValueLabels.display(propertyLabels.account),
    noCategory: emptyValueLabels.display(propertyLabels.category),
    pagination: 'Paginação de lançamentos',
    selectAll: 'Selecionar todos os lançamentos',
    selectionActions: 'Ações dos lançamentos selecionados',
    title: 'Lançamentos',
    toolbar: 'Controles de lançamentos',
    unassigned: emptyValueLabels.display(propertyLabels.owner),
    viewCount: {
      one: '{label}, {count} lançamento',
      other: '{label}, {count} lançamentos',
    },
  },
})

type EntryCell = CollectionViewCellProps<
  typeof financeEntriesView,
  FinancePartsOptions
>

const stageOptions = financeStageOptions(
  financeSituations,
  situations,
  financeSituationAppearance,
)

const kindOptions = dataSelectOptions(
  financeEntryKinds,
  kinds,
  financeKindAppearance,
)

function AccountCell(cell: EntryCell) {
  const { labels, options, record, report, texts } = cell
  const label = labels.columns.account
  const { accounts } = options
  if (record.counterpartAccountId) {
    const describe = (id: string | null) => {
      const account = accounts.find((option) => option.id === id)
      return {
        label: account?.label ?? texts.noValue,
        type: account ? account.type : null,
      }
    }
    return (
      <FinanceTransferAccounts
        from={describe(record.accountId)}
        texts={texts}
        to={describe(record.counterpartAccountId)}
      />
    )
  }
  const current = accounts.find((option) => option.id === record.accountId)
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noAccount}
      label={
        current
          ? texts.accountWithType
              .replace('{account}', label)
              .replace(
                '{type}',
                texts.accountTypes[financeAccountTypeOf(current.type)],
              )
          : label
      }
      onChange={
        record.canEdit
          ? (value) =>
              report({ field: 'accountId', id: record.id, type: 'edit', value })
          : undefined
      }
      options={financeAccountOptions(
        financeAccountsFor(
          accounts,
          [financeKindDirection[record.kind]],
          record.accountId,
        ),
        texts,
      )}
      value={record.accountId}
    />
  )
}

function CategoryCell(cell: EntryCell) {
  const { labels, options, record, report, texts } = cell
  const direction =
    financeCategoryDirectionOf[financeKindDirection[record.kind]]
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noCategory}
      label={labels.columns.category}
      onChange={
        record.canEdit && direction
          ? (value) =>
              report({
                field: 'categoryId',
                id: record.id,
                type: 'edit',
                value,
              })
          : undefined
      }
      options={options.categories.filter(
        (category) =>
          category.id === record.categoryId ||
          !category.direction ||
          category.direction === direction,
      )}
      value={record.categoryId}
    />
  )
}

export const financeEntriesParts = defineCollectionParts<
  typeof financeEntriesView,
  FinancePartsOptions
>(financeEntriesView, {
  cells: {
    title: FinanceTitleCell,
    kind: ({ labels, record }) => (
      <DataSelect
        ariaLabel={labels.columns.kind}
        options={kindOptions}
        value={record.kind}
        variant="plain"
      />
    ),
    feeType: ({ labels, record }) =>
      record.feeType ? (
        <DataSelect
          ariaLabel={labels.columns.feeType}
          options={financeFeeTypes.map((value) => ({
            label: labels.options.feeType[value],
            value,
          }))}
          value={record.feeType}
          variant="plain"
        />
      ) : null,
    client: (cell) => (
      <FinanceCatalogField
        cell={cell}
        label={cell.labels.columns.client}
        options={cell.catalogs.clients ?? []}
        value={cell.record.clientId}
      />
    ),
    case: (cell) => (
      <FinanceCatalogField
        cell={cell}
        label={cell.labels.columns.case}
        options={cell.catalogs.cases ?? []}
        value={cell.record.caseId}
      />
    ),
    owner: ({ catalogs, labels, record, report, texts }) => (
      <FinanceOwnerField
        label={labels.columns.owner}
        onChange={
          record.canEdit
            ? (value) =>
                report({ field: 'ownerId', id: record.id, type: 'edit', value })
            : undefined
        }
        owners={catalogs.owners ?? []}
        placeholder={texts.unassigned}
        value={record.ownerId}
      />
    ),
    account: AccountCell,
    category: CategoryCell,
    due: (cell) => {
      const { labels, record, report } = cell
      return (
        <FinanceDueField
          cell={cell}
          label={labels.columns.due}
          onChange={
            (record.canEditDue ?? record.canEdit)
              ? (value) =>
                  report({ field: 'dueOn', id: record.id, type: 'edit', value })
              : undefined
          }
          overdue={record.situation === 'overdue'}
          value={record.dueOn}
        />
      )
    },
    amount: (cell) => {
      const { labels, record, report } = cell
      return (
        <FinanceAmountField
          cell={cell}
          cents={record.amountCents}
          direction={financeKindDirection[record.kind]}
          label={labels.columns.amount}
          named
          onCommit={
            (record.canEditAmount ?? record.canEdit)
              ? (value) =>
                  report({
                    field: 'amountCents',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              : undefined
          }
        />
      )
    },
    situation: ({ labels, record, report }) => (
      <FinanceStageField
        label={labels.columns.situation}
        onChange={
          (record.canEditStatus ?? record.canEdit)
            ? (stage) => {
                const value = financeSituations.find((item) => item === stage)
                if (value)
                  report({
                    field: 'situation',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              }
            : undefined
        }
        options={stageOptions.filter(
          (stage) =>
            stage.id === record.situation ||
            (stage.id !== 'overdue' &&
              !(record.situation === 'overdue' && stage.id === 'open')),
        )}
        value={record.situation}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})
