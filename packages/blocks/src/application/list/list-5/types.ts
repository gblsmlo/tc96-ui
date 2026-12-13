import type { Icon } from '@phosphor-icons/react'
import type { ListLoadLabels, ListLoadProps } from '../shared/types'

export interface List5Module {
  description: string
  icon: Icon
  id: string
  name: string
}

export interface List5Labels extends ListLoadLabels {
  add: (name: string) => string
  browseMore: string
  title: string
}

export interface List5Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Overrides any of the block texts. */
  labels?: Partial<List5Labels>
  /** Modules in display order, each with its own icon. */
  modules: readonly List5Module[]
  /** Called with the module id; without it the add buttons are not rendered. */
  onAdd?: (id: string) => void
  /** Called by the browse-more button; without it the button is not rendered. */
  onBrowseMore?: () => void
}
