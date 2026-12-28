import type {
  CardInvoice,
  CardPurchase,
  FinanceCategory,
  FinanceInvoiceState,
  FinancePerson,
} from '@tc96/blocks/data/finance/finance-9'
import { householdPeople } from './finance-13-wishes.ts'

/** Who buys with the card of the house: the family. */
export const householdCardBuyers: readonly FinancePerson[] = householdPeople

export const householdPurchaseCategories: readonly FinanceCategory[] = [
  { direction: 'expense', id: 'mercado', label: 'Mercado' },
  { direction: 'expense', id: 'restaurantes', label: 'Restaurantes' },
  { direction: 'expense', id: 'transporte', label: 'Transporte' },
  { direction: 'expense', id: 'saude', label: 'Saúde' },
  { direction: 'expense', id: 'educacao', label: 'Educação' },
  { direction: 'expense', id: 'casa', label: 'Casa' },
  { direction: 'expense', id: 'lazer', label: 'Lazer' },
  { direction: 'expense', id: 'assinaturas', label: 'Assinaturas' },
  { direction: 'expense', id: 'vestuario', label: 'Vestuário' },
]

/** A purchase as the mocked server keeps it: with the invoice that charges it. */
export interface StoredCardPurchase extends CardPurchase {
  readonly invoiceId: string
}

type Buyer = 'helena' | 'lia' | 'rafael'

/** A purchase paid at once. Helena sorts every purchase and says whose hers and the ones of Rafael are; she disputes the ones of an invoice not paid yet. */
const purchase = (
  invoiceId: string,
  day: string,
  title: string,
  categoryId: string | null,
  buyerId: Buyer,
  amountCents: number,
  more: Partial<CardPurchase> = {},
): StoredCardPurchase => ({
  amountCents,
  buyerId,
  canDispute: invoiceId >= '2026-12' && more.disputed !== true,
  canEdit: true,
  canShare: buyerId !== 'lia',
  categoryId,
  day,
  id: '',
  installment: null,
  invoiceId,
  shared: true,
  title,
  ...more,
})

/** The purchases of the house paid in installments: what each month charges, when they were bought and the installment the invoice of October 2026 charges. */
const installmentPlans = [
  {
    amountCents: 24_900,
    categoryId: 'casa',
    count: 12,
    day: '2026-01-25',
    firstNumber: 9,
    title: 'Celular',
  },
  {
    amountCents: 31_900,
    categoryId: 'casa',
    count: 10,
    day: '2026-05-30',
    firstNumber: 5,
    title: 'Geladeira',
  },
  {
    amountCents: 18_000,
    categoryId: 'educacao',
    count: 12,
    day: '2026-06-25',
    firstNumber: 4,
    title: 'Curso de inglês',
  },
] as const

const months = [
  '2026-10',
  '2026-11',
  '2026-12',
  '2027-01',
  '2027-02',
  '2027-03',
] as const

type Month = (typeof months)[number]

const installmentsOf = (invoiceId: Month): StoredCardPurchase[] =>
  installmentPlans.flatMap((plan) => {
    const number = plan.firstNumber + months.indexOf(invoiceId)
    return number > plan.count
      ? []
      : purchase(
          invoiceId,
          plan.day,
          plan.title,
          plan.categoryId,
          'helena',
          plan.amountCents,
          { canDispute: false, installment: { count: plan.count, number } },
        )
  })

const onlyLia = { canShare: false, shared: false } as const
const onlyBuyer = { shared: false } as const

