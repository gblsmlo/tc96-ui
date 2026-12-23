import type {
  CardBadgeData,
  CardLoadLabels,
  CardLoadProps,
  CardMenuAction,
} from '../shared/types'

export interface Card9Delivery {
  address: string
  addressTag?: CardBadgeData
  duration: string
  notes?: string
  tracking: string
  trackingStatus?: string
  updatedAt?: string
}

/** Texts of `Card9`; every key has an English default. */
export interface Card9Labels extends CardLoadLabels {
  address: string
  duration: string
  more: string
  notes: string
  title: string
  tracking: string
}

/** Props of `Card9`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card9Props extends CardLoadProps {
  /** Entries of the menu in the header; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly CardMenuAction[]
  /** Extra classes merged into the root element. */
  className?: string
  /** The delivery to show; while it is missing and there is no error the card renders its skeleton. */
  delivery?: Card9Delivery
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card9Labels>
  /** Called with the chosen action id. */
  onActionSelect?: (actionId: string) => void
}
