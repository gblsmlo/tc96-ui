import type {
  PurchaseWish,
  PurchaseWishVote,
} from '@tc96/blocks/data/finance/finance-13'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { finance13DefinitionPtBr } from './finance-13-definition-texts.ts'
import { householdPeople, householdWishes } from './finance-13-wishes.ts'

const count = (vote: PurchaseWishVote | null, of: PurchaseWishVote) =>
  Number(vote === of)

/** A wish after Helena votes, changes her vote or takes it back. */
const voted = (
  wish: PurchaseWish,
  vote: PurchaseWishVote | null,
): PurchaseWish => ({
  ...wish,
  myVote: vote,
  votesAgainst:
    wish.votesAgainst - count(wish.myVote, 'against') + count(vote, 'against'),
  votesFor: wish.votesFor - count(wish.myVote, 'for') + count(vote, 'for'),
})

export const wishlistResource: CollectionResource<PurchaseWish> = {
  definition: finance13DefinitionPtBr,
  fields: {
    added: 'addedOn',
    affordable: 'affordableOn',
    price: 'priceCents',
  },
  groups: { wantedBy: householdPeople.map(({ id }) => id) },
  path: '/api/finance/wishlist',
  records: householdWishes,
  reduce: (records, { action, field, id, ids, type, value }) => {
    if (type === 'edit' && field === 'myVote')
      return records.map((wish) =>
        wish.id === id
          ? voted(wish, value === 'for' || value === 'against' ? value : null)
          : wish,
      )
    if (type !== 'run') return undefined
    if (action === 'toGoal')
      return records.filter((wish) => !ids?.includes(wish.id))
    if (action === 'buy' || action === 'drop')
      return records.map((wish) =>
        ids?.includes(wish.id)
          ? {
              ...wish,
              canVote: false,
              stage: action === 'buy' ? 'bought' : 'dropped',
            }
          : wish,
      )
    return undefined
  },
}
