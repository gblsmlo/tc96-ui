import {
  ArrowsLeftRightIcon,
  BuildingsIcon,
  CalculatorIcon,
  ChartBarIcon,
  HouseIcon,
  MegaphoneIcon,
  MonitorIcon,
  ReceiptIcon,
  WifiHighIcon,
} from '@phosphor-icons/react'
import { dashboard2Texts } from '@tc96/locales/pt-BR/blocks/dashboards/dashboard'
import type { ShellNavGroup, ShellUser } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

const AccountIcon = propertyIcons.account
const CaseIcon = propertyIcons.case
const ChargeIcon = propertyIcons.charge
const ContractIcon = propertyIcons.contract
const PeopleIcon = propertyIcons.client
const PersonIcon = propertyIcons.person

export const partner: ShellUser = {
  email: 'beatriz@example.com',
  name: 'Beatriz Nogueira',
}

const { navigation: pages } = dashboard2Texts

export const financeNavigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#painel',
        icon: <HouseIcon aria-hidden="true" />,
        title: dashboard2Texts.title,
      },
      {
        href: '#lancamentos',
        icon: <ArrowsLeftRightIcon aria-hidden="true" />,
        title: pages.entries,
      },
      {
        href: '#cobranca',
        icon: <ChargeIcon aria-hidden="true" />,
        title: pages.charges,
      },
      {
        href: '#fluxo-de-caixa',
        icon: <ChartBarIcon aria-hidden="true" />,
        title: pages.cashFlow,
      },
      {
        href: '#extrato',
        icon: <AccountIcon aria-hidden="true" />,
        title: pages.statement,
      },
      {
        href: '#contratos',
        icon: <ContractIcon aria-hidden="true" />,
        title: pages.contracts,
      },
    ],
  },
]

export const charges = [
  {
    amount: 2400,
    client: 'Helena Prado',
    due: 'Venceu há 12 dias',
    icon: <PersonIcon />,
    id: 'helena',
    installment: { count: 5, number: 3 },
    overdue: true,
  },
  {
    amount: 1900,
    client: 'Otávio Meireles',
    due: 'Venceu há 5 dias',
    icon: <PersonIcon />,
    id: 'otavio',
    installment: { count: 10, number: 4 },
    overdue: true,
  },
  {
    amount: 1500,
    client: 'Rita Campos',
    due: 'Venceu ontem',
    icon: <PersonIcon />,
    id: 'rita',
    installment: { count: 6, number: 2 },
    overdue: true,
  },
  {
    amount: 1200,
    client: 'João Viana',
    due: 'Vence amanhã',
    icon: <PersonIcon />,
    id: 'joao',
    installment: { count: 8, number: 7 },
    overdue: false,
  },
  {
    amount: 3000,
    client: 'Clínica Vida Plena',
    due: 'Vence em 3 dias',
    icon: <BuildingsIcon />,
    id: 'clinica',
    installment: { count: 12, number: 1 },
    overdue: false,
  },
  {
    amount: 2100,
    client: 'Moinho Santa Clara',
    due: 'Vence em 5 dias',
    icon: <BuildingsIcon />,
    id: 'moinho',
    installment: { count: 12, number: 6 },
    overdue: false,
  },
  {
    amount: 1600,
    client: 'Lúcia Barros',
    due: 'Vence em 6 dias',
    icon: <PersonIcon />,
    id: 'lucia',
    installment: { count: 4, number: 2 },
    overdue: false,
  },
  {
    amount: 4300,
    client: 'TransVale',
    due: 'Vence em 8 dias',
    icon: <BuildingsIcon />,
    id: 'transvale',
    installment: { count: 6, number: 3 },
    overdue: false,
  },
]

export const payables = [
  {
    amount: 3100,
    due: 'Hoje',
    icon: <HouseIcon />,
    id: 'rent',
    name: 'Aluguel do escritório',
  },
  {
    amount: 1450,
    due: 'Sábado',
    icon: <CaseIcon />,
    id: 'fees',
    name: 'Custas processuais',
  },
  {
    amount: 4200,
    due: 'Segunda-feira',
    icon: <PeopleIcon />,
    id: 'payroll',
    name: 'Folha',
  },
  {
    amount: 1260,
    due: 'Terça-feira',
    icon: <MonitorIcon />,
    id: 'software',
    name: 'Sistemas',
  },
  {
    amount: 2450,
    due: 'Quarta-feira',
    icon: <ReceiptIcon />,
    id: 'tax',
    name: 'DAS de novembro',
  },
  {
    amount: 650,
    due: '20 de dez.',
    icon: <CalculatorIcon />,
    id: 'accountant',
    name: 'Contador',
  },
  {
    amount: 190,
    due: '22 de dez.',
    icon: <WifiHighIcon />,
    id: 'internet',
    name: 'Internet',
  },
  {
    amount: 900,
    due: '28 de dez.',
    icon: <MegaphoneIcon />,
    id: 'marketing',
    name: 'Anúncios',
  },
]

export const clientMoney = {
  held: [
    {
      amount: 1800,
      client: 'Otávio Meireles',
      icon: <PersonIcon />,
      id: 'otavio',
      origin: 'Alvará de 28 de nov.',
    },
    {
      amount: 2650,
      client: 'Moinho Santa Clara',
      icon: <BuildingsIcon />,
      id: 'moinho',
      origin: 'Acordo de 3 de dez.',
    },
    {
      amount: 1220,
      client: 'Rita Campos',
      icon: <PersonIcon />,
      id: 'rita',
      origin: 'Acordo de 4 de dez.',
    },
    {
      amount: 4200,
      client: 'Helena Prado',
      icon: <PersonIcon />,
      id: 'helena',
      origin: 'Alvará de 8 de dez.',
    },
  ],
  total: 9870,
}

const months = (month: number, year = 2026) => ({ day: 1, month, year })

export const cashFlowMonths = [
  { expenses: 33200, forecast: false, income: 46300, month: months(10) },
  { expenses: 34900, forecast: false, income: 39800, month: months(11) },
  { expenses: 31860, forecast: false, income: 41200, month: months(12) },
  { expenses: 37500, forecast: true, income: 44000, month: months(1, 2027) },
  { expenses: 36200, forecast: true, income: 38000, month: months(2, 2027) },
  { expenses: 37000, forecast: true, income: 42500, month: months(3, 2027) },
]
