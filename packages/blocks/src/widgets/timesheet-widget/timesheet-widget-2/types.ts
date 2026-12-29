import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type {
  TimesheetProject,
  TimesheetWeekLabels,
  TimesheetWeekProps,
} from '../shared/types'

/** One row: what was done in the week, for a project. */
export interface TimesheetWidget2Activity {
  id: string
  label: string
  /** Minutes by day, with the day as `YYYY-MM-DD`. */
  minutes: Readonly<Record<string, number>>
  projectId: string
}

/** An activity that can be added as a row. */
export interface TimesheetWidget2Option {
  id: string
  label: string
}

/** A new duration in one cell. */
export interface TimesheetWidget2Change {
  activityId: string
  /** Day of the cell, as `YYYY-MM-DD`. */
  day: string
  /** `0` when the cell was cleared. */
  minutes: number
}

/** Texts of `TimesheetWidget2`; every key has an English default. */
export interface TimesheetWidget2Labels
  extends WidgetLoadLabels, TimesheetWeekLabels {
  /** Heading of the first column. */
  activity: string
  /** Button of the menu that adds rows. */
  addActivity: string
  /** Accessible name of a cell; `{activity}` and `{day}` are its row and column. */
  cell: string
  /** Heading of the last row. */
  dayTotal: string
  /** Shown when the week has no activity. */
  emptyWeek: ReactNode
  /** Entry of the menu that fills the empty days from the week before. */
  fill: string
  /** Button that opens a sent week again. */
  reopen: string
  /** Button that sends the week. */
  submit: string
  /** Shown in place of the button once the week is sent. */
  submitted: string
  /** Heading of the last column. */
  total: string
}

/** Props of `TimesheetWidget2`. */
export interface TimesheetWidget2Props
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    TimesheetWeekProps,
    WidgetLoadProps {
  /** The rows of the week on screen, in display order. */
  activities: readonly TimesheetWidget2Activity[]
  /** Activities that are not a row yet. */
  activityOptions?: readonly TimesheetWidget2Option[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<TimesheetWidget2Labels>
  /** BCP 47 locale of the dates. Defaults to `en-US`. */
  locale?: string
  /** Called with the option to add as a row; without it the menu lists no activity. */
  onActivityAdd?: (activityId: string) => void
  /** Called to fill the empty days from the week before; without it the menu has no such entry. */
  onFill?: () => void
  /** Called with each cell that changes. */
  onMinutesChange: (change: TimesheetWidget2Change) => void
  /** Called by the button that opens a sent week again; without it there is no button. */
  onWeekReopen?: () => void
  /** Called by the button that sends the week; without it there is no button. */
  onWeekSubmit?: () => void
  /** Projects of the activities. */
  projects: readonly TimesheetProject[]
  /** Card heading; also names the card region. */
  title: ReactNode
}
