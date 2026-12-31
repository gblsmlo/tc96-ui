import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import {
  ArchiveIcon,
  BoxArrowUpIcon,
  PencilSimpleIcon,
  ScalesIcon,
} from '@phosphor-icons/react'
import {
  type CollectionCellProps,
  type CollectionSlotProps,
  type CollectionTableGroupProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { directionAppearance } from '@tc96/primitives/lib/vocabulary'
import { FinanceAccountMark } from '../shared/finance-accounts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceTextField,
} from '../shared/finance-fields'
import type { FinanceAccountType } from '../shared/types'
import { finance7Definition } from './finance-7-definition'
import type { Finance7PartsOptions } from './types'

type AccountCell = CollectionCellProps<
  typeof finance7Definition,
  Finance7PartsOptions
>

/** The mark of the type, the name and, on an archived account, the badge that says so. */
function AccountTitleCell({ record, texts }: AccountCell) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <FinanceAccountMark texts={texts} type={record.type} />
      <span className="min-w-0 truncate font-medium">{record.title}</span>
      {record.archived ? (
        <StatusBadge className="shrink-0" status="warning">
          {texts.archived}
        </StatusBadge>
      ) : null}
    </span>
  )
}

/** The strip above the table (`slots.beforeRecords`): the total of the accounts now and at the end of the month, from `options.totals`. */
function AccountTotals({
  options,
  texts,
}: CollectionSlotProps<typeof finance7Definition, Finance7PartsOptions>) {
  const total = options.totals?.all
  if (!total) return null
  return (
    <StatList
      aria-label={texts.totals}
      stats={[
        {
          id: 'balance',
          label: texts.totalBalance,
          value: options.formatAmount(total.balanceCents),
        },
        {
          id: 'expected',
          label: texts.totalExpected,
          value: options.formatAmount(total.expectedBalanceCents),
        },
      ]}
      variant="muted"
    />
  )
}

/** The cells of a type row (`slots.tableGroup`): the subtotal of the type under each balance column, from `options.totals.byType`. */
function AccountSubtotalCell({
  column,
  group,
  options,
}: CollectionTableGroupProps<typeof finance7Definition, Finance7PartsOptions>) {
  const subtotal = options.totals?.byType?.[group.value as FinanceAccountType]
  if (!subtotal || (column !== 'balance' && column !== 'expected')) return null
  return (
    <span className="font-semibold tabular-nums" data-subtotal={column}>
      {options.formatAmount(
        column === 'balance'
          ? subtotal.balanceCents
          : subtotal.expectedBalanceCents,
      )}
    </span>
  )
}

export const finance7Parts = defineCollectionParts<
  typeof finance7Definition,
  Finance7PartsOptions
>(finance7Definition, {
  cells: {
    title: AccountTitleCell,
    institution: ({ record }) => (
      <FinanceTextField value={record.institution} />
    ),
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
    expected: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.expectedBalanceCents}
        label={cell.labels.columns.expected}
      />
    ),
    lastMovement: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.lastMovement}
        value={cell.record.lastMovementOn}
      />
    ),
  },
  icons: {
    ...financeIcons,
    adjust: ScalesIcon,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    edit: PencilSimpleIcon,
    transfer: directionAppearance.none.icon,
    unarchive: BoxArrowUpIcon,
  },
  slots: { beforeRecords: AccountTotals, tableGroup: AccountSubtotalCell },
  options: financeDefaultOptions,
})
