import { dayOfMonth } from '../../domain/days.ts'
import { transactionsOf } from '../../domain/entries.ts'
import { invoicesOf } from '../../domain/invoices.ts'
import type { Cents, Month, NewEntry, Transaction } from '../../domain/types.ts'
import { cards } from './accounts.ts'
import { today } from './today.ts'

const months: Month[] = ['2026-09', '2026-10', '2026-11', '2026-12']

type Seed = Partial<NewEntry> &
  Pick<NewEntry, 'amountCents' | 'date' | 'title'> & { id: string }

const blank = {
  accountId: null,
  cardId: null,
  categoryId: null,
  kind: 'expense',
  notes: '',
  paidById: null,
  repeat: { type: 'once' },
  status: 'settled',
  tagIds: [],
} as const

const entry = (workspaceId: string, { id, ...seed }: Seed): Transaction[] =>
  transactionsOf(
    { ...blank, tagIds: [], ...seed },
    {
      entryId: id,
      idOf: (number) =>
        seed.repeat && seed.repeat.type !== 'once' ? `${id}-${number}` : id,
      workspaceId,
    },
  )

type Series = Partial<NewEntry> &
  Pick<NewEntry, 'title'> & {
    /** The amount of each month, from September to December. */
    amounts: readonly Cents[]
    day: number
    id: string
    /** The status in December; the months before are settled. */
    december?: Transaction['status']
  }

/** What repeats every month with an amount that may change. */
const series = (
  workspaceId: string,
  { amounts, day, december = 'settled', id, ...seed }: Series,
): Transaction[] =>
  months.flatMap((month, index) =>
    entry(workspaceId, {
      ...seed,
      amountCents: amounts[index] ?? 0,
      date: dayOfMonth(month, day),
      id,
      status: month === '2026-12' ? december : 'settled',
    }).map((transaction) => ({
      ...transaction,
      id: `${id}-${month}`,
      recurring: true,
    })),
  )

const everyMonth = (amountCents: Cents) => months.map(() => amountCents)

type Transfer = Omit<Series, 'categoryId' | 'kind'> & {
  accountId: string
  counterpartAccountId: string
}

const transfers = (
  workspaceId: string,
  { counterpartAccountId, ...seed }: Transfer,
): Transaction[] =>
  series(workspaceId, seed).map((transaction) => ({
    ...transaction,
    counterpartAccountId,
    kind: 'transfer',
  }))

