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
import type {
  ChatInit6Action,
  ChatInit6Activity,
  ChatInit6ActivityType,
  ChatInit6Deadline,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-6'
import type { ChatChip } from '@tc96/blocks/ai-agents/shared/chat-composer/types'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

const DueIcon = propertyIcons.due

export const legalNow = new Date('2026-12-02T17:00:00Z')

export const deadlinesOfToday: ChatInit6Deadline[] = [
  {
    dueAt: '2026-12-02T21:00:00Z',
    href: '#prazo-parecer',
    id: 'prazo-parecer',
    subject: 'Clínica Vida Plena',
    title: 'Parecer do contrato de locação',
  },
  {
    dueAt: '2026-12-03T02:59:00Z',
    href: '#prazo-601',
    id: 'prazo-601',
    subject: 'Moinho Santa Clara',
    title: 'Réplica à contestação',
  },
]

export const deadlineChips: ChatChip[] = deadlinesOfToday.map(
  ({ id, title }) => ({
    icon: <DueIcon aria-hidden="true" />,
    id,
    label: title,
  }),
)

export const legalActions: ChatInit6Action[] = [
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

export const legalActivityTypes: ChatInit6ActivityType[] = [
  {
    icon: <NewspaperIcon aria-hidden="true" />,
    id: 'publication',
    label: 'Publicações',
    tone: 'info',
  },
  {
    icon: <SealCheckIcon aria-hidden="true" />,
    id: 'approval',
    label: 'Aprovações',
    tone: 'purple',
  },
  {
    icon: <AtIcon aria-hidden="true" />,
    id: 'mention',
    label: 'Menções',
    tone: 'teal',
  },
  {
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Tarefas',
    tone: 'warning',
  },
  {
    icon: <ChatCircleIcon aria-hidden="true" />,
    id: 'conversation',
    label: 'Conversas',
    tone: 'neutral',
  },
]

export const legalActivities: ChatInit6Activity[] = [
  {
    createdAt: '2026-12-02T16:40:00Z',
    href: '#intimacao-transvale',
    id: 'intimacao-transvale',
    statusId: 'pending',
    title: 'Intimação no processo da TransVale',
    typeId: 'publication',
    unread: true,
  },
  {
    createdAt: '2026-12-02T15:10:00Z',
    href: '#honorarios',
    id: 'honorarios',
    statusId: 'pending',
    title: 'Aprovar os honorários da Clínica Vida Plena',
    typeId: 'approval',
    unread: true,
  },
  {
    createdAt: '2026-12-02T14:25:00Z',
    href: '#mencao-rafael',
    id: 'mencao-rafael',
    title: 'Rafael citou você na contestação da TransVale',
    typeId: 'mention',
    unread: true,
  },
  {
    createdAt: '2026-12-02T12:30:00Z',
    href: '#documentos-moinho',
    id: 'documentos-moinho',
    statusId: 'in-progress',
    title: 'Juntar as notas fiscais do Moinho Santa Clara',
    typeId: 'task',
  },
  {
    createdAt: '2026-12-01T20:15:00Z',
    href: '#tese-replica',
    id: 'tese-replica',
    title: 'Argumentos para a réplica do Moinho',
    typeId: 'conversation',
  },
  {
    createdAt: '2026-12-01T17:00:00Z',
    href: '#apelacao',
    id: 'apelacao',
    statusId: 'done',
    title: 'Protocolo da apelação da TransVale',
    typeId: 'task',
  },
  {
    createdAt: '2026-11-30T13:00:00Z',
    href: '#pauta-audiencia',
    id: 'pauta-audiencia',
    title: 'Pauta da audiência de conciliação',
    typeId: 'conversation',
  },
]