/** Every purchase of the card of the house, from the invoice of October 2026 to the installments March 2027 still charges. */
export const householdCardPurchases: readonly StoredCardPurchase[] = [
  purchase(
    '2026-10',
    '2026-09-28',
    'Farmácia São Lucas',
    'saude',
    'rafael',
    9_420,
  ),
  purchase(
    '2026-10',
    '2026-10-05',
    'Supermercado Dia a Dia',
    'mercado',
    'helena',
    49_870,
  ),
  purchase(
    '2026-10',
    '2026-10-10',
    'Dentista da Lia',
    'saude',
    'helena',
    35_000,
  ),
  ...installmentsOf('2026-10'),
  purchase(
    '2026-11',
    '2026-10-25',
    'Restaurante Sabor da Serra',
    'restaurantes',
    'rafael',
    16_240,
  ),
  purchase(
    '2026-11',
    '2026-11-03',
    'Supermercado Dia a Dia',
    'mercado',
    'helena',
    57_310,
  ),
  purchase(
    '2026-11',
    '2026-11-10',
    'Posto Avenida',
    'transporte',
    'rafael',
    22_000,
  ),
  ...installmentsOf('2026-11'),
  purchase(
    '2026-12',
    '2026-11-21',
    'Supermercado Dia a Dia',
    'mercado',
    'helena',
    48_732,
  ),
  purchase(
    '2026-12',
    '2026-11-23',
    'Farmácia São Lucas',
    'saude',
    'rafael',
    12_490,
  ),
  purchase(
    '2026-12',
    '2026-11-25',
    'Posto Avenida',
    'transporte',
    'rafael',
    23_000,
  ),
  purchase(
    '2026-12',
    '2026-11-28',
    'Pizzaria Bella Massa',
    'restaurantes',
    'helena',
    14_680,
  ),
  purchase(
    '2026-12',
    '2026-12-02',
    'Livraria Página Um',
    'educacao',
    'lia',
    8_990,
    onlyLia,
  ),
  purchase(
    '2026-12',
    '2026-12-04',
    'Supermercado Dia a Dia',
    'mercado',
    'rafael',
    61_245,
  ),
  purchase(
    '2026-12',
    '2026-12-05',
    'Assinatura de filmes',
    'assinaturas',
    'helena',
    5_590,
  ),
  purchase(
    '2026-12',
    '2026-12-07',
    'Tênis de corrida',
    'vestuario',
    'rafael',
    39_990,
    onlyBuyer,
  ),
  purchase(
    '2026-12',
    '2026-12-09',
    'Padaria do Bairro',
    'mercado',
    'helena',
    4_870,
  ),
  purchase(
    '2026-12',
    '2026-12-11',
    'Aplicativo de transporte',
    'transporte',
    'helena',
    3_640,
    onlyBuyer,
  ),
  purchase(
    '2026-12',
    '2026-12-12',
    'Loja Importados Online',
    null,
    'rafael',
    27_900,
    { disputed: true },
  ),
  purchase(
    '2026-12',
    '2026-12-14',
    'Presente de aniversário do Theo',
    'lazer',
    'helena',
    18_900,
  ),
  purchase(
    '2026-12',
    '2026-12-16',
    'Material escolar',
    'educacao',
    'helena',
    46_376,
  ),
  purchase(
    '2026-12',
    '2026-12-18',
    'Restaurante Sabor da Serra',
    'restaurantes',
    'rafael',
    21_480,
  ),
  ...installmentsOf('2026-12'),
  purchase(
    '2027-01',
    '2026-12-20',
    'Supermercado Dia a Dia',
    'mercado',
    'helena',
    53_918,
  ),
  purchase(
    '2027-01',
    '2026-12-21',
    'Empório da Ceia',
    'mercado',
    'rafael',
    38_450,
  ),
  purchase(
    '2027-01',
    '2026-12-22',
    'Brinquedos do Theo',
    'lazer',
    'helena',
    24_990,
  ),
  purchase('2027-01', '2026-12-23', 'Presente da Lia', null, 'rafael', 19_900),
  purchase(
    '2027-01',
    '2026-12-24',
    'Farmácia São Lucas',
    'saude',
    'helena',
    6_730,
    onlyBuyer,
  ),
  purchase(
    '2027-01',
    '2026-12-26',
    'Posto Avenida',
    'transporte',
    'rafael',
    25_000,
  ),
  purchase(
    '2027-01',
    '2026-12-27',
    'Assinatura de música',
    'assinaturas',
    'lia',
    2_190,
    onlyLia,
  ),
  ...installmentsOf('2027-01'),
  ...installmentsOf('2027-02'),
  ...installmentsOf('2027-03'),
].map((stored, index) => ({ ...stored, id: `purchase-${index + 1}` }))

/** The card closes on day 20 and is due on day 30, or on the Monday after a weekend. */
const invoiceDays: Record<Month, [FinanceInvoiceState, string]> = {
  '2026-10': ['paid', '2026-10-30'],
  '2026-11': ['paid', '2026-11-30'],
  '2026-12': ['partial', '2026-12-30'],
  '2027-01': ['open', '2027-02-01'],
  '2027-02': ['future', '2027-03-01'],
  '2027-03': ['future', '2027-03-30'],
}

/** The invoices of the card of the house, each with the total of its purchases. Helena pays the one closed and paid in part, and the open one ahead of time. */
export const householdCardInvoices: readonly CardInvoice[] = months.map(
  (month) => {
    const [state, dueOn] = invoiceDays[month]
    return {
      canPay: state === 'partial' || state === 'open',
      dueOn,
      id: month,
      month,
      state,
      totalCents: householdCardPurchases
        .filter(({ invoiceId }) => invoiceId === month)
        .reduce((sum, { amountCents }) => sum + amountCents, 0),
    }
  },
)

/** The invoice on screen on the first visit: the one to pay. */
export const householdCardInvoiceId: Month = '2026-12'
