import { expect, it } from 'bun:test'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { priorityLabels, propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { financeWishTerms } from '../shared/finance-labels'
import { finance13Definition, purchaseWishRowOf } from './finance-13-definition'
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

it('offers the board and the table, and starts on the board by stage', () => {
  expect(Object.keys(finance13Definition.layouts)).toEqual([
    'kanban',
    'datatable',
  ])
  expect(initialCollectionState(finance13Definition)).toMatchObject({
    layout: 'kanban',
  })
  expect(finance13Definition.layouts.kanban.groupBy).toBe('stage')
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

it('repeats the vocabulary labels the definition cannot import', () => {
  const widen = (value: object): unknown => value
  expect(widen(financeWishTerms)).toEqual({
    priorities: priorityLabels,
    priority: propertyLabels.priority,
    stage: propertyLabels.stage,
  })
  expect(finance13Definition.labels.columns).toMatchObject({
    priority: propertyLabels.priority,
    stage: propertyLabels.stage,
  })
})
