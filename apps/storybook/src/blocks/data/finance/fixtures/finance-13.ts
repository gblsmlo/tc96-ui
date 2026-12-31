import { HouseIcon } from '@phosphor-icons/react'
import { finance13Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  defineStatusAppearance,
  priorityAppearance,
  visibilityIcons,
} from '@tc96/primitives/lib/vocabulary'
import {
  applyRecordsAction,
  type CollectionRules,
} from '../../shared/collection-records.ts'
import { housePeople } from './people.ts'

const wishStages = [
  'wanted',
  'considering',
  'decided',
  'bought',
  'dropped',
] as const

const wishPriorities = ['urgent', 'high', 'medium', 'low'] as const

type WishStage = (typeof wishStages)[number]

interface PurchaseWish {
  addedOn: string
  /** The day from which the free money pays for it. */
  affordableOn: string | null
  canVote: boolean
  id: string
  myVote: 'against' | 'for' | null
  priceCents: number
  priority: (typeof wishPriorities)[number] | null
  scope: 'home' | 'private'
  stage: WishStage
  title: string
  /** Still waits for a decision: Mark as bought, Turn into a goal and Drop are offered. */
  undecided: boolean
  url?: string
  /** Waited as long as the house asks before buying. */
  waitedEnough: boolean
  votesAgainst: number
  votesFor: number
  waitingDays: number
  wantedById: string
}

