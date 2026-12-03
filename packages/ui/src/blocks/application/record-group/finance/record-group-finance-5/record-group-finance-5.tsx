'use client'

import { ScalesIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/record-group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/record-group/composition/record-group-item/record-group-item'
import { RecordGroupRow } from '@tc96/ui/patterns/record-group/composition/record-group-row/record-group-row'
import { RecordStatusBadge } from '@tc96/ui/patterns/record-group/composition/record-status-badge/record-status-badge'
import { cn } from '@tc96/utils'
import { Fragment } from 'react'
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
import { recordGroupStatusTones, recordGroupToneColor } from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
  RecordGroupRowAction,
} from '../../shared/types'

export type RecordGroupFinance5LineKind =
  | 'client_payment'
  | 'reimbursement'
  | 'success_fee'
  | 'sucumbencia'

export interface RecordGroupFinance5Line {
  /** Prepared money text. */
  amount: string
  /** Prepared text of the date of the line. */
  dateLabel: string
  /** Stable id of the line. */
  id: string
  /** Kind of the line; its label comes from `labels.lineKinds`. */
  kind: RecordGroupFinance5LineKind
}

export interface RecordGroupFinance5Alvara {
  /** Actions of the row menu; the menu is omitted when empty. */
  actions?: readonly RecordGroupRowAction[]
  /** Prepared money text of the whole alvará. */
  amount: string
  /** Stable id of the alvará. */
  id: string
  /** Division of the alvará shown below the item. */
  lines: readonly RecordGroupFinance5Line[]
  /** Number of the alvará, or null to show only the unnumbered label. */
  number: string | null
  /** ISO received date, used as the `dateTime` of the time element. */
  receivedAt: string
  /** Prepared text of the received date. */
  receivedLabel: string
  /** Prepared absolute date shown as the `title` of the received date. */
  receivedTitle?: string
  /** Marks the alvará as reversed and carries the reason; an empty reason hides its row. */
  reversal?: { reason: string }
}

export interface RecordGroupFinance5Labels extends RecordGroupBlockLabels {
  lineKinds: Record<RecordGroupFinance5LineKind, string>
  reason: string
  reversed: string
  rowActions: (name: string) => string
  unnumbered: string
}

export interface RecordGroupFinance5Props extends RecordGroupBlockProps {
  /** Alvarás to list, already filtered and sorted. */
  alvaras: readonly RecordGroupFinance5Alvara[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupFinance5Labels>
  /** Called with the alvará id and the id of the chosen row action. */
  onAlvaraAction?: (alvaraId: string, actionId: string) => void
  /** Called with the alvará id when its title is pressed. */
  onOpen: (alvaraId: string) => void
}

export const defaultRecordGroupFinance5Labels: RecordGroupFinance5Labels = {
  ...defaultRecordGroupBlockLabels,
  add: 'Register alvará',
  empty: 'No alvarás registered',
  lineKinds: {
    client_payment: 'Client remainder',
    reimbursement: 'Expense reimbursement',
    success_fee: 'Success fee',
    sucumbencia: 'Sucumbencia',
  },
  loading: 'Loading alvarás',
  reason: 'Reason',
  reversed: 'Reversed',
  rowActions: (name) => `Actions for ${name}`,
  title: 'Alvarás',
  unnumbered: 'Alvará',
}

/** The alvarás of a lawsuit in a `RecordGroup`: one `RecordGroupItem` per alvará, with an `IconFrame`, an open button, the received date, the amount, a neutral `RecordStatusBadge` when reversed and the row menu. The division of each alvará sits below it as `RecordGroupRow` rows, plus the reversal reason. It filters and sorts nothing. */
export function RecordGroupFinance5({
  alvaras,
  labels: labelsProp,
  onAlvaraAction,
  onOpen,
  ...props
}: Readonly<RecordGroupFinance5Props>) {
  const labels = { ...defaultRecordGroupFinance5Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, alvaras.length)}>
      {alvaras.map((alvara) => {
        const color = alvara.reversal
          ? undefined
          : recordGroupToneColor(recordGroupStatusTones.paid)
        const name = alvara.number
          ? `${labels.unnumbered} ${alvara.number}`
          : labels.unnumbered

        return (
          <Fragment key={alvara.id}>
            <RecordGroupItem
              interactive
              leading={
                <IconFrame color={color} shape="rounded" size="xs">
                  <ScalesIcon aria-hidden="true" />
                </IconFrame>
              }
              title={
                <span className="flex min-w-0 items-baseline gap-2">
                  <RecordGroupOpenTitle onClick={() => onOpen(alvara.id)}>
                    {name}
                  </RecordGroupOpenTitle>
                  <time
                    className={cn(recordGroupMetaClassName, 'shrink-0')}
                    dateTime={alvara.receivedAt}
                    title={alvara.receivedTitle}
                  >
                    {alvara.receivedLabel}
                  </time>
                </span>
              }
            >
              <span className={recordGroupAmountColumnsClassName}>
                <span
                  className={recordGroupAmountClassName}
                  data-slot="record-group-finance-amount"
                >
                  {alvara.amount}
                </span>
                <span className={recordGroupBadgeCellClassName}>
                  {alvara.reversal ? (
                    <RecordStatusBadge>{labels.reversed}</RecordStatusBadge>
                  ) : null}
                </span>
                <span className={recordGroupMenuCellClassName}>
                  <RecordGroupRowMenu
                    actions={alvara.actions ?? []}
                    label={labels.rowActions(name)}
                    onAction={(actionId) =>
                      onAlvaraAction?.(alvara.id, actionId)
                    }
                  />
                </span>
              </span>
            </RecordGroupItem>
            {alvara.lines.map((line) => (
              <RecordGroupRow
                align="between"
                key={line.id}
                label={labels.lineKinds[line.kind]}
              >
                <span className="flex min-w-0 items-baseline justify-end gap-2">
                  <span className={recordGroupMetaClassName}>
                    {line.dateLabel}
                  </span>
                  <span className={recordGroupAmountColumnsClassName}>
                    <span
                      className={recordGroupAmountClassName}
                      data-slot="record-group-finance-amount"
                    >
                      {line.amount}
                    </span>
                    <span className={recordGroupBadgeCellClassName} />
                    <span className={recordGroupMenuCellClassName} />
                  </span>
                </span>
              </RecordGroupRow>
            ))}
            {alvara.reversal?.reason.trim() ? (
              <RecordGroupRow align="between" label={labels.reason}>
                <span className="truncate text-muted-foreground">
                  {alvara.reversal.reason}
                </span>
              </RecordGroupRow>
            ) : null}
          </Fragment>
        )
      })}
    </RecordGroup>
  )
}
