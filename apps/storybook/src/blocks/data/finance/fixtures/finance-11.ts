import { finance11Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const goalStates = ['on_time', 'late', 'reached', 'paused'] as const

interface SavingsGoal {
  endsOn: string | null
  id: string
  /** What is missing. */
  leftCents: number
  /** The amount a month that reaches the goal on its date. */
  monthlyCents: number | null
  ownerId: string
  paused: boolean
  reached: boolean
  savedCents: number
  /** The part of the goal already saved. */
  share: number
  state: (typeof goalStates)[number]
  targetCents: number
  title: string
}

export const goalsCollection = defineCollection({
  key: 'finance-goals',
  record: { type: collectionType<SavingsGoal>(), key: 'id', label: 'title' },
  layouts: {
    gallery: {
      columns: 4,
      loading: {
        action: true,
        density: 'medium',
        descriptionLines: 3,
        eyebrow: false,
        footer: false,
      },
    },
    datatable: true,
  },
  columns: [
    { id: 'title', sort: 'title', size: 240, loading: 'title' },
    { id: 'saved', size: 280 },
    { id: 'left', sort: 'left', size: 150, hideable: true, icon: 'amount' },
    {
      id: 'monthly',
      sort: 'monthly',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'date', sort: 'date', size: 190, hideable: true, icon: 'date' },
    {
      id: 'state',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    {
      id: 'owner',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
  ],
  sorts: ['date', 'left', 'monthly', 'title'],
  filters: {
    state: { options: goalStates, multiple: true, icon: 'status' },
    owner: { options: 'owners', icon: 'person' },
  },
  actions: {
    contribute: { on: 'row', icon: 'contribute', when: { reached: false } },
    edit: { on: 'row', icon: 'edit' },
    pause: {
      on: 'row',
      icon: 'pause',
      when: { paused: false, reached: false },
    },
    resume: { on: 'row', icon: 'resume', when: { paused: true } },
    archive: { on: 'row', icon: 'archive', tone: 'destructive' },
  },
  create: {},
  pagination: true,
  pageSizes: [12, 24, 48],
  savePreference: true,
  defaults: { pageSize: 12 },
  labels: finance11Texts.labels,
  texts: finance11Texts.texts,
})

export const goalsRules = {
  definition: goalsCollection,
  fields: {
    date: 'endsOn',
    left: 'leftCents',
    monthly: 'monthlyCents',
    owner: 'ownerId',
  },
} satisfies CollectionRules<SavingsGoal>

/** Whose a goal can be: a person, or the home, the one with an icon. */
export const goalCatalogs = {
  owners: [
    { icon: 'house', id: 'home', label: 'Casa' },
    { id: 'helena', label: 'Helena Prado' },
    { id: 'rafael', label: 'Rafael Antunes' },
  ],
}

export const goalPersonOptions = [
  {
    imageUrl: avatarUrl('Helena Prado'),
    label: 'Helena Prado',
    value: 'helena',
  },
  {
    imageUrl: avatarUrl('Rafael Antunes'),
    label: 'Rafael Antunes',
    value: 'rafael',
  },
]

const goal = (
  fields: Omit<SavingsGoal, 'paused' | 'reached'> & Partial<SavingsGoal>,
): SavingsGoal => ({ paused: false, reached: false, ...fields })

/** The goals of the family on 28 December 2026. */
export const savingsGoals: readonly SavingsGoal[] = [
  goal({
    endsOn: '2027-07-10',
    id: 'portugal',
    leftCents: 1_120_000,
    monthlyCents: 160_000,
    ownerId: 'home',
    savedCents: 1_680_000,
    share: 0.6,
    state: 'on_time',
    targetCents: 2_800_000,
    title: 'Viagem para Portugal',
  }),
  goal({
    endsOn: '2027-12-31',
    id: 'emergency',
    leftCents: 1_350_000,
    monthlyCents: 112_500,
    ownerId: 'home',
    savedCents: 3_150_000,
    share: 0.7,
    state: 'on_time',
    targetCents: 4_500_000,
    title: 'Reserva de emergência',
  }),
  goal({
    endsOn: '2027-03-31',
    id: 'kitchen',
    leftCents: 1_370_000,
    monthlyCents: 456_667,
    ownerId: 'home',
    savedCents: 430_000,
    share: 0.2389,
    state: 'late',
    targetCents: 1_800_000,
    title: 'Reforma da cozinha',
  }),
  goal({
    endsOn: '2026-12-15',
    id: 'laptop',
    leftCents: 0,
    monthlyCents: null,
    ownerId: 'helena',
    reached: true,
    savedCents: 750_000,
    share: 1,
    state: 'reached',
    targetCents: 750_000,
    title: 'Notebook novo',
  }),
  goal({
    endsOn: '2027-05-31',
    id: 'bike',
    leftCents: 225_000,
    monthlyCents: 45_000,
    ownerId: 'rafael',
    savedCents: 195_000,
    share: 0.4643,
    state: 'on_time',
    targetCents: 420_000,
    title: 'Bicicleta',
  }),
  goal({
    endsOn: null,
    id: 'photography',
    leftCents: 180_000,
    monthlyCents: null,
    ownerId: 'helena',
    paused: true,
    savedCents: 60_000,
    share: 0.25,
    state: 'paused',
    targetCents: 240_000,
    title: 'Curso de fotografia',
  }),
  goal({
    endsOn: '2028-06-30',
    id: 'car',
    leftCents: 3_760_000,
    monthlyCents: 208_889,
    ownerId: 'home',
    savedCents: 2_240_000,
    share: 0.3733,
    state: 'late',
    targetCents: 6_000_000,
    title: 'Troca do carro',
  }),
  goal({
    endsOn: '2029-01-31',
    id: 'exchange',
    leftCents: 2_975_000,
    monthlyCents: 119_000,
    ownerId: 'home',
    savedCents: 525_000,
    share: 0.15,
    state: 'on_time',
    targetCents: 3_500_000,
    title: 'Intercâmbio da Lia',
  }),
  goal({
    endsOn: '2027-02-20',
    id: 'guitar',
    leftCents: 54_000,
    monthlyCents: 27_000,
    ownerId: 'rafael',
    savedCents: 126_000,
    share: 0.7,
    state: 'on_time',
    targetCents: 180_000,
    title: 'Violão do Theo',
  }),
]
