import { IdentificationBadgeIcon } from '@phosphor-icons/react'
import { team1Texts } from '@tc96/locales/pt-BR/blocks/data/team'
import { collectionType, defineCollection } from '@tc96/patterns'
import { priorityAppearance } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

const memberPriorities = ['urgent', 'high', 'medium', 'low'] as const

interface MemberRecord {
  activity: number
  email: string
  id: string
  imageUrl: string
  isCurrentUser?: boolean
  joined: string
  lastSeen: string
  location: string
  name: string
  openable?: boolean
  presence: 'away' | 'offline' | 'online'
  priority: (typeof memberPriorities)[number]
  rating: number
  role: string
  team: {
    members: { id: string; imageUrl: string; label: string }[]
    name: string
  }
}

export const membersCollection = defineCollection({
  key: 'team',
  record: {
    type: collectionType<MemberRecord>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'member', sort: 'member', size: 280, loading: 'avatar' },
    { id: 'role', sort: 'role', size: 130, hideable: true, loading: 'badge' },
    { id: 'team', size: 220, hideable: true, loading: 'text' },
    {
      id: 'rating',
      sort: 'rating',
      size: 180,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'lastSeen',
      sort: 'lastSeen',
      size: 160,
      hideable: true,
      loading: 'text',
    },
    { id: 'activity', size: 140, hideable: true, loading: 'text' },
    { id: 'priority', size: 130, hideable: true, loading: 'badge' },
    { id: 'location', size: 160, hideable: true, loading: 'text' },
    {
      id: 'joined',
      sort: 'joined',
      size: 150,
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: ['member', 'role', 'rating', 'lastSeen', 'joined'],
  filters: {
    role: { options: 'roles', icon: 'role' },
    team: { options: 'teams', icon: 'team' },
  },
  density: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    density: 'medium',
    pageSize: 20,
    visibleColumns: [
      'member',
      'role',
      'team',
      'rating',
      'lastSeen',
      'activity',
      'joined',
    ],
  },
  labels: team1Texts.labels,
  texts: team1Texts.texts,
})

export const membersRules: CollectionRules<MemberRecord> = {
  definition: membersCollection,
  fields: { member: 'name', team: ({ team }) => team.name },
}

export const memberPriorityOptions = memberPriorities.map((value) => ({
  ...priorityAppearance[value],
  label: team1Texts.texts.priorities[value],
  value,
}))

const memberRoles = [
  { label: 'Proprietário', tone: 'success' },
  { label: 'Administrador', tone: 'info' },
  { label: 'Editor', tone: 'neutral' },
  { label: 'Leitor', tone: 'neutral' },
] as const

export const memberRoleOptions = memberRoles.map((role) => ({
  ...role,
  icon: IdentificationBadgeIcon,
  value: role.label,
}))

export const memberCatalogs = {
  roles: memberRoles.map(({ label }) => ({ id: label, label })),
  teams: ['Produto', 'Plataforma', 'Crescimento', 'Suporte'].map((team) => ({
    id: team,
    label: team,
  })),
}

const teamOf = (name: string, people: readonly string[]) => ({
  members: people.map((label) => ({
    id: label,
    imageUrl: avatarUrl(label),
    label,
  })),
  name,
})

const teams = {
  growth: teamOf('Crescimento', [
    'Camila Duarte',
    'Rafael Nunes',
    'Helena Prado',
    'Otávio Reis',
  ]),
  platform: teamOf('Plataforma', ['Bruno Tavares', 'Larissa Moura']),
  product: teamOf('Produto', ['Marina Alves', 'Diego Farias', 'Sofia Lima']),
  support: teamOf('Suporte', [
    'Gustavo Pires',
    'Priscila Rocha',
    'Henrique Melo',
    'Júlia Barros',
    'Caio Matos',
  ]),
}

