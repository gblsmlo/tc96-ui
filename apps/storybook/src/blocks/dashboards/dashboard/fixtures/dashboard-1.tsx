import {
  CalendarBlankIcon,
  HouseIcon,
  NewspaperIcon,
} from '@phosphor-icons/react'
import { dashboard1Texts } from '@tc96/locales/pt-BR/blocks/dashboards/dashboard'
import type {
  ActivityEntry,
  ShellNavGroup,
  ShellUser,
  ShellWorkspace,
} from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

const CaseIcon = propertyIcons.case
const ClientIcon = propertyIcons.client
const DueIcon = propertyIcons.due
const MeetingIcon = propertyIcons.meeting

export const workspaces: ShellWorkspace[] = [
  { description: 'Direito bancário', id: 'north', name: 'Nogueira Advogados' },
]

export const user: ShellUser = {
  email: 'marcos@example.com',
  name: 'Marcos Lima',
}

export const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#painel',
        icon: <HouseIcon aria-hidden="true" />,
        title: dashboard1Texts.title,
      },
      {
        href: '#prazos',
        icon: <DueIcon aria-hidden="true" />,
        title: dashboard1Texts.navigation.deadlines,
      },
      {
        href: '#publicacoes',
        icon: <NewspaperIcon aria-hidden="true" />,
        title: dashboard1Texts.navigation.publications,
      },
      {
        href: '#agenda',
        icon: <CalendarBlankIcon aria-hidden="true" />,
        title: dashboard1Texts.navigation.appointments,
      },
      {
        href: '#processos',
        icon: <CaseIcon aria-hidden="true" />,
        title: dashboard1Texts.navigation.cases,
      },
      {
        href: '#clientes',
        icon: <ClientIcon aria-hidden="true" />,
        title: dashboard1Texts.navigation.clients,
      },
    ],
  },
]

const { queues: queueLabels } = dashboard1Texts.deadlines

export const queues = [
  { label: queueLabels.next, value: 'next' },
  { label: queueLabels.mine, value: 'mine' },
  { label: queueLabels.overdue, value: 'overdue' },
] as const

export type Queue = (typeof queues)[number]['value']

interface Deadline {
  case: string
  id: string
  left: string
  queues: readonly Queue[]
  status: 'default' | 'error' | 'warning'
  title: string
}

export const deadlines: Deadline[] = [
  {
    case: 'Helena Prado x Banco Aurora',
    id: 'reply',
    left: 'Venceu há 2 dias',
    queues: ['mine', 'overdue'],
    status: 'error',
    title: 'Réplica',
  },
  {
    case: 'Otávio Meireles x Banco Sul',
    id: 'documents',
    left: 'Venceu ontem',
    queues: ['overdue'],
    status: 'error',
    title: 'Juntada de documentos',
  },
  {
    case: 'Clínica Vida Plena x Seguradora Norte',
    id: 'defense',
    left: 'Vence hoje',
    queues: ['mine', 'next'],
    status: 'warning',
    title: 'Contestação',
  },
  {
    case: 'Moinho Santa Clara x TransVale',
    id: 'appeal',
    left: 'Vence hoje',
    queues: ['next'],
    status: 'warning',
    title: 'Apelação',
  },
  {
    case: 'Rita Campos x Banco Aurora',
    id: 'clarification',
    left: 'Vence hoje',
    queues: ['next'],
    status: 'warning',
    title: 'Embargos de declaração',
  },
  {
    case: 'Helena Prado x Banco Aurora',
    id: 'evidence',
    left: 'Amanhã',
    queues: ['mine', 'next'],
    status: 'default',
    title: 'Especificação de provas',
  },
  {
    case: 'João Viana x Financeira Leste',
    id: 'statement',
    left: 'Amanhã',
    queues: ['mine', 'next'],
    status: 'default',
    title: 'Manifestação sobre o laudo',
  },
  {
    case: 'TransVale x Município de Sobral',
    id: 'counter',
    left: 'Amanhã',
    queues: ['next'],
    status: 'default',
    title: 'Contrarrazões',
  },
  {
    case: 'Lúcia Barros x Banco Sul',
    id: 'calculation',
    left: 'Amanhã',
    queues: ['next'],
    status: 'default',
    title: 'Impugnação aos cálculos',
  },
]

export const appointments = [
  {
    description: 'Amanhã, 14:00 · Helena Prado x Banco Aurora · 2ª Vara Cível',
    icon: <CaseIcon aria-hidden="true" />,
    id: 'conciliation',
    title: 'Audiência de conciliação',
  },
  {
    description: 'Seg., 10:30 · Otávio Meireles',
    icon: <MeetingIcon aria-hidden="true" />,
    id: 'client',
    title: 'Reunião com o cliente',
  },
  {
    description: 'Ter., 09:00 · TransVale x Município de Sobral · 1ª Vara',
    icon: <CaseIcon aria-hidden="true" />,
    id: 'instruction',
    title: 'Audiência de instrução',
  },
]

export const courts = [
  { id: 'tjce', label: 'TJCE' },
  { id: 'tjsp', label: 'TJSP' },
  { id: 'trt7', label: 'TRT7' },
]

export const updatesClock = {
  now: new Date('2026-12-10T12:00:00.000Z'),
  timeZone: 'America/Sao_Paulo',
}

const court = (id: string, label: string) => ({
  icon: 'case' as const,
  id,
  kind: 'system' as const,
  label,
})

export const updates = [
  {
    actor: court('tjce', 'TJCE'),
    at: '2026-12-10T10:40:00.000Z',
    id: 'conclusion',
    kind: 'action',
    object: 'Helena Prado x Banco Aurora',
    preposition: 'em',
    subject: 'autos conclusos',
    verb: 'registrou',
  },
  {
    actor: court('trt7', 'TRT7'),
    at: '2026-12-09T18:20:00.000Z',
    id: 'report',
    kind: 'action',
    object: 'João Viana x Financeira Leste',
    preposition: 'em',
    subject: 'o laudo',
    verb: 'juntou',
  },
  {
    actor: court('tjsp', 'TJSP'),
    at: '2026-12-09T14:05:00.000Z',
    id: 'order',
    kind: 'action',
    object: 'Lúcia Barros x Banco Sul',
    preposition: 'em',
    subject: 'um despacho',
    verb: 'publicou',
  },
] satisfies ActivityEntry[]
