'use client'

import { ReceiptIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordStatusBadge } from '@tc96/ui/patterns/records/group/composition/record-status-badge/record-status-badge'
import { cn } from '@tc96/utils'
import { recordGroupMetaClassName } from '../../shared/classes'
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
  actions?: readonly RecordGroupRowAction[]
  amount: string
  date: string
  dateLabel: string
  dateTitle?: string
  description: string
  id: string
  receipts: number
  reimbursement?: RecordGroupFinance4Reimbursement
}

export interface RecordGroupFinance4Total {
  id: string
  label: string
  tone?: RecordGroupTone
  value: string
}

export interface RecordGroupFinance4Labels extends RecordGroupBlockLabels {
  receipts: (count: number) => string
  reimbursement: Record<RecordGroupFinance4Reimbursement, string>
  rowActions: (description: string) => string
}

export interface RecordGroupFinance4Props extends RecordGroupBlockProps {
  expenses: readonly RecordGroupFinance4Expense[]
  labels?: Partial<RecordGroupFinance4Labels>
  onExpenseAction?: (expenseId: string, actionId: string) => void
  onOpen: (expenseId: string) => void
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
                <span
                  className="tabular-nums"
                  style={{ color: recordGroupToneColor(tone) }}
                >
                  {value}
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
                <ReceiptIcon aria-hidden="true" />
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
            <span className="shrink-0 tabular-nums">{expense.amount}</span>
            {expense.reimbursement ? (
              <RecordStatusBadge color={color}>
                {labels.reimbursement[expense.reimbursement]}
              </RecordStatusBadge>
            ) : null}
            <RecordGroupRowMenu
              actions={expense.actions ?? []}
              label={labels.rowActions(expense.description)}
              onAction={(actionId) => onExpenseAction?.(expense.id, actionId)}
            />
          </RecordGroupItem>
        )
      })}
    </RecordGroup>
  )
}
