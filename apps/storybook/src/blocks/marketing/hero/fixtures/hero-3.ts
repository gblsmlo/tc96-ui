import type { RichTextValue } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const launch = {
  action: { href: '#demonstracao', label: 'Agendar demonstração' },
  description:
    'Tarefas, documentos e agenda do time no mesmo projeto. Mudou a data em um, mudou nos três.',
  project: 'Coleção de primavera',
  title: 'Do primeiro rascunho ao dia do lançamento',
}

export const launchPeople = [
  { label: 'Lia Moraes', value: 'lia' },
  { label: 'Rafael Antunes', value: 'rafael' },
  { label: 'Joana Prado', value: 'joana' },
  { label: 'Tomás Siqueira', value: 'tomas' },
].map((person) => ({ ...person, imageUrl: avatarUrl(person.label) }))

export const launchStatuses = [
  'todo',
  'in-progress',
  'in-review',
  'done',
] as const

export interface LaunchTask {
  assignee: string
  dueAt: string
  id: string
  status: (typeof launchStatuses)[number]
  title: string
}

export const launchTasks: LaunchTask[] = [
  {
    assignee: 'lia',
    dueAt: '2027-01-08T12:00:00-03:00',
    id: 'embalagem',
    status: 'todo',
    title: 'Escolher o fornecedor da embalagem',
  },
  {
    assignee: 'rafael',
    dueAt: '2027-01-09T12:00:00-03:00',
    id: 'grafica',
    status: 'todo',
    title: 'Revisar o contrato da gráfica',
  },
  {
    assignee: 'joana',
    dueAt: '2027-01-12T12:00:00-03:00',
    id: 'fotos',
    status: 'todo',
    title: 'Fotografar a linha nova',
  },
  {
    assignee: 'tomas',
    dueAt: '2027-01-15T12:00:00-03:00',
    id: 'vitrine',
    status: 'todo',
    title: 'Montar a vitrine das três lojas',
  },
  {
    assignee: 'rafael',
    dueAt: '2027-01-06T12:00:00-03:00',
    id: 'precos',
    status: 'in-progress',
    title: 'Fechar a lista de preços',
  },
  {
    assignee: 'lia',
    dueAt: '2027-01-07T12:00:00-03:00',
    id: 'pagina',
    status: 'in-progress',
    title: 'Escrever a página do produto',
  },
  {
    assignee: 'joana',
    dueAt: '2027-01-05T12:00:00-03:00',
    id: 'video',
    status: 'in-review',
    title: 'Roteiro do vídeo de abertura',
  },
  {
    assignee: 'lia',
    dueAt: '2027-01-08T12:00:00-03:00',
    id: 'convite',
    status: 'in-review',
    title: 'Texto do convite para clientes',
  },
  {
    assignee: 'tomas',
    dueAt: '2027-01-02T12:00:00-03:00',
    id: 'registro',
    status: 'done',
    title: 'Nome e registro da coleção',
  },
]

export const documentTaskIds = ['vitrine', 'video', 'convite']

export const launchDocument: RichTextValue = [
  { children: [{ text: 'Roteiro do dia do lançamento' }], type: 'h2' },
  {
    children: [
      {
        text: 'As três lojas abrem às dez com a vitrine pronta. O vídeo entra no site no mesmo minuto, e o convite chega aos clientes na véspera.',
      },
    ],
    type: 'p',
  },
  { children: [{ text: 'Antes de abrir' }], type: 'h3' },
  {
    children: [
      {
        text: 'A equipe confere preço, etiqueta e estoque de cada peça. Quem encontrar uma diferença avisa a loja antes das nove.',
      },
    ],
    type: 'p',
  },
]

export interface LaunchEvent {
  end: string
  id: string
  start: string
  title: string
  tone: 'primary' | 'success' | 'warning'
}

export const launchTimeZone = 'America/Sao_Paulo'

export const launchNow = new Date('2027-01-06T11:15:00-03:00')

export const launchEvents: LaunchEvent[] = [
  {
    end: '2027-01-04T10:00:00-03:00',
    id: 'semana',
    start: '2027-01-04T09:00:00-03:00',
    title: 'Abertura da semana',
    tone: 'primary',
  },
  {
    end: '2027-01-04T12:30:00-03:00',
    id: 'prova',
    start: '2027-01-04T11:00:00-03:00',
    title: 'Prova da embalagem',
    tone: 'warning',
  },
  {
    end: '2027-01-05T12:00:00-03:00',
    id: 'visita',
    start: '2027-01-05T10:00:00-03:00',
    title: 'Visita à gráfica',
    tone: 'warning',
  },
  {
    end: '2027-01-06T10:30:00-03:00',
    id: 'revisao',
    start: '2027-01-06T09:30:00-03:00',
    title: 'Revisão do vídeo',
    tone: 'primary',
  },
  {
    end: '2027-01-07T12:00:00-03:00',
    id: 'sessao',
    start: '2027-01-07T09:00:00-03:00',
    title: 'Sessão de fotos',
    tone: 'primary',
  },
  {
    end: '2027-01-08T12:00:00-03:00',
    id: 'ensaio',
    start: '2027-01-08T10:30:00-03:00',
    title: 'Ensaio do lançamento',
    tone: 'success',
  },
]
