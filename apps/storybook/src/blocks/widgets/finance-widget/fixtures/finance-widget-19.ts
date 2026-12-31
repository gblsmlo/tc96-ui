import type {
  FinanceWidget19Bill,
  FinanceWidget19Props,
} from '@tc96/blocks/widgets/finance-widget/finance-widget-19'

type MonthlyBill = Omit<FinanceWidget19Bill, 'date' | 'id'> & {
  day: string
  lastMonth?: string
}

const monthlyBills: readonly MonthlyBill[] = [
  { amount: 2400, categoryId: 'home', day: '05', name: 'Aluguel' },
  { amount: 620, categoryId: 'home', day: '05', name: 'Condomínio' },
  { amount: 890, categoryId: 'health', day: '05', name: 'Plano de saúde' },
  { amount: 1450, categoryId: 'education', day: '08', name: 'Escola' },
  { amount: 218, categoryId: 'utilities', day: '10', name: 'Energia' },
  { amount: 96, categoryId: 'utilities', day: '10', name: 'Água' },
  { amount: 129, categoryId: 'utilities', day: '12', name: 'Internet' },
  { amount: 140, categoryId: 'health', day: '15', name: 'Academia' },
  {
    amount: 380,
    categoryId: 'education',
    day: '15',
    lastMonth: '2026-12',
    name: 'Inglês',
  },
  { amount: 59, categoryId: 'subscriptions', day: '18', name: 'Streaming' },
  { amount: 35, categoryId: 'subscriptions', day: '18', name: 'Música' },
  { amount: 74, categoryId: 'utilities', day: '20', name: 'Gás' },
  { amount: 165, categoryId: 'utilities', day: '22', name: 'Celular' },
  { amount: 49, categoryId: 'subscriptions', day: '28', name: 'Armazenamento' },
]

const months = [
  '2026-10',
  '2026-11',
  '2026-12',
  '2027-01',
  '2027-02',
  '2027-03',
  '2027-04',
  '2027-05',
  '2027-06',
]

export const financeWidget19Args = {
  bills: months.flatMap((month) =>
    monthlyBills
      .filter(({ lastMonth }) => !lastMonth || month <= lastMonth)
      .map(({ amount, categoryId, day, name }) => ({
        amount,
        categoryId,
        date: `${month}-${day}`,
        id: `${month}-${name}`,
        name,
      })),
  ),
  categories: [
    { id: 'home', label: 'Moradia' },
    { id: 'utilities', label: 'Consumo' },
    { id: 'education', label: 'Educação' },
    { id: 'health', label: 'Saúde' },
    { id: 'subscriptions', label: 'Assinaturas' },
  ],
  format: { currency: 'BRL', locale: 'pt-BR' },
  month: '2026-12',
  title: 'Contas a pagar',
} satisfies FinanceWidget19Props
