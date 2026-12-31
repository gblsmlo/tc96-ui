import {
  AtIcon,
  CalendarPlusIcon,
  ChatCircleIcon,
  CheckSquareIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  NewspaperIcon,
  SealCheckIcon,
} from '@phosphor-icons/react'
import { propertyToneColor } from '@tc96/core/property-tone'
import type { ChatAction } from '../../fixtures/chat-composer.tsx'
import { type Activity, activityStatuses } from './chat-init-5.tsx'

export const legalGreeting = 'Oi, Beatriz. O que vamos resolver hoje?'

export const deadlines = [
  {
    dueAt: '2026-12-02T21:00:00Z',
    href: '#prazo-parecer',
    id: 'prazo-parecer',
    remaining: 'em 4 horas',
    subject: 'Clínica Vida Plena',
    title: 'Parecer do contrato de locação',
  },
  {
    dueAt: '2026-12-03T02:59:00Z',
    href: '#prazo-601',
    id: 'prazo-601',
    remaining: 'em 10 horas',
    subject: 'Moinho Santa Clara',
    title: 'Réplica à contestação',
  },
]

export const legalActions: ChatAction[] = [
  {
    icon: <FileTextIcon aria-hidden="true" />,
    id: 'draft',
    label: 'Redigir peça',
    prompt:
      'Você vai me ajudar a redigir uma peça. Pergunte o que faltar entre processo, tipo de peça, fatos e pedidos. Cite a fonte de cada lei e decisão, e avise o que não conseguiu confirmar.\n\nPeça: ',
  },
  {
    icon: <MagnifyingGlassIcon aria-hidden="true" />,
    id: 'case',
    label: 'Consultar processo',
    prompt:
      'Resuma o andamento deste processo: última movimentação, próximos prazos e o que depende de nós.\n\nNúmero do processo: ',
  },
  {
    icon: <NewspaperIcon aria-hidden="true" />,
    id: 'publication',
    label: 'Resumir publicação',
    prompt:
      'Resuma esta publicação em linguagem simples, diga se ela abre prazo e qual seria, e peça a minha confirmação antes de lançar.\n\nPublicação: ',
  },
  {
    icon: <CalendarPlusIcon aria-hidden="true" />,
    id: 'deadline',
    label: 'Lançar prazo',
    prompt:
      'Você vai me ajudar a lançar um prazo. Pergunte o que faltar entre processo, tipo, data fatal e responsável. Mostre um resumo e só lance depois que eu confirmar.\n\nPrazo: ',
  },
]

export const legalActivityTypes = {
  publication: {
    color: propertyToneColor.info,
    icon: <NewspaperIcon aria-hidden="true" />,
    id: 'publication',
    label: 'Publicações',
  },
  approval: {
    color: propertyToneColor.purple,
    icon: <SealCheckIcon aria-hidden="true" />,
    id: 'approval',
    label: 'Aprovações',
  },
  mention: {
    color: propertyToneColor.teal,
    icon: <AtIcon aria-hidden="true" />,
    id: 'mention',
    label: 'Menções',
  },
  task: {
    color: propertyToneColor.warning,
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Tarefas',
  },
  conversation: {
    color: propertyToneColor.neutral,
    icon: <ChatCircleIcon aria-hidden="true" />,
    id: 'conversation',
    label: 'Conversas',
  },
}

export const legalActivities: Activity[] = [
  {
    createdAt: '2026-12-02T16:40:00Z',
    href: '#intimacao-transvale',
    id: 'intimacao-transvale',
    status: activityStatuses.pending,
    title: 'Intimação no processo da TransVale',
    type: legalActivityTypes.publication,
    unread: true,
    when: 'há 20 minutos',
  },
  {
    createdAt: '2026-12-02T15:10:00Z',
    href: '#honorarios',
    id: 'honorarios',
    status: activityStatuses.pending,
    title: 'Aprovar os honorários da Clínica Vida Plena',
    type: legalActivityTypes.approval,
    unread: true,
    when: 'há 2 horas',
  },
  {
    createdAt: '2026-12-02T14:25:00Z',
    href: '#mencao-rafael',
    id: 'mencao-rafael',
    title: 'Rafael citou você na contestação da TransVale',
    type: legalActivityTypes.mention,
    unread: true,
    when: 'há 3 horas',
  },
  {
    createdAt: '2026-12-02T12:30:00Z',
    href: '#documentos-moinho',
    id: 'documentos-moinho',
    status: activityStatuses.inProgress,
    title: 'Juntar as notas fiscais do Moinho Santa Clara',
    type: legalActivityTypes.task,
    unread: false,
    when: 'há 4 horas',
  },
  {
    createdAt: '2026-12-01T20:15:00Z',
    href: '#tese-replica',
    id: 'tese-replica',
    title: 'Argumentos para a réplica do Moinho',
    type: legalActivityTypes.conversation,
    unread: false,
    when: 'há 21 horas',
  },
  {
    createdAt: '2026-12-01T17:00:00Z',
    href: '#apelacao',
    id: 'apelacao',
    status: activityStatuses.done,
    title: 'Protocolo da apelação da TransVale',
    type: legalActivityTypes.task,
    unread: false,
    when: 'ontem',
  },
  {
    createdAt: '2026-11-30T13:00:00Z',
    href: '#pauta-audiencia',
    id: 'pauta-audiencia',
    title: 'Pauta da audiência de conciliação',
    type: legalActivityTypes.conversation,
    unread: false,
    when: 'anteontem',
  },
]
