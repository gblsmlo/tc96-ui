import { FileTextIcon, PaperclipIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  type ActivityEntry,
  ActivityFeed,
  type ActivityValue,
  Checklist,
  ChecklistGroup,
  type ChecklistItem,
  defaultActivityValue,
  defineActivity,
  RecordGroup,
  RecordGroupItem,
  RecordProperties,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { Textarea } from '@tc96/primitives/textarea'
import { useRef, useState } from 'react'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  useTaskProperties,
} from '../../record-properties/fixtures/task-properties.tsx'
import {
  checklistGroupPtBr,
  checklistPtBr,
} from '../../../vocabulary/pt-br/patterns/checklist.ts'

const documentLinks = [
  {
    href: '#/documentos/contrato-assinado.pdf',
    id: 'contrato-assinado',
    label: 'contrato-assinado.pdf',
    meta: 'PDF · 12 ago',
  },
] as const

const taskTitle = 'Contestação do processo Almeida'

const paragraphs = [
  'O Banco Sul ajuizou a cobrança de três parcelas do contrato de capital de giro. A citação chegou em 18/11 e o prazo fatal da contestação é 12/12.',
  'A tese principal é o excesso de cobrança: os extratos de 2024 mostram que a parcela de setembro foi paga em atraso, mas paga, e os juros aplicados estão acima da taxa contratada.',
  'Antes da redação, conferir com o cliente se houve renegociação por e-mail ou telefone. Qualquer aditivo muda a contagem dos juros e precisa entrar como documento.',
  'A peça segue o modelo de contestação bancária do escritório, com preliminar de inépcia da inicial pela falta do demonstrativo do débito atualizado.',
  'Depois da revisão, protocolar pelo PJe e registrar o protocolo nesta tarefa. O prazo interno é 09/12, para deixar três dias de folga.',
]

function TaskHeader() {
  return (
    <div className="flex flex-col gap-1">
      <Text
        family="heading"
        render={<h1>{taskTitle}</h1>}
        size="2xl"
        tracking="tight"
        weight="semibold"
      />
      <Text foreground="muted" render={<p />} size="sm">
        Prazo fatal em 12/12. Reunir os extratos e redigir a peça de defesa.
      </Text>
    </div>
  )
}

export function TaskBody() {
  return (
    <div className="flex flex-col gap-3">
      {paragraphs.map((paragraph) => (
        <Text key={paragraph} leading="relaxed" render={<p />}>
          {paragraph}
        </Text>
      ))}
    </div>
  )
}

function TaskProperties() {
  return (
    <RecordProperties
      {...useTaskProperties()}
      ariaLabel="Propriedades da tarefa"
      displayLabels={taskDisplayLabels}
      labelIcons={false}
      labels={taskPropertiesLabels}
      options={taskPropertiesOptions}
      schema={taskPropertiesSchema}
    />
  )
}

function useTaskSteps(initialItems: readonly ChecklistItem[] = []) {
  const [items, setItems] = useState(initialItems)
  const [newItemTitle, setNewItemTitle] = useState('')

  return {
    items,
    newItemTitle,
    onCreate: (title: string, completed: boolean) => {
      setItems((current) => [
        ...current,
        { completed, id: `item-${current.length + 1}`, title },
      ])
      setNewItemTitle('')
    },
    onItemCompletionChange: (id: string, completed: boolean) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, completed } : item)),
      ),
    onItemDelete: (id: string) =>
      setItems((current) => current.filter((item) => item.id !== id)),
    onItemMove: (id: string, targetIndex: number) =>
      setItems((current) => {
        const moving = current.find((item) => item.id === id)
        if (!moving) return current
        const rest = current.filter((item) => item.id !== id)
        return [
          ...rest.slice(0, targetIndex),
          moving,
          ...rest.slice(targetIndex),
        ]
      }),
    onItemRename: (id: string, title: string) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, title } : item)),
      ),
    onNewItemTitleChange: setNewItemTitle,
  }
}

function TaskDocumentsCard() {
  return (
    <RecordGroup title="Documento" variant="card">
      {documentLinks.map(({ href, id, label, meta }) => (
        <RecordGroupItem
          href={href}
          key={id}
          leading={<FileTextIcon aria-hidden />}
          meta={meta}
          title={label}
        />
      ))}
    </RecordGroup>
  )
}

function TaskChecklist() {
  return (
    <Checklist
      {...checklistPtBr}
      {...useTaskSteps()}
      ariaLabel="Subtarefas"
      locale="pt-BR"
      title="Subtarefas"
      variant="plain"
    />
  )
}

