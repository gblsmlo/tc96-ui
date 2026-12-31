export const agentOwner = {
  email: 'ana@acme.com',
  initials: 'AR',
  name: 'Ana Ribeiro',
}

export const agentGrants = [
  {
    description: '12 pessoas',
    id: 'suporte',
    name: 'Suporte ao cliente',
    role: 'user',
  },
  {
    description: '5 pessoas',
    id: 'plataforma',
    name: 'Plataforma',
    role: 'editor',
  },
  {
    description: 'bruno@acme.com',
    id: 'bruno',
    initials: 'BC',
    name: 'Bruno Costa',
    role: 'editor',
  },
  {
    description: 'carla@acme.com',
    id: 'carla',
    initials: 'CM',
    name: 'Carla Mendes',
    role: 'viewer',
  },
]

export const agentRoles = [
  { label: 'Pode editar', value: 'editor' },
  { label: 'Pode usar', value: 'user' },
  { label: 'Pode ver', value: 'viewer' },
]
