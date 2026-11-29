import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'

;('use client')

import { ArrowDownLeftIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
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

export type RecordGroupFinance2Direction = 'expense' | 'income'

export type RecordGroupFinance2Status =
  | 'canceled'
  | 'overdue'
  | 'paid'
  | 'pending'

export interface RecordGroupFinance2Entry {
  actions?: readonly RecordGroupRowAction[]
  amount: string
  description: string
  direction: RecordGroupFinance2Direction
  dueAt: string
  dueLabel: string
  dueTitle?: string
  id: string
  status: RecordGroupFinance2Status
}

export interface RecordGroupFinance2Total {
  id: string
  label: string
  tone?: RecordGroupTone
  value: string
}

export interface RecordGroupFinance2Labels extends RecordGroupBlockLabels {
  rowActions: (description: string) => string
  status: Record<RecordGroupFinance2Status, string>
}

export interface RecordGroupFinance2Props extends RecordGroupBlockProps {
  entries: readonly RecordGroupFinance2Entry[]
  labels?: Partial<RecordGroupFinance2Labels>
  onEntryAction?: (entryId: string, actionId: string) => void
  onOpen: (entryId: string) => void
  totals?: readonly RecordGroupFinance2Total[]
}

export const defaultRecordGroupFinance2Labels: RecordGroupFinance2Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No financial entries yet',
  loading: 'Loading financial entries',
  rowActions: (description) => `Actions for ${description}`,
  status: {
    canceled: enVocabularyLabels.status.canceled,
    overdue: 'Overdue',
    paid: 'Paid',
    pending: 'Upcoming',
  },
  title: 'Financial entries',
}

export function RecordGroupFinance2({
  entries,
  labels: labelsProp,
  onEntryAction,
  onOpen,
  totals,
  ...props
}: Readonly<RecordGroupFinance2Props>) {
  const labels = { ...defaultRecordGroupFinance2Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, entries.length)}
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
      {entries.map((entry) => {
        const color = recordGroupToneColor(recordGroupStatusTones[entry.status])
        const Icon =
          entry.direction === 'income' ? ArrowDownLeftIcon : ArrowUpRightIcon

        return (
          <RecordGroupItem
            interactive
            key={entry.id}
            leading={
              <IconFrame color={color} shape="rounded" size="xs">
                <Icon aria-hidden="true" />
              </IconFrame>
            }
            title={
              <span className="flex min-w-0 items-baseline gap-2">
                <RecordGroupOpenTitle onClick={() => onOpen(entry.id)}>
                  {entry.description}
                </RecordGroupOpenTitle>
                <time
                  className={cn(recordGroupMetaClassName, 'shrink-0')}
                  dateTime={entry.dueAt}
                  title={entry.dueTitle}
                >
                  {entry.dueLabel}
                </time>
              </span>
            }
          >
            <span className="shrink-0 tabular-nums">{entry.amount}</span>
            <RecordStatusBadge color={color}>
              {labels.status[entry.status]}
            </RecordStatusBadge>
            <RecordGroupRowMenu
              actions={entry.actions ?? []}
              label={labels.rowActions(entry.description)}
              onAction={(actionId) => onEntryAction?.(entry.id, actionId)}
            />
          </RecordGroupItem>
        )
      })}
    </RecordGroup>
  )
}