const home = [
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(400_000),
    categoryId: 'cat-contributions',
    day: 5,
    id: 'casa-contribution-helena',
    kind: 'income',
    title: 'Contribuição da Helena',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(200_000),
    categoryId: 'cat-contributions',
    day: 6,
    id: 'casa-contribution-caio',
    kind: 'income',
    title: 'Contribuição do Caio',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(180_000),
    categoryId: 'cat-rent',
    day: 10,
    id: 'casa-rent',
    title: 'Aluguel do apartamento',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(35_000),
    categoryId: 'cat-condo',
    day: 10,
    id: 'casa-condo',
    title: 'Condomínio',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(78_000),
    categoryId: 'cat-school',
    day: 7,
    id: 'casa-school',
    tagIds: ['tag-bia'],
    title: 'Escola da Bia',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(42_000),
    categoryId: 'cat-health-plan',
    day: 15,
    id: 'casa-health-plan',
    title: 'Plano de saúde',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: [7840, 8120, 7990, 8430],
    categoryId: 'cat-water',
    day: 21,
    december: 'expected',
    id: 'casa-water',
    title: 'Conta de água',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: [17_235, 18_810, 19_672, 20_500],
    categoryId: 'cat-energy',
    day: 26,
    december: 'expected',
    id: 'casa-energy',
    title: 'Conta de luz',
  }),
  series('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(10_990),
    categoryId: 'cat-internet',
    day: 28,
    december: 'expected',
    id: 'casa-internet',
    title: 'Internet',
  }),
  transfers('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(30_000),
    counterpartAccountId: 'acc-wallet',
    day: 2,
    id: 'casa-to-wallet',
    title: 'Saque para a carteira',
  }),
  transfers('ws-casa', {
    accountId: 'acc-joint',
    amounts: everyMonth(50_000),
    counterpartAccountId: 'acc-savings',
    day: 30,
    december: 'expected',
    id: 'casa-to-savings',
    title: 'Reserva do mês',
  }),
  series('ws-casa', {
    accountId: 'acc-wallet',
    amounts: [6250, 7100, 6600, 7400],
    categoryId: 'cat-fair',
    day: 12,
    id: 'casa-fair-first',
    title: 'Feira do bairro',
  }),
  series('ws-casa', {
    accountId: 'acc-wallet',
    amounts: [5800, 6450, 6050, 6900],
    categoryId: 'cat-fair',
    day: 19,
    id: 'casa-fair-second',
    title: 'Hortifruti',
  }),
  series('ws-casa', {
    amounts: [19_000, 20_500, 19_850, 21_000],
    categoryId: 'cat-transport',
    day: 14,
    id: 'casa-fuel',
    paidById: 'caio',
    title: 'Combustível',
  }),
  series('ws-casa', {
    amounts: [8670, 5420, 11_235, 6890],
    categoryId: 'cat-pharmacy',
    day: 16,
    id: 'casa-pharmacy',
    paidById: 'helena',
    title: 'Farmácia',
  }),
  series('ws-casa', {
    amounts: [14_800, 16_250, 13_990, 16_450],
    categoryId: 'cat-restaurants',
    day: 19,
    id: 'casa-restaurant',
    paidById: 'helena',
    title: 'Almoço em família',
  }),
  series('ws-casa', {
    amounts: [31_245, 33_410, 29_875, 35_620],
    cardId: 'card-nubank',
    categoryId: 'cat-market',
    day: 4,
    id: 'casa-market-first',
    title: 'Compra do mês',
  }),
  series('ws-casa', {
    amounts: [28_790, 27_655, 32_140, 40_285],
    cardId: 'card-nubank',
    categoryId: 'cat-market',
    day: 13,
    id: 'casa-market-second',
    title: 'Supermercado',
  }),
  series('ws-casa', {
    amounts: [19_830, 20_560, 18_825, 28_940],
    cardId: 'card-nubank',
    categoryId: 'cat-market',
    day: 20,
    id: 'casa-market-third',
    title: 'Atacado',
  }),
  series('ws-casa', {
    amounts: everyMonth(5590),
    cardId: 'card-itau',
    categoryId: 'cat-streaming',
    day: 8,
    id: 'casa-streaming',
    title: 'Streaming de filmes',
  }),
  entry('ws-casa', {
    amountCents: 349_900,
    cardId: 'card-nubank',
    categoryId: 'cat-appliances',
    date: '2026-10-08',
    id: 'casa-fridge',
    repeat: { count: 12, type: 'installments' },
    title: 'Geladeira',
  }),
  entry('ws-casa', {
    amountCents: 100_000,
    cardId: 'card-itau',
    categoryId: 'cat-transport',
    date: '2026-10-22',
    id: 'casa-tires',
    repeat: { count: 3, type: 'installments' },
    title: 'Pneus do carro',
  }),
  entry('ws-casa', {
    accountId: 'acc-joint',
    amountCents: 12_000,
    date: '2026-11-21',
    id: 'casa-pix-marcos',
    title: 'Pix para Marcos',
  }),
  entry('ws-casa', {
    amountCents: 189_000,
    cardId: 'card-itau',
    categoryId: 'cat-travel',
    date: '2026-12-10',
    id: 'casa-flights',
    repeat: { count: 6, type: 'installments' },
    tagIds: ['tag-trip'],
    title: 'Passagens para Salvador',
  }),
  entry('ws-casa', {
    amountCents: 38_000,
    cardId: 'card-itau',
    categoryId: 'cat-gifts',
    date: '2026-12-15',
    id: 'casa-gifts',
    tagIds: ['tag-christmas'],
    title: 'Presentes de Natal',
  }),
  entry('ws-casa', {
    amountCents: 12_800,
    cardId: 'card-nubank',
    categoryId: 'cat-leisure',
    date: '2026-12-19',
    id: 'casa-cinema',
    tagIds: ['tag-bia'],
    title: 'Cinema em família',
  }),
  entry('ws-casa', {
    accountId: 'acc-joint',
    amountCents: 9600,
    categoryId: 'cat-refunds',
    date: '2026-12-29',
    id: 'casa-refund',
    kind: 'income',
    status: 'expected',
    title: 'Reembolso do plano de saúde',
  }),
].flat()

