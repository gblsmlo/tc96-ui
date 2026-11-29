'use client'

import type { Icon } from '@phosphor-icons/react'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupMetric } from '@tc96/ui/patterns/records/group/composition/record-group-metric/record-group-metric'
import { RecordGroupMetrics } from '@tc96/ui/patterns/records/group/composition/record-group-metrics/record-group-metrics'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupMetrics1Metric {
  icon?: Icon
  id: string
  label: string
  progress?: { max: number; value: number }
  target?: string
  value: number | string
}

export type RecordGroupMetrics1Labels = RecordGroupBlockLabels

export interface RecordGroupMetrics1Props extends RecordGroupBlockProps {
  labels?: Partial<RecordGroupMetrics1Labels>
  metrics: readonly RecordGroupMetrics1Metric[]
}

export const defaultRecordGroupMetrics1Labels: RecordGroupMetrics1Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No indicators yet',
  loading: 'Loading indicators',
  title: 'Indicators',
}

export function RecordGroupMetrics1({
  labels: labelsProp,
  metrics,
  ...props
}: Readonly<RecordGroupMetrics1Props>) {
  const labels = { ...defaultRecordGroupMetrics1Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, metrics.length, { count: false })}
    >
      {metrics.length > 0 ? (
        <RecordGroupMetrics columns={2}>
          {metrics.map(
            ({ icon: MetricIcon, id, label, progress, target, value }) => (
              <RecordGroupMetric
                icon={
                  MetricIcon ? <MetricIcon aria-hidden="true" /> : undefined
                }
                key={id}
                label={label}
                progress={progress ? progress.value / progress.max : undefined}
                target={target}
                value={value}
              />
            ),
          )}
        </RecordGroupMetrics>
      ) : null}
    </RecordGroup>
  )
}
