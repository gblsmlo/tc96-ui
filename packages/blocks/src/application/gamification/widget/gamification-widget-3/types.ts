import type { ComponentProps, ReactNode } from 'react'
import type { MetricPillTone } from '@tc96/patterns/widgets/shared/metric-pill'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** A figure shown as a pill in `GamificationWidget3`. */
export interface ProgressFooterMetric {
  /** Icon shown before the value. */
  icon: ReactNode
  /** Stable key of the metric. */
  id: string
  /** Color of the pill. */
  tone?: MetricPillTone
  /** Figure shown in the pill. */
  value: ReactNode
}

/** Score shown in the ring of `GamificationWidget3`. */
export interface ProgressFooterScore {
  /** Text drawn beside the ring. */
  display: ReactNode
  /** Value that fills the ring. */
  max: number
  /** Text read by screen readers after the score. */
  srLabel: string
  /** Current score; `null` draws an empty ring with no screen reader label. */
  value: number | null
}

/** Texts of `GamificationWidget3`; every key has an English default. */
export interface GamificationWidget3Labels extends WidgetLoadLabels {}

/** Props of `GamificationWidget3`. */
export interface GamificationWidget3Props
  extends Omit<ComponentProps<'div'>, 'children'>, WidgetLoadProps {
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget3Labels>
  /** Pills shown beside the ring. */
  metrics: readonly ProgressFooterMetric[]
  /** Score drawn in the ring. The skeleton shows until it arrives. */
  score?: ProgressFooterScore
}
