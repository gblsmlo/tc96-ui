import type { ListLoadLabels, ListLoadProps } from '../shared/types'
export interface List4Integration {
  connected?: boolean
  description: string
  id: string
  name: string
}

export interface List4Labels extends ListLoadLabels {
  connect: string
  connectTo: (name: string) => string
  connected: string
  emptyDescription: string
  emptyTitle: string
  title: string
}

export interface List4Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Integrations in display order; a connected one shows a badge instead of the action. An empty list renders the empty state. */
  integrations: readonly List4Integration[]
  /** Overrides any of the block texts. */
  labels?: Partial<List4Labels>
  /** Called with the integration id; without it no connect action is rendered. */
  onConnect?: (id: string) => void
}
