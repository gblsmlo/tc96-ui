import type { ComponentProps, ReactNode } from 'react'
import type { WidgetStat } from '@tc96/patterns/widgets/shared/stat-list'
import type { WidgetTone } from '@tc96/patterns'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `FinanceWidget5`; every key has an English default. */
export interface FinanceWidget5Labels extends WidgetLoadLabels {
  /** Caption under the high end of the scale. */
  high: ReactNode
  /** Caption under the low end of the scale. */
  low: ReactNode
  /** Accessible name of the meter. Defaults to the title when it is a string, else `Score`. */
  meter?: string
}

/** Props of `FinanceWidget5`. */
export interface FinanceWidget5Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Action in the header, such as a COSS `Button`. */
  action?: ReactNode
  /** Upper bound of the scale. Defaults to 100. */
  max?: number
  /** Lower bound of the scale. Defaults to 0. */
  min?: number
  /** Current score, drawn on the scale. The skeleton shows until it arrives. */
  score?: number
  /** Figures shown above the meter. */
  stats?: readonly WidgetStat[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * Color of the filled part. The block does not judge the score: which range
   * is good or bad is the caller's rule. Defaults to `success`.
   */
  tone?: WidgetTone
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget5Labels>
}
