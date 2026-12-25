import type { ReactNode } from 'react'

/** A starting template listed under the actions. */
export interface ProjectStart1Template {
  description?: string
  icon?: ReactNode
  id: string
  title: string
}

/** Texts of `ProjectStart1`; every key has an English default. */
export interface ProjectStart1Labels {
  create: string
  description: string
  import: string
  templates: string
  title: string
}

/** Props of `ProjectStart1`. */
export interface ProjectStart1Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Replaces the decorative rocket icon inside the icon frame. */
  icon?: ReactNode
  /** Overrides any of the block texts. */
  labels?: Partial<ProjectStart1Labels>
  /** Called by the primary action; without it the action is not rendered. */
  onCreate?: () => void
  /** Called by the secondary action; without it the action is not rendered. */
  onImport?: () => void
  /** Called with the template id when a template row is chosen. */
  onTemplate?: (id: string) => void
  /** Templates listed as rows; an empty list renders no list. */
  templates?: ProjectStart1Template[]
}
