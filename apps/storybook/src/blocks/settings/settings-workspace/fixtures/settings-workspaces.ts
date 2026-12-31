export const workspace = {
  initials: 'AL',
  name: 'Acme Labs',
  slug: 'acme-labs',
  timeZone: 'America/Sao_Paulo',
}

export const timeZones = [
  { label: '(GMT-3) São Paulo', value: 'America/Sao_Paulo' },
  { label: '(GMT-5) Rio Branco', value: 'America/Rio_Branco' },
  { label: '(GMT+0) Lisboa', value: 'Europe/Lisbon' },
]

export const seats = { limit: 10, plan: 'Pro', used: 3 }

export const roles = [
  { label: 'Administrador', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Leitor', value: 'viewer' },
]

export const members = [
  {
    canChangeRole: false,
    email: 'ana@acme.com',
    id: 'm1',
    initials: 'AR',
    name: 'Ana Ribeiro',
    role: 'owner',
  },
  {
    canChangeRole: true,
    email: 'bruno@acme.com',
    id: 'm2',
    initials: 'BC',
    name: 'Bruno Costa',
    role: 'editor',
  },
  {
    canChangeRole: true,
    email: 'carla@acme.com',
    id: 'm3',
    initials: 'CM',
    name: 'Carla Mendes',
    role: 'viewer',
  },
]

export const invitations = [
  { email: 'diego@acme.com', id: 'i1', role: 'Leitor', sent: '12 nov' },
]

export const organization = {
  kind: 'family',
  name: 'Família Duarte',
} as const

export const home = {
  id: 'home',
  members: 'Helena, Rafael, Lia e Theo',
  monthStartDay: 5,
  name: 'Casa Duarte',
  splitRule: 'income',
} as const

export const privateWorkspaces = [
  { id: 'helena', monthStartDay: 1, name: 'Helena' },
  { id: 'helena-freelance', monthStartDay: 10, name: 'Freelas da Helena' },
]

export const monthStartDays = Array.from(
  { length: 28 },
  (_, index) => index + 1,
)
