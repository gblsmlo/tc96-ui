import {
  type CollectionCellProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { FinanceAccountText } from '../shared/finance-accounts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceSelectField,
  FinanceTextField,
  FinanceTitleCell,
} from '../shared/finance-fields'
import {
  financeCategoryDirectionOf,
  financeSignDirection,
} from '../shared/finance-options'
import {
  FinanceExportButton,
  FinanceExportErrorNotice,
} from '../shared/finance-slots'
import type { FinancePartsOptions } from '../shared/types'
import { finance3Definition } from './finance-3-definition'

type StatementCell = CollectionCellProps<
  typeof finance3Definition,
  FinancePartsOptions
>

function StatementCategoryCell(cell: StatementCell) {
  const { labels, options, record, report, texts } = cell
  const direction =
    financeCategoryDirectionOf[financeSignDirection(record.amountCents)]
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

export const finance3Parts = defineCollectionParts<
  typeof finance3Definition,
  FinancePartsOptions
>(finance3Definition, {
  cells: {
    title: FinanceTitleCell,
    day: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.day}
        value={cell.record.day}
      />
    ),
    kind: ({ record, texts }) => {
      if (record.kind === 'settlement' && record.amountCents !== 0)
        return (
          <FinanceTextField
            value={record.amountCents > 0 ? texts.inflow : texts.outflow}
          />
        )
      return <FinanceTextField value={texts.statementKinds[record.kind]} />
    },
    counterpartAccount: ({ record, texts }) => (
      <FinanceAccountText
        label={record.counterpartAccount}
        texts={texts}
        type={record.counterpartAccountType}
      />
    ),
    category: StatementCategoryCell,
    reason: ({ record }) => <FinanceTextField value={record.reason} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        direction={
          cell.record.kind === 'opening'
            ? 'none'
            : financeSignDirection(cell.record.amountCents)
        }
        label={cell.labels.columns.amount}
        named
      />
    ),
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: {
    beforeRecords: FinanceExportErrorNotice,
    toolbarEnd: FinanceExportButton,
  },
  options: financeDefaultOptions,
})
