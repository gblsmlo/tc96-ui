import { propertyIcons } from '@tc96/ui/lib/vocabulary'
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
} from '../finance-fields'
import {
  financeCategoryDirectionOf,
  financeEntryKinds,
  financeEntryTypes,
  financeFeeTypes,
  financeKindAppearance,
  financeKindDirection,
  financeSituationAppearance,
  financeSituations,
} from '../finance-options'
import { createEntriesSelectionActions } from '../finance-selection-actions'
import type {
  FinanceEntry,
  FinanceEntryColumnId,
  FinanceEntrySort,
  FinanceEntryView,
} from '../types'
import {
  type FinanceDefinition,
  type FinanceExtraFilter,
  type FinanceStageOption,
  financeField,
  financeFixedStages,
} from './definition'

const field = financeField<FinanceEntry>

const stagesForEntry = (
  item: FinanceEntry,
  stages: readonly FinanceStageOption[],
) =>
  stages.filter(
    (stage) =>
      stage.id === item.situation ||
      (stage.id !== 'overdue' &&
        !(item.situation === 'overdue' && stage.id === 'open')),
  )

export const financeEntryColumns: readonly FinanceEntryColumnId[] = [
  'title',
  'kind',
  'feeType',
  'client',
  'case',
  'owner',
  'account',
  'category',
  'due',
  'amount',
  'situation',
]

export const financeEntryDefinition: FinanceDefinition<
  FinanceEntry,
  FinanceEntryColumnId,
  FinanceEntryView,
  FinanceEntrySort
