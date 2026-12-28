import type { DataPriority } from '../../shared/properties/data-priority'
import type { FinanceRecordBase } from '../shared/types'

/** Where a wish stands in the decision to buy it. */
export type PurchaseWishStage =
  'bought' | 'considering' | 'decided' | 'dropped' | 'wanted'

/** Whether a wish belongs to the home the family shares or to one person. */
export type PurchaseWishScope = 'home' | 'private'

/** The vote of one person on a wish. */
export type PurchaseWishVote = 'against' | 'for'

/** Something a person or a house wants to buy, as `finance13Definition` lists it; `title` is its name. */
export interface PurchaseWish extends FinanceRecordBase {
  /** The day the wish entered the list, as `YYYY-MM-DD`. */
  addedOn: string
  /** The day from which the free money pays for it, as `YYYY-MM-DD`; the app works it out, and `null` when it cannot say. */
  affordableOn: string | null
  /** The person on screen may move it to another stage, mark it as bought, turn it into a goal or drop it. */
  canDecide?: boolean
  /** The person on screen may change its priority. */
  canEdit?: boolean
  /** The person on screen may vote on it. */
  canVote?: boolean
  /** The vote of the person on screen, `null` when they have not voted. */
  myVote: PurchaseWishVote | null
  /** Price in integer cents. */
  priceCents: number
  priority: DataPriority | null
  scope: PurchaseWishScope
  stage: PurchaseWishStage
  /** Where it is sold. */
  url: string | null
  /** Votes against buying it, from the people of the house. */
  votesAgainst: number
  /** Votes for buying it, from the people of the house. */
  votesFor: number
  /** The wish waited as long as the house asks before buying, so it is not an impulse; the app decides it. */
  waitedEnough?: boolean
  /** Days the wish has been on the list; the app counts them. */
  waitingDays: number
  /** `id` of the person who wants it, from the `people` catalog. */
  wantedById: string
}

/** A wish as `finance13Definition` lists it: `undecided` says whether it still waits for a decision, which the row actions read. `purchaseWishRowOf` builds it. */
export interface PurchaseWishRow extends PurchaseWish {
  readonly undecided: boolean
}
