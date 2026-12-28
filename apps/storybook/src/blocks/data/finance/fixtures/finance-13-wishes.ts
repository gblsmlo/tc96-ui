import type {
  FinancePerson,
  PurchaseWish,
} from '@tc96/blocks/data/finance/finance-13'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const person = (id: string, label: string): FinancePerson => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

/** The people of the house; Helena is the person on screen. */
export const householdPeople: readonly FinancePerson[] = [
  person('helena', 'Helena'),
  person('rafael', 'Rafael'),
  person('lia', 'Lia'),
  person('theo', 'Theo'),
]

type Wish = Pick<
  PurchaseWish,
  | 'addedOn'
  | 'affordableOn'
  | 'id'
  | 'priceCents'
  | 'stage'
  | 'title'
  | 'waitingDays'
  | 'wantedById'
> &
  Partial<PurchaseWish>

/** A wish of the home, on which the house votes; `waitedEnough` follows the 30 days the house waits before buying. */
const wish = (fields: Wish): PurchaseWish => ({
  canDecide: true,
  canEdit: true,
  canVote: fields.stage !== 'bought' && fields.stage !== 'dropped',
  myVote: null,
  priority: null,
  scope: 'home',
  url: null,
  votesAgainst: 0,
  votesFor: 0,
  waitedEnough: fields.waitingDays >= 30,
  ...fields,
})

/** A wish only Helena sees: nobody votes on it. */
const own = (fields: Wish): PurchaseWish =>
  wish({ canVote: false, scope: 'private', ...fields })

/** The wishlist of the house on 30/11/2026. */
export const householdWishes: readonly PurchaseWish[] = [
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
  own({
    addedOn: '2026-10-02',
    affordableOn: '2026-12-05',
    id: 'sneakers',
    priceCents: 69_900,
    priority: 'low',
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
  own({
    addedOn: '2026-10-11',
    affordableOn: '2026-12-05',
    id: 'e-reader',
    priceCents: 59_900,
    priority: 'low',
    stage: 'decided',
    title: 'Leitor de livros digitais',
    waitingDays: 50,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-08-01',
    affordableOn: '2026-11-05',
    id: 'vacuum',
    myVote: 'for',
    priceCents: 189_900,
    priority: 'medium',
    stage: 'bought',
    title: 'Aspirador robô',
    votesFor: 4,
    waitingDays: 121,
    wantedById: 'helena',
  }),
  wish({
    addedOn: '2026-09-03',
    affordableOn: null,
    id: 'table',
    myVote: 'against',
    priceCents: 320_000,
    priority: 'low',
    stage: 'dropped',
    title: 'Mesa de jantar',
    votesAgainst: 3,
    votesFor: 1,
    waitingDays: 88,
    wantedById: 'rafael',
  }),
]
