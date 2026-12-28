import type {
  CreditCard,
  FinancePerson,
} from '@tc96/blocks/data/finance/finance-8'
import { householdPeople } from './finance-13-wishes.ts'

/** Who can hold a card of the house: the family. */
export const householdCardHolders: readonly FinancePerson[] = householdPeople

type Card = Pick<
  CreditCard,
  | 'brand'
  | 'closesOn'
  | 'dueOn'
  | 'holderId'
  | 'id'
  | 'invoiceCents'
  | 'invoiceState'
  | 'lastFour'
  | 'limitCents'
  | 'title'
  | 'usedCents'
> &
  Partial<CreditCard>

/** A card Helena can edit and archive; she pays an invoice that still owes something. */
const card = (fields: Card): CreditCard => ({
  canArchive: true,
  canEdit: true,
  canPay:
    fields.invoiceCents > 0 &&
    fields.invoiceState !== 'paid' &&
    fields.invoiceState !== 'future',
  ...fields,
})

/** The cards of the home Helena and Rafael share and the ones each of them keeps, as they stand on December 28, 2026. */
export const householdCreditCards: readonly CreditCard[] = [
  card({
    brand: 'Mastercard',
    closesOn: '2026-12-20',
    dueOn: '2026-12-30',
    holderId: 'helena',
    id: 'house',
    invoiceCents: 412_683,
    invoiceState: 'partial',
    lastFour: '4021',
    limitCents: 1_500_000,
    title: 'Cartão da casa',
    usedCents: 712_461,
  }),
  card({
    brand: 'Visa',
    closesOn: '2026-12-22',
    dueOn: '2027-01-04',
    holderId: 'rafael',
    id: 'rafael',
    invoiceCents: 312_055,
    invoiceState: 'closed',
    lastFour: '7733',
    limitCents: 800_000,
    title: 'Cartão do Rafael',
    usedCents: 691_200,
  }),
  card({
    brand: 'Elo',
    closesOn: '2026-12-10',
    dueOn: '2026-12-21',
    holderId: 'helena',
    id: 'helena',
    invoiceCents: 198_000,
    invoiceState: 'overdue',
    lastFour: '1189',
    limitCents: 350_000,
    title: 'Cartão da Helena',
    usedCents: 374_218,
  }),
  card({
    brand: 'Visa',
    closesOn: '2027-01-05',
    dueOn: '2027-01-12',
    holderId: 'rafael',
    id: 'travel',
    invoiceCents: 86_490,
    invoiceState: 'open',
    lastFour: '5540',
    limitCents: 1_000_000,
    title: 'Cartão de viagem',
    usedCents: 235_870,
  }),
  card({
    brand: 'Mastercard',
    closesOn: '2026-12-15',
    dueOn: '2026-12-22',
    holderId: 'lia',
    id: 'lia',
    invoiceCents: 23_790,
    invoiceState: 'paid',
    lastFour: '9902',
    limitCents: 80_000,
    title: 'Cartão adicional da Lia',
    usedCents: 11_480,
  }),
  card({
    archived: true,
    brand: 'Visa',
    closesOn: '2025-09-08',
    dueOn: '2025-09-15',
    holderId: 'rafael',
    id: 'old',
    invoiceCents: 0,
    invoiceState: 'paid',
    lastFour: '3310',
    limitCents: 500_000,
    title: 'Cartão antigo do Rafael',
    usedCents: 0,
  }),
]
