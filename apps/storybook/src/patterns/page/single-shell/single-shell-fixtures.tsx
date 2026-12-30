import type { Decorator } from '@storybook/react-vite'
import {
  type ActivityEntry,
  type ActivityValue,
  defineActivity,
  type SingleShellProps,
} from '@tc96/patterns'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'

export const documentLinks = [
  {
    href: '#/documentos/contrato-assinado.pdf',
    id: 'contrato-assinado',
    label: 'contrato-assinado.pdf',
    meta: 'PDF · 12 ago',
  },
] as const

export const taskTitle = 'Contestação do processo Almeida'

export const paragraphs = [
  'O Banco Sul ajuizou a cobrança de três parcelas do contrato de capital de giro. A citação chegou em 18/11 e o prazo fatal da contestação é 12/12.',
  'A tese principal é o excesso de cobrança: os extratos de 2024 mostram que a parcela de setembro foi paga em atraso, mas paga, e os juros aplicados estão acima da taxa contratada.',
  'Antes da redação, conferir com o cliente se houve renegociação por e-mail ou telefone. Qualquer aditivo muda a contagem dos juros e precisa entrar como documento.',
  'A peça segue o modelo de contestação bancária do escritório, com preliminar de inépcia da inicial pela falta do demonstrativo do débito atualizado.',
  'Depois da revisão, protocolar pelo PJe e registrar o protocolo nesta tarefa. O prazo interno é 09/12, para deixar três dias de folga.',
]

export const taskActivitySchema = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar e ordenar',
    filterSection: 'Filtrar',
    clearFilters: 'Limpar filtros',
    commented: 'comentou',
    edited: 'editado',
    empty: 'Nenhuma atividade',
    entryActions: 'Ações',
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

export function applyTaskActivityValue(
  value: ActivityValue<typeof taskActivitySchema>,
): readonly TaskActivityEntry[] {
  const { kind } = value.filters
  const filtered = taskActivityEntries.filter(
    (entry) => !kind?.length || kind.includes(entry.kind),
  )
  return value.sort === 'oldest' ? [...filtered].reverse() : filtered
}

export const taskPeople = [
  { id: 'marina', kind: 'person', label: 'Marina Alves' },
  { id: 'rafael', kind: 'person', label: 'Rafael Souza' },
] as const

export const singleShellControls = {
  include: [
    'headerSpan',
    'sidebarSide',
    'sidebarWhenNarrow',
  ] satisfies (keyof SingleShellProps)[],
}

export const singleShellParameters = {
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
