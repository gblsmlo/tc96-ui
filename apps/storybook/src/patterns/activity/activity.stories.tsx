import {
  ArrowBendUpLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowSquareOutIcon,
  DotsThreeIcon,
  FileTextIcon,
  PaperclipIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Activity,
  ActivityComment,
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityConnectorStatus,
  type ActivityEntry,
  ActivityFeed,
  type ActivityFeedProps,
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
import { Textarea } from '@tc96/primitives/textarea'
import { type ReactNode, useRef, useState } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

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

function FilterableFeed({
  entries: source = entries,
  initialValue,
  schema: feedSchema = schema,
  ...props
}: Readonly<
  Partial<Omit<ActivityFeedProps<Schema>, 'entries' | 'schema'>> & {
    entries?: readonly Entry[]
    initialValue?: ActivityValue<Schema>
    schema?: Schema
  }
>) {
  const [value, setValue] = useState(
    initialValue ?? defaultActivityValue(feedSchema),
  )
  const visible = applyValue(source, value)

  return (
    <ActivityFeed
      count={visible.length}
      entries={visible}
      locale="pt-BR"
      now={now}
      onValueChange={setValue}
      people={people}
      renderBody={(entry) => <CommentBody entry={entry} />}
      renderLeading={leadingOf}
      renderTrailing={trailingOf}
      schema={feedSchema}
      timeZone={timeZone}
      value={value}
      {...props}
    />
  )
}

const titled = (title: string): Schema => ({
  ...schema,
  labels: { ...schema.labels, title },
})

const meta = {
  args: { entries, locale: 'pt-BR', now, schema, timeZone },
  component: ActivityFeed,
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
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
  title: 'Patterns/Activity',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { commentVariant: 'plain', variant: 'plain' },
  render: function Render(args) {
    const [value, setValue] = useState(defaultActivityValue(schema))
    const visible = applyValue(args.entries as readonly Entry[], value)
    return (
      <ActivityFeed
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

export const ComposedByHand: Story = {
  render: function Render() {
    const [value, setValue] = useState(defaultActivityValue(schema))
    return (
      <Activity>
        <ActivityHeader count={2} title="Atividade">
          <ActivityFilter
            onValueChange={setValue}
            people={people}
            schema={schema}
            value={value}
          />
        </ActivityHeader>
        <ActivityGroup label="Hoje">
          <ActivityItem
            kind="comment"
            leading={
              <Avatar aria-hidden="true">
                <AvatarFallback>MA</AvatarFallback>
              </Avatar>
            }
            replies={
              <ActivityReplies>
                <ActivityItem
                  kind="comment"
                  leading={
                    <Avatar aria-hidden="true">
                      <AvatarFallback>RS</AvatarFallback>
                    </Avatar>
                  }
                >
                  <ActivityComment
                    actor="Rafael Souza"
                    time={
                      <ActivityTime
                        at="2026-12-06T17:55:00.000Z"
                        now={now}
                        timeZone={timeZone}
                      />
                    }
                    verb="respondeu"
                  >
                    Revisado, pode protocolar.
                  </ActivityComment>
                </ActivityItem>
              </ActivityReplies>
            }
            trailing={iconButton(
              'Mais ações',
              <DotsThreeIcon aria-hidden="true" />,
            )}
          >
            <ActivityComment
              actor="Marina Alves"
              time={
                <ActivityTime
                  at="2026-12-06T17:48:00.000Z"
                  now={now}
                  timeZone={timeZone}
                />
              }
              verb="comentou"
            >
              Anexei a procuração assinada.
            </ActivityComment>
          </ActivityItem>
          <ActivityItem
            kind="connector"
            leading={
              <Avatar aria-hidden="true">
                <AvatarFallback>GM</AvatarFallback>
              </Avatar>
            }
          >
            <ActivitySentence
              actor="Gmail"
              object="Carlos Menezes"
              time={
                <ActivityTime
                  at="2026-12-06T17:20:00.000Z"
                  now={now}
                  timeZone={timeZone}
                />
              }
              verb="enviou e-mail para"
            />
            <ActivityConnectorStatus
              detail={longDetail}
              schema={schema}
              state="sent"
            />
          </ActivityItem>
        </ActivityGroup>
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true">
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
          }
        >
          <ActivityComposerQuote actor="Marina Alves">
            Anexei a procuração assinada.
          </ActivityComposerQuote>
          <Textarea aria-label="Comentário" rows={2} />
        </ActivityComposer>
      </Activity>
    )
  },
}

export const Variants: Story = {
  decorators: [
    (Story) => (
      <div className="w-5xl max-w-full">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-2 items-start gap-10">
      <FilterableFeed
        entries={entries.slice(0, 5)}
        schema={titled('Atividade plain')}
        variant="plain"
      />
      <FilterableFeed
        entries={entries.slice(0, 5)}
        schema={titled('Atividade card')}
        variant="card"
      />
    </div>
  ),
}

export const CommentVariants: Story = {
  decorators: [
    (Story) => (
      <div className="w-5xl max-w-full">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-3 items-start gap-8">
      <FilterableFeed
        commentVariant="plain"
        entries={entries.slice(0, 3)}
        schema={titled('Comentário plain')}
      />
      <FilterableFeed
        commentVariant="card"
        entries={entries.slice(0, 3)}
        schema={titled('Comentário card')}
      />
      <FilterableFeed
        commentVariant="card"
        entries={entries.slice(0, 3)}
        schema={titled('Feed card')}
        variant="card"
      />
    </div>
  ),
}

const connectorStateEntries: readonly Entry[] = (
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

export const ConnectorStates: Story = {
  render: () => (
    <FilterableFeed
      entries={connectorStateEntries}
      schema={titled('Estados do conector')}
    />
  ),
}

export const Empty: Story = {
  render: () => <FilterableFeed entries={[]} />,
}

export const Loading: Story = {
  render: () => <FilterableFeed entries={[]} loading />,
}

const threadEntries: readonly Entry[] = entries.map((entry) =>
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

function ThreadFeed() {
  const [quoted, setQuoted] = useState<ActivityCommentEntry>()
  const field = useRef<HTMLTextAreaElement>(null)
  const quote = (entry: ActivityCommentEntry) => {
    setQuoted(entry)
    field.current?.focus()
  }
  return (
    <FilterableFeed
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

export const Replies: Story = {
  render: () => <ThreadFeed />,
}

export const ReplyQuotesTheCommentInTheComposer: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const comment = canvas.getByRole('article', { name: 'Marina Alves' })
    const row = comment.closest('[data-slot="activity-item"]') as HTMLElement
    await expect(
      within(row).getByRole('article', { name: 'Rafael Souza' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('textbox', { name: 'Resposta' })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Responder a Rafael Souza' }),
    )
    const quote = canvasElement.querySelector(
      '[data-slot="activity-composer"] [data-slot="activity-composer-quote"]',
    ) as HTMLElement
    await expect(quote).toHaveTextContent('Revisado. Pode protocolar.')
    await expect(
      canvas.getByRole('textbox', { name: 'Comentário' }),
    ).toHaveFocus()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover citação' }),
    )
    await expect(
      canvasElement.querySelector('[data-slot="activity-composer-quote"]'),
    ).toBeNull()
  },
  render: () => <ThreadFeed />,
  tags: ['!dev', '!autodocs'],
}

export const CollapsibleGroups: Story = {
  render: () => <FilterableFeed collapsibleGroups />,
}

export const CollapsibleGroupHidesItsDay: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const today = canvas.getByRole('button', { name: 'Hoje' })
    await expect(today).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('list', { name: 'Hoje' })).toBeVisible()
    await userEvent.click(today)
    await expect(today).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() =>
      expect(canvas.queryByRole('list', { name: 'Hoje' })).toBeNull(),
    )
    await expect(canvas.getByRole('list', { name: 'Ontem' })).toBeVisible()
  },
  render: () => <FilterableFeed collapsibleGroups />,
  tags: ['!dev', '!autodocs'],
}

export const HeaderActions: Story = {
  render: () => (
    <FilterableFeed
      actions={
        <Button size="xs" variant="ghost">
          Ver tudo
        </Button>
      }
    />
  ),
}

export const HeaderActionsSitBeforeTheFilter: Story = {
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector('[data-slot="activity-header"]')
    await expect(header).not.toBeNull()
    const seeAll = within(header as HTMLElement).getByRole('button', {
      name: 'Ver tudo',
    })
    const trigger = header?.querySelector(
      '[data-slot="activity-filter-trigger"]',
    )
    await expect(trigger).not.toBeNull()
    await expect(
      seeAll.compareDocumentPosition(trigger as Element) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
  render: () => (
    <FilterableFeed
      actions={
        <Button size="xs" variant="ghost">
          Ver tudo
        </Button>
      }
    />
  ),
  tags: ['!dev', '!autodocs'],
}

const filterButton = (canvasElement: HTMLElement, name: string | RegExp) =>
  within(canvasElement).getByRole('button', { name })

const openFilter = async (
  canvasElement: HTMLElement,
  name = 'Filtrar e ordenar',
) => {
  await userEvent.click(filterButton(canvasElement, name))
  const menu = await screen.findByRole('menu', { name })
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

const openSubmenu = async (
  popup: ReturnType<typeof within>,
  trigger: string | RegExp,
  firstItem: { name: string; role: 'menuitemcheckbox' | 'menuitemradio' },
) => {
  await userEvent.click(popup.getByRole('menuitem', { name: trigger }))
  const item = await screen.findByRole(firstItem.role, { name: firstItem.name })
  const submenu = item.closest<HTMLElement>('[role="menu"]')
  if (!submenu) throw new Error('No submenu opened')
  await waitFor(() => expect(submenu).toBeVisible())
  return within(submenu)
}

const dayLabels = (canvasElement: HTMLElement) =>
  [...canvasElement.querySelectorAll('[data-slot="activity-group-label"]')].map(
    (node) => node.textContent,
  )

const boxOf = (node: Element) => node.getBoundingClientRect()

const slotIn = (scope: Element, slot: string) => {
  const found = scope.querySelector<HTMLElement>(`[data-slot="${slot}"]`)
  if (!found) throw new Error(`No ${slot} in the row`)
  return found
}

const rowsOf = (canvasElement: HTMLElement) => [
  ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="activity-item"]'),
]

export const Filter: Story = {
  render: () => <FilterableFeed />,
  play: async ({ canvasElement }) => {
    const before = rowsOf(canvasElement).length
    const popup = await openFilter(canvasElement)
    const kind = await openSubmenu(popup, 'Tipo', {
      name: 'Comentários',
      role: 'menuitemcheckbox',
    })
    await userEvent.click(
      kind.getByRole('menuitemcheckbox', { name: 'Comentários' }),
    )
    await waitFor(() =>
      expect(rowsOf(canvasElement).length).toBeLessThan(before),
    )
    for (const row of rowsOf(canvasElement))
      await expect(row).toHaveAttribute('data-kind', 'comment')
    await expect(
      canvasElement.querySelector('[data-slot="activity-count"]'),
    ).toHaveTextContent(String(rowsOf(canvasElement).length))
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const FilterCountNamesTheTrigger: Story = {
  render: () => <FilterableFeed />,
  play: async ({ canvasElement }) => {
    await expect(
      filterButton(canvasElement, 'Filtrar e ordenar'),
    ).not.toHaveAttribute('data-active')
    const popup = await openFilter(canvasElement)
    const kind = await openSubmenu(popup, 'Tipo', {
      name: 'Comentários',
      role: 'menuitemcheckbox',
    })
    await userEvent.click(
      kind.getByRole('menuitemcheckbox', { name: 'Comentários' }),
    )
    await userEvent.click(
      kind.getByRole('menuitemcheckbox', { name: 'Conectores' }),
    )
    await expect(
      filterButton(canvasElement, 'Filtrar e ordenar (2)'),
    ).toHaveAttribute('data-active', 'true')
    await waitFor(() => expect(rowsOf(canvasElement)).toHaveLength(4))
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const ClearFiltersEmptiesTheFilters: Story = {
  render: () => (
    <FilterableFeed
      initialValue={{
        filters: { kind: ['comment', 'connector'] },
        sort: 'newest',
      }}
    />
  ),
  play: async ({ canvasElement }) => {
    const popup = await openFilter(canvasElement, 'Filtrar e ordenar (2)')
    const clear = popup.getByRole('menuitem', { name: 'Limpar filtros' })
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(clear)
    await expect(
      filterButton(canvasElement, 'Filtrar e ordenar'),
    ).not.toHaveAttribute('data-active')
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(
      popup.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const SortSubmenuShowsTheCurrentOption: Story = {
  render: () => <FilterableFeed />,
  play: async ({ canvasElement }) => {
    await expect(dayLabels(canvasElement)).toEqual(['Hoje', 'Ontem'])
    const popup = await openFilter(canvasElement)
    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais recentes')
    const sort = await openSubmenu(popup, /^Ordenar/, {
      name: 'Mais antigas',
      role: 'menuitemradio',
    })
    await userEvent.click(
      sort.getByRole('menuitemradio', { name: 'Mais antigas' }),
    )
    await waitFor(() =>
      expect(dayLabels(canvasElement)).toEqual(['Ontem', 'Hoje']),
    )
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const LeadingTrackIsThirtyTwoPixelsAndTrailingFollowsTheFirstLine: Story =
  {
    render: () => <FilterableFeed />,
    play: async ({ canvasElement }) => {
      const rows = rowsOf(canvasElement)
      await expect(rows).toHaveLength(entries.length)
      for (const row of rows) {
        const track = getComputedStyle(row).gridTemplateColumns.split(' ')[0]
        await expect(track).toBe('32px')
        const leading = slotIn(row, 'activity-item-leading')
        const content = slotIn(row, 'activity-item-content')
        await expect(boxOf(leading).width).toBe(32)
        await expect(boxOf(leading).height).toBe(32)
        await expect(
          Math.round(boxOf(content).left - boxOf(leading).right),
        ).toBe(12)
        const child = leading.firstElementChild
        if (child) {
          const box = boxOf(child)
          await expect(
            Math.abs(box.left + box.width / 2 - (boxOf(leading).left + 16)),
          ).toBeLessThanOrEqual(0.5)
        }
        const trailing = row.querySelector(
          '[data-slot="activity-item-trailing"]',
        )
        if (trailing) {
          await expect(boxOf(trailing).top).toBe(boxOf(row).top)
          await expect(boxOf(trailing).height).toBe(32)
        }
        const sentence = slotIn(row, 'activity-sentence')
        await expect(boxOf(sentence).top).toBe(boxOf(row).top)
        await expect(boxOf(sentence).height).toBeGreaterThanOrEqual(32)
      }
    },
    tags: ['!dev', '!autodocs'],
  }

export const NoRailAfterTheLastRow: Story = {
  render: () => <FilterableFeed />,
  play: async ({ canvasElement }) => {
    for (const list of canvasElement.querySelectorAll(
      '[data-slot="activity-group-list"]',
    )) {
      const rows = [...list.children]
      for (const [index, row] of rows.entries()) {
        const rail = getComputedStyle(row, '::before')
        if (index === rows.length - 1) {
          await expect(rail.content).toBe('none')
          await expect(getComputedStyle(row).paddingBottom).toBe('0px')
          continue
        }
        await expect(rail.position).toBe('absolute')
        await expect(rail.width).toBe('1px')
        await expect(rail.top).toBe('40px')
        await expect(rail.bottom).toBe('8px')
        await expect(rail.left).toBe('15px')
        await expect(rail.transform).toBe('none')
        await expect(getComputedStyle(row).paddingBottom).toBe('20px')
      }
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const CardCommentSpansContentAndTrailing: Story = {
  render: () => (
    <FilterableFeed
      commentVariant="card"
      entries={entries.slice(0, 3)}
      renderTrailing={trailingOf}
    />
  ),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector<HTMLElement>(
      '[data-kind="comment"]',
    )
    if (!row) throw new Error('No comment row')
    const card = slotIn(row, 'card')
    const leading = slotIn(row, 'activity-item-leading')
    const header = slotIn(row, 'activity-comment-header')
    await expect(
      row.querySelector('[data-slot="activity-item-trailing"]'),
    ).toBeNull()
    await expect(boxOf(card).left).toBe(
      boxOf(slotIn(row, 'activity-item-content')).left,
    )
    await expect(boxOf(card).right).toBe(boxOf(row).right)
    await expect(boxOf(leading).top - boxOf(row).top).toBe(4)
    await expect(boxOf(header).height).toBe(40)
    await expect(
      Math.abs(boxOf(leading).top + 16 - (boxOf(header).top + 20)),
    ).toBeLessThanOrEqual(1)
    await expect(getComputedStyle(row, '::before').top).toBe('44px')
    await expect(
      within(header).getByRole('button', { name: 'Mais ações' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const ConnectorDetailTruncatesWithTheWholeTextInTitle: Story = {
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
  render: () => <FilterableFeed entries={entries.slice(1, 2)} />,
  play: async ({ canvasElement }) => {
    const detail = slotIn(canvasElement, 'activity-connector-detail')
    await expect(detail).toHaveAttribute('title', longDetail)
    await expect(detail.scrollWidth).toBeGreaterThan(detail.clientWidth)
    await expect(getComputedStyle(detail).textOverflow).toBe('ellipsis')
    await expect(getComputedStyle(detail).whiteSpace).toBe('nowrap')
    await expect(boxOf(detail).height).toBeLessThanOrEqual(16)
  },
  tags: ['!dev', '!autodocs'],
}

export const TimeCarriesTheInstantAndTheFullDate: Story = {
  render: () => <FilterableFeed />,
  play: async ({ canvasElement }) => {
    const times = [...canvasElement.querySelectorAll<HTMLTimeElement>('time')]
    await expect(times).toHaveLength(entries.length)
    for (const [index, time] of times.entries()) {
      await expect(time).toHaveAttribute('datetime', entries[index]?.at)
      await expect(time.title).toContain('2026')
    }
    await expect(times[0]).toHaveTextContent('há 12 minutos')
    await expect(times[0]?.title).toContain('6 de dezembro')
    await expect(times[5]).toHaveTextContent(/^18:20$/)
    await expect(times[5]?.title).toContain('5 de dezembro')
  },
  tags: ['!dev', '!autodocs'],
}

export const UnlabeledGroupShowsTheDayOfAnotherDay: Story = {
  render: () => (
    <ActivityGroup>
      <ActivityItem kind="action">
        <ActivityTime
          at="2026-12-06T17:48:00.000Z"
          locale="pt-BR"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
      <ActivityItem kind="action">
        <ActivityTime
          at="2026-12-05T21:20:00.000Z"
          locale="pt-BR"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
    </ActivityGroup>
  ),
  play: async ({ canvasElement }) => {
    const [today, other] = [...canvasElement.querySelectorAll('time')]
    await expect(today).toHaveTextContent('há 12 minutos')
    await expect(other).toHaveTextContent(/5 de dez/)
    await expect(other).toHaveTextContent(/18:20/)
  },
  tags: ['!dev', '!autodocs'],
}
