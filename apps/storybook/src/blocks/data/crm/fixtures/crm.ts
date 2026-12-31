import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const crmOwners = [
  { id: 'marina', label: 'Marina Costa' },
  { id: 'joao', label: 'João Pereira' },
  { id: 'lucas', label: 'Lucas Almeida' },
  { id: 'ana', label: 'Ana Ribeiro' },
  { id: 'bruno', label: 'Bruno Lima' },
].map((owner) => ({ ...owner, imageUrl: avatarUrl(owner.label) }))

export const contactTags = [
  { id: 'indicacao', label: 'Indicação' },
  { id: 'vip', label: 'VIP' },
  { id: 'inadimplente', label: 'Inadimplente' },
]

export const contactSavedViews = [
  {
    id: 'view-1',
    label: 'Clientes VIP',
    settings: { filters: { tags: ['vip'] } },
  },
  {
    id: 'view-2',
    label: 'Arquivados recentes',
    settings: {
      filters: { archived: 'only' },
      sort: { direction: 'desc', id: 'created' },
    },
  },
] as const
