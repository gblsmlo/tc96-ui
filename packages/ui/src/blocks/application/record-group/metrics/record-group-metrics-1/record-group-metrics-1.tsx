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
  /** Phosphor icon of the tile. */
  icon?: Icon
  /** Stable id of the metric. */
  id: string
  /** Label of the tile. */
  label: string
  /** Value and maximum of the meter; the tile shows no meter when omitted. */
  progress?: { max: number; value: number }
  /** Prepared target text. */
  target?: string
  /** Prepared value of the tile. */
  value: number | string
}

export type RecordGroupMetrics1Labels = RecordGroupBlockLabels

export interface RecordGroupMetrics1Props extends RecordGroupBlockProps {
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupMetrics1Labels>
  /** Metrics to show as tiles. */
  metrics: readonly RecordGroupMetrics1Metric[]
}

export const defaultRecordGroupMetrics1Labels: RecordGroupMetrics1Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No indicators yet',
  loading: 'Loading indicators',
  title: 'Indicators',
}

/** The numbers of a record in a `RecordGroup` with no count, as `RecordGroupMetric` tiles in two columns of a `RecordGroupMetrics`. The consumer computes and formats every number. */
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
