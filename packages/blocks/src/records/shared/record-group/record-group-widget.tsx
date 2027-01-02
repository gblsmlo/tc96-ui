import { PlusIcon } from '@phosphor-icons/react'
import { RecordGroupAction } from '@tc96/patterns/records/record-group/composition/record-group-action/record-group-action'
import { RecordGroupMetric } from '@tc96/patterns/records/record-group/composition/record-group-metric/record-group-metric'
import { RecordGroupMetrics } from '@tc96/patterns/records/record-group/composition/record-group-metrics/record-group-metrics'
import type {
  RecordGroupMetricsDefinition,
  RecordGroupMetricValue,
  RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Skeleton } from '@tc96/primitives/skeleton'

/** A group of numbers on the surface of a widget, always open: one tile with a framed icon per number and two tiles per row. A number with no value has no tile. */
export function RecordGroupWidget<S extends RecordGroupMetricsDefinition>({
  icons = {},
  labels,
  loading = false,
  onAdd,
  schema,
  value,
}: Readonly<RecordGroupViewProps<S>>) {
  const texts = { ...labels, ...schema.labels }
  const values = (value ?? {}) as Readonly<
    Record<string, RecordGroupMetricValue | undefined>
  >
  const shown = schema.metrics.flatMap((metric) => {
    const entry = values[metric.id]
    return entry ? [{ ...metric, ...entry }] : []
  })

  return (
    <Widget
      action={
        onAdd && texts.add ? (
          <RecordGroupAction
            icon={PlusIcon}
            label={texts.add}
            onClick={() => onAdd()}
          />
        ) : undefined
      }
      density="compact"
      empty={shown.length === 0 ? texts.empty : undefined}
      labels={{ loading: texts.loading }}
      pending={loading}
      skeleton={
        <RecordGroupMetrics>
          {schema.metrics.map(({ id }) => (
            <Skeleton className="h-20 w-full rounded-xl" key={id} />
          ))}
        </RecordGroupMetrics>
      }
      title={schema.title}
    >
      <RecordGroupMetrics>
        {shown.map(({ icon, id, label, progress, target, value: number }) => (
          <RecordGroupMetric
            icon={icon ? icons[icon] : undefined}
            iconVariant="frame"
            key={id}
            label={label}
            progress={progress}
            target={target}
            value={number}
          />
        ))}
      </RecordGroupMetrics>
    </Widget>
  )
}