export const members: readonly MemberRecord[] = [
  {
    activity: 0.92,
    email: 'ana.souza@exemplo.com.br',
    id: 'ana',
    imageUrl: avatarUrl('Ana Souza'),
    isCurrentUser: true,
    joined: '2024-02-12',
    lastSeen: '2026-11-24T09:15:00',
    location: 'São Paulo, SP',
    name: 'Ana Souza',
    presence: 'online',
    priority: 'high',
    rating: 4.9,
    role: 'Proprietário',
    team: teams.product,
  },
  {
    activity: 0.78,
    email: 'bruno.tavares@exemplo.com.br',
    id: 'bruno',
    imageUrl: avatarUrl('Bruno Tavares'),
    joined: '2024-05-03',
    lastSeen: '2026-11-24T08:40:00',
    location: 'Curitiba, PR',
    name: 'Bruno Tavares',
    presence: 'online',
    priority: 'medium',
    rating: 4.6,
    role: 'Administrador',
    team: teams.platform,
  },
  {
    activity: 0.41,
    email: 'camila.duarte@exemplo.com.br',
    id: 'camila',
    imageUrl: avatarUrl('Camila Duarte'),
    joined: '2024-08-19',
    lastSeen: '2026-11-23T17:05:00',
    location: 'Belo Horizonte, MG',
    name: 'Camila Duarte',
    presence: 'away',
    priority: 'low',
    rating: 4.2,
    role: 'Editor',
    team: teams.growth,
  },
  {
    activity: 0.66,
    email: 'diego.farias@exemplo.com.br',
    id: 'diego',
    imageUrl: avatarUrl('Diego Farias'),
    joined: '2023-11-27',
    lastSeen: '2026-11-22T11:20:00',
    location: 'Recife, PE',
    name: 'Diego Farias',
    presence: 'offline',
    priority: 'medium',
    rating: 3.8,
    role: 'Editor',
    team: teams.product,
  },
  {
    activity: 0.88,
    email: 'elisa.campos@exemplo.com.br',
    id: 'elisa',
    imageUrl: avatarUrl('Elisa Campos'),
    joined: '2025-01-14',
    lastSeen: '2026-11-24T09:02:00',
    location: 'Porto Alegre, RS',
    name: 'Elisa Campos',
    presence: 'online',
    priority: 'high',
    rating: 4.8,
    role: 'Administrador',
    team: teams.support,
  },
  {
    activity: 0.23,
    email: 'felipe.araujo@exemplo.com.br',
    id: 'felipe',
    imageUrl: avatarUrl('Felipe Araújo'),
    joined: '2025-03-30',
    lastSeen: '2026-11-18T15:45:00',
    location: 'Salvador, BA',
    name: 'Felipe Araújo',
    presence: 'offline',
    priority: 'low',
    rating: 3.1,
    role: 'Leitor',
    team: teams.growth,
  },
  {
    activity: 0.57,
    email: 'gabriela.lopes@exemplo.com.br',
    id: 'gabriela',
    imageUrl: avatarUrl('Gabriela Lopes'),
    joined: '2024-10-08',
    lastSeen: '2026-11-23T19:30:00',
    location: 'Florianópolis, SC',
    name: 'Gabriela Lopes',
    presence: 'away',
    priority: 'medium',
    rating: 4.4,
    role: 'Editor',
    team: teams.platform,
  },
  {
    activity: 0.95,
    email: 'henrique.melo@exemplo.com.br',
    id: 'henrique',
    imageUrl: avatarUrl('Henrique Melo'),
    joined: '2023-07-21',
    lastSeen: '2026-11-24T09:20:00',
    location: 'Brasília, DF',
    name: 'Henrique Melo',
    presence: 'online',
    priority: 'high',
    rating: 5,
    role: 'Administrador',
    team: teams.support,
  },
  {
    activity: 0.12,
    email: 'isabela.cruz@exemplo.com.br',
    id: 'isabela',
    imageUrl: avatarUrl('Isabela Cruz'),
    joined: '2025-06-02',
    lastSeen: '2026-11-10T10:00:00',
    location: 'Fortaleza, CE',
    name: 'Isabela Cruz',
    presence: 'offline',
    priority: 'low',
    rating: 2.9,
    role: 'Leitor',
    team: teams.product,
  },
  {
    activity: 0.71,
    email: 'joao.ribeiro@exemplo.com.br',
    id: 'joao',
    imageUrl: avatarUrl('João Ribeiro'),
    joined: '2024-04-17',
    lastSeen: '2026-11-21T13:10:00',
    location: 'Campinas, SP',
    name: 'João Ribeiro',
    presence: 'offline',
    priority: 'medium',
    rating: 4.1,
    role: 'Editor',
    team: teams.platform,
  },
  {
    activity: 0.49,
    email: 'karina.nogueira@exemplo.com.br',
    id: 'karina',
    imageUrl: avatarUrl('Karina Nogueira'),
    joined: '2025-09-09',
    lastSeen: '2026-11-24T07:55:00',
    location: 'Goiânia, GO',
    name: 'Karina Nogueira',
    presence: 'online',
    priority: 'low',
    rating: 3.7,
    role: 'Leitor',
    team: teams.growth,
  },
  {
    activity: 0.83,
    email: 'lucas.pereira@exemplo.com.br',
    id: 'lucas',
    imageUrl: avatarUrl('Lucas Pereira'),
    joined: '2024-12-05',
    lastSeen: '2026-11-23T08:25:00',
    location: 'Manaus, AM',
    name: 'Lucas Pereira',
    presence: 'away',
    priority: 'high',
    rating: 4.7,
    role: 'Editor',
    team: teams.support,
  },
]