> = {
  canSelect: ({
    onBulkDelete,
    onBulkOwnerChange,
    onBulkSettle,
    onExportSelected,
  }) =>
    Boolean(
      onBulkDelete || onBulkOwnerChange || onBulkSettle || onExportSelected,
    ),
  columns: financeEntryColumns,
  context: 'entries',
  defaultVisibleColumns: [
    'title',
    'kind',
    'client',
    'case',
    'due',
    'amount',
    'situation',
  ],
  fields: {
    account: field(
      propertyIcons.account,
      190,
      (item) => item.accountId,
      (item, context, label) => {
        const { accounts, labels } = context
        if (item.counterpartAccountId) {
          const describe = (id: string | null) => {
            const account = accounts.find((option) => option.id === id)
            return {
              label: account?.label ?? labels.noValue,
              type: account ? account.type : null,
            }
          }
          return (
            <FinanceTransferAccounts
              from={describe(item.accountId)}
              labels={labels}
              to={describe(item.counterpartAccountId)}
            />
          )
        }
        const { onAccountChange } = context
        const current = accounts.find((option) => option.id === item.accountId)
        const offered = financeAccountOptions(
          financeAccountsFor(
            accounts,
            [financeKindDirection[item.kind]],
            item.accountId,
          ),
          labels,
        )
        return (
          <FinanceSelectField
            context={context}
            emptyLabel={labels.noAccount}
            label={
              current
                ? labels.accountWithType(
                    label,
                    labels.accountTypes[financeAccountTypeOf(current.type)],
                  )
                : label
            }
            onChange={
              onAccountChange && item.canEdit
                ? (accountId) => onAccountChange(item.id, accountId)
                : undefined
            }
            options={offered}
            value={item.accountId}
          />
        )
      },
      { interactive: true },
    ),
    amount: field(
      propertyIcons.amount,
      150,
      (item) => item.amountCents,
      (item, context, label) => {
        const { onAmountChange } = context
        return (
          <FinanceAmountField
            cents={item.amountCents}
            context={context}
            direction={financeKindDirection[item.kind]}
            label={label}
            named
            onCommit={
              onAmountChange && (item.canEditAmount ?? item.canEdit)
                ? (cents) => onAmountChange(item.id, cents)
                : undefined
            }
          />
        )
      },
      { interactive: true },
    ),
    case: field(
      propertyIcons.case,
      220,
      (item) => item.caseId,
      (item, context, label) => (
        <FinanceCatalogField
          context={context}
          label={label}
          options={context.cases}
          value={item.caseId}
        />
      ),
    ),
    category: field(
      propertyIcons.category,
      180,
      (item) => item.categoryId,
      (item, context, label) => {
        const { categories, labels, onCategoryChange } = context
        const direction =
          financeCategoryDirectionOf[financeKindDirection[item.kind]]
        const offered = categories.filter(
          (category) =>
            category.id === item.categoryId ||
            !category.direction ||
            category.direction === direction,
        )
        return (
          <FinanceSelectField
            context={context}
            emptyLabel={labels.noCategory}
            label={label}
            onChange={
              onCategoryChange && item.canEdit && direction
                ? (categoryId) => onCategoryChange(item.id, categoryId)
                : undefined
            }
            options={offered}
            value={item.categoryId}
          />
        )
      },
      { interactive: true },
    ),
    client: field(
      propertyIcons.client,
      200,
      (item) => item.clientId,
      (item, context, label) => (
        <FinanceCatalogField
          context={context}
          label={label}
          options={context.clients}
          value={item.clientId}
        />
      ),
    ),
    due: field(
      propertyIcons.due,
      140,
      (item) => item.dueOn,
      (item, context, label) => {
        const { onDueChange } = context
        return (
          <FinanceDueField
            context={context}
            label={label}
            onChange={
              onDueChange && (item.canEditDue ?? item.canEdit)
                ? (dueOn) => onDueChange(item.id, dueOn)
                : undefined
            }
            overdue={item.situation === 'overdue'}
            value={item.dueOn}
          />
        )
      },
      { interactive: true },
    ),
    feeType: field(
      propertyIcons.feeType,
      170,
      (item) => item.feeType,
      (item, { labels }, label) =>
        item.feeType ? (
          <DataSelect
            ariaLabel={label}
            options={financeFeeTypes.map((value) => ({
              label: labels.feeTypes[value],
              value,
            }))}
            value={item.feeType}
            variant="plain"
          />
        ) : null,
    ),
    kind: field(
      propertyIcons.type,
      190,
      (item) => item.kind,
      (item, { labels }, label) => (
        <DataSelect
          ariaLabel={label}
          options={dataSelectOptions(
            financeEntryKinds,
            labels.kinds,
            financeKindAppearance,
          )}
          value={item.kind}
          variant="plain"
        />
      ),
    ),
    owner: field(
      propertyIcons.person,
      190,
      (item) => item.ownerId,
      (item, context, label) => {
        const { onOwnerChange } = context
        return (
          <FinanceOwnerField
            context={context}
            label={label}
            onChange={
              onOwnerChange && item.canEdit
                ? (ownerId) => onOwnerChange(item.id, ownerId)
                : undefined
            }
            value={item.ownerId}
          />
        )
      },
      { interactive: true, skeleton: 'avatar' },
    ),
    situation: field(
      propertyIcons.status,
      160,
      (item) => item.situation,
      (item, context, label) => (
        <FinanceStageField
          context={context}
          fallbackToCanEdit
          label={label}
          options={stagesForEntry(item, context.stages)}
          record={item}
          value={item.situation}
        />
      ),
      { interactive: true, skeleton: 'badge' },
    ),
  },
  filters: ({ extras, filters, labels, setFilter }) => {
    const items: FinanceExtraFilter[] = []
    const { accounts = [], accountsLoading = false } = extras
    if (extras.onTypeFilterChange)
      items.push({
        allLabel: labels.allTypes,
        icon: propertyIcons.type,
        id: 'type',
        label: labels.type,
        onChange: (id) => setFilter('type', id),
        options: financeEntryTypes.map((id) => ({
          id,
          label: labels.types[id],
        })),
        value: filters.type,
      })
    if (extras.onKindFilterChange)
      items.push({
        allLabel: labels.allKinds,
        icon: propertyIcons.type,
        id: 'kind',
        label: labels.kind,
        onChange: (id) => setFilter('kind', id),
        options: financeEntryKinds.map((id) => ({
          id,
          label: labels.kinds[id],
        })),
        value: filters.kind,
      })
    if (extras.onFeeTypeFilterChange)
      items.push({
        allLabel: labels.allFeeTypes,
        icon: propertyIcons.feeType,
        id: 'feeType',
        label: labels.feeType,
        onChange: (id) => setFilter('feeType', id),
        options: financeFeeTypes.map((id) => ({
          id,
          label: labels.feeTypes[id],
        })),
        value: filters.feeType,
      })
    if (
      extras.onAccountFilterChange &&
      (accounts.length > 0 || accountsLoading)
    )
      items.push({
        allLabel: labels.allAccounts,
        icon: propertyIcons.account,
        id: 'account',
        label: labels.account,
        loading: accountsLoading,
        onChange: (id) => setFilter('account', id),
        options: financeAccountOptions(accounts, labels),
        value: filters.account,
      })
    return items
  },
  case: { column: 'case', getId: (item) => item.caseId },
  client: { column: 'client', getId: (item) => item.clientId },
  getOwnerId: (item) => item.ownerId,
  getStageId: (item) => item.situation,
  kind: {
    column: 'kind',
    getKind: (item) => item.kind,
    options: (labels) =>
      financeEntryKinds.map((id) => ({ id, label: labels.kinds[id] })),
  },
  labels: (labels) => labels.contexts.entries,
  selectionActions: createEntriesSelectionActions,
  settingsColumns: [
    'kind',
    'feeType',
    'situation',
    'client',
    'case',
    'owner',
    'account',
    'category',
    'due',
    'amount',
  ],
  sorts: ['due', 'amount', 'updated', 'client'],
  stageColumn: 'situation',
  stages: ({ labels }) =>
    financeFixedStages(
      financeSituations,
      labels.situations,
      financeSituationAppearance,
    ),
  views: ['all', 'receivable', 'payable', 'settled'],
}
