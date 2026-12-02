'use client'

import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import { type RecordGroupTone, recordGroupToneColor } from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupFinance3Row {
  /** Muted text shown before the value. */
  hint?: string
  /** Stable id of the row. */
  id: string
  /** Label of the row. */
  label: string
  /** Colors the value; no tone keeps the ink color. */
  tone?: RecordGroupTone
  /** Prepared money text. */
  value: string
}

export type RecordGroupFinance3Labels = RecordGroupBlockLabels

export interface RecordGroupFinance3Props extends RecordGroupBlockProps {
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupFinance3Labels>
  /** Rows to list. */
  rows: readonly RecordGroupFinance3Row[]
}

export const defaultRecordGroupFinance3Labels: RecordGroupFinance3Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No amounts yet',
  loading: 'Loading amounts',
  title: 'Fees',
}

/** A summary of fees and amounts in a `RecordGroup` with no count: each `RecordGroupRow` is a label and a prepared money text in tabular numbers, colored by tone. While it loads the labels stay and the values become skeletons. */
export function RecordGroupFinance3({
  labels: labelsProp,
  rows,
  ...props
}: Readonly<RecordGroupFinance3Props>) {
  const labels = { ...defaultRecordGroupFinance3Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, rows.length, { count: false })}
    >
      {rows.map(({ hint, id, label, tone, value }) => (
        <RecordGroupRow align="between" key={id} label={label}>
          <span className="flex min-w-0 items-baseline justify-end gap-2">
            {hint ? (
              <span className="truncate text-muted-foreground">{hint}</span>
            ) : null}
            <span
              className="truncate tabular-nums"
              style={{ color: recordGroupToneColor(tone) }}
            >
              {value}
            </span>
          </span>
        </RecordGroupRow>
      ))}
    </RecordGroup>
  )
}
