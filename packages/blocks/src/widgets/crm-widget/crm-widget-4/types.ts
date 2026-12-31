import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '../../shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** One stage of the sales funnel. */
export interface PipelineStage {
  /** Bar color. Defaults to a chart color picked by position. */
  color?: string
  /** Number of deals in the stage. */
  count: number
  /** Stable key of the stage. */
  id: string
  /** Stage name. */
  label: ReactNode
  /** Total amount in the stage; negatives count as zero in the bars. */
  value: number
}

/** Texts of `CrmWidget4`; every key has an English default. */
export interface CrmWidget4Labels extends WidgetLoadLabels {
  /** Formats the deal count of a stage. */
  count: (count: number) => ReactNode
  /** Text shown when there are no stages. */
  empty: ReactNode
  /** Accessible name of the list. Defaults to the title when it is a string, else `Stages`. */
  list: string
  /** Caption under the total. */
  total: ReactNode
}

/** Props of `CrmWidget4`. */
export interface CrmWidget4Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Collapse settings of the stage list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Stages in funnel order. */
  stages: readonly PipelineStage[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Amount of the whole funnel, worked out by the app. */
  total: number
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget4Labels>
}
