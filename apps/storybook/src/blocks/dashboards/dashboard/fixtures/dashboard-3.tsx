import {
  ArrowsLeftRightIcon,
  BuildingsIcon,
  CalculatorIcon,
  CarIcon,
  CloudIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  DropIcon,
  FireIcon,
  FirstAidIcon,
  ForkKnifeIcon,
  GiftIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  HouseIcon,
  LightningIcon,
  MonitorPlayIcon,
  ShoppingCartIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { dashboard3Texts } from '@tc96/locales/pt-BR/blocks/dashboards/dashboard'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import type { ShellNavGroup, ShellUser, ShellWorkspace } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

const WalletIcon = propertyIcons.balance

export const homes: ShellWorkspace[] = [
  { description: 'Família Prado', id: 'home', name: 'Casa' },
  { description: 'Só você', id: 'private', name: 'Separada' },
]

export const member: ShellUser = {
  email: 'helena@example.com',
  name: 'Helena Prado',
}

const { navigation: homePages } = dashboard3Texts

export const homeNavigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#visao-geral',
        icon: <HouseIcon aria-hidden="true" />,
        title: dashboard3Texts.title,
      },
      {
        href: '#transacoes',
        icon: <ArrowsLeftRightIcon aria-hidden="true" />,
        title: homePages.transactions,
      },
      {
        href: '#contas',
        icon: <WalletIcon aria-hidden="true" />,
        title: homePages.accounts,
      },
      {
        href: '#cartoes',
        icon: <CreditCardIcon aria-hidden="true" />,
        title: homePages.cards,
      },
      {
        href: '#orcamento',
        icon: <CalculatorIcon aria-hidden="true" />,
        title: homePages.budget,
      },
      {
        href: '#metas',
        icon: <TargetIcon aria-hidden="true" />,
        title: homePages.goals,
      },
    ],
  },
]

export const homeTransactions = [
  {
    amount: -386,
    category: 'Mercado',
    day: 'hoje',
    icon: <ShoppingCartIcon />,
    id: 'market',
    name: 'Mercado Central',
    status: vocabulary.state.pending,
  },
  {
    amount: -165,
    category: 'Consumo',
    day: 'ontem',
    icon: <DeviceMobileIcon />,
    id: 'phone',
    name: 'Celular',
  },
  {
    amount: -96,
    category: 'Saúde',
    day: '21 de dez.',
    icon: <FirstAidIcon />,
    id: 'pharmacy',
    name: 'Farmácia',
  },
  {
    amount: -74,
    category: 'Consumo',
    day: '20 de dez.',
    icon: <FireIcon />,
    id: 'gas',
    name: 'Gás',
  },
  {
    amount: -420,
    category: 'Presentes',
    day: '19 de dez.',
    icon: <GiftIcon />,
    id: 'gifts',
    name: 'Loja do Bairro',
  },
  {
    amount: -59,
    category: 'Assinaturas',
    day: '18 de dez.',
    icon: <MonitorPlayIcon />,
    id: 'streaming',
    name: 'Streaming',
  },
  {
    amount: -268,
    category: 'Mercado',
    day: '16 de dez.',
    icon: <ShoppingCartIcon />,
    id: 'market-16',
    name: 'Mercado Central',
  },
]

export const transactionCategories = [
  'Assinaturas',
  'Consumo',
  'Mercado',
  'Presentes',
  'Saúde',
]

export const homePayables = [
  {
    amount: 49,
    due: { day: 28, month: 12, year: 2026 },
    icon: <CloudIcon />,
    id: 'storage',
    name: 'Armazenamento',
  },
  {
    amount: 2400,
    due: { day: 5, month: 1, year: 2027 },
    icon: <HouseIcon />,
    id: 'rent',
    name: 'Aluguel',
  },
  {
    amount: 620,
    due: { day: 5, month: 1, year: 2027 },
    icon: <BuildingsIcon />,
    id: 'condominium',
    name: 'Condomínio',
  },
  {
    amount: 890,
    due: { day: 5, month: 1, year: 2027 },
    icon: <HeartbeatIcon />,
    id: 'health-plan',
    name: 'Plano de saúde',
  },
  {
    amount: 1450,
    due: { day: 8, month: 1, year: 2027 },
    icon: <GraduationCapIcon />,
    id: 'school',
    name: 'Escola',
  },
  {
    amount: 218,
    due: { day: 10, month: 1, year: 2027 },
    icon: <LightningIcon />,
    id: 'power',
    name: 'Energia',
  },
  {
    amount: 96,
    due: { day: 10, month: 1, year: 2027 },
    icon: <DropIcon />,
    id: 'water',
    name: 'Água',
  },
]

export const budgetCategories = [
  {
    icon: <ForkKnifeIcon />,
    id: 'dining',
    label: 'Restaurantes',
    left: 0,
    limit: 400,
    over: 15,
    spent: 415,
  },
  {
    icon: <GiftIcon />,
    id: 'gifts',
    label: 'Presentes',
    left: 80,
    limit: 500,
    spent: 420,
  },
  {
    icon: <ShoppingCartIcon />,
    id: 'groceries',
    label: 'Mercado',
    left: 248,
    limit: 1400,
    spent: 1152,
  },
  {
    icon: <FirstAidIcon />,
    id: 'pharmacy',
    label: 'Farmácia',
    left: 54,
    limit: 150,
    spent: 96,
  },
  {
    icon: <CarIcon />,
    id: 'transport',
    label: 'Transporte',
    left: 150,
    limit: 300,
    spent: 150,
  },
]

export const spendingCategories = [
  { id: 'groceries', label: 'Mercado' },
  { id: 'dining', label: 'Restaurantes' },
  { id: 'transport', label: 'Transporte' },
  { id: 'gifts', label: 'Presentes' },
]

const spent = (
  date: string,
  name: string,
  categoryId: string,
  amount: number,
) => ({ amount, categoryId, date, id: `${date}-${name}`, name })

export const monthSpending = [
  spent('2026-11-03', 'Mercado Central', 'groceries', 204),
  spent('2026-11-07', 'Cantina da Praça', 'dining', 168),
  spent('2026-11-14', 'Mercado Central', 'groceries', 287),
  spent('2026-11-25', 'Mercado Central', 'groceries', 342),
  spent('2026-11-29', 'Posto Avenida', 'transport', 118),
  spent('2026-12-02', 'Mercado Central', 'groceries', 186),
  spent('2026-12-04', 'Posto Avenida', 'transport', 92),
  spent('2026-12-06', 'Cantina da Praça', 'dining', 240),
  spent('2026-12-09', 'Mercado Central', 'groceries', 312),
  spent('2026-12-11', 'Aplicativo de corrida', 'transport', 58),
  spent('2026-12-13', 'Pizzaria do Bairro', 'dining', 175),
  spent('2026-12-16', 'Mercado Central', 'groceries', 268),
  spent('2026-12-19', 'Loja do Bairro', 'gifts', 420),
  spent('2026-12-21', 'Farmácia', 'health', 96),
  spent('2026-12-23', 'Mercado Central', 'groceries', 386),
]
