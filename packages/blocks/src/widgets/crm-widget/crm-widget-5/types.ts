import type {
  ContactDealsContact,
  ContactDealsItem,
  ContactDealsLabels,
  ContactDealsProps,
  ContactDealsStat,
} from '../shared/types'

export type CrmWidget5Contact = ContactDealsContact
export type CrmWidget5Item = ContactDealsItem
export type CrmWidget5Stat = ContactDealsStat

/** Texts of `CrmWidget5`; every key has an English default. */
export type CrmWidget5Labels = ContactDealsLabels

/** Props of `CrmWidget5`. */
export interface CrmWidget5Props extends ContactDealsProps {
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget5Labels>
}
