import {
  BriefcaseIcon,
  CarIcon,
  CurrencyBtcIcon,
  DiamondIcon,
  ForkKnifeIcon,
  HouseIcon,
  ShoppingCartIcon,
  WifiHighIcon,
} from '@phosphor-icons/react'
import type { StatusType, WidgetProps, WidgetStat } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const financeControls = {
  include: [
    'density',
    'variant',
    'pending',
    'error',
  ] satisfies (keyof WidgetProps)[],
}

export const budget = {
  categories: [
    {
      icon: <ForkKnifeIcon />,
      id: 'dining',
      label: 'Restaurantes',
      limit: 250,
      over: 68.4,
      spent: 318.4,
    },
    {
      icon: <HouseIcon />,
      id: 'housing',
      label: 'Moradia',
      left: 0,
      limit: 1800,
      spent: 1800,
    },
    {
      icon: <ShoppingCartIcon />,
      id: 'groceries',
      label: 'Mercado',
      left: 187.65,
      limit: 600,
      spent: 412.35,
    },
    {
      icon: <CarIcon />,
      id: 'transport',
      label: 'Transporte',
      left: 153.8,
      limit: 300,
      spent: 146.2,
    },
  ],
  left: 273.05,
  limit: 2950,
}

export const cashFlow = {
  expenses: 116830,
  income: 158600,
  months: [
    { expenses: 38200, income: 52400, label: 'mar.' },
    { expenses: 41650, income: 48900, label: 'abr.' },
    { expenses: 36980, income: 57300, label: 'mai.' },
  ],
  net: 41770,
}

export const invoices = {
  statuses: [
    {
      color: 'var(--success)',
      count: 18,
      id: 'paid',
      label: 'Pagas',
      share: '62%',
      value: 64200,
    },
    {
      color: 'var(--warning)',
      count: 7,
      id: 'due',
      label: 'A vencer',
      share: '23%',
      value: 23850,
    },
    {
      color: 'var(--destructive)',
      count: 3,
      id: 'overdue',
      label: 'Vencidas',
      share: '9%',
      value: 9400,
    },
    {
      color: 'var(--info)',
      count: 4,
      id: 'draft',
      label: 'Rascunhos',
      share: '6%',
      value: 6100,
    },
  ],
  total: 103550,
}

export const marketShare = [
  {
    change: 0.0044,
    color: '#f7931a',
    id: 'btc',
    label: 'Bitcoin',
    share: '66%',
    value: 66,
  },
  {
    change: 0.0056,
    color: '#7b91f0',
    id: 'eth',
    label: 'Ethereum',
    share: '20%',
    value: 20,
  },
  {
    change: 0.0102,
    color: 'var(--muted-foreground)',
    id: 'other',
    label: 'Outros',
    share: '14%',
    value: 14,
  },
]

export const assets = [
  {
    color: '#f7931a',
    dayChange: '24h: +R$ 500,00',
    icon: <CurrencyBtcIcon />,
    id: 'btc',
    name: 'Bitcoin',
    value: 'R$ 115.485,04',
  },
  {
    color: '#627eea',
    dayChange: '24h: -R$ 56,10',
    icon: <DiamondIcon />,
    id: 'eth',
    name: 'Ethereum',
    value: 'R$ 4.510,64',
  },
] as const

export const assetPeriods = [
  { label: '15m', value: '15m' },
  { label: '30m', value: '30m' },
  { label: '1h', value: '1h' },
  { label: '24h', value: '24h' },
] as const

export type AssetPeriod = (typeof assetPeriods)[number]['value']

export const assetChanges: Record<
  AssetPeriod,
  Record<(typeof assets)[number]['id'], number>
> = {
  '15m': { btc: -0.0004, eth: 0.0011 },
  '30m': { btc: 0.0009, eth: -0.0016 },
  '1h': { btc: 0.0021, eth: 0 },
  '24h': { btc: 0.0043, eth: -0.0123 },
}

