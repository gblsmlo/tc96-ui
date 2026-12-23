import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

/** A help link listed under the actions. */
export interface EmptyState1Guide {
  href: string
  id: string
  title: string
}

/** Texts of `EmptyState1`; every key has an English default. */
export interface EmptyState1Labels {
  create: string
  description: string
  guides: string
  import: string
  title: string
}

/** Props of `EmptyState1`. */
export interface EmptyState1Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Help links under the actions; an empty list renders no navigation. */
  guides?: EmptyState1Guide[]
  /** Replaces the decorative upload icon of the stacked media. */
  icon?: ReactNode
  /** Overrides any of the block texts. */
  labels?: Partial<EmptyState1Labels>
  /** Called by the secondary action; without it the action is not rendered. */
  onCreate?: () => void
  /** Called by the primary action; without it the action is not rendered. */
  onImport?: () => void
  /** Builds the element of each guide, so the app's router link replaces the anchor. */
  renderLink?: RenderLink
}