const taskActivitySchema = defineActivity({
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
  connectors: [{ id: 'gmail', label: 'Gmail', icon: 'email' }],
  connectorStates: [{ id: 'sent', label: 'Enviado', category: 'done' }],
  filters: [{ id: 'kind', label: 'Tipo', allLabel: 'Todos' }],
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

type TaskActivityEntry = ActivityEntry<typeof taskActivitySchema>

const marina = { id: 'marina', kind: 'person', label: 'Marina Alves' } as const
const rafael = { id: 'rafael', kind: 'person', label: 'Rafael Souza' } as const

const taskActivityEntries: readonly TaskActivityEntry[] = [
  {
    actor: marina,
    at: '2026-12-06T17:48:00.000Z',
    body: 'Os extratos de 2024 já estão na pasta. Rafael, pode conferir os juros?',
    id: 'comment',
    kind: 'comment',
    replies: [
      {
        actor: rafael,
        at: '2026-12-06T17:55:00.000Z',
        body: 'Conferi: os juros estão 1,2 ponto acima da taxa contratada.',
        id: 'comment-reply',
        kind: 'comment',
        verb: 'respondeu',
      },
    ],
  },
  {
    at: '2026-12-06T17:20:00.000Z',
    connector: 'gmail',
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
    object: 'Em andamento',
    preposition: 'para',
    subject: 'Status de A fazer',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-12-05T12:12:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou a tarefa',
  },
]

function applyTaskActivityValue(
  value: ActivityValue<typeof taskActivitySchema>,
): readonly TaskActivityEntry[] {
  const { kind } = value.filters
  const filtered = taskActivityEntries.filter(
    (entry) => !kind?.length || kind.includes(entry.kind),
  )
  return value.sort === 'oldest' ? [...filtered].reverse() : filtered
}

function TaskActivity() {
  const [value, setValue] = useState(defaultActivityValue(taskActivitySchema))
  const [quoted, setQuoted] = useState<ActivityCommentEntry>()
  const field = useRef<HTMLTextAreaElement>(null)
  const visible = applyTaskActivityValue(value)
  return (
    <ActivityFeed
      collapsibleGroups
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true">
              <AvatarFallback>MC</AvatarFallback>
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
            ref={field}
            placeholder="Escreva um comentário. Use @ para mencionar."
            rows={2}
          />
          <div className="mt-2 flex items-center gap-1">
            <Button aria-label="Anexar arquivo" size="icon-sm" variant="ghost">
              <PaperclipIcon aria-hidden="true" />
            </Button>
            <Button className="ms-auto" size="sm" type="submit">
              Comentar
            </Button>
          </div>
        </ActivityComposer>
      }
      count={visible.length}
      entries={visible}
      locale="pt-BR"
      now={new Date('2026-12-06T18:00:00.000Z')}
      onValueChange={setValue}
      renderBody={(entry) => (
        <>
          <p>{entry.body}</p>
          <button
            aria-label={`Responder a ${entry.actor.label}`}
            className="mt-1 inline-flex min-h-6 items-center font-medium text-muted-foreground text-xs underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => {
              setQuoted(entry)
              field.current?.focus()
            }}
            type="button"
          >
            Responder
          </button>
        </>
      )}
      people={[
        { id: 'marina', label: 'Marina Alves' },
        { id: 'rafael', label: 'Rafael Souza' },
      ]}
      schema={taskActivitySchema}
      timeZone="America/Sao_Paulo"
      value={value}
      variant="plain"
    />
  )
}

const pendingSteps: readonly ChecklistItem[] = [
  { completed: false, id: 'item-1', title: 'Reunir os extratos' },
  { completed: true, id: 'item-2', title: 'Redigir a peça de defesa' },
]

export function TaskChecklistGroup() {
  return (
    <ChecklistGroup
      {...checklistGroupPtBr}
      {...useTaskSteps(pendingSteps)}
      ariaLabel="Subtarefas"
      locale="pt-BR"
      title="Subtarefas"
    />
  )
}

export function TaskFooter() {
  return (
    <Text foreground="muted" render={<p />} size="sm">
      Atualizado em 06/12 por Marina Alves.
    </Text>
  )
}

export const singleShellArgs = {
  children: (
    <>
      <TaskBody />
      <div className="pt-4">
        <TaskChecklist />
      </div>
      <Separator />
      <TaskActivity />
    </>
  ),
  header: (
    <>
      <TaskHeader />
      <TaskProperties />
    </>
  ),
  sidebar: <TaskDocumentsCard />,
}

export const singleShellParameters = {
  controls: { include: ['headerSpan', 'sidebarSide', 'sidebarWhenNarrow'] },
  docs: { story: { height: '36rem', inline: false } },
  layout: 'fullscreen' as const,
}

export const SingleShellCanvas: Decorator = (Story) => (
  <main className="flex h-dvh flex-col">
    <ScrollArea className="min-h-0 flex-1">
      <Story />
    </ScrollArea>
  </main>
)
