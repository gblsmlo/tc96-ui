import type { ReactNode } from 'react'
import type {
  CardBadgeData,
  CardLoadLabels,
  CardLoadProps,
} from '../shared/types'

export interface Card7Contact {
  avatarUrl?: string
  email: string
  name: string
  status?: CardBadgeData
}

export interface Card7Stat {
  id: string
  label: string
  value: string
}

export interface Card7Item {
  amount: number
  color?: string
  currency?: string
  icon: ReactNode
  id: string
  label: string
}

/** Texts of `Card7`; every key has an English default. */
export interface Card7Labels extends CardLoadLabels {
  action: string
  items: string
  stats: string
}

/** Props of `Card7`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card7Props extends CardLoadProps {
  /** Icon of the action button. Defaults to a chat bubble. */
  actionIcon?: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** The contact to show; while it is missing and there is no error the card renders its skeleton. */
  contact?: Card7Contact
  /** Currency of items that set none. Defaults to `BRL`. */
  currency?: string
  /** Rows of the list, each with an icon, a label and a raw amount the block formats. */
  items?: readonly Card7Item[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card7Labels>
  /** Locale used to format amounts. Defaults to `en-US`. */
  locale?: string
  /** Called by the action button; without it the button is not rendered. */
  onAction?: () => void
  /** Figures shown in the strip under the contact, already formatted; the strip is hidden when empty. */
  stats?: readonly Card7Stat[]
}
