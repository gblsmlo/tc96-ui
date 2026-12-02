'use client'

import type { Icon } from '@phosphor-icons/react'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordStatusBadge } from '@tc96/ui/patterns/records/group/composition/record-status-badge/record-status-badge'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import { type RecordGroupTone, recordGroupToneColor } from '../../shared/tone'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupIndicators1Indicator {
  /** Muted text shown after the badge. */
  hint?: string
  /** Phosphor icon shown as the leading of the row. */
  icon?: Icon
  /** Stable id of the indicator. */
  id: string
  /** Label of the row. */
  label: string
  /** Color of the badge; neutral gives the plain secondary badge. */
  tone: RecordGroupTone
  /** Text of the badge. */
  value: string
}

export type RecordGroupIndicators1Labels = RecordGroupBlockLabels

export interface RecordGroupIndicators1Props extends RecordGroupBlockProps {
  /** Indicators to list. */
  indicators: readonly RecordGroupIndicators1Indicator[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupIndicators1Labels>
}

export const defaultRecordGroupIndicators1Labels: RecordGroupIndicators1Labels =
  {
    ...defaultRecordGroupBlockLabels,
    empty: 'No signals yet',
    loading: 'Loading signals',
    title: 'Signals',
  }

/** The status signals of a record, such as risk, SLA or priority, in a `RecordGroup` with no count: each `RecordGroupRow` has an icon leading and a `RecordStatusBadge` colored by tone, followed by a muted hint. While it loads the labels stay and the values become skeletons. */
export function RecordGroupIndicators1({
  indicators,
  labels: labelsProp,
  ...props
}: Readonly<RecordGroupIndicators1Props>) {
  const labels = { ...defaultRecordGroupIndicators1Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, indicators.length, { count: false })}
    >
      {indicators.map(
        ({ hint, icon: IndicatorIcon, id, label, tone, value }) => (
          <RecordGroupRow
            key={id}
            label={label}
            leading={
              IndicatorIcon ? <IndicatorIcon aria-hidden="true" /> : undefined
            }
          >
            <span className="flex min-w-0 items-center gap-2">
              <RecordStatusBadge color={recordGroupToneColor(tone)}>
                {value}
              </RecordStatusBadge>
              {hint ? (
                <span className="truncate text-muted-foreground">{hint}</span>
              ) : null}
            </span>
          </RecordGroupRow>
        ),
      )}
    </RecordGroup>
  )
}
