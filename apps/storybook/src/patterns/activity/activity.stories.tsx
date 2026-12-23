import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowSquareOutIcon,
  DotsThreeIcon,
  FileTextIcon,
  PaperclipIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Activity,
  ActivityComment,
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityConnectorStatus,
  type ActivityEntry,
  ActivityFeed,
  ActivityFilter,
  ActivityGroup,
  ActivityHeader,
  ActivityItem,
  ActivityReplies,
  ActivitySentence,
  ActivityTime,
  type ActivityValue,
  defaultActivityValue,
  defineActivity,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Textarea } from '@tc96/primitives/textarea'
import { type ReactNode, useState } from 'react'

const schema = defineActivity({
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

type Schema = Omit<typeof schema, 'labels'> & {
  labels: Omit<(typeof schema)['labels'], 'title'> & { title: string }
}

type Entry = ActivityEntry<Schema>

const people = [
  { id: 'marina', label: 'Marina Alves' },
  { id: 'rafael', label: 'Rafael Souza' },
] as const

const marina = {
  id: 'marina',
  kind: 'person',
  label: 'Marina Alves',
} as const

const rafael = {
  id: 'rafael',
  kind: 'person',
  label: 'Rafael Souza',
} as const

const now = new Date('2026-12-06T18:00:00.000Z')

const timeZone = 'America/Sao_Paulo'

const longDetail = 'Assunto: Atualização do processo 0012345-67.2026.8.26.0100'

const failureDetail =
  'A autorização da conta expirou. Reconecte o Google Agenda.'

const entries: readonly Entry[] = [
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

const actorIdOf = (entry: Entry) =>
  entry.kind === 'connector'
    ? undefined
    : entry.actor.kind === 'connector'
      ? entry.actor.connector
      : entry.actor.id

function applyValue(
  items: readonly Entry[],
  value: ActivityValue<Schema>,
): readonly Entry[] {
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

const iconButton = (label: string, icon: ReactNode) => (
  <Button aria-label={label} size="icon-sm" variant="ghost">
    {icon}
  </Button>
)

function trailingOf(entry: Entry): ReactNode {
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

function leadingOf(entry: Entry): ReactNode {
  return entry.id === 'task' ? (
    <Checkbox aria-label="Revisar petição inicial" defaultChecked />
  ) : undefined
}

const meta = {
  args: { entries, now, people, schema, timeZone },
  component: ActivityFeed,
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
  subcomponents: {
    Activity,
    ActivityComment,
    ActivityComposer,
    ActivityComposerQuote,
    ActivityConnectorStatus,
    ActivityFilter,
    ActivityGroup,
    ActivityHeader,
    ActivityItem,
    ActivityReplies,
    ActivitySentence,
    ActivityTime,
  },
  tags: ['autodocs'],
  title: 'Patterns/Activity',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(defaultActivityValue(schema))
    const visible = applyValue(args.entries as readonly Entry[], value)
    return (
      <ActivityFeed
        locale="pt-BR"
        {...args}
        composer={
          <ActivityComposer
            leading={
              <Avatar aria-hidden="true">
                <AvatarFallback>RS</AvatarFallback>
              </Avatar>
            }
            render={<form onSubmit={(event) => event.preventDefault()} />}
          >
            <Textarea
              aria-label="Comentário"
              placeholder="Escreva um comentário. Use @ para mencionar."
              rows={2}
            />
            <div className="mt-2 flex items-center gap-1">
              {iconButton(
                'Anexar arquivo',
                <PaperclipIcon aria-hidden="true" />,
              )}
              <Button className="ms-auto" size="sm" type="submit">
                Comentar
              </Button>
            </div>
          </ActivityComposer>
        }
        count={visible.length}
        entries={visible}
        onValueChange={setValue}
        people={people}
        renderBody={(entry) => <CommentBody entry={entry} />}
        renderLeading={leadingOf}
        renderTrailing={trailingOf}
        schema={schema}
        value={value}
      />
    )
  },
}