export const riskStats: WidgetStat[] = [
  { id: 'score', label: 'Pontuação de risco', value: '72/100' },
  { id: 'suggestion', label: 'Sugestão', value: '15% BTC → ETH' },
]

export const transactions = [
  {
    amount: 4850,
    icon: <BriefcaseIcon />,
    id: 'salary',
    meta: 'Salário · 30 mai.',
    name: 'Northwind Labs',
  },
  {
    amount: -1800,
    icon: <HouseIcon />,
    id: 'rent',
    meta: 'Moradia · 31 mai.',
    name: 'Aluguel',
  },
  {
    amount: -86.4,
    icon: <ShoppingCartIcon />,
    id: 'market',
    meta: 'Mercado · 1 jun.',
    name: 'Mercado Central',
  },
  {
    amount: -5.75,
    icon: <ForkKnifeIcon />,
    id: 'coffee',
    meta: 'Restaurantes · 2 jun.',
    name: 'Café da Esquina',
    status: 'Pendente',
  },
]

export const moverStatuses = {
  delayed: 'warning',
  halted: 'error',
  live: 'success',
} as const satisfies Record<string, StatusType>

export type MoverStatus = keyof typeof moverStatuses

export const movers: {
  change: number
  id: string
  initials: string
  name: string
  price: number
  status: MoverStatus
}[] = [
  {
    change: 0.0421,
    id: 'aurora',
    initials: 'AE',
    name: 'Aurora Energia',
    price: 38.42,
    status: 'live',
  },
  {
    change: 0.0318,
    id: 'brisa',
    initials: 'BL',
    name: 'Brisa Logística',
    price: 12.5,
    status: 'live',
  },
  {
    change: -0.0275,
    id: 'cobalto',
    initials: 'CM',
    name: 'Cobalto Mineração',
    price: 96.1,
    status: 'delayed',
  },
  {
    change: -0.0612,
    id: 'delta',
    initials: 'DS',
    name: 'Delta Saúde',
    price: 7.85,
    status: 'halted',
  },
  {
    change: 0,
    id: 'eclipse',
    initials: 'EV',
    name: 'Eclipse Varejo',
    price: 21,
    status: 'live',
  },
]

export const balance = {
  change: 0.2631,
  months: [
    { label: 'dez.', value: 38200 },
    { label: 'jan.', value: 39950 },
    { label: 'fev.', value: 37810 },
    { label: 'mar.', value: 42400 },
    { label: 'abr.', value: 44890 },
    { label: 'mai.', value: 48250.75 },
  ],
  value: 48250.75,
}

export const freeToSpend = {
  amount: 770,
  days: 6,
  due: {
    amount: 189.9,
    icon: <WifiHighIcon />,
    name: 'Internet',
    note: 'Venceu dia 20',
  },
  perDay: 128,
}

export const monthParts = [
  { amount: 3940, id: 'bills', label: 'Contas fixas' },
  { amount: 2380, id: 'card', label: 'Cartão' },
  { amount: 1460, id: 'daily', label: 'Dia a dia' },
  { amount: 1250, id: 'goals', label: 'Guardar' },
  { amount: 770, highlighted: true, id: 'free', label: 'Livre' },
]

export const goal = { free: 600, saved: 600, target: 5400 }

