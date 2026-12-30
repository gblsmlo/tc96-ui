import type {
  TeamMember,
  TeamPerson,
  TeamRole,
  TeamTeam,
  team1Definition,
} from '@tc96/blocks/data/team/team-1'
import type { CollectionStateOf } from '@tc96/patterns/collection/core'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const person = (id: string, label: string): TeamPerson => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

const roles: Record<'admin' | 'editor' | 'owner' | 'viewer', TeamRole> = {
  admin: { label: 'Administrador', tone: 'info' },
  editor: { label: 'Editor', tone: 'neutral' },
  owner: { label: 'Proprietário', tone: 'success' },
  viewer: { label: 'Leitor', tone: 'neutral' },
}

const teams: Record<'growth' | 'platform' | 'product' | 'support', TeamTeam> = {
  growth: {
    members: [
      person('t-growth-1', 'Camila Duarte'),
      person('t-growth-2', 'Rafael Nunes'),
      person('t-growth-3', 'Helena Prado'),
      person('t-growth-4', 'Otávio Reis'),
    ],
    name: 'Crescimento',
  },
  platform: {
    members: [
      person('t-platform-1', 'Bruno Tavares'),
      person('t-platform-2', 'Larissa Moura'),
    ],
    name: 'Plataforma',
  },
  product: {
    members: [
      person('t-product-1', 'Marina Alves'),
      person('t-product-2', 'Diego Farias'),
      person('t-product-3', 'Sofia Lima'),
    ],
    name: 'Produto',
  },
  support: {
    members: [
      person('t-support-1', 'Gustavo Pires'),
      person('t-support-2', 'Priscila Rocha'),
      person('t-support-3', 'Henrique Melo'),
      person('t-support-4', 'Júlia Barros'),
      person('t-support-5', 'Caio Matos'),
    ],
    name: 'Suporte',
  },
}

export const members: TeamMember[] = [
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
    role: roles.owner,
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
    role: roles.admin,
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
    role: roles.editor,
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
    role: roles.editor,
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
    role: roles.admin,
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
    role: roles.viewer,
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
    role: roles.editor,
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
    role: roles.admin,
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
    role: roles.viewer,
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
    role: roles.editor,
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
    role: roles.viewer,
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
    role: roles.editor,
    team: teams.support,
  },
]

type TeamState = CollectionStateOf<typeof team1Definition>

const sortValue = {
  joined: (member) => member.joined,
  lastSeen: (member) => member.lastSeen,
  member: (member) => `${member.name} ${member.email}`,
  rating: (member) => member.rating,
  role: (member) => member.role.label,
} satisfies Record<
  NonNullable<TeamState['sort']>['id'],
  (member: TeamMember) => number | string
>

/** What a server does with the state: the Papel and Time filters, then the sort. */
export function membersFor(
  list: readonly TeamMember[],
  { filters, sort }: TeamState,
): TeamMember[] {
  const filtered = list.filter(
    (member) =>
      (filters.role === undefined || member.role.label === filters.role) &&
      (filters.team === undefined || member.team.name === filters.team),
  )
  if (sort === null) return filtered
  const keyOf = sortValue[sort.id]
  const order = sort.direction === 'asc' ? 1 : -1
  return filtered.sort((a, b) => {
    const left = keyOf(a)
    const right = keyOf(b)
    const compared =
      typeof left === 'number' && typeof right === 'number'
        ? left - right
        : String(left).localeCompare(String(right), 'pt-BR')
    return compared * order
  })
}
