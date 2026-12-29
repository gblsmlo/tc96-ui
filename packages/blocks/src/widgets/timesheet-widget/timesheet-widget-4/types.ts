import type { ComponentProps } from 'react'

/** The task the time goes to. */
export interface TimesheetWidget4Task {
  /** Any CSS color, the one of its project. Defaults to `--chart-1`. */
  color?: string
  label: string
}

/** Texts of `TimesheetWidget4`; every key has an English default. */
export interface TimesheetWidget4Labels {
  /** Accessible name of the time. */
  elapsed: string
  /** Shown when the timer could not be loaded. */
  errorTitle: string
  /** Accessible name while it loads. */
  loading: string
  /** Shown when there is no task. */
  noTask: string
  /** Accessible name of the button that pauses the timer; `{task}` is the task. */
  pause: string
  /** Button that loads again. */
  retry: string
  /** Accessible name of the button that starts the timer; `{task}` is the task. */
  start: string
  /** Accessible name of the timer. */
  title: string
}

/** Props of `TimesheetWidget4`. */
export interface TimesheetWidget4Props extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Seconds already measured on `task` before `startedAt`. The time shown is their sum, so it stays on screen while the timer is paused and goes on from there. Defaults to `0`. */
  elapsed?: number
  /** Shows the error state; `pending` wins over it. */
  error?: boolean
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<TimesheetWidget4Labels>
  /** Called by the retry button of the error state; without it there is no button. */
  onRetry?: () => void
  /** Called to start the timer on `task`. */
  onTimerStart: () => void
  /** Called by the pause button with the whole minutes since `startedAt`, at least one. */
  onTimerStop: (minutes: number) => void
  /** Shows the placeholder in place of the timer. */
  pending?: boolean
  /** When the timer started; `null` while it is paused. */
  startedAt: Date | null
  /** The task that is running, or the last one, which the button resumes; `null` when there is none. */
  task: TimesheetWidget4Task | null
}
