'use client'

import { RecordGroupView } from '@tc96/ui/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupMetricsDefinition,
  RecordGroupViewProps,
} from '@tc96/ui/patterns/record-group/core'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'

export type RecordGroup3Props<
  S extends RecordGroupMetricsDefinition = RecordGroupMetricsDefinition,
> = RecordGroupViewProps<S>

/** A record group built from a `display: 'metrics'` schema made with `defineRecordGroup`, rendered as indicator tiles: one `RecordGroupMetric` per metric of the schema, with its target and progress. The schemas of each category sit in the category's `shared/record-group/metrics/` folder (`<category>-schema-ui.ts`, the files to edit), shared with the record preview blocks. Texts are pt-BR by default; `labels` and `locale` override them. It holds no state: values arrive through `value` and leave through the handlers. */
export function RecordGroup3<S extends RecordGroupMetricsDefinition>({
  labels,
  locale = 'pt-BR',
  ...props
}: Readonly<RecordGroup3Props<S>>) {
  return (
    <RecordGroupView
      {...props}
      labels={{ ...recordGroupLabelsPtBr, ...labels }}
      locale={locale}
    />
  )
}
