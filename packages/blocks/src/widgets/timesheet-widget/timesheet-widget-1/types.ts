import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type {
  TimesheetProject,
  TimesheetTimeLabels,
  TimesheetWeekLabels,
  TimesheetWeekProps,
} from '../shared/types'

/** What was done, and for which project. */
export interface TimesheetWidget1Log {
  /** Empty when the person wrote nothing. */
  description: string
  projectId: string
}

/** Time to add to a day. */
export interface TimesheetWidget1NewEntry extends TimesheetWidget1Log {
  /** Day of the work, as `YYYY-MM-DD`. */
  day: string
  minutes: number
}

/** Time already logged. */
export interface TimesheetWidget1Entry extends TimesheetWidget1NewEntry {
  id: string
}

/** The timer that is running. */
export interface TimesheetWidget1Timer extends TimesheetWidget1Log {
  startedAt: Date
}

/** Texts of `TimesheetWidget1`; every key has an English default. */
export interface TimesheetWidget1Labels
  extends WidgetLoadLabels, TimesheetTimeLabels, TimesheetWeekLabels {
  /** Accessible name of the group of days. */
  days: string
  /** Accessible name and placeholder of the description. */
  description: string
  /** Shown when the day has no hours. */
  emptyDay: ReactNode
  /** Accessible name of the duration of an entry; `{entry}` is its description. */
  entryDuration: string
  /** What the total of the week is measured against; `{target}` is the duration. */
  ofTarget: string
  /** Accessible name of the project select. */
  project: string
  /** Shown after an entry is removed. */
  removed: string
  /** Accessible name of the button that starts the timer on an entry; `{entry}` is its description. */
  resume: string
  /** Button that brings a removed entry back. */
  undo: string
  /** Shown in place of an empty description. */
  untitled: string
}

/** Props of `TimesheetWidget1`. */
export interface TimesheetWidget1Props
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    TimesheetWeekProps,
    WidgetLoadProps {
  /** Minutes expected in a day, which fill its bar. Defaults to 480. */
  dayTarget?: number
  /** The entries of the week on screen. */
  entries: readonly TimesheetWidget1Entry[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<TimesheetWidget1Labels>
  /** BCP 47 locale of the dates. Defaults to `en-US`. */
  locale?: string
  /** Called with the time typed for the selected day, and with an entry brought back by undo. */
  onEntryAdd: (entry: TimesheetWidget1NewEntry) => void
  /** Called with the new duration of an entry. */
  onEntryChange: (id: string, minutes: number) => void
  /** Called when the duration of an entry is cleared. */
  onEntryRemove: (id: string) => void
  /** Called to start the timer. Without it the widget only logs typed durations. */
  onTimerStart?: (log: TimesheetWidget1Log) => void
  /** Called with what the timer measured, for the day `today`. */
  onTimerStop?: (entry: TimesheetWidget1NewEntry) => void
  /** Projects in display order; at least one. */
  projects: readonly TimesheetProject[]
  /** The timer that is running, or `null`. */
  timer?: TimesheetWidget1Timer | null
  /** Card heading; also names the card region. */
  title: ReactNode
  /** The current day, as `YYYY-MM-DD`. */
  today: string
  /** Minutes expected in the week. Without it only the total shows. */
  weekTarget?: number
}