export const goalPlans = [
  { endsOn: { day: 1, month: 1, year: 2027 }, monthly: 4800, over: 4200 },
  { endsOn: { day: 1, month: 2, year: 2027 }, monthly: 2400, over: 1800 },
  { endsOn: { day: 1, month: 3, year: 2027 }, monthly: 1600, over: 1000 },
  { endsOn: { day: 1, month: 4, year: 2027 }, monthly: 1200, over: 600 },
  { endsOn: { day: 1, month: 5, year: 2027 }, monthly: 960, over: 360 },
  { endsOn: { day: 1, month: 6, year: 2027 }, monthly: 800, over: 200 },
  { endsOn: { day: 1, month: 7, year: 2027 }, monthly: 686, over: 86 },
  { endsOn: { day: 1, month: 8, year: 2027 }, monthly: 600, over: 0 },
  { endsOn: { day: 1, month: 9, year: 2027 }, monthly: 534, over: 0 },
  { endsOn: { day: 1, month: 10, year: 2027 }, monthly: 480, over: 0 },
  { endsOn: { day: 1, month: 11, year: 2027 }, monthly: 437, over: 0 },
  { endsOn: { day: 1, month: 12, year: 2027 }, monthly: 400, over: 0 },
  { endsOn: { day: 1, month: 1, year: 2028 }, monthly: 370, over: 0 },
  { endsOn: { day: 1, month: 2, year: 2028 }, monthly: 343, over: 0 },
  { endsOn: { day: 1, month: 3, year: 2028 }, monthly: 320, over: 0 },
  { endsOn: { day: 1, month: 4, year: 2028 }, monthly: 300, over: 0 },
  { endsOn: { day: 1, month: 5, year: 2028 }, monthly: 283, over: 0 },
  { endsOn: { day: 1, month: 6, year: 2028 }, monthly: 267, over: 0 },
]

export const settlement = {
  amount: 340,
  from: { initials: 'R', name: 'Rafael' },
  people: [
    { id: 'camila', name: 'Camila', paid: 2140, share: 1800 },
    { id: 'rafael', name: 'Rafael', paid: 860, share: 1200 },
  ],
  scale: 2140,
  to: { initials: 'C', name: 'Camila' },
}

export const allowances = [
  { id: 'lia', initials: 'L', left: 30, name: 'Lia', total: 80 },
  { id: 'theo', initials: 'T', left: 52, name: 'Theo', total: 60 },
]

export const allowanceRequest = {
  amount: 45,
  name: 'Lia',
  reason: 'Cinema de sábado',
}

export const expenseCategories = [
  { icon: <ShoppingCartIcon />, id: 'market', label: 'Mercado' },
  { icon: <ForkKnifeIcon />, id: 'restaurants', label: 'Restaurantes' },
  { icon: <CarIcon />, id: 'transport', label: 'Transporte' },
  { icon: <HouseIcon />, id: 'home', label: 'Casa' },
]

export const expenses: {
  amount: number
  categoryId?: string
  id: string
  name: string
  note: string
  shared?: boolean
}[] = [
  {
    amount: 86.4,
    categoryId: 'market',
    id: 'market',
    name: 'Mercado Central',
    note: 'Hoje, cartão final 4021',
    shared: true,
  },
  {
    amount: 5.75,
    categoryId: 'restaurants',
    id: 'coffee',
    name: 'Café da Esquina',
    note: 'Hoje, cartão final 4021',
    shared: false,
  },
  {
    amount: 32.9,
    id: 'ride',
    name: 'Corrida até o centro',
    note: 'Ontem, cartão final 7733',
  },
]

export const wish = {
  delay: { goal: 'Viagem a Bariloche', months: 3 },
  free: 1200,
  missing: 3000,
  name: 'Sofá novo',
  price: 4200,
  saving: { monthly: 600, months: 7 },
}

export const voters: {
  avatarUrl: string
  id: string
  initials: string
  name: string
  vote: 'against' | 'for' | null
}[] = [
  {
    avatarUrl: avatarUrl('Helena'),
    id: 'helena',
    initials: 'H',
    name: 'Helena',
    vote: 'for',
  },
  {
    avatarUrl: avatarUrl('Rafael'),
    id: 'rafael',
    initials: 'R',
    name: 'Rafael',
    vote: 'for',
  },
  {
    avatarUrl: avatarUrl('Lia'),
    id: 'lia',
    initials: 'L',
    name: 'Lia',
    vote: 'against',
  },
  {
    avatarUrl: avatarUrl('Theo'),
    id: 'theo',
    initials: 'T',
    name: 'Theo',
    vote: null,
  },
]
