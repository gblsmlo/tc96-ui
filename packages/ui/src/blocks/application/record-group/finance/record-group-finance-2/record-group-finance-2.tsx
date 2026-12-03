import {
  directionAppearance,
  enVocabularyLabels,
} from '@tc96/ui/lib/vocabulary'

;('use client')

import { IconFrame } from '@tc96/ui/icon-frame'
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

export type RecordGroupFinance2Direction = 'expense' | 'income'

export type RecordGroupFinance2Status =
  | 'canceled'
  | 'overdue'
  | 'paid'
  | 'pending'

export interface RecordGroupFinance2Entry {
  /** Actions of the row menu; the menu is omitted when empty. */
  actions?: readonly RecordGroupRowAction[]
  /** Prepared money text. */
  amount: string
  /** Title of the entry, shown as the button that opens it. */
  description: string
  /** Income or expense; picks the arrow icon. */
  direction: RecordGroupFinance2Direction
  /** ISO due date, used as the `dateTime` of the time element. */
  dueAt: string
  /** Prepared text of the due date. */
  dueLabel: string
  /** Prepared absolute date shown as the `title` of the due date. */
  dueTitle?: string
  /** Stable id of the entry. */
  id: string
  /** Status of the entry; sets the badge label and the tone color. */
  status: RecordGroupFinance2Status
}

export interface RecordGroupFinance2Total {
  /** Stable id of the total. */
  id: string
  /** Label of the footer row. */
  label: string
  /** Colors the value; no tone keeps the ink color. */
  tone?: RecordGroupTone
  /** Prepared money text. */
  value: string
}

export interface RecordGroupFinance2Labels extends RecordGroupBlockLabels {
  rowActions: (description: string) => string
  status: Record<RecordGroupFinance2Status, string>
}

export interface RecordGroupFinance2Props extends RecordGroupBlockProps {
  /** Entries to list, already filtered and sorted. */
  entries: readonly RecordGroupFinance2Entry[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupFinance2Labels>
  /** Called with the entry id and the id of the chosen row action. */
  onEntryAction?: (entryId: string, actionId: string) => void
  /** Called with the entry id when its title is pressed. */
  onOpen: (entryId: string) => void
  /** Rows shown in the group footer. */
  totals?: readonly RecordGroupFinance2Total[]
}

export const defaultRecordGroupFinance2Labels: RecordGroupFinance2Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No financial entries yet',
  loading: 'Loading financial entries',
  rowActions: (description) => `Actions for ${description}`,
  status: {
    canceled: enVocabularyLabels.status.canceled,
    overdue: enVocabularyLabels.state.overdue,
    paid: enVocabularyLabels.state.paid,
    pending: 'Upcoming',
  },
  title: 'Financial entries',
}

/** The financial entries of a record in a `RecordGroup`: one `RecordGroupItem` per installment, expense or charge, with a direction `IconFrame`, an open button, the due date, the amount, a `RecordStatusBadge` and the row menu. Optional totals render as `RecordGroupRow` rows in the footer. It filters and sorts nothing. */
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
      {entries.map((entry) => {
        const color = recordGroupToneColor(recordGroupStatusTones[entry.status])
        const Icon =
          directionAppearance[entry.direction === 'income' ? 'in' : 'out'].icon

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
            <span className={recordGroupAmountColumnsClassName}>
              <span
                className={recordGroupAmountClassName}
                data-slot="record-group-finance-amount"
              >
                {entry.amount}
              </span>
              <span className={recordGroupBadgeCellClassName}>
                <RecordStatusBadge color={color}>
                  {labels.status[entry.status]}
                </RecordStatusBadge>
              </span>
              <span className={recordGroupMenuCellClassName}>
                <RecordGroupRowMenu
                  actions={entry.actions ?? []}
                  label={labels.rowActions(entry.description)}
                  onAction={(actionId) => onEntryAction?.(entry.id, actionId)}
                />
              </span>
            </span>
          </RecordGroupItem>
        )
      })}
    </RecordGroup>
  )
}
