import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { CardBadgeData } from '../../shared/types'

export interface CrmWidget5Contact {
  avatarUrl?: string
  email: string
  name: string
  status?: CardBadgeData
}

export interface CrmWidget5Stat {
  id: string
  label: string
  value: string
}

export interface CrmWidget5Item {
  amount: number
  color?: string
  currency?: string
  icon: ReactNode
  id: string
  label: string
}

/** Texts of `CrmWidget5`; every key has an English default. */
export interface CrmWidget5Labels extends WidgetLoadLabels {
  action: string
  items: string
  stats: string
}

/** Props of `CrmWidget5`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface CrmWidget5Props extends WidgetLoadProps {
  /** Icon of the action button. Defaults to a chat bubble. */
  actionIcon?: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** The contact to show; while it is missing and there is no error the card renders its skeleton. */
  contact?: CrmWidget5Contact
  /** Currency of items that set none. Defaults to `BRL`. */
  currency?: string
  /** Rows of the list, each with an icon, a label and a raw amount the block formats. */
  items?: readonly CrmWidget5Item[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget5Labels>
  /** Locale used to format amounts. Defaults to `en-US`. */
  locale?: string
  /** Called by the action button; without it the button is not rendered. */
  onAction?: () => void
  /** Figures shown in the strip under the contact, already formatted; the strip is hidden when empty. */
  stats?: readonly CrmWidget5Stat[]
}
