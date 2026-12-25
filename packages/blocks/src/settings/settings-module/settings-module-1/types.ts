import type { Icon } from '@phosphor-icons/react'
import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

export interface SettingsModule1Module {
  description: string
  icon: Icon
  id: string
  name: string
}

export interface SettingsModule1Labels extends SettingsLoadLabels {
  add: (name: string) => string
  browseMore: string
  emptyDescription: string
  emptyTitle: string
  title: string
}

export interface SettingsModule1Props extends SettingsLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Overrides any of the block texts. */
  labels?: Partial<SettingsModule1Labels>
  /** Modules in display order, each with its own icon. An empty list renders the empty state. */
  modules: readonly SettingsModule1Module[]
  /** Called with the module id; without it the add buttons are not rendered. */
  onAdd?: (id: string) => void
  /** Called by the browse-more button; without it the button is not rendered. */
  onBrowseMore?: () => void
}
