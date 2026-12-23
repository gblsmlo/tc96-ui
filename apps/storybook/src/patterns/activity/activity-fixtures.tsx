import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowSquareOutIcon,
  DotsThreeIcon,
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
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Textarea } from '@tc96/primitives/textarea'
import { type ReactNode, useRef, useState } from 'react'

export const schema = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar e ordenar',
    filterSection: 'Filtrar',
    clearFilters: 'Limpar filtros',
    commented: 'comentou',
    edited: 'editado',
    empty: 'Nenhuma atividade',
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

export type ActivitySchema = Omit<typeof schema, 'labels'> & {
  labels: Omit<(typeof schema)['labels'], 'title'> & { title: string }
}

export type ActivityStoryEntry = ActivityEntry<ActivitySchema>

export const people = [
  { id: 'marina', label: 'Marina Alves' },
  { id: 'rafael', label: 'Rafael Souza' },
] as const

export const marina = {
  id: 'marina',
  kind: 'person',
  label: 'Marina Alves',
} as const

export const rafael = {
  id: 'rafael',
  kind: 'person',
  label: 'Rafael Souza',
} as const

export const now = new Date('2026-12-06T18:00:00.000Z')

export const timeZone = 'America/Sao_Paulo'

export const longDetail =
  'Assunto: Atualização do processo 0012345-67.2026.8.26.0100'

export const failureDetail =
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

export function applyValue(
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

export function CommentBody({
  entry,
}: Readonly<{ entry: ActivityCommentEntry }>) {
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

export const iconButton = (label: string, icon: ReactNode) => (
  <Button aria-label={label} size="icon-sm" variant="ghost">
    {icon}
  </Button>
)

export function trailingOf(entry: ActivityStoryEntry): ReactNode {
  switch (entry.id) {
    case 'comment':
      return (
        <>
          {iconButton('Responder', <ArrowBendUpLeftIcon aria-hidden="true" />)}
          {iconButton('Mais ações', <DotsThreeIcon aria-hidden="true" />)}
        </>
      )
    case 'gmail':
      return iconButton(
        'Abrir no Gmail',
        <ArrowSquareOutIcon aria-hidden="true" />,
      )
    case 'status':
      return (
        <Button size="sm" variant="outline">
          Desfazer
        </Button>
      )
    case 'calendar':
      return (
        <Button size="sm" variant="outline">
          <ArrowCounterClockwiseIcon aria-hidden="true" />
          Tentar de novo
        </Button>
      )
    case 'whatsapp':
      return (
        <Button size="sm" variant="outline">
          Cancelar
        </Button>
      )
    default:
      return undefined
  }
}

export function leadingOf(entry: ActivityStoryEntry): ReactNode {
  return entry.id === 'task' ? (
    <Checkbox aria-label="Revisar petição inicial" defaultChecked />
  ) : undefined
}

export const activityArgs = {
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
      locale="pt-BR"
      now={now}
      people={people}
      renderBody={(entry) => <CommentBody entry={entry} />}
      renderLeading={leadingOf}
      renderTrailing={trailingOf}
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

export const titled = (title: string): ActivitySchema => ({
  ...schema,
  labels: { ...schema.labels, title },
})

export const connectorStateEntries: readonly ActivityStoryEntry[] = (
  [
    ['running', 'gmail', 'sincronizou a caixa de'],
    ['scheduled', 'whatsapp', 'agendou mensagem para'],
    ['sent', 'gmail', 'enviou e-mail para'],
    ['received', 'gmail', 'recebeu resposta de'],
    ['failed', 'google-calendar', 'não criou'],
    ['canceled', 'webhook', 'cancelou o envio para'],
  ] as const
).map(([state, connector, verb], index) => ({
  at: `2026-12-06T1${index}:00:00.000Z`,
  connector,
  id: state,
  kind: 'connector',
  object: 'Carlos Menezes',
  state,
  verb,
}))

export const threadEntries: readonly ActivityStoryEntry[] = entries.map(
  (entry) =>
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

export function ThreadFeed() {
  const [quoted, setQuoted] = useState<ActivityCommentEntry>()
  const field = useRef<HTMLTextAreaElement>(null)
  const quote = (entry: ActivityCommentEntry) => {
    setQuoted(entry)
    field.current?.focus()
  }
  return (
    <FilterableFeed
      locale="pt-BR"
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true">
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
          }
          render={
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setQuoted(undefined)
              }}
            />
          }
        >
          {quoted ? (
            <ActivityComposerQuote
              actor={quoted.actor.label}
              onRemove={() => setQuoted(undefined)}
              removeLabel="Remover citação"
            >
              {quoted.body}
            </ActivityComposerQuote>
          ) : null}
          <Textarea
            aria-label="Comentário"
            placeholder="Escreva um comentário. Use @ para mencionar."
            ref={field}
            rows={2}
          />
          <div className="mt-2 flex items-center gap-1">
            <Button className="ms-auto" size="sm" type="submit">
              Comentar
            </Button>
          </div>
        </ActivityComposer>
      }
      entries={threadEntries}
      renderBody={(entry) => (
        <>
          <CommentBody entry={entry} />
          <button
            aria-label={`Responder a ${entry.actor.label}`}
            className="mt-1 inline-flex min-h-6 items-center font-medium text-muted-foreground text-xs underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => quote(entry)}
            type="button"
          >
            Responder
          </button>
        </>
      )}
      renderTrailing={(entry) =>
        entry.kind === 'comment' ? undefined : trailingOf(entry)
      }
    />
  )
}

export const ActivityCanvas: Decorator = (Story) => (
  <div className="w-140 max-w-full">
    <Story />
  </div>
)

export const WideActivityCanvas: Decorator = (Story) => (
  <div className="w-5xl max-w-full">
    <Story />
  </div>
)

export const NarrowActivityCanvas: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)
