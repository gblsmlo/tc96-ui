import { expect, it } from 'bun:test'
import { purchaseWishRowOf } from './finance-13-definition'
import type { PurchaseWish, PurchaseWishStage } from './types'

const wish = (stage: PurchaseWishStage): PurchaseWish => ({
  addedOn: '2026-09-01',
  affordableOn: null,
  id: 'wish',
  myVote: null,
  priceCents: 120_000,
  priority: null,
  scope: 'home',
  stage,
  title: 'Air fryer',
  url: null,
  votesAgainst: 0,
  votesFor: 0,
  waitingDays: 30,
  wantedById: 'helena',
})

it('marks as undecided the wishes that still wait for a decision', () => {
  const undecided = (
    ['wanted', 'considering', 'decided', 'bought', 'dropped'] as const
  ).map((stage) => [stage, purchaseWishRowOf(wish(stage)).undecided])
  expect(undecided).toEqual([
    ['wanted', true],
    ['considering', true],
    ['decided', true],
    ['bought', false],
    ['dropped', false],
  ])
})
