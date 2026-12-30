import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowSquareOutIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  type ActivityBrandMap,
  type ActivityDefinition,
  type ActivityEntry,
  type ActivityFeedProps,
  type ActivityValue,
  defineActivity,
  type RecordGroupActionMenuItem,
} from '@tc96/patterns'
import gmail from '@thesvg/icons/gmail'
import googleCalendar from '@thesvg/icons/google-calendar'
import whatsapp from '@thesvg/icons/whatsapp'
import { avatarUrl } from '../../test-utils/avatar-url.ts'

export const schema: ActivityDefinition = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar, agrupar e ordenar',
    filterSection: 'Filtrar',
    clearFilters: 'Limpar filtros',
    commented: 'comentou',
    edited: 'editado',
    empty: 'Nenhuma atividade',
    entryActions: 'Ações',
    kind: { action: 'Ações', comment: 'Comentários', connector: 'Conectores' },
  },
  connectors: [
    { id: 'gmail', label: 'Gmail', icon: 'email' },
    { id: 'google-calendar', label: 'Google Agenda', icon: 'calendar' },
    { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
    { id: 'webhook', label: 'Webhook', icon: 'webhook' },
  ],
  connectorStates: [
    { id: 'running', label: 'Em andamento', category: 'in-progress' },
    { id: 'scheduled', label: 'Agendado', category: 'in-review' },
    { id: 'sent', label: 'Enviado', category: 'done' },
    { id: 'received', label: 'Recebido', category: 'done' },
    { id: 'failed', label: 'Falhou', category: 'failed' },
    { id: 'canceled', category: 'canceled' },
  ],
  filters: [
    { id: 'kind', label: 'Tipo', allLabel: 'Todos' },
    { id: 'actor', label: 'Pessoa', allLabel: 'Todas' },
    { id: 'connector', label: 'Conector', allLabel: 'Todos' },
  ],
  groupBy: {
    label: 'Agrupar por',
    options: [
      { value: 'none', label: 'Nenhum' },
      { value: 'day', label: 'Dia' },
      { value: 'actor', label: 'Pessoa' },
      { value: 'kind', label: 'Tipo' },
    ],
    default: 'none',
  },
  sort: {
    label: 'Ordenar',
    options: [
      { value: 'newest', label: 'Mais recentes' },
      { value: 'oldest', label: 'Mais antigas' },
    ],
    default: 'newest',
  },
  comment: { variant: 'plain' },
})

export const people = [
  { id: 'marina', label: 'Marina Alves' },
  { id: 'rafael', label: 'Rafael Souza' },
] as const

const marina = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Alves'),
  kind: 'person',
  label: 'Marina Alves',
} as const

export const rafael = {
  id: 'rafael',
  imageUrl: avatarUrl('Rafael Souza'),
  kind: 'person',
  label: 'Rafael Souza',
} as const

export const now = new Date('2026-12-06T18:00:00.000Z')

export const timeZone = 'America/Sao_Paulo'

export const longDetail =
  'Assunto: Atualização do processo 0012345-67.2026.8.26.0100'

const failureDetail =
  'A autorização da conta expirou. Reconecte o Google Agenda.'

