import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { CardBadgeData, CardMenuAction } from '../../shared/types'

export interface DeliveryWidget1Delivery {
  address: string
  addressTag?: CardBadgeData
  duration: string
  notes?: string
  tracking: string
  trackingStatus?: string
  updatedAt?: string
}

/** Texts of `DeliveryWidget1`; every key has an English default. */
export interface DeliveryWidget1Labels extends WidgetLoadLabels {
  address: string
  duration: string
  more: string
  notes: string
  title: string
  tracking: string
}

/** Props of `DeliveryWidget1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface DeliveryWidget1Props extends WidgetLoadProps {
  /** Entries of the menu in the header; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly CardMenuAction[]
  /** Extra classes merged into the root element. */
  className?: string
  /** The delivery to show; while it is missing and there is no error the card renders its skeleton. */
  delivery?: DeliveryWidget1Delivery
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<DeliveryWidget1Labels>
  /** Called with the chosen action id. */
  onActionSelect?: (actionId: string) => void
}
