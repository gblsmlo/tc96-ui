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
  hint?: string
  icon?: Icon
  id: string
  label: string
  tone: RecordGroupTone
  value: string
}

export type RecordGroupIndicators1Labels = RecordGroupBlockLabels

export interface RecordGroupIndicators1Props extends RecordGroupBlockProps {
  indicators: readonly RecordGroupIndicators1Indicator[]
  labels?: Partial<RecordGroupIndicators1Labels>
}

export const defaultRecordGroupIndicators1Labels: RecordGroupIndicators1Labels =
  {
    ...defaultRecordGroupBlockLabels,
    empty: 'No signals yet',
    loading: 'Loading signals',
    title: 'Signals',
  }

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
