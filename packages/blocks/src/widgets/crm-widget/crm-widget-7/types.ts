import type { WidgetAction } from '@tc96/patterns/widgets/shared/widget'
import type {
  ContactDealsItem,
  ContactDealsStat,
  ContactProposalContact,
  ContactProposalLabels,
  ContactProposalProps,
} from '../shared/types'

export type CrmWidget7Contact = ContactProposalContact
export type CrmWidget7Item = ContactDealsItem
export type CrmWidget7Stat = ContactDealsStat

/** Texts of `CrmWidget7`; every key has an English default. */
export interface CrmWidget7Labels extends ContactProposalLabels {
  /** Accessible name of the menu button. */
  more: string
}

/** Props of `CrmWidget7`. */
export interface CrmWidget7Props extends Omit<ContactProposalProps, 'labels'> {
  /** Entries of the menu in the top corner; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly WidgetAction[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget7Labels>
  /** Called with the chosen action id. */
  onActionSelect?: (actionId: string) => void
}
