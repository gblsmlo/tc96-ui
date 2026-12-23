import type { CardLoadLabels, CardLoadProps } from '../shared/types'
export type Card6WorkMode = 'hybrid' | 'onsite' | 'remote'

export interface Card6Salary {
  currency?: string
  max: number
  min: number
}

export interface Card6Job {
  company: string
  id: string
  location: string
  salary?: Card6Salary
  title: string
  workMode: Card6WorkMode
}

/** Texts of `Card6`; every key has an English default. */
export interface Card6Labels extends CardLoadLabels {
  apply: string
  applyTo: (title: string, company: string) => string
  emptyDescription: string
  emptyTitle: string
  save: (title: string) => string
  salary: (min: string, max: string) => string
  title: string
  unsave: (title: string) => string
  workModes: Record<Card6WorkMode, string>
}

/** Props of `Card6`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card6Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Currency of the salary range when a job sets none. Defaults to `BRL`. */
  currency?: string
  /** Jobs in display order; an empty list renders the empty state. */
  jobs: readonly Card6Job[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card6Labels>
  /** Locale used to format salaries. Defaults to `en-US`. */
  locale?: string
  /** Called with the job id by the Apply button; without it no button is rendered. */
  onApply?: (jobId: string) => void
  /** Called with the job id and the next saved value by the save toggle; without it the toggle is not rendered. */
  onSaveChange?: (jobId: string, saved: boolean) => void
  /** Ids of the saved jobs; the block is controlled and never stores this. */
  saved?: readonly string[]
}
