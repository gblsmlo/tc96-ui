import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '../../shared/expandable-list'
import type { TimesheetTimeLabels } from '../shared/types'

/** The time of one day on the task. */
export interface TimesheetWidget3Day {
  /** The day, as `YYYY-MM-DD`. */
  day: string
  minutes: number
}

/** Texts of `TimesheetWidget3`; every key has an English default. */
export interface TimesheetWidget3Labels
  extends WidgetLoadLabels, TimesheetTimeLabels {
  /** What the total is measured against; `{estimate}` is the duration. */
  ofEstimate: string
  /** Accessible name of the bar of the estimate. */
  progress: string
}

/** Props of `TimesheetWidget3`. */
export interface TimesheetWidget3Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Every day with time on the task, the most recent first; the total is their sum. */
  days: readonly TimesheetWidget3Day[]
  /** Minutes estimated for the task. Without it there is no bar. */
  estimate?: number
  /** Expand behavior of the list of days, which shows 3 at first. */
  expand?: WidgetExpandProps
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<TimesheetWidget3Labels>
  /** BCP 47 locale of the dates. Defaults to `en-US`. */
  locale?: string
  /** Called with the minutes typed for today. */
  onLog: (minutes: number) => void
  /** Called to start the timer. Without it the widget only logs typed durations. */
  onTimerStart?: () => void
  /** Called with the whole minutes the timer ran, at least one. */
  onTimerStop?: (minutes: number) => void
  /** When the timer of this task started; `null` while it is stopped. */
  startedAt?: Date | null
  /** Card heading; also names the card region. */
  title: ReactNode
  /** The current day, as `YYYY-MM-DD`. */
  today: string
}
