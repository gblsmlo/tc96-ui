import type { ReactNode } from 'react'
import type {
  CardBadgeData,
  CardLoadLabels,
  CardLoadProps,
} from '../shared/types'

export interface Card2Integration {
  connected?: boolean
  description: string
  icon?: ReactNode
  id: string
  name: string
  tier?: CardBadgeData
}

/** Texts of `Card2`; every key has an English default. */
export interface Card2Labels extends CardLoadLabels {
  connect: string
  connectTo: (name: string) => string
  connected: string
  title: string
}

/** Props of `Card2`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card2Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Integrations in display order; one with `connected` shows a connected mark instead of the button. */
  integrations: Card2Integration[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card2Labels>
  /** Called with the integration id when its connect button is pressed; without it no button is rendered. */
  onConnect?: (id: string) => void
}
