import type { ReactElement } from 'react'
import { RecordGroupMetric } from '../composition/record-group-metric/record-group-metric'
import { RecordGroupMetrics } from '../composition/record-group-metrics/record-group-metrics'
import type { RecordGroupViewProps } from '../core'
import type {
  RecordGroupMetricsDefinition,
  RecordGroupMetricValue,
} from '../lib/record-group-schema'
import { resolveRecordGroupIcon } from '../lib/view'

export function RecordGroupViewMetrics({
  icons,
  schema,
  value,
}: Readonly<{
  icons: RecordGroupViewProps['icons']
  schema: RecordGroupMetricsDefinition
  value: Readonly<Record<string, RecordGroupMetricValue | undefined>>
}>): ReactElement {
  return (
    <RecordGroupMetrics>
      {schema.metrics.map((metric) => {
        const entry = value[metric.id]
        return entry ? (
          <RecordGroupMetric
            icon={resolveRecordGroupIcon(metric.icon, icons)}
            key={metric.id}
            label={metric.label}
            progress={entry.progress}
            target={entry.target}
            value={entry.value}
          />
        ) : null
      })}
    </RecordGroupMetrics>
  )
}
