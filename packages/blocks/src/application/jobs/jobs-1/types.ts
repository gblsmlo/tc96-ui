import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
export type Jobs1WorkMode = 'hybrid' | 'onsite' | 'remote'

export interface Jobs1Salary {
  currency?: string
  max: number
  min: number
}

export interface Jobs1Job {
  company: string
  id: string
  location: string
  salary?: Jobs1Salary
  title: string
  workMode: Jobs1WorkMode
}

/** Texts of `Jobs1`; every key has an English default. */
export interface Jobs1Labels extends WidgetLoadLabels {
  apply: string
  applyTo: (title: string, company: string) => string
  emptyDescription: string
  emptyTitle: string
  save: (title: string) => string
  salary: (min: string, max: string) => string
  title: string
  unsave: (title: string) => string
  workModes: Record<Jobs1WorkMode, string>
}

/** Props of `Jobs1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface Jobs1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Currency of the salary range when a job sets none. Defaults to `BRL`. */
  currency?: string
  /** Jobs in display order; an empty list renders the empty state. */
  jobs: readonly Jobs1Job[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Jobs1Labels>
  /** Locale used to format salaries. Defaults to `en-US`. */
  locale?: string
  /** Called with the job id by the Apply button; without it no button is rendered. */
  onApply?: (jobId: string) => void
  /** Called with the job id and the next saved value by the save toggle; without it the toggle is not rendered. */
  onSaveChange?: (jobId: string, saved: boolean) => void
  /** Ids of the saved jobs; the block is controlled and never stores this. */
  saved?: readonly string[]
}
