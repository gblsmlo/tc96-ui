'use client'

import { IconFrame } from '@tc96/ui/icon-frame'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { RecordGroup } from '@tc96/ui/patterns/record-group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/record-group/composition/record-group-item/record-group-item'
import { RecordGroupRow } from '@tc96/ui/patterns/record-group/composition/record-group-row/record-group-row'
import { RecordStatusBadge } from '@tc96/ui/patterns/record-group/composition/record-status-badge/record-status-badge'
import { cn } from '@tc96/utils'
import {
  recordGroupAmountClassName,
  recordGroupAmountColumnsClassName,
  recordGroupBadgeCellClassName,
  recordGroupMenuCellClassName,
  recordGroupMetaClassName,
} from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { RecordGroupOpenTitle } from '../../shared/record-group-open-title'
import { RecordGroupRowMenu } from '../../shared/record-group-row-menu'
import { recordGroupShell } from '../../shared/record-group-shell'
import {
  type RecordGroupTone,
  recordGroupStatusTones,
  recordGroupToneColor,
} from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
  RecordGroupRowAction,
} from '../../shared/types'

export type RecordGroupFinance4Reimbursement = 'reimbursable' | 'reimbursed'

export interface RecordGroupFinance4Expense {
  /** Actions of the row menu; the menu is omitted when empty. */
  actions?: readonly RecordGroupRowAction[]
  /** Prepared money text. */
  amount: string
  /** ISO date, used as the `dateTime` of the time element. */
  date: string
  /** Prepared text of the date. */
  dateLabel: string
  /** Prepared absolute date shown as the `title` of the date. */
  dateTitle?: string
  /** Title of the expense, shown as the button that opens it. */
  description: string
  /** Stable id of the expense. */
  id: string
  /** Number of receipts; hidden when zero. */
  receipts: number
  /** Reimbursement state; no state shows no badge. */
  reimbursement?: RecordGroupFinance4Reimbursement
}

export interface RecordGroupFinance4Total {
  /** Stable id of the total. */
  id: string
  /** Label of the footer row. */
  label: string
  /** Colors the value; no tone keeps the ink color. */
  tone?: RecordGroupTone
  /** Prepared money text. */
  value: string
}

export interface RecordGroupFinance4Labels extends RecordGroupBlockLabels {
  receipts: (count: number) => string
  reimbursement: Record<RecordGroupFinance4Reimbursement, string>
  rowActions: (description: string) => string
}

export interface RecordGroupFinance4Props extends RecordGroupBlockProps {
  /** Expenses to list, already filtered and sorted. */
  expenses: readonly RecordGroupFinance4Expense[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupFinance4Labels>
  /** Called with the expense id and the id of the chosen row action. */
  onExpenseAction?: (expenseId: string, actionId: string) => void
  /** Called with the expense id when its title is pressed. */
  onOpen: (expenseId: string) => void
  /** Rows shown in the group footer. */
  totals?: readonly RecordGroupFinance4Total[]
}

const reimbursementTones = {
  reimbursable: recordGroupStatusTones.pending,
  reimbursed: recordGroupStatusTones.paid,
} as const satisfies Record<RecordGroupFinance4Reimbursement, RecordGroupTone>

export const defaultRecordGroupFinance4Labels: RecordGroupFinance4Labels = {
  ...defaultRecordGroupBlockLabels,
  add: 'Add expense',
  empty: 'No expenses yet',
  loading: 'Loading expenses',
  receipts: (count) => `${count} ${count === 1 ? 'receipt' : 'receipts'}`,
  reimbursement: {
    reimbursable: 'Reimbursable',
    reimbursed: 'Reimbursed',
  },
  rowActions: (description) => `Actions for ${description}`,
  title: 'Case expenses',
}

/** The expenses of a case in a `RecordGroup`: one `RecordGroupItem` per expense, with an `IconFrame`, an open button, the date, the receipts count, the amount, a `RecordStatusBadge` only when the expense has a reimbursement and the row menu. Optional totals render as `RecordGroupRow` rows in the footer. The consumer omits `onAdd` and the row actions when the member cannot record. */
export function RecordGroupFinance4({
  expenses,
  labels: labelsProp,
  onExpenseAction,
  onOpen,
  totals,
  ...props
}: Readonly<RecordGroupFinance4Props>) {
  const labels = { ...defaultRecordGroupFinance4Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, expenses.length)}
      footer={
        totals?.length
          ? totals.map(({ id, label, tone, value }) => (
              <RecordGroupRow align="between" key={id} label={label}>
                <span className={recordGroupAmountColumnsClassName}>
                  <span
                    className={recordGroupAmountClassName}
                    data-slot="record-group-finance-amount"
                    style={{ color: recordGroupToneColor(tone) }}
                  >
                    {value}
                  </span>
                  <span className={recordGroupBadgeCellClassName} />
                  <span className={recordGroupMenuCellClassName} />
                </span>
              </RecordGroupRow>
            ))
          : undefined
      }
    >
      {expenses.map((expense) => {
        const color = recordGroupToneColor(
          expense.reimbursement
            ? reimbursementTones[expense.reimbursement]
            : undefined,
        )

        return (
          <RecordGroupItem
            interactive
            key={expense.id}
            leading={
              <IconFrame color={color} shape="rounded" size="xs">
                <propertyIcons.feeType aria-hidden="true" />
              </IconFrame>
            }
            title={
              <span className="flex min-w-0 items-baseline gap-2">
                <RecordGroupOpenTitle onClick={() => onOpen(expense.id)}>
                  {expense.description}
                </RecordGroupOpenTitle>
                <time
                  className={cn(recordGroupMetaClassName, 'shrink-0')}
                  dateTime={expense.date}
                  title={expense.dateTitle}
                >
                  {expense.dateLabel}
                </time>
                {expense.receipts > 0 ? (
                  <span className={cn(recordGroupMetaClassName, 'shrink-0')}>
                    {labels.receipts(expense.receipts)}
                  </span>
                ) : null}
              </span>
            }
          >
            <span className={recordGroupAmountColumnsClassName}>
              <span
                className={recordGroupAmountClassName}
                data-slot="record-group-finance-amount"
              >
                {expense.amount}
              </span>
              <span className={recordGroupBadgeCellClassName}>
                {expense.reimbursement ? (
                  <RecordStatusBadge color={color}>
                    {labels.reimbursement[expense.reimbursement]}
                  </RecordStatusBadge>
                ) : null}
              </span>
              <span className={recordGroupMenuCellClassName}>
                <RecordGroupRowMenu
                  actions={expense.actions ?? []}
                  label={labels.rowActions(expense.description)}
                  onAction={(actionId) =>
                    onExpenseAction?.(expense.id, actionId)
                  }
                />
              </span>
            </span>
          </RecordGroupItem>
        )
      })}
    </RecordGroup>
  )
}
