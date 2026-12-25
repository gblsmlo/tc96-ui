import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

export type KpiWidget1MetricKind = 'currency' | 'number' | 'percent'

export interface KpiWidget1Metric {
  change?: number
  description?: string
  icon?: ReactNode
  id: string
  kind?: KpiWidget1MetricKind
  name: string
  value: number
}

export interface KpiWidget1Labels extends WidgetLoadLabels {
  emptyDescription: string
  emptyTitle: string
  title: string
  trend: { down: string; flat: string; up: string }
}

export interface KpiWidget1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Overrides any of the block texts. */
  labels?: Partial<KpiWidget1Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `en-US`. */
  locale?: string
  /** Metrics in display order; an empty list renders the empty state. Each carries a value, an optional `kind` and an optional `change` that adds a trend badge. */
  metrics: KpiWidget1Metric[]
}
