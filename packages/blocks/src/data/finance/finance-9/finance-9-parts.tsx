import { HouseIcon, UsersFourIcon } from '@phosphor-icons/react'
import {
  type CollectionCellProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { DataSelect } from '../../shared/properties/data-properties'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceOwnerField,
  FinanceSelectField,
} from '../shared/finance-fields'
import { FinanceExportButton } from '../shared/finance-slots'
import { cardPurchaseScopes, finance9Definition } from './finance-9-definition'
import { CardInvoices } from './finance-9-invoices'
import type { CardPurchaseScope, Finance9PartsOptions } from './types'

type PurchaseCell = CollectionCellProps<
  typeof finance9Definition,
  Finance9PartsOptions
>

const scopeIcons = { house: HouseIcon, private: propertyIcons.private } as const

/** The name of the purchase, with the badge of one disputed with the card. */
function PurchaseTitleCell({ record, texts }: PurchaseCell) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{record.title}</span>
      {record.disputed ? (
        <StatusBadge className="shrink-0" status="warning">
          {texts.disputed}
        </StatusBadge>
      ) : null}
    </span>
  )
}

/** The category of the purchase, a select on a purchase that allows `canEdit`; a purchase is an expense, so the categories of income are not offered. */
function PurchaseCategoryCell(cell: PurchaseCell) {
  const { labels, options, record, report, texts } = cell
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noCategory}
      label={labels.columns.category}
      onChange={
        record.canEdit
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
          category.id === record.categoryId || category.direction !== 'income',
      )}
      value={record.categoryId}
    />
  )
}

/** Which installment the invoice charges, written `3/10` and read as `3 of 10`; empty for a purchase paid at once. */
function PurchaseInstallmentCell({ record, texts }: PurchaseCell) {
  if (!record.installment) return null
  const write = (text: string) =>
    text
      .replace('{number}', String(record.installment?.number))
      .replace('{count}', String(record.installment?.count))
  return (
    <span className="tabular-nums">
      <span aria-hidden="true">{write(texts.installment)}</span>
      <span className="sr-only">{write(texts.installmentOf)}</span>
    </span>
  )
}

/** Whose the purchase is: the house or who bought. A purchase that allows `canShare` offers the two and reports `edit` on `shared`. */
function PurchaseScopeCell({ labels, record, report }: PurchaseCell) {
  return (
    <DataSelect<CardPurchaseScope>
      ariaLabel={labels.columns.scope}
      onChange={
        record.canShare
          ? (scope) => {
              const shared = scope === 'house'
              if (shared !== record.shared)
                report({
                  field: 'shared',
                  id: record.id,
                  type: 'edit',
                  value: shared,
                })
            }
          : undefined
      }
      options={cardPurchaseScopes.map((value) => ({
        icon: scopeIcons[value],
        label: labels.options.scope[value],
        value,
      }))}
      value={record.shared ? 'house' : 'private'}
      variant="plain"
    />
  )
}

export const finance9Parts = defineCollectionParts<
  typeof finance9Definition,
  Finance9PartsOptions
>(finance9Definition, {
  cells: {
    day: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.day}
        value={cell.record.day}
      />
    ),
    title: PurchaseTitleCell,
    category: PurchaseCategoryCell,
    installment: PurchaseInstallmentCell,
    buyer: ({ catalogs, labels, record, texts }) => (
      <FinanceOwnerField
        label={labels.columns.buyer}
        owners={catalogs.buyers ?? []}
        placeholder={texts.noBuyer}
        value={record.buyerId}
      />
    ),
    scope: PurchaseScopeCell,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
  },
  icons: { ...financeIcons, scope: UsersFourIcon },
  slots: { beforeRecords: CardInvoices, toolbarEnd: FinanceExportButton },
  options: { ...financeDefaultOptions, invoiceId: null, invoices: [] },
})
