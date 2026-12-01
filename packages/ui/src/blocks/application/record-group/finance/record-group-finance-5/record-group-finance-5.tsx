'use client'

import { ScalesIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupItem } from '@tc96/ui/patterns/records/group/composition/record-group-item/record-group-item'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordStatusBadge } from '@tc96/ui/patterns/records/group/composition/record-status-badge/record-status-badge'
import { cn } from '@tc96/utils'
import { Fragment } from 'react'
import { recordGroupMetaClassName } from '../../shared/classes'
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
  amount: string
  dateLabel: string
  id: string
  kind: RecordGroupFinance5LineKind
}

export interface RecordGroupFinance5Alvara {
  actions?: readonly RecordGroupRowAction[]
  amount: string
  id: string
  lines: readonly RecordGroupFinance5Line[]
  number: string | null
  receivedAt: string
  receivedLabel: string
  receivedTitle?: string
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
  alvaras: readonly RecordGroupFinance5Alvara[]
  labels?: Partial<RecordGroupFinance5Labels>
  onAlvaraAction?: (alvaraId: string, actionId: string) => void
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
              <span className="shrink-0 tabular-nums">{alvara.amount}</span>
              {alvara.reversal ? (
                <RecordStatusBadge>{labels.reversed}</RecordStatusBadge>
              ) : null}
              <RecordGroupRowMenu
                actions={alvara.actions ?? []}
                label={labels.rowActions(name)}
                onAction={(actionId) => onAlvaraAction?.(alvara.id, actionId)}
              />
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
                  <span className="shrink-0 tabular-nums">{line.amount}</span>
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
