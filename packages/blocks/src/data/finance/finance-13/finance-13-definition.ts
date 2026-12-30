import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { financeTexts, financeWishTerms } from '../shared/finance-labels'
import type {
  PurchaseWish,
  PurchaseWishRow,
  PurchaseWishScope,
  PurchaseWishStage,
} from './types'

/** The stages of the decision, in the order of the board. */
export const purchaseWishStages = [
  'wanted',
  'considering',
  'decided',
  'bought',
  'dropped',
] as const satisfies readonly PurchaseWishStage[]

export const purchaseWishPriorities = [
  'urgent',
  'high',
  'medium',
  'low',
] as const satisfies readonly NonNullable<PurchaseWish['priority']>[]

export const purchaseWishScopes = [
  'home',
  'private',
] as const satisfies readonly PurchaseWishScope[]

const undecidedStages: readonly PurchaseWishStage[] = [
  'wanted',
  'considering',
  'decided',
]

/** Adds to a wish what the row actions read: whether it still waits for a decision. */
export const purchaseWishRowOf = (wish: PurchaseWish): PurchaseWishRow => ({
  ...wish,
  undecided: undecidedStages.includes(wish.stage),
})

const columnLabels = {
  added: 'Added',
  affordable: 'Can buy from',
  link: 'Link',
  price: 'Price',
  priority: financeWishTerms.priority,
  scope: 'Belongs to',
  stage: financeWishTerms.stage,
  title: 'Wish',
  votes: 'Votes',
  waiting: 'Waiting',
  wantedBy: 'Wanted by',
}

export const finance13Definition = defineCollection({
  key: 'household-wishlist',
  record: {
    type: collectionType<PurchaseWishRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: {
    kanban: {
      groupBy: 'stage',
      fields: [
        { id: 'priority', interactive: true },
        { id: 'wantedBy' },
        { id: 'affordable' },
        { id: 'waiting' },
      ],
    },
    datatable: true,
  },
  columns: [
    { id: 'title', size: 280, loading: 'title' },
    { id: 'price', sort: 'price', size: 130, icon: 'amount' },
    {
      id: 'stage',
      size: 180,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    {
      id: 'priority',
      sort: 'priority',
      size: 150,
      hideable: true,
      icon: 'priority',
      loading: 'badge',
    },
    {
      id: 'wantedBy',
      size: 180,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'votes', size: 150, hideable: true, icon: 'votes' },
    {
      id: 'affordable',
      sort: 'affordable',
      size: 150,
      hideable: true,
      icon: 'date',
    },
    { id: 'waiting', size: 190, hideable: true, icon: 'waiting' },
    { id: 'added', sort: 'added', size: 140, hideable: true, icon: 'date' },
    { id: 'scope', size: 140, hideable: true, icon: 'scope' },
    { id: 'link', size: 130, hideable: true, icon: 'link' },
  ],
  sorts: ['price', 'affordable', 'added', 'priority'],
  filters: {
    stage: { options: purchaseWishStages, multiple: true, icon: 'status' },
    priority: { options: purchaseWishPriorities, icon: 'priority' },
    wantedBy: { options: 'people', icon: 'person' },
    scope: { options: purchaseWishScopes, icon: 'scope' },
  },
  groupings: {
    stage: {
      field: 'stage',
      options: purchaseWishStages,
      movable: true,
      moveWhen: { canDecide: true },
    },
    wantedBy: { field: 'wantedById', options: 'people' },
  },
  actions: {
    buy: { on: 'row', icon: 'buy', when: { canDecide: true, undecided: true } },
    toGoal: {
      on: 'row',
      icon: 'goal',
      when: { canDecide: true, undecided: true },
    },
    drop: {
      on: 'row',
      icon: 'drop',
      tone: 'destructive',
      when: { canDecide: true, undecided: true },
    },
  },
  edits: ['stage', 'priority', 'myVote'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    pageSize: 20,
    visibleColumns: [
      'title',
      'price',
      'stage',
      'priority',
      'wantedBy',
      'votes',
      'affordable',
      'waiting',
    ],
  },
  labels: {
    columns: columnLabels,
    sorts: {
      added: columnLabels.added,
      affordable: columnLabels.affordable,
      price: columnLabels.price,
      priority: columnLabels.priority,
    },
    filters: {
      priority: columnLabels.priority,
      scope: columnLabels.scope,
      stage: columnLabels.stage,
      wantedBy: columnLabels.wantedBy,
    },
    options: {
      stage: {
        wanted: 'Wanted',
        considering: 'Thinking it over',
        decided: 'Decided',
        bought: 'Bought',
        dropped: 'Dropped',
      },
      priority: financeWishTerms.priorities,
      scope: { home: 'Home', private: 'Private' },
    },
    anyValue: {
      priority: 'All',
      scope: 'All',
      wantedBy: 'Everyone',
    },
    groupings: {
      stage: columnLabels.stage,
      wantedBy: columnLabels.wantedBy,
    },
    actions: {
      buy: 'Mark as bought',
      drop: 'Drop',
      toGoal: 'Turn into a goal',
    },
  },
  texts: {
    ...financeTexts,
    columnTotal: 'Total of the column:',
    create: 'New wish',
    empty: 'No wishes yet.',
    emptyColumn: 'No wishes in this stage.',
    emptyFiltered: 'No wishes match these filters.',
    emptyGroup: 'No wishes in this group.',
    errorTitle: 'Could not load the wishlist',
    loading: 'Loading wishes',
    noOwner: 'Nobody',
    openLink: 'Open link',
    openRecord: 'Open wish: {label}',
    pagination: 'Wishes pagination',
    title: 'Wishlist',
    toolbar: 'Wishlist controls',
    voteAgainst: 'Against {label}: {count}',
    voteFor: 'For {label}: {count}',
    votes: '{for} for, {against} against',
    votesOf: 'Votes on {label}',
    waitedEnough: 'not an impulse',
    waiting: { one: '{count} day', other: '{count} days' },
  },
})