export const entries: readonly ActivityEntry[] = [
  {
    actor: marina,
    at: '2026-12-06T17:48:00.000Z',
    body: 'Anexei a procuração assinada. @Rafael Souza, pode revisar antes do protocolo?',
    id: 'comment',
    kind: 'comment',
  },
  {
    at: '2026-12-06T17:20:00.000Z',
    connector: 'gmail',
    detail: longDetail,
    id: 'gmail',
    kind: 'connector',
    object: 'Carlos Menezes',
    state: 'sent',
    verb: 'enviou e-mail para',
  },
  {
    actor: rafael,
    at: '2026-12-06T17:00:00.000Z',
    id: 'status',
    kind: 'action',
    object: 'Protocolado',
    preposition: 'para',
    subject: 'Status de Em análise',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-12-06T16:00:00.000Z',
    id: 'task',
    kind: 'action',
    subject: 'Revisar petição inicial',
    verb: 'concluiu',
  },
  {
    at: '2026-12-06T15:55:00.000Z',
    connector: 'google-calendar',
    detail: failureDetail,
    id: 'calendar',
    kind: 'connector',
    object: 'Audiência de conciliação',
    state: 'failed',
    verb: 'não criou',
  },
  {
    actor: { id: 'automation', kind: 'system', label: 'Automação' },
    at: '2026-12-05T21:20:00.000Z',
    id: 'automation',
    kind: 'action',
    object: 'Rafael Souza',
    preposition: 'a',
    subject: 'Responsável',
    verb: 'atribuiu',
  },
  {
    at: '2026-12-05T19:05:00.000Z',
    connector: 'whatsapp',
    detail: 'Envio em 08/12 às 09:00',
    id: 'whatsapp',
    kind: 'connector',
    object: 'Carlos Menezes',
    state: 'scheduled',
    verb: 'agendou mensagem para',
  },
  {
    actor: marina,
    at: '2026-12-05T12:12:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o registro',
  },
]

const actorIdOf = (entry: ActivityEntry) =>
  entry.kind === 'connector'
    ? undefined
    : entry.actor.kind === 'connector'
      ? entry.actor.connector
      : entry.actor.id

/** What the consumer does with the value: the feed never filters or sorts. */
export function filterEntries(
  items: readonly ActivityEntry[],
  value: ActivityValue,
): readonly ActivityEntry[] {
  const { actor, connector, kind } = value.filters
  const filtered = items.filter((entry) => {
    if (kind?.length && !kind.includes(entry.kind)) return false
    if (actor?.length) {
      const id = actorIdOf(entry)
      if (!id || !actor.includes(id)) return false
    }
    if (connector?.length) {
      const id =
        entry.kind === 'connector'
          ? entry.connector
          : entry.kind === 'action' && entry.actor.kind === 'connector'
            ? entry.actor.connector
            : undefined
      if (!id || !connector.includes(id)) return false
    }
    return true
  })
  return value.sort === 'oldest' ? [...filtered].reverse() : filtered
}

export const replyAction = {
  icon: ArrowBendUpLeftIcon,
  id: 'reply',
  label: 'Responder',
}

export const entryActions: Readonly<
  Record<string, readonly RecordGroupActionMenuItem[]>
> = {
  calendar: [
    { icon: ArrowCounterClockwiseIcon, id: 'retry', label: 'Tentar de novo' },
  ],
  comment: [
    replyAction,
    { destructive: true, id: 'remove', label: 'Excluir comentário' },
  ],
  gmail: [{ icon: ArrowSquareOutIcon, id: 'open', label: 'Abrir no Gmail' }],
  status: [{ id: 'undo', label: 'Desfazer' }],
  whatsapp: [{ id: 'cancel', label: 'Cancelar envio' }],
}

export const brands: ActivityBrandMap<ActivityDefinition> = {
  gmail,
  'google-calendar': googleCalendar,
  whatsapp,
}

export const threadEntries: readonly ActivityEntry[] = entries.map((entry) =>
  entry.id === 'comment' && entry.kind === 'comment'
    ? {
        ...entry,
        replies: [
          {
            actor: rafael,
            at: '2026-12-06T17:55:00.000Z',
            body: 'Revisado. Pode protocolar.',
            id: 'comment-reply',
            kind: 'comment',
            verb: 'respondeu',
          },
        ],
      }
    : entry,
)

export const activityControls = {
  include: [
    'variant',
    'commentVariant',
    'collapsible',
    'collapsibleGroups',
    'loading',
    'locale',
    'timeZone',
  ] satisfies (keyof ActivityFeedProps<ActivityDefinition>)[],
}

export const ActivityCanvas: Decorator = (Story) => (
  <div className="w-140 max-w-full">
    <Story />
  </div>
)

export const NarrowActivityCanvas: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)