export const wishesCollection = defineCollection({
  key: 'household-wishlist',
  record: { type: collectionType<PurchaseWish>(), key: 'id', label: 'title' },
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
    stage: { options: wishStages, multiple: true, icon: 'status' },
    priority: { options: wishPriorities, icon: 'priority' },
    wantedBy: { options: 'people', icon: 'person' },
    scope: { options: ['home', 'private'], icon: 'scope' },
  },
  groupings: {
    stage: { field: 'stage', options: wishStages, movable: true },
    wantedBy: { field: 'wantedById', options: 'people' },
  },
  actions: {
    buy: { on: 'row', icon: 'buy', when: { undecided: true } },
    toGoal: { on: 'row', icon: 'goal', when: { undecided: true } },
    drop: {
      on: 'row',
      icon: 'drop',
      tone: 'destructive',
      when: { undecided: true },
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
  labels: finance13Texts.labels,
  texts: finance13Texts.texts,
})

export const wishesRules = {
  definition: wishesCollection,
  fields: {
    added: 'addedOn',
    affordable: 'affordableOn',
    price: 'priceCents',
  },
  groups: { wantedBy: housePeople.map(({ id }) => id) },
} satisfies CollectionRules<PurchaseWish>

export const wishCatalogs = { people: housePeople }

const { options } = finance13Texts.labels

const wishStageAppearance = defineStatusAppearance<WishStage>({
  bought: 'done',
  considering: 'in-progress',
  decided: 'in-review',
  dropped: 'canceled',
  wanted: 'backlog',
})

export const wishStageOptions = wishStages.map((value) => ({
  ...wishStageAppearance[value],
  label: options.stage[value],
  value,
}))

export const wishPriorityOptions = wishPriorities.map((value) => ({
  ...priorityAppearance[value],
  label: options.priority[value],
  value,
}))

export const wishScopeOptions = [
  { icon: HouseIcon, label: options.scope.home, value: 'home' },
  {
    icon: visibilityIcons.restricted,
    label: options.scope.private,
    value: 'private',
  },
]

/** What the app sends with the wishes: what each stage costs. */
export function wishTotalsOf(wishes: readonly PurchaseWish[]) {
  const totals: Partial<Record<string, number>> = {}
  for (const { priceCents, stage } of wishes)
    totals[stage] = (totals[stage] ?? 0) + priceCents
  return totals
}

const isUndecided = (stage: WishStage) =>
  stage !== 'bought' && stage !== 'dropped'

const voted = (wish: PurchaseWish, vote: PurchaseWish['myVote']) => ({
  ...wish,
  myVote: vote,
  votesAgainst:
    wish.votesAgainst -
    Number(wish.myVote === 'against') +
    Number(vote === 'against'),
  votesFor:
    wish.votesFor - Number(wish.myVote === 'for') + Number(vote === 'for'),
})

interface WishAction {
  readonly action?: string
  readonly field?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly value?: unknown
}

/** What the app does with an action of the list: it counts a vote, closes a wish bought or dropped and takes out one that became a goal. */
export function applyWishAction(
  wishes: readonly PurchaseWish[],
  sent: object,
): readonly PurchaseWish[] {
  const { action, field, id, ids, value } = sent as WishAction
  if (field === 'myVote')
    return wishes.map((wish) =>
      wish.id === id ? voted(wish, value as PurchaseWish['myVote']) : wish,
    )
  if (action === 'toGoal')
    return wishes.filter((wish) => !ids?.includes(wish.id))
  if (action === 'buy' || action === 'drop')
    return wishes.map((wish) =>
      ids?.includes(wish.id)
        ? {
            ...wish,
            canVote: false,
            stage: action === 'buy' ? 'bought' : 'dropped',
            undecided: false,
          }
        : wish,
    )
  return applyRecordsAction(wishes, sent, wishesRules).map((wish) => ({
    ...wish,
    undecided: isUndecided(wish.stage),
  }))
}

const wish = (
  fields: Partial<PurchaseWish> &
    Pick<
      PurchaseWish,
      | 'addedOn'
      | 'affordableOn'
      | 'id'
      | 'priceCents'
      | 'stage'
      | 'title'
      | 'waitingDays'
      | 'wantedById'
    >,
): PurchaseWish => ({
  canVote: true,
  myVote: null,
  priority: null,
  scope: 'home',
  undecided: true,
  votesAgainst: 0,
  votesFor: 0,
  waitedEnough: true,
  ...fields,
})

/** The wishlist of the house on 30 November 2026. */
export const wishes: readonly PurchaseWish[] = [
  wish({
    addedOn: '2026-11-22',
    affordableOn: '2027-01-15',
    id: 'bike',
    priceCents: 129_000,
    priority: 'medium',
    stage: 'wanted',
    title: 'Bicicleta do Theo',
    votesAgainst: 1,
    votesFor: 1,
    waitedEnough: false,
    waitingDays: 8,
    wantedById: 'theo',
  }),
  wish({
    addedOn: '2026-11-25',
    affordableOn: '2027-04-01',
    id: 'console',
    myVote: 'against',
    priceCents: 380_000,
    priority: 'low',
    stage: 'wanted',
    title: 'Videogame',
    url: 'https://example.com/videogame',
    votesAgainst: 2,
    votesFor: 2,
    waitedEnough: false,
    waitingDays: 5,
    wantedById: 'lia',
  }),
  wish({
    addedOn: '2026-11-10',
    affordableOn: '2027-01-05',
    id: 'tent',
    priceCents: 115_000,
    stage: 'wanted',
    title: 'Barraca de camping',
    votesFor: 2,
    waitedEnough: false,
    waitingDays: 20,
    wantedById: 'rafael',
  }),
  wish({
    addedOn: '2026-09-14',
    affordableOn: '2027-02-10',
    id: 'sofa',
    myVote: 'for',
    priceCents: 420_000,
    priority: 'high',
    stage: 'considering',
    title: 'Sofá novo',
    url: 'https://example.com/sofa',
    votesAgainst: 1,
    votesFor: 2,
    waitingDays: 77,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-08-30',
    affordableOn: '2027-01-20',
    id: 'dishwasher',
    myVote: 'for',
    priceCents: 290_000,
    priority: 'high',
    stage: 'considering',
    title: 'Lava-louças',
    votesAgainst: 1,
    votesFor: 3,
    waitingDays: 92,
    wantedById: 'rafael',
  }),
  wish({
    addedOn: '2026-10-02',
    affordableOn: '2026-12-05',
    canVote: false,
    id: 'sneakers',
    priceCents: 69_900,
    priority: 'low',
    scope: 'private',
    stage: 'considering',
    title: 'Tênis de corrida',
    waitingDays: 59,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-10-20',
    affordableOn: '2026-12-05',
    id: 'air-fryer',
    myVote: 'for',
    priceCents: 54_900,
    priority: 'medium',
    stage: 'decided',
    title: 'Air fryer',
    url: 'https://example.com/air-fryer',
    votesFor: 3,
    waitingDays: 41,
    wantedById: 'rafael',
  }),
  wish({
    addedOn: '2026-10-11',
    affordableOn: '2026-12-05',
    canVote: false,
    id: 'e-reader',
    priceCents: 59_900,
    priority: 'low',
    scope: 'private',
    stage: 'decided',
    title: 'Leitor de livros digitais',
    waitingDays: 50,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-08-01',
    affordableOn: '2026-11-05',
    canVote: false,
    id: 'vacuum',
    myVote: 'for',
    priceCents: 189_900,
    priority: 'medium',
    stage: 'bought',
    title: 'Aspirador robô',
    undecided: false,
    votesFor: 4,
    waitingDays: 121,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-09-03',
    affordableOn: null,
    canVote: false,
    id: 'table',
    myVote: 'against',
    priceCents: 320_000,
    priority: 'low',
    stage: 'dropped',
    title: 'Mesa de jantar',
    undecided: false,
    votesAgainst: 3,
    votesFor: 1,
    waitingDays: 88,
    wantedById: 'rafael',
  }),
]
