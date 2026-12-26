import {
  type CollectionCellProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { propertyToneColor } from '@tc96/core/property-tone'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { DataSelect } from '../../shared/properties/data-properties'
import {
  FinanceTransferAccounts,
  financeAccountOptions,
  financeAccountsFor,
  financeAccountTypeOf,
} from '../shared/finance-accounts'
import {
  financeDefaultOptions,
  financeIcons,
  financeKindAppearance,
  financeSituationAppearance,
  financeStageOptions,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceCatalogField,
  FinanceDueField,
  FinanceOwnerField,
  FinanceSelectField,
  FinanceStageField,
  FinanceTitleCell,
} from '../shared/finance-fields'
import {
  financeCategoryDirectionOf,
  financeFeeTypes,
  financeKindDirection,
  financeSituations,
} from '../shared/finance-options'
import type { FinancePartsOptions } from '../shared/types'
import { finance1Definition } from './finance-1-definition'

type EntryCell = CollectionCellProps<
  typeof finance1Definition,
  FinancePartsOptions
>

function EntryTitleCell({ labels, record }: EntryCell) {
  const { icon: KindIcon, tone } = financeKindAppearance[record.kind]
  return (
    <span className="flex min-w-0 items-center gap-3">
      <IconFrame color={propertyToneColor[tone]} shape="rounded" size="xs">
        <KindIcon aria-hidden="true" />
      </IconFrame>
      <span className="sr-only">{labels.options.kind[record.kind]}</span>
      <FinanceTitleCell record={record} />
    </span>
  )
}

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

export const finance1Parts = defineCollectionParts<
  typeof finance1Definition,
  FinancePartsOptions
>(finance1Definition, {
  cells: {
    title: EntryTitleCell,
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
        options={financeStageOptions(
          financeSituations,
          labels.options.stage,
          financeSituationAppearance,
        ).filter(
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
  options: financeDefaultOptions,
})