const helena = [
  series('ws-helena', {
    accountId: 'acc-helena',
    amounts: everyMonth(600_000),
    categoryId: 'cat-helena-salary',
    day: 5,
    id: 'helena-salary',
    kind: 'income',
    title: 'Salário',
  }),
  series('ws-helena', {
    accountId: 'acc-helena',
    amounts: everyMonth(400_000),
    categoryId: 'cat-helena-home',
    day: 5,
    id: 'helena-home',
    title: 'Contribuição para a casa',
  }),
  series('ws-helena', {
    accountId: 'acc-helena',
    amounts: everyMonth(11_990),
    categoryId: 'cat-helena-gym',
    day: 8,
    id: 'helena-gym',
    title: 'Academia',
  }),
  transfers('ws-helena', {
    accountId: 'acc-helena',
    amounts: everyMonth(30_000),
    counterpartAccountId: 'acc-helena-invest',
    day: 10,
    id: 'helena-to-invest',
    title: 'Aplicação no Tesouro',
  }),
  series('ws-helena', {
    amounts: [18_450, 21_270, 19_930, 24_180],
    cardId: 'card-helena',
    categoryId: 'cat-helena-food',
    day: 17,
    id: 'helena-lunch',
    tagIds: ['tag-helena-work'],
    title: 'Almoços no trabalho',
  }),
  entry('ws-helena', {
    amountCents: 479_990,
    cardId: 'card-helena',
    categoryId: 'cat-helena-shopping',
    date: '2026-09-20',
    id: 'helena-laptop',
    repeat: { count: 12, type: 'installments' },
    tagIds: ['tag-helena-work'],
    title: 'Notebook',
  }),
  entry('ws-helena', {
    accountId: 'acc-helena',
    amountCents: 18_000,
    categoryId: 'cat-helena-courses',
    date: '2026-12-28',
    id: 'helena-photo-class',
    status: 'expected',
    title: 'Aula de fotografia',
  }),
].flat()

const caio = [
  series('ws-caio', {
    accountId: 'acc-caio',
    amounts: everyMonth(300_000),
    categoryId: 'cat-caio-salary',
    day: 5,
    id: 'caio-salary',
    kind: 'income',
    title: 'Salário do Caio',
  }),
  series('ws-caio', {
    accountId: 'acc-caio',
    amounts: everyMonth(200_000),
    categoryId: 'cat-caio-home',
    day: 6,
    id: 'caio-home',
    title: 'Parte do Caio na casa',
  }),
  series('ws-caio', {
    accountId: 'acc-caio',
    amounts: everyMonth(9000),
    categoryId: 'cat-caio-sports',
    day: 11,
    id: 'caio-football',
    title: 'Futebol de quinta',
  }),
  entry('ws-caio', {
    accountId: 'acc-caio',
    amountCents: 64_000,
    categoryId: 'cat-caio-music',
    date: '2026-12-18',
    id: 'caio-guitar',
    notes: 'Surpresa: não contar para a Helena.',
    title: 'Violão usado',
  }),
].flat()

const moves = [...home, ...helena, ...caio]

/** Every invoice due before today was paid in full, on its due day. */
const invoicePayments = cards.flatMap((card) =>
  invoicesOf(card, moves, today)
    .filter(({ dueOn, totalCents }) => dueOn < today && totalCents > 0)
    .map(({ dueOn, month, totalCents }): Transaction => ({
      accountId: card.payingAccountId,
      amountCents: totalCents,
      cardId: card.id,
      categoryId: null,
      counterpartAccountId: null,
      date: dueOn,
      entryId: `payment-${card.id}-${month}`,
      id: `payment-${card.id}-${month}`,
      installment: null,
      invoiceMonth: month,
      kind: 'invoice_payment',
      notes: '',
      paidById: null,
      recurring: false,
      status: 'settled',
      tagIds: [],
      title: `Pagamento da fatura ${card.name}`,
      workspaceId: card.workspaceId,
    })),
)

export const transactions: Transaction[] = [...moves, ...invoicePayments]
