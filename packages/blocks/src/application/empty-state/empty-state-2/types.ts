import type { ReactNode } from 'react'

/** Texts of `EmptyState2`; every key has an English default, and `title` receives the searched query. */
export interface EmptyState2Labels {
  clear: string
  description: string
  suggestions: string
  title: (query: string) => string
}

/** Props of `EmptyState2`. */
export interface EmptyState2Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Replaces the decorative magnifying glass icon of the stacked media. */
  icon?: ReactNode
  /** Overrides any of the block texts. */
  labels?: Partial<EmptyState2Labels>
  /** Called by the clear-search action; without it the action is not rendered. */
  onClear?: () => void
  /** Called with the chosen suggestion; without it the suggestions are not rendered. */
  onSuggestion?: (suggestion: string) => void
  /** The search that found nothing, shown in the title. */
  query: string
  /** Alternative searches offered as buttons; an empty list renders none. */
  suggestions?: string[]
}
