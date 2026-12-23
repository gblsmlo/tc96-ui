import type { ReactNode } from 'react'

/** A starting template listed under the actions. */
export interface EmptyState3Template {
  description?: string
  icon?: ReactNode
  id: string
  title: string
}

/** Texts of `EmptyState3`; every key has an English default. */
export interface EmptyState3Labels {
  create: string
  description: string
  import: string
  templates: string
  title: string
}

/** Props of `EmptyState3`. */
export interface EmptyState3Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Replaces the decorative rocket icon inside the icon frame. */
  icon?: ReactNode
  /** Overrides any of the block texts. */
  labels?: Partial<EmptyState3Labels>
  /** Called by the primary action; without it the action is not rendered. */
  onCreate?: () => void
  /** Called by the secondary action; without it the action is not rendered. */
  onImport?: () => void
  /** Called with the template id when a template row is chosen. */
  onTemplate?: (id: string) => void
  /** Templates listed as rows; an empty list renders no list. */
  templates?: EmptyState3Template[]
}
