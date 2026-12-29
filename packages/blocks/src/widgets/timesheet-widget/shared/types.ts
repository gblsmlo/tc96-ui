/** A project that receives hours. */
export interface TimesheetProject {
  /** Any CSS color. Defaults to the theme palette `--chart-1` to `--chart-5`, by position. */
  color?: string
  id: string
  label: string
}

/** Texts of the control that starts, stops and logs time. */
export interface TimesheetTimeLabels {
  /** Accessible name of the duration field. */
  duration: string
  /** Shown under the field when the duration cannot be read. */
  durationError: string
  /** Accessible name of the running time. */
  elapsed: string
  /** Button that saves the typed duration. */
  log: string
  /** Button that starts the timer. */
  start: string
  /** Button that stops the timer. */
  stop: string
}

/** Texts of the week a person moves through and sends. */
export interface TimesheetWeekLabels {
  /** Accessible name of the button that shows the next week. */
  nextWeek: string
  /** Accessible name of the button that shows the week before. */
  previousWeek: string
  /** Button that opens a sent week again. */
  reopen: string
  /** Button that sends the week. */
  submit: string
  /** Shown in place of the button once the week is sent. */
  submitted: string
}

/** Props of the week a person moves through and sends. */
export interface TimesheetWeekProps {
  /** Called with the first day (`YYYY-MM-DD`) of the week to show. Without it there are no arrows. */
  onWeekChange?: (weekStart: string) => void
  /** Called by the button that opens a sent week again; without it there is no button. */
  onWeekReopen?: () => void
  /** Called by the button that sends the week; without it there is no button. */
  onWeekSubmit?: () => void
  /** Whether the week was sent; it is then read only. */
  submitted?: boolean
  /** First day of the week on screen, as `YYYY-MM-DD`. */
  weekStart: string
}
