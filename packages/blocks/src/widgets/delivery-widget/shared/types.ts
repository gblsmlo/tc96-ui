import type {
  WidgetAction,
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { CardBadgeData } from '../../shared/types'

export interface Delivery {
  address: string
  addressTag?: CardBadgeData
  duration: string
  notes?: string
  tracking: string
  trackingStatus?: string
  updatedAt?: string
}

/** Texts of the delivery card; every key has an English default. */
export interface DeliveryLabels extends WidgetLoadLabels {
  address: string
  duration: string
  more: string
  notes: string
  title: string
  tracking: string
}

/** Props of the delivery card; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface DeliveryProps extends WidgetLoadProps {
  /** Entries of the menu in the header; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly WidgetAction[]
  /** Extra classes merged into the root element. */
  className?: string
  /** The delivery to show; while it is missing and there is no error the card renders its skeleton. */
  delivery?: Delivery
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<DeliveryLabels>
  /** Called with the chosen action id. */
  onActionSelect?: (actionId: string) => void
}
