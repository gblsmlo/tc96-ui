import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowSquareOutIcon,
  FileTextIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  type ActivityDefinition,
  type ActivityEntry,
  ActivityFeed,
  type ActivityFeedProps,
  type ActivityValue,
  defaultActivityValue,
  defineActivity,
  type RecordGroupActionMenuItem,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { useRef, useState } from 'react'
import gmail from '@thesvg/icons/gmail'
import googleCalendar from '@thesvg/icons/google-calendar'
import whatsapp from '@thesvg/icons/whatsapp'
import { avatarUrl } from '../../test-utils/avatar-url.ts'
import { CommentComposer } from './comment-composer.tsx'

const schema = defineActivity({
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

type ActivitySchema = Omit<typeof schema, 'labels'> & {
  labels: Omit<(typeof schema)['labels'], 'title'> & { title: string }
}

type ActivityStoryEntry = ActivityEntry<ActivitySchema>

const people = [
  { id: 'marina', label: 'Marina Alves' },
  { id: 'rafael', label: 'Rafael Souza' },
] as const

const marina = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Alves'),
  kind: 'person',
  label: 'Marina Alves',
} as const

const rafael = {
  id: 'rafael',
  imageUrl: avatarUrl('Rafael Souza'),
  kind: 'person',
  label: 'Rafael Souza',
} as const

const now = new Date('2026-12-06T18:00:00.000Z')

const timeZone = 'America/Sao_Paulo'

export const longDetail =
  'Assunto: Atualização do processo 0012345-67.2026.8.26.0100'

const failureDetail =
  'A autorização da conta expirou. Reconecte o Google Agenda.'

export const entries: readonly ActivityStoryEntry[] = [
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

const actorIdOf = (entry: ActivityStoryEntry) =>
  entry.kind === 'connector'
    ? undefined
    : entry.actor.kind === 'connector'
      ? entry.actor.connector
      : entry.actor.id

function applyValue(
  items: readonly ActivityStoryEntry[],
  value: ActivityValue<ActivitySchema>,
): readonly ActivityStoryEntry[] {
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

const attachment = { name: 'procuracao-assinada.pdf', size: '248 KB' }

function CommentBody({ entry }: Readonly<{ entry: ActivityCommentEntry }>) {
  const [before, mention, after] = entry.body.split(/(@[\p{L} ]+?)(?=,)/u)
  return (
    <>
      <p>
        {before}
        {mention ? (
          <span className="font-medium text-info-foreground">{mention}</span>
        ) : null}
        {after}
      </p>
      {entry.id === 'comment' ? (
        <a
          className="mt-2 inline-flex h-7 max-w-full items-center gap-1.5 rounded-md bg-muted px-2 text-xs"
          href="#procuracao"
        >
          <FileTextIcon aria-hidden="true" className="size-3.5" />
          {attachment.name}
          <span className="text-muted-foreground">· {attachment.size}</span>
        </a>
      ) : null}
    </>
  )
}

const replyAction = {
  icon: ArrowBendUpLeftIcon,
  id: 'reply',
  label: 'Responder',
}

const entryActions: Readonly<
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

const actionsOf = (entry: ActivityStoryEntry) => entryActions[entry.id]

const noop = () => undefined

const brands = { gmail, 'google-calendar': googleCalendar, whatsapp }

export const activityArgs = {
  brands,
  entries,
  now,
  people,
  schema,
  timeZone,
}

export function FilterableFeed({
  entries: source = entries,
  initialValue,
  onValueChange,
  schema: feedSchema = schema,
  ...props
}: Readonly<
  Partial<ActivityFeedProps<ActivityDefinition>> & {
    initialValue?: ActivityValue<ActivitySchema>
  }
>) {
  const typedSchema = feedSchema as ActivitySchema
  const typedSource = source as readonly ActivityStoryEntry[]
  const [value, setValue] = useState(
    initialValue ?? defaultActivityValue(typedSchema),
  )
  const visible = applyValue(typedSource, value)

  return (
    <ActivityFeed
      brands={brands}
      locale="pt-BR"
      entryActions={actionsOf}
      now={now}
      onEntryAction={noop}
      people={people}
      renderBody={(entry) => <CommentBody entry={entry} />}
      schema={typedSchema}
      timeZone={timeZone}
      {...props}
      count={visible.length}
      entries={visible}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
      value={value}
    />
  )
}

const threadEntries: readonly ActivityStoryEntry[] = entries.map((entry) =>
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

const ComposerAvatar = () => (
  <Avatar aria-hidden="true" size="sm">
    <AvatarImage alt="" src={rafael.imageUrl} />
    <AvatarFallback>RS</AvatarFallback>
  </Avatar>
)

const placeholder = 'Escreva um comentário. Use @ para mencionar.'

export const commentComposer = (
  <ActivityComposer leading={<ComposerAvatar />}>
    <CommentComposer
      attach
      onSend={() => true}
      people={people}
      placeholder={placeholder}
    />
  </ActivityComposer>
)

export function ThreadFeed() {
  const [quoted, setQuoted] = useState<ActivityCommentEntry>()
  const field = useRef<HTMLDivElement>(null)
  const quote = (entry: ActivityCommentEntry) => {
    setQuoted(entry)
    field.current?.focus()
  }
  return (
    <FilterableFeed
      locale="pt-BR"
      composer={
        <ActivityComposer leading={<ComposerAvatar />}>
          {quoted ? (
            <ActivityComposerQuote
              actor={quoted.actor.label}
              onRemove={() => setQuoted(undefined)}
              removeLabel="Remover citação"
            >
              {quoted.body}
            </ActivityComposerQuote>
          ) : null}
          <CommentComposer
            inputRef={field}
            onSend={() => {
              setQuoted(undefined)
              return true
            }}
            people={people}
            placeholder={placeholder}
          />
        </ActivityComposer>
      }
      entries={threadEntries}
      entryActions={(entry) =>
        entry.kind === 'comment' ? [replyAction] : actionsOf(entry)
      }
      onEntryAction={(entry) => {
        if (entry.kind === 'comment') quote(entry)
      }}
    />
  )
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
