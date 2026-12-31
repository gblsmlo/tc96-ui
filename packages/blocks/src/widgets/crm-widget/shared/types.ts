import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { CardBadgeData } from '../../shared/types'

/** Where the contact sits in the header of the card. */
export type ContactDealsAlign = 'center' | 'start'

export interface ContactDealsContact {
  avatarUrl?: string
  email: string
  name: string
}

export interface ContactDealsStat {
  id: string
  label: string
  value: string
}

export interface ContactDealsItem {
  amount: number
  color?: string
  currency?: string
  icon: ReactNode
  id: string
  label: string
}

/** Texts of the contact card; every key has an English default in the block. */
export interface ContactDealsLabels extends WidgetLoadLabels {
  items: string
  stats: string
}

/** Data and states of the contact card; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface ContactDealsProps extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** The contact to show; while it is missing and there is no error the card renders its skeleton. */
  contact?: ContactDealsContact
  /** Currency of items that set none. Defaults to `BRL`. */
  currency?: string
  /** Rows of the list, each with an icon, a label and a raw amount the block formats. */
  items?: readonly ContactDealsItem[]
  /** Locale used to format amounts. Defaults to the one of `LocaleProvider`, or `en-US`. */
  locale?: string
  /** Figures shown in the strip under the contact, already formatted; the strip is hidden when empty. */
  stats?: readonly ContactDealsStat[]
}

export interface ContactProposalContact extends ContactDealsContact {
  /** Badge in the top corner of the header, for what needs attention. Its tone defaults to `warning`. */
  alert?: CardBadgeData
}

/** Texts of the contact card with a button; every key has an English default. */
export interface ContactProposalLabels extends ContactDealsLabels {
  /** Text of the button under the deals. */
  action: string
}

/** Props of the contact card with a button. */
export interface ContactProposalProps extends Omit<
  ContactDealsProps,
  'contact'
> {
  /** Icon of the button. Defaults to a chat bubble. */
  actionIcon?: ReactNode
  /** The contact to show; while it is missing and there is no error the card renders its skeleton. */
  contact?: ContactProposalContact
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ContactProposalLabels>
  /** Called by the button under the deals. */
  onAction: () => void
}
