import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const board = {
  description:
    'Pesquisa, fluxo, interface e revisão do time no mesmo quadro. Todo mundo vê o que falta para publicar.',
  primaryAction: { href: '#demonstracao', label: 'Ver demonstração' },
  project: 'Novo cadastro',
  secondaryAction: { href: '#recursos', label: 'Conhecer os recursos' },
  title: 'Do wireframe',
  titleAccent: 'à tela publicada',
}

export const boardPeople = [
  { label: 'Lia Moraes', value: 'lia' },
  { label: 'Rafael Antunes', value: 'rafael' },
  { label: 'Joana Prado', value: 'joana' },
  { label: 'Tomás Siqueira', value: 'tomas' },
].map((person) => ({ ...person, imageUrl: avatarUrl(person.label) }))

export const boardStatuses = [
  'todo',
  'in-progress',
  'in-review',
  'done',
] as const

export interface BoardTask {
  assignee: string
  dueAt: string
  id: string
  status: (typeof boardStatuses)[number]
  title: string
}

export const boardTasks: BoardTask[] = [
  {
    assignee: 'lia',
    dueAt: '2027-01-12T12:00:00-03:00',
    id: 'estados-vazios',
    status: 'todo',
    title: 'Desenhar os estados vazios',
  },
  {
    assignee: 'tomas',
    dueAt: '2027-01-13T12:00:00-03:00',
    id: 'textos-de-erro',
    status: 'todo',
    title: 'Escrever os textos de erro',
  },
  {
    assignee: 'joana',
    dueAt: '2027-01-15T12:00:00-03:00',
    id: 'teste-celular',
    status: 'todo',
    title: 'Testar o formulário no celular',
  },
  {
    assignee: 'rafael',
    dueAt: '2027-01-08T12:00:00-03:00',
    id: 'fluxo',
    status: 'in-progress',
    title: 'Encurtar o fluxo para três passos',
  },
  {
    assignee: 'lia',
    dueAt: '2027-01-11T12:00:00-03:00',
    id: 'campos',
    status: 'in-progress',
    title: 'Padronizar os campos',
  },
  {
    assignee: 'joana',
    dueAt: '2027-01-07T12:00:00-03:00',
    id: 'contraste',
    status: 'in-review',
    title: 'Conferir o contraste no tema escuro',
  },
  {
    assignee: 'tomas',
    dueAt: '2027-01-08T12:00:00-03:00',
    id: 'teclado',
    status: 'in-review',
    title: 'Navegar só com o teclado',
  },
  {
    assignee: 'rafael',
    dueAt: '2027-01-05T12:00:00-03:00',
    id: 'entrevistas',
    status: 'done',
    title: 'Entrevistar cinco clientes',
  },
]
