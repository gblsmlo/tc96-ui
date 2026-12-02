import type { ElementType } from 'react'

/** One tab and the empty state its panel shows. */
export interface EmptyState6Tab {
  actionLabel: string
  description: string
  icon: ElementType
  id: string
  label: string
  title: string
}

/** Texts of `EmptyState6`. */
export interface EmptyState6Labels {
  tabs: string
}

/** Props of `EmptyState6`. */
export interface EmptyState6Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Overrides the accessible name of the tab list. */
  labels?: Partial<EmptyState6Labels>
  /** Called with the tab id when the panel action is pressed. */
  onSetup: (tabId: string) => void
  /** Called with the id of the tab the user picked; the app owns the selection. */
  onTabChange: (tab: string) => void
  /** Id of the selected tab. */
  tab: string
  /** Tabs in display order, each with its own empty state. */
  tabs: readonly EmptyState6Tab[]
}
